// The land: heights, the sea at a given level, where water runs and stands,
// and a rough model of rain. Nothing here draws anything.
//
// The heights are data (tools/heightmap.py). Everything else in this file is
// worked out from them, and the rain is the game's own approximation, not a
// reconstruction: see SOURCES.md.

export const W = 660;
export const H = 564;
export const LON0 = 105;      // the left edge, degrees east
export const LAT0 = 2;        // the top edge, degrees north
export const PER = 12;        // cells to a degree
export const CELL_KM = 9.26;  // a cell from north to south

export const OCEAN = 0, LAND = 1, LAKE = 2, PAN = 3;
export const SEASONS = ["summer", "autumn", "winter", "spring"];

export const lonOf = (x) => LON0 + (x + 0.5) / PER;
export const latOf = (y) => LAT0 - (y + 0.5) / PER;
export const xOf = (lon) => Math.floor((lon - LON0) * PER);
export const yOf = (lat) => Math.floor((LAT0 - lat) * PER);

// Lakes that the heights are too coarse to hold, each with its source in
// SOURCES.md. Cells are marked as lake within `km` of the point.
export const OLD_LAKES = [
  { name: "the Willandra Lakes", lon: 143.1, lat: -33.72, km: 10 },   // Mungo
  { name: "the Willandra Lakes", lon: 143.05, lat: -33.5, km: 9 },    // Leaghur
  { name: "the Willandra Lakes", lon: 143.3, lat: -33.25, km: 12 },   // Garnpung
  { name: "the Willandra Lakes", lon: 143.4, lat: -32.95, km: 11 }    // Mulurulu
];

// Heights from the picture: (R * 256 + G) - 32768 metres.
export async function loadHeights(url) {
  let picture;
  try {
    // Straight from the bytes, with no colour management, so the numbers
    // come through exactly.
    const blob = await (await fetch(url)).blob();
    picture = await createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  } catch (e) {
    picture = new Image();
    picture.src = url;
    await new Promise((done, fail) => { picture.onload = done; picture.onerror = () => fail(new Error("no heights at " + url)); });
  }
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(picture, 0, 0);
  const px = g.getImageData(0, 0, W, H).data;
  const out = new Int16Array(W * H);
  for (let i = 0; i < out.length; i++) out[i] = px[i * 4] * 256 + px[i * 4 + 1] - 32768;
  return out;
}

// A small binary heap of cell numbers, least key first.
function Heap(key) {
  const a = [];
  return {
    get size() { return a.length; },
    push(v) {
      let i = a.length; a.push(v);
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (key[a[p]] <= key[v]) break;
        a[i] = a[p]; i = p;
      }
      a[i] = v;
    },
    pop() {
      const top = a[0], v = a.pop();
      const n = a.length;
      if (n) {
        let i = 0;
        for (;;) {
          let k = i * 2 + 1;
          if (k >= n) break;
          if (k + 1 < n && key[a[k + 1]] < key[a[k]]) k++;
          if (key[a[k]] >= key[v]) break;
          a[i] = a[k]; i = k;
        }
        a[i] = v;
      }
      return top;
    }
  };
}

const DX = [1, 1, 0, -1, -1, -1, 0, 1];
const DY = [0, 1, 1, 1, 0, -1, -1, -1];

// Rain in a year, in millimetres, and the share of it that falls in each
// season. A rough picture of today's pattern: monsoon in the north in summer,
// winter rain in the south, a wetter east coast and highlands, a dry centre.
function rainAt(lat, coastKm, eastKm, height) {
  const north = 2600 * Math.exp(-Math.pow(Math.max(0, -lat - 4) / 9.5, 2));
  const inland = 0.35 + 0.65 * Math.exp(-coastKm / 400);
  const south = 1000 * Math.exp(-Math.pow(Math.max(0, lat + 44) / 9, 2)) * inland;
  const southness = Math.min(1, Math.max(0, (-lat - 27) / 8));
  const coast = (260 + 300 * southness) * Math.exp(-coastKm / 160);
  const east = 520 * Math.exp(-eastKm / 260);
  const damp = north + south + coast + east;
  const high = Math.max(0, height) * 0.35 * Math.min(1, damp / 600);
  return Math.min(3200, 150 + damp + high);
}

function seasonShare(lat) {
  // [summer, autumn, winter, spring]
  const n = [0.56, 0.24, 0.03, 0.17], s = [0.14, 0.24, 0.36, 0.26], m = [0.3, 0.25, 0.2, 0.25];
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  if (lat > -20) return n;
  if (lat > -27) return mix(n, m, (-20 - lat) / 7);
  if (lat > -34) return mix(m, s, (-27 - lat) / 7);
  return s;
}

