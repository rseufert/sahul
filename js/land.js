// The land: heights, the sea at a given level, where water runs and stands,
// and a rough model of rain. Nothing here draws anything.
//
// The heights are data (tools/heightmap.py). Everything else in this file is
// worked out from them, and the rain is the game's own approximation, not a
// reconstruction: see SOURCES.md.

export const W = 1320;
export const H = 1128;
export const LON0 = 105;      // the left edge, degrees east
export const LAT0 = 2;        // the top edge, degrees north
export const PER = 24;        // cells to a degree
export const CELL_KM = 4.63;  // a cell from north to south
// The rules of the game were first counted in cells of nine kilometres. They
// still are, times this: the number of cells to those nine kilometres.
export const GRAIN = PER / 12;

export const OCEAN = 0, LAND = 1, LAKE = 2, PAN = 3;
export const ROCKHOLE = 1, WATERHOLE = 2;
// How the small waters are scattered: a rock hole in one of `rockOneIn`
// cells whose ground rises or falls `rock` metres to a neighbour, and a
// lasting waterhole in one of `creekOneIn` cells of a creek that carries
// `creek` or more.
export const HOLES = { rock: 37, rockOneIn: 8, creek: 420, creekOneIn: 12 };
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

// The great inland lake: the lakes now called Frome, Callabonna and Blanche
// joined, standing 15 metres above today's sea. It is every cell at or below
// that height that joins the floor of Lake Frome by cells as low, which on
// the game's heights comes to about 6,500 square kilometres. js/time.js says
// in which years it stands. SOURCES.md, "The great inland lake".
export const GREAT_LAKE = { name: "the great inland lake", lon: 139.8, lat: -30.7, level: 15 };
const GREAT = new WeakMap();
export function greatLake(heights) {
  const made = GREAT.get(heights);
  if (made) return made;
  // From the lowest ground near the point: the floor of the lake.
  const cx = xOf(GREAT_LAKE.lon), cy = yOf(GREAT_LAKE.lat);
  let seed = cy * W + cx;
  for (let y = cy - 6; y <= cy + 6; y++) for (let x = cx - 6; x <= cx + 6; x++) if (heights[y * W + x] < heights[seed]) seed = y * W + x;
  const seen = new Uint8Array(W * H), cells = [seed];
  seen[seed] = 1;
  for (let n = 0; n < cells.length; n++) {
    const i = cells[n], x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k += 2) {
      const nx = x + DX[k], ny = y + DY[k];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = ny * W + nx;
      if (!seen[j] && heights[j] <= GREAT_LAKE.level) { seen[j] = 1; cells.push(j); }
    }
  }
  GREAT.set(heights, cells);
  return cells;
}

// The bed of Kati Thanda, the lake also called Lake Eyre: the ground at or
// below 10 metres under today's sea that joins its lowest point. No band of
// the game camps on it or crosses it, wet or dry, and the walk on foot stops
// at its edge. SOURCES.md, "Flood years", says why.
export const BED = { name: "Kati Thanda, the lake also called Lake Eyre", west: 136.4, east: 138.3, north: -27.6, south: -29.6, level: -10 };
const BEDS = new WeakMap();
export function bedOf(heights) {
  const made = BEDS.get(heights);
  if (made) return made;
  const mask = new Uint8Array(W * H);
  let seed = -1;
  for (let y = yOf(BED.north); y < yOf(BED.south); y++) for (let x = xOf(BED.west); x < xOf(BED.east); x++) {
    const i = y * W + x;
    if (seed < 0 || heights[i] < heights[seed]) seed = i;
  }
  const cells = [seed]; mask[seed] = 1;
  for (let n = 0; n < cells.length; n++) {
    const x = cells[n] % W, y = (cells[n] / W) | 0;
    for (let k = 0; k < 8; k += 2) {
      const j = (y + DY[k]) * W + x + DX[k];
      if (!mask[j] && heights[j] <= BED.level) { mask[j] = 1; cells.push(j); }
    }
  }
  BEDS.set(heights, mask);
  return mask;
}
export const onBed = (land, i) => !!land.bed && land.bed[i] === 1;
// Ground no band can camp on or cross: water, and that bed.
export const closed = (land, i) => !!land.ocean[i] || land.kind[i] === LAKE || onBed(land, i);