// Everything that follows from the heights and a sea level (metres, negative
// for a lower sea).
// `opts.rain` scales the rain, and `opts.lakes` is false once the old lakes
// have dried (js/time.js).
export function build(heights, sea, opts) {
  const wetter = opts && opts.rain > 0 ? opts.rain : 1, oldLakes = !opts || opts.lakes !== false;
  const N = W * H;
  const kind = new Uint8Array(N);
  const here = (x, y) => y * W + x;

  // The ocean is whatever lies below the sea and reaches the edge of the map.
  const stack = [];
  const wet = (i) => heights[i] < sea;
  const seed = (i) => { if (wet(i) && kind[i] !== 99) { kind[i] = 99; stack.push(i); } };
  for (let x = 0; x < W; x++) { seed(here(x, 0)); seed(here(x, H - 1)); }
  for (let y = 0; y < H; y++) { seed(here(0, y)); seed(here(W - 1, y)); }
  while (stack.length) {
    const i = stack.pop(), x = i % W, y = (i / W) | 0;
    if (x > 0) seed(i - 1);
    if (x < W - 1) seed(i + 1);
    if (y > 0) seed(i - W);
    if (y < H - 1) seed(i + W);
  }
  const ocean = new Uint8Array(N);
  for (let i = 0; i < N; i++) { ocean[i] = kind[i] === 99 ? 1 : 0; kind[i] = ocean[i] ? OCEAN : LAND; }

  // Today's ocean, the same way, for drawing today's coast.
  const today = new Uint8Array(N);
  {
    const s2 = [];
    const seed2 = (i) => { if (heights[i] < 0 && !today[i]) { today[i] = 1; s2.push(i); } };
    for (let x = 0; x < W; x++) { seed2(here(x, 0)); seed2(here(x, H - 1)); }
    for (let y = 0; y < H; y++) { seed2(here(0, y)); seed2(here(W - 1, y)); }
    while (s2.length) {
      const i = s2.pop(), x = i % W, y = (i / W) | 0;
      if (x > 0) seed2(i - 1);
      if (x < W - 1) seed2(i + 1);
      if (y > 0) seed2(i - W);
      if (y < H - 1) seed2(i + W);
    }
  }

  // How far each cell is from the sea, and from the sea to its east.
  const coastKm = new Float32Array(N).fill(1e9);
  {
    const q = new Int32Array(N); let head = 0, tail = 0;
    for (let i = 0; i < N; i++) if (ocean[i]) { coastKm[i] = 0; q[tail++] = i; }
    while (head < tail) {
      const i = q[head++], x = i % W, y = (i / W) | 0, d = coastKm[i] + CELL_KM;
      if (x > 0 && coastKm[i - 1] > d) { coastKm[i - 1] = d; q[tail++] = i - 1; }
      if (x < W - 1 && coastKm[i + 1] > d) { coastKm[i + 1] = d; q[tail++] = i + 1; }
      if (y > 0 && coastKm[i - W] > d) { coastKm[i - W] = d; q[tail++] = i - W; }
      if (y < H - 1 && coastKm[i + W] > d) { coastKm[i + W] = d; q[tail++] = i + W; }
    }
  }
  const rain = new Float32Array(N);
  for (let y = 0; y < H; y++) {
    const lat = latOf(y), wide = CELL_KM * Math.cos(lat * Math.PI / 180);
    let east = 1e9;
    for (let x = W - 1; x >= 0; x--) {
      const i = here(x, y);
      if (ocean[i]) { east = 0; continue; }
      east += wide;
      rain[i] = rainAt(lat, coastKm[i], east, heights[i]) * wetter;
    }
  }

  // Fill the hollows so that every cell has a way down to the sea, and note
  // which way that is. (Priority flood.)
  const level = new Float32Array(N);
  const down = new Int32Array(N).fill(-1);
  const order = new Int32Array(N); let count = 0;
  const done = new Uint8Array(N);
  const heap = Heap(level);
  for (let i = 0; i < N; i++) {
    const x = i % W, y = (i / W) | 0;
    const edge = x === 0 || y === 0 || x === W - 1 || y === H - 1;
    if (ocean[i]) { done[i] = 1; level[i] = sea; continue; }
    if (edge) { level[i] = heights[i]; done[i] = 1; heap.push(i); }
  }
  for (let i = 0; i < N; i++) {
    if (!ocean[i]) continue;
    const x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k++) {
      const nx = x + DX[k], ny = y + DY[k];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = here(nx, ny);
      if (done[n]) continue;
      done[n] = 1; level[n] = Math.max(heights[n], sea); down[n] = i; heap.push(n);
    }
  }
  while (heap.size) {
    const i = heap.pop(), x = i % W, y = (i / W) | 0;
    order[count++] = i;
    for (let k = 0; k < 8; k++) {
      const nx = x + DX[k], ny = y + DY[k];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = here(nx, ny);
      if (done[n]) continue;
      done[n] = 1;
      level[n] = Math.max(heights[n], level[i]);
      down[n] = i;
      heap.push(n);
    }
  }

  // A hollow whose water would stand below today's sea is a lake on the old
  // shelf.
  for (let i = 0; i < N; i++) {
    if (!ocean[i] && level[i] - heights[i] >= 1 && level[i] <= 0) kind[i] = LAKE;
  }

  // A big hollow in dry country is a basin with no way out: its water runs
  // down to the floor and stands there in a pan, a claypan or a salt lake.
  // A hollow anywhere else is taken to be the coarseness of the heights, and
  // the water runs on through it.
  const basin = new Uint8Array(N);
  {
    const seen = new Uint8Array(N);
    const hollow = (i) => !ocean[i] && level[i] > 0 && level[i] - heights[i] >= 1;
    for (let s = 0; s < N; s++) {
      if (seen[s] || !hollow(s)) continue;
      const cells = [s]; seen[s] = 1;
      let deepest = 0, wetness = 0;
      for (let n = 0; n < cells.length; n++) {
        const i = cells[n], x = i % W, y = (i / W) | 0;
        deepest = Math.max(deepest, level[i] - heights[i]);
        wetness += rain[i];
        for (let k = 0; k < 8; k++) {
          const nx = x + DX[k], ny = y + DY[k];
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const j = here(nx, ny);
          if (!seen[j] && hollow(j)) { seen[j] = 1; cells.push(j); }
        }
      }
      if (cells.length >= 6 && deepest >= 6 && wetness / cells.length < 240) {
        for (const i of cells) basin[i] = 1;
      }
    }
  }
  for (const lake of oldLakes ? OLD_LAKES : []) {
    const cx = xOf(lake.lon), cy = yOf(lake.lat), r = Math.ceil(lake.km / CELL_KM) + 1;
    for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const dx = (lonOf(x) - lake.lon) * 111 * Math.cos(lake.lat * Math.PI / 180);
      const dy = (latOf(y) - lake.lat) * 111;
      if (Math.hypot(dx, dy) <= lake.km && !ocean[here(x, y)]) kind[here(x, y)] = LAKE;
    }
  }

  // Water running off: little where it is dry, more where it is wet. It is
  // added up down the slope, and dry country drinks some of it on the way.
  const flow = new Float32Array(N);
  const keep = (i) => Math.min(1, 0.88 + rain[i] / 2500);
  for (let n = count - 1; n >= 0; n--) {
    const i = order[n];
    const r = rain[i];
    flow[i] += r < 320 ? r * 0.012 : 3.8 + (r - 320) * 0.45;
    if (basin[i]) continue;
    const d = down[i];
    if (d >= 0 && !ocean[d]) flow[d] += flow[i] * keep(i);
  }
  // Inside a basin the water goes straight downhill and stops at the floor.
  {
    const cells = [];
    for (let i = 0; i < N; i++) if (basin[i]) cells.push(i);
    cells.sort((p, q) => heights[q] - heights[p]);
    for (const i of cells) {
      const x = i % W, y = (i / W) | 0;
      let low = -1, lowest = heights[i];
      for (let k = 0; k < 8; k++) {
        const nx = x + DX[k], ny = y + DY[k];
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const j = here(nx, ny);
        if (heights[j] < lowest) { lowest = heights[j]; low = j; }
      }
      down[i] = low;
      if (low >= 0) { flow[low] += flow[i] * keep(i); continue; }
      // The floor: a pan, and the flat ground around it.
      const pan = [i]; kind[i] = PAN;
      for (let n = 0; n < pan.length && pan.length < 120; n++) {
        const c = pan[n], cx = c % W, cy = (c / W) | 0;
        for (let k = 0; k < 8; k += 2) {
          const nx = cx + DX[k], ny = cy + DY[k];
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const j = here(nx, ny);
          if (basin[j] && kind[j] === LAND && heights[j] <= heights[i] + 2) { kind[j] = PAN; pan.push(j); }
        }
      }
    }
  }

  // Which seasons a place has water to drink: one bit a season.
  //   a lake, or a river that always runs: every season
  //   a creek: the wet seasons and the one after
  //   a pan, or open ground: only while it is raining well
  const RIVER = 5200, CREEK = 420;
  const water = new Uint8Array(N);
  const stream = new Uint8Array(N);     // 0 none, 1 creek, 2 river
  for (let y = 0; y < H; y++) {
    const share = seasonShare(latOf(y));
    for (let x = 0; x < W; x++) {
      const i = here(x, y);
      if (ocean[i]) continue;
      let bits = 0;
      if (kind[i] === LAKE) bits = 15;
      else {
        if (flow[i] >= RIVER) { stream[i] = 2; bits = 15; }
        else if (flow[i] >= CREEK) stream[i] = 1;
        for (let s = 0; s < 4; s++) {
          const fell = rain[i] * share[s], before = rain[i] * share[(s + 3) % 4];
          if (fell > 190) bits |= 1 << s;
          else if (kind[i] === PAN && fell > 90) bits |= 1 << s;
          else if (stream[i] === 1 && (fell > 70 || before > 110)) bits |= 1 << s;
        }
      }
      water[i] = bits;
    }
  }

  return { sea, heights, kind, ocean, today, coastKm, rain, level, down, flow, stream, water };
}