// The floors of the dry pans, which a flood can fill: the lowest cell of
// each pan, and of each 150 kilometres or so of a pan that is larger. A pan
// of less than FLOOR_LEAST cells is too small to be worth a walk, and a pan
// beside a lake that stands all year is only that lake's shore.
const FLOOR_LEAST = 6 * GRAIN * GRAIN, FLOOR_TILE = 16 * GRAIN, FLOOD_MOST = 400;
const lakeNear = (land, i) => {
  const x = i % W, y = (i / W) | 0, r = 6 * GRAIN;
  for (let ny = Math.max(0, y - r); ny <= Math.min(H - 1, y + r); ny++) for (let nx = Math.max(0, x - r); nx <= Math.min(W - 1, x + r); nx++) if (land.kind[ny * W + nx] === LAKE) return true;
  return false;
};
const FLOORS = new WeakMap();
export function floors(land) {
  let out = FLOORS.get(land);
  if (out) return out;
  out = new Map();
  const seen = new Uint8Array(W * H);
  for (let s = 0; s < seen.length; s++) {
    if (seen[s] || land.kind[s] !== PAN) continue;
    const cells = [s], low = new Map(); seen[s] = 1;
    for (let n = 0; n < cells.length; n++) {
      const i = cells[n], x = i % W, y = (i / W) | 0, t = Math.floor(y / FLOOR_TILE) * 64 + Math.floor(x / FLOOR_TILE);
      if (!low.has(t) || land.heights[i] < land.heights[low.get(t)]) low.set(t, i);
      for (let k = 0; k < 8; k += 2) {
        const nx = x + DX[k], ny = y + DY[k], j = ny * W + nx;
        if (nx >= 0 && ny >= 0 && nx < W && ny < H && !seen[j] && land.kind[j] === PAN) { seen[j] = 1; cells.push(j); }
      }
    }
    if (cells.length >= FLOOR_LEAST) for (const i of low.values()) if (!lakeNear(land, i)) out.set(i, Math.min(FLOOD_MOST, Math.ceil(cells.length / 3)));
  }
  FLOORS.set(land, out);
  return out;
}

// The land with one floor under water: `part` is 1 for all the water that
// comes and less while it rises or falls. Only the cells of the pan that it
// covers change, so the land is not worked out again. The lowest ground goes
// under first. `keep` holds cells that stay dry. `flood` marks the cells, and
// `flood.stage` is the caller's word for how the water stands.
export function flood(land, floor, part, stage, keep) {
  const size = floors(land).get(floor);
  if (!size) return land;
  const want = Math.max(1, Math.round(size * part)), mask = new Uint8Array(W * H), edge = [floor], met = new Set(edge), cells = [];
  while (edge.length && cells.length < want) {
    let low = 0;
    for (let n = 1; n < edge.length; n++) if (land.heights[edge[n]] < land.heights[edge[low]]) low = n;
    const i = edge.splice(low, 1)[0], x = i % W, y = (i / W) | 0;
    cells.push(i);
    for (let k = 0; k < 8; k += 2) {
      const nx = x + DX[k], ny = y + DY[k], j = ny * W + nx;
      if (nx >= 0 && ny >= 0 && nx < W && ny < H && !met.has(j) && land.kind[j] === PAN && !(keep && keep.has(j))) { met.add(j); edge.push(j); }
    }
  }
  const kind = land.kind.slice(), water = land.water.slice();
  for (const i of cells) { kind[i] = LAKE; water[i] = 15; mask[i] = 1; }
  return Object.assign({}, land, { kind, water, flood: { mask, cells, stage } });
}
export const inFlood = (land, i) => !!land.flood && land.flood.mask[i] === 1;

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

// A queue of cells by a whole-number key from `lo` to `hi`, least first, and
// first in, first out among cells of one key. Heights are whole metres, so
// this does the work of a heap in a fraction of the time. Each cell goes in
// once.
function Queue(lo, hi, cells) {
  const head = new Int32Array(hi - lo + 1).fill(-1), tail = new Int32Array(hi - lo + 1).fill(-1), next = new Int32Array(cells);
  let at = hi - lo, size = 0;
  return {
    get size() { return size; },
    push(i, key) {
      const b = key - lo;
      next[i] = -1;
      if (tail[b] < 0) head[b] = i; else next[tail[b]] = i;
      tail[b] = i; size++;
      if (b < at) at = b;
    },
    pop() {
      while (head[at] < 0) at++;
      const i = head[at];
      head[at] = next[i];
      if (head[at] < 0) tail[at] = -1;
      size--;
      return i;
    }
  };
}

// The lowest and highest of the heights, found once.
const SPAN = new WeakMap();
function span(heights) {
  let s = SPAN.get(heights);
  if (!s) {
    let lo = 32767, hi = -32768;
    for (let i = 0; i < heights.length; i++) { if (heights[i] < lo) lo = heights[i]; if (heights[i] > hi) hi = heights[i]; }
    SPAN.set(heights, s = { lo, hi });
  }
  return s;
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

// How far each cell is from the sea, in kilometres, counted in steps to the
// four sides. Ground with no sea anywhere is a long way off.
function coastOf(ocean) {
  const N = W * H, steps = new Int32Array(N).fill(-1), q = new Int32Array(N), last = N - W;
  let head = 0, tail = 0;
  for (let i = 0; i < N; i++) {
    if (!ocean[i]) continue;
    steps[i] = 0;
    const x = i % W;       // only the sea beside land has anywhere to go
    if ((x > 0 && !ocean[i - 1]) || (x < W - 1 && !ocean[i + 1]) || (i >= W && !ocean[i - W]) || (i < last && !ocean[i + W])) q[tail++] = i;
  }
  while (head < tail) {
    const i = q[head++], x = i % W, d = steps[i] + 1;
    if (x > 0 && steps[i - 1] < 0) { steps[i - 1] = d; q[tail++] = i - 1; }
    if (x < W - 1 && steps[i + 1] < 0) { steps[i + 1] = d; q[tail++] = i + 1; }
    if (i >= W && steps[i - W] < 0) { steps[i - W] = d; q[tail++] = i - W; }
    if (i < last && steps[i + W] < 0) { steps[i + W] = d; q[tail++] = i + W; }
  }
  const km = new Float32Array(N);
  for (let i = 0; i < N; i++) km[i] = steps[i] < 0 ? 1e9 : steps[i] * CELL_KM;
  return km;
}

// Fill the hollows so that every cell has a way down to the sea, and note
// which way that is: `level` is how high water would stand at a cell,
// `down` the cell it runs to, and `order` the cells from the sea upward.
// (Priority flood. Heights are whole metres, so the cells wait in one line
// for each metre, first come first served, which sends water across a flat
// by the shortest way.)
function drain(heights, ocean, sea) {
  const N = W * H, s = span(heights), lo = Math.min(sea, s.lo), size = Math.max(sea, s.hi) - lo + 1;
  const level = new Float32Array(N), down = new Int32Array(N).fill(-1), order = new Int32Array(N), done = new Uint8Array(N);
  const head = new Int32Array(size).fill(-1), tail = new Int32Array(size).fill(-1), next = new Int32Array(N);
  let count = 0, waiting = 0, at = size - 1;
  const push = (i, key) => {
    const b = key - lo;
    next[i] = -1;
    if (tail[b] < 0) head[b] = i; else next[tail[b]] = i;
    tail[b] = i; waiting++;
    if (b < at) at = b;
  };
  for (let i = 0; i < N; i++) {
    if (ocean[i]) { done[i] = 1; level[i] = sea; continue; }
    const x = i % W, y = (i / W) | 0;
    if (x === 0 || y === 0 || x === W - 1 || y === H - 1) { level[i] = heights[i]; done[i] = 1; push(i, heights[i]); }
  }
  for (let i = 0; i < N; i++) {
    if (!ocean[i]) continue;
    const x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k++) {
      const nx = x + DX[k], ny = y + DY[k];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (done[n]) continue;
      const l = heights[n] > sea ? heights[n] : sea;
      done[n] = 1; level[n] = l; down[n] = i; push(n, l);
    }
  }
  while (waiting) {
    while (head[at] < 0) at++;
    const i = head[at], li = at + lo;
    head[at] = next[i];
    if (head[at] < 0) tail[at] = -1;
    waiting--;
    order[count++] = i;
    const x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k++) {
      const nx = x + DX[k], ny = y + DY[k];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (done[n]) continue;
      const l = heights[n] > li ? heights[n] : li;
      done[n] = 1; level[n] = l; down[n] = i; push(n, l);
    }
  }
  return { level, down, order, count };
}