// What the heights alone settle about the sea, for every cell at once:
//   drown: the height the sea must pass to reach the cell, which is the
//   lowest rim on any way in from the edge of the map;
//   bridge: the height the sea must pass to cut the cell off from the
//   middle of the mainland, the lowest saddle on its best way there by land.
// A cell is sea when the sea stands above its `drown`, and an island when
// the sea stands above its `bridge`. js/time.js says in which year that is.
export function tides(heights) {
  const N = W * H, drown = new Int16Array(N), bridge = new Int16Array(N), done = new Uint8Array(N);
  let heap = Heap(drown);
  for (let i = 0; i < N; i++) {
    const x = i % W, y = (i / W) | 0;
    if (x === 0 || y === 0 || x === W - 1 || y === H - 1) { drown[i] = heights[i]; done[i] = 1; heap.push(i); }
  }
  while (heap.size) {
    const i = heap.pop(), x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k += 2) {                    // the sea comes in by the four sides
      const nx = x + DX[k], ny = y + DY[k];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (done[n]) continue;
      done[n] = 1; drown[n] = Math.max(heights[n], drown[i]); heap.push(n);
    }
  }
  const low = new Int16Array(N), start = yOf(-25) * W + xOf(134);       // the red centre
  done.fill(0); heap = Heap(low);
  bridge[start] = heights[start]; low[start] = -heights[start]; done[start] = 1; heap.push(start);
  while (heap.size) {
    const i = heap.pop(), x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k++) {                       // land holds by a corner too
      const nx = x + DX[k], ny = y + DY[k];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (done[n]) continue;
      done[n] = 1; bridge[n] = Math.min(heights[n], bridge[i]); low[n] = -bridge[n]; heap.push(n);
    }
  }
  return { drown, bridge };
}