// Everything that follows from the heights and a sea level (metres, negative
// for a lower sea).
// `opts.rain` scales the rain, `opts.lakes` is false once the old lakes
// have dried, and `opts.great` is false once the great inland lake has
// fallen (js/time.js).
export function build(heights, sea, opts) {
  const wetter = opts && opts.rain > 0 ? opts.rain : 1, oldLakes = !opts || opts.lakes !== false;
  const great = !opts || opts.great !== false;
  const N = W * H;
  const kind = new Uint8Array(N);
  const here = (x, y) => y * W + x;

  // The ocean is whatever lies below the sea and reaches the edge of the
  // map: every cell the sea can get to once it stands above the cell's
  // `drown` (see `tides`). Today's ocean, the same way, for today's coast.
  const tide = tides(heights);
  const ocean = new Uint8Array(N);
  for (let i = 0; i < N; i++) { ocean[i] = tide.drown[i] < sea ? 1 : 0; kind[i] = ocean[i] ? OCEAN : LAND; }
  const today = tide.today;

  // How far each cell is from the sea, and from the sea to its east.
  const coastKm = coastOf(ocean);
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
  const { level, down, order, count } = drain(heights, ocean, sea);

  // A hollow whose water would stand below today's sea is a lake on the old
  // shelf.
  for (let i = 0; i < N; i++) {
    if (!ocean[i] && level[i] - heights[i] >= 1 && level[i] <= 0) kind[i] = LAKE;
  }
  // A pool smaller than nine kilometres or so across is finer than the
  // rules count, and a flat sea floor is full of such dimples: dry ground.
  if (GRAIN > 1) {
    const seen = new Uint8Array(N);
    for (let s = 0; s < N; s++) {
      if (seen[s] || kind[s] !== LAKE) continue;
      const cells = [s]; seen[s] = 1;
      for (let n = 0; n < cells.length; n++) {
        const i = cells[n], x = i % W, y = (i / W) | 0;
        for (let k = 0; k < 8; k++) {
          const nx = x + DX[k], ny = y + DY[k];
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const j = here(nx, ny);
          if (!seen[j] && kind[j] === LAKE) { seen[j] = 1; cells.push(j); }
        }
      }
      if (cells.length < GRAIN * GRAIN) for (const i of cells) kind[i] = LAND;
    }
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
      if (cells.length >= 6 * GRAIN * GRAIN && deepest >= 6 && wetness / cells.length < 240) {
        for (const i of cells) basin[i] = 1;
      }
    }
  }
  if (great) for (const i of greatLake(heights)) if (!ocean[i]) kind[i] = LAKE;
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
  const keep = (i) => Math.pow(Math.min(1, 0.88 + rain[i] / 2500), 1 / GRAIN);
  for (let n = count - 1; n >= 0; n--) {
    const i = order[n];
    const r = rain[i];
    flow[i] += (r < 320 ? r * 0.012 : 3.8 + (r - 320) * 0.45) / (GRAIN * GRAIN);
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
      if (kind[i] === LAKE) continue;      // a lake stands on this floor: the water has arrived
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
      for (let n = 0; n < pan.length && pan.length < 120 * GRAIN * GRAIN; n++) {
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

  // Small waters that last: rock holes in hill country and deep waterholes
  // in the beds of creeks. The heights and the rain cannot show them, so
  // the game scatters them by a rule and counts the result against a
  // survey (SOURCES.md, "Small waters"). A rock hole is in the same place in
  // every year; a creek's waterholes go with the creek.
  const hole = new Uint8Array(N);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = here(x, y);
    if (ocean[i] || kind[i] === LAKE || water[i] === 15) continue;
    // A full scramble of the cell's number: a plain multiply leaves the
    // low bits in step with the columns, and the holes fall in lines.
    let h = Math.imul(i ^ (i >>> 15), 2246822519); h ^= h >>> 13; h = Math.imul(h, 3266489917); h = (h ^ (h >>> 16)) >>> 0;
    let relief = 0;
    for (let k = 0; k < 8; k++) relief = Math.max(relief, Math.abs(heights[i] - heights[here(x + DX[k], y + DY[k])]));
    if (relief >= HOLES.rock && h % HOLES.rockOneIn === 0) hole[i] = ROCKHOLE;
    else if (stream[i] === 1 && flow[i] >= HOLES.creek && (h >>> 11) % HOLES.creekOneIn === 0) hole[i] = WATERHOLE;
    if (hole[i]) water[i] = 15;
  }

  return { sea, heights, bed: bedOf(heights), kind, ocean, today, coastKm, rain, level, down, flow, stream, water, hole };
}

// What the heights alone settle about the sea, for every cell at once:
//   drown: the height the sea must pass to reach the cell, which is the
//   lowest rim on any way in from the edge of the map;
//   bridge: the height the sea must pass to cut the cell off from the
//   middle of the mainland, the lowest saddle on its best way there by land.
// A cell is sea when the sea stands above its `drown`, and an island when
// the sea stands above its `bridge`. js/time.js says in which year that is.
const TIDES = new WeakMap();
export function tides(heights) {
  const made = TIDES.get(heights);
  if (made) return made;
  const N = W * H, drown = new Int16Array(N), bridge = new Int16Array(N), done = new Uint8Array(N), { lo, hi } = span(heights);
  let heap = Queue(lo, hi, N);
  for (let i = 0; i < N; i++) {
    const x = i % W, y = (i / W) | 0;
    if (x === 0 || y === 0 || x === W - 1 || y === H - 1) { drown[i] = heights[i]; done[i] = 1; heap.push(i, drown[i]); }
  }
  while (heap.size) {
    const i = heap.pop(), x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k += 2) {                    // the sea comes in by the four sides
      const nx = x + DX[k], ny = y + DY[k];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (done[n]) continue;
      done[n] = 1; drown[n] = Math.max(heights[n], drown[i]); heap.push(n, drown[n]);
    }
  }
  const start = yOf(-25) * W + xOf(134);                // the red centre
  done.fill(0); heap = Queue(-hi, -lo, N);
  bridge[start] = heights[start]; done[start] = 1; heap.push(start, -bridge[start]);
  while (heap.size) {
    const i = heap.pop(), x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k++) {                       // land holds by a corner too
      const nx = x + DX[k], ny = y + DY[k];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (done[n]) continue;
      done[n] = 1; bridge[n] = Math.min(heights[n], bridge[i]); heap.push(n, -bridge[n]);
    }
  }
  // Today's ocean: what the sea reaches when it stands at nought.
  const today = new Uint8Array(N);
  for (let i = 0; i < N; i++) today[i] = drown[i] < 0 ? 1 : 0;
  const out = { drown, bridge, today };
  TIDES.set(heights, out);
  return out;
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
  if (onBed(land, i)) return "the bed of " + BED.name + (land.kind[i] === LAKE ? ", under water" : "");
  if (inFlood(land, i)) return "flood water, standing on the floor of a pan";
  if (land.kind[i] === LAKE) return h < 0 ? "a lake on the low plain" : "a lake";
  if (land.hole && land.hole[i] === ROCKHOLE) return "rocky country, with a rock hole that holds water";
  if (land.hole && land.hole[i] === WATERHOLE) return "a creek bed, with a deep waterhole that lasts";
  if (land.kind[i] === PAN) {
    // A pan beside standing water is the flat shore of that lake.
    const x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k++) {
      const nx = x + DX[k] * GRAIN, ny = y + DY[k] * GRAIN;
      if (nx >= 0 && ny >= 0 && nx < W && ny < H && land.kind[ny * W + nx] === LAKE) return inFlood(land, ny * W + nx) ? "a pan, at the edge of flood water" : "the flat shore of a lake";
    }
    return "a pan, dry most of the year";
  }
  let ground = r > 1500 ? "rainforest" : r > 900 ? "forest" : r > 560 ? "open woodland"
    : r > 360 ? "grass and scrub" : r > 250 ? "dry scrub" : "desert";
  if (h > 1600) ground = "high mountain";
  else if (h > 900) ground = "high country, " + ground;
  if (land.today[i]) ground += ", on the plain the sea will take";
  if (land.stream[i] === 2) return "a river through " + ground;
  if (land.stream[i] === 1) return "a creek bed through " + ground;
  return ground;
}