// Water shallower than this is finer than the heights can tell, and the
// game gives it no year.
const FINE = -4;

// What the sea will do to a cell, if anything: cover it, cut it off, or
// (asked with `reach`, a number of cells) come that near to it.
export function fate(tide, i, reach) {
  if (tide.drown[i] < 0) return tide.drown[i] <= FINE ? { what: "under", level: tide.drown[i] } : null;
  if (tide.bridge[i] < 0) return tide.bridge[i] <= FINE ? { what: "island", level: tide.bridge[i] } : null;
  if (!reach) return null;
  const x = i % W, y = (i / W) | 0;
  let least = 0;
  for (let dy = -reach; dy <= reach; dy++) for (let dx = -reach; dx <= reach; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H || dx * dx + dy * dy > reach * reach) continue;
    least = Math.min(least, tide.drown[ny * W + nx]);
  }
  return least <= FINE ? { what: "near", level: least, km: Math.round(reach * CELL_KM / 10) * 10 } : null;
}

// A few words for the ground at a cell.
export function describe(land, i) {
  const h = land.heights[i], r = land.rain[i];
  if (land.ocean[i]) return "the sea";
  if (land.kind[i] === LAKE) return h < 0 ? "a lake on the low plain" : "a lake";
  if (land.kind[i] === PAN) return "a pan, dry most of the year";
  let ground = r > 1500 ? "rainforest" : r > 900 ? "forest" : r > 560 ? "open woodland"
    : r > 360 ? "grass and scrub" : r > 250 ? "dry scrub" : "desert";
  if (h > 1600) ground = "high mountain";
  else if (h > 900) ground = "high country, " + ground;
  if (land.today[i]) ground += ", on the plain the sea will take";
  if (land.stream[i] === 2) return "a river through " + ground;
  if (land.stream[i] === 1) return "a creek bed through " + ground;
  return ground;
}
