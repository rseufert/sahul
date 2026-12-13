// The country beyond the camp, at its true size.
//
// A camp on foot is a made-up kilometre of ground (js/walk.js). Past it,
// this module says what the game's map holds at any point, a metre to the
// metre: whether it is water, where the rivers run, how rough the ground is
// and how wet the country. A cell of the map is 2.5 minutes of arc, so it is
// about 4.6 kilometres from north to south everywhere, and less from east
// to west the farther south it lies.
//
// None of this is a survey. The map says only that a cell is land or water
// and that a river leaves it one way; everything finer (where the bank
// runs, each rise and hollow) is drawn by rule, the same every time.

import { W, H, CELL_KM, GRAIN, LAKE, PAN, onBed, latOf } from "./land.js";

export const CELL_M = CELL_KM * 1000;

// How fast a walker goes at a stride, in metres a second of play. The game's
// day is DAY seconds long, so this is DAY_WALK kilometres in a day: a day's
// walk in a day. Time is pressed together, not the country.
export const DAY = 480, DAY_WALK = 24, STRIDE = DAY_WALK * 1000 / DAY;

const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

// Smooth noise, -1 to 1: one pattern for the whole continent.
const hash = (x, y) => {
  let n = (x * 374761393 + y * 668265263 + 911382323) | 0;
  n = (n ^ (n >> 13)) * 1274126177 | 0;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
};
const one = (x, y) => {
  const xi = Math.floor(x), yi = Math.floor(y), tx = smooth(x - xi), ty = smooth(y - yi);
  return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), tx), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), tx), ty) * 2 - 1;
};
export const wave = (x, y) => one(x, y) * 0.6 + one(x * 2.1 + 5, y * 2.1 - 3) * 0.28 + one(x * 4.3 - 7, y * 4.3 + 2) * 0.12;

// How much the ground rises and falls about a cell: the greatest step to
// the ground nine kilometres off, in metres. Water does not count.
export function reliefOf(land, x, y) {
  const i = y * W + x;
  let most = 0;
  for (let dy = -GRAIN; dy <= GRAIN; dy += GRAIN) for (let dx = -GRAIN; dx <= GRAIN; dx += GRAIN) {
    const nx = x + dx, ny = y + dy;
    if ((!dx && !dy) || nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    const j = ny * W + nx;
    if (land.ocean[j] || land.kind[j] === LAKE) continue;
    most = Math.max(most, Math.abs(land.heights[j] - land.heights[i]));
  }
  return most;
}

// The country of one season. Places are given in cells and parts of a cell:
// (u, v) is u cells east and v cells south of the map's corner, and a whole
// number is the middle of a cell.
export function country(land, season) {
  const bit = 1 << season, cells = new Map();
  // What the map holds at a cell, looked up once.
  const cell = (x, y) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return OUT;
    const i = y * W + x;
    let c = cells.get(i);
    if (!c) {
      const sea = !!land.ocean[i], lake = land.kind[i] === LAKE;
      const d = land.down[i], runs = !sea && !lake && land.stream[i] > 0 && !!(land.water[i] & bit) && d >= 0;
      c = { wet: sea || lake ? 1 : 0, sea: sea ? 1 : 0, pan: land.kind[i] === PAN ? 1 : 0, rain: land.rain[i], relief: sea ? 0 : reliefOf(land, x, y),
        to: runs ? [d % W, (d / W) | 0] : null, big: land.stream[i] === 2 };
      cells.set(i, c);
    }
    return c;
  };
  // A value between the middles of the four cells about a point.
  const blend = (key, u, v) => {
    const x = Math.floor(u), y = Math.floor(v), tx = u - x, ty = v - y;
    return (cell(x, y)[key] * (1 - tx) + cell(x + 1, y)[key] * tx) * (1 - ty) + (cell(x, y + 1)[key] * (1 - tx) + cell(x + 1, y + 1)[key] * tx) * ty;
  };
  const scale = (v) => Math.cos(latOf(Math.max(0, Math.min(H - 1, Math.round(v)))) * Math.PI / 180);   // east to west, a cell is this much of CELL_M

  // How far inland a point is, in metres: nought at the waterline, less
  // than nought in the water. The line runs half way between the middle of
  // a cell of land and the middle of a cell of water, and wanders by up to
  // four hundred metres or so, so that no shore is ruled straight.
  const inland = (u, v) => {
    const ax = u * CELL_M, az = v * CELL_M;
    const du = 0.085 * wave(ax / 1500, az / 1500) + 0.02 * wave(ax / 240 + 31, az / 240 - 8);
    const dv = 0.085 * wave(ax / 1500 + 40, az / 1500 - 17) + 0.02 * wave(ax / 240 - 12, az / 240 + 23);
    return (0.5 - blend("wet", u + du, v + dv)) * CELL_M;
  };

  // The nearest running water to a point: how far, in metres, and whether
  // it is a river or a creek. A stream runs from the middle of its cell to
  // the middle of the next one down, and wanders a little on the way.
  const stream = (u, v) => {
    const ax = u * CELL_M, az = v * CELL_M, k = scale(v);
    const pu = u + 0.013 * wave(ax / 620 + 5, az / 620) / k, pv = v + 0.013 * wave(ax / 620 - 9, az / 620 + 14);
    const cx = Math.round(pu), cy = Math.round(pv);
    let best = null;
    for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) {
      const c = cell(x, y);
      if (!c.to) continue;
      // In metres, with the point at the origin.
      const x1 = (x - pu) * k * CELL_M, z1 = (y - pv) * CELL_M, x2 = (c.to[0] - pu) * k * CELL_M, z2 = (c.to[1] - pv) * CELL_M;
      const sx = x2 - x1, sz = z2 - z1, t = Math.min(1, Math.max(0, -(x1 * sx + z1 * sz) / (sx * sx + sz * sz || 1)));
      const d = Math.hypot(x1 + sx * t, z1 + sz * t);
      if (!best || d < best.d) best = { d, big: c.big };
    }
    return best;
  };

  // The ground at a point, in metres above its water: below nought is under
  // water. `rise` is a wave of -1 to 1 for the lie of the land (the walk
  // gives its own, so that nearby ground does not change under the camp).
  const height = (u, v) => {
    const ax = u * CELL_M, az = v * CELL_M;
    const amp = Math.min(60, Math.max(2.5, blend("relief", u, v) / 25));
    let h = Math.max(0.7, 1.2 + amp * (0.5 + 0.5 * wave(ax / 260, az / 260)) + amp * 0.18 * wave(ax / 55 + 9, az / 55 - 4));
    const pan = blend("pan", u, v);
    if (pan > 0.02) h = lerp(h, 0.55 + 0.2 * wave(ax / 120, az / 120), smooth(pan * 1.6));
    const run = stream(u, v);
    if (run) h = lerp(h, run.big ? -3.5 : -1.6, Math.exp(-Math.pow(run.d / (run.big ? 30 : 11), 2)));
    const m = inland(u, v);
    if (m < 300) h = lerp(m > 0 ? m * 0.02 : Math.max(-7, m * 0.045), h, smooth((m - 40) / 220));
    return h;
  };

  return {
    cell, scale, inland, stream, height,
    rain: (u, v) => blend("rain", u, v),
    pan: (u, v) => blend("pan", u, v),
    salt: (u, v) => blend("sea", u, v) > 0.25,           // is the water near here the sea
    // The cell a point lies in, or -1 off the map.
    at: (u, v) => { const x = Math.round(u), y = Math.round(v); return x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x; },
    bed: (i) => onBed(land, i),                           // the bed of Kati Thanda: the walk keeps off it
    // From a point, look along a line for the waterline: how many metres off
    // it is, or -1 if there is none within `reach` metres.
    shoreAlong: (u, v, dx, dz, reach) => {
      const k = scale(v);
      for (let m = 0; m <= reach; m += 25) if (inland(u + dx * m / (k * CELL_M), v + dz * m / CELL_M) < 0) return m;
      return -1;
    },
    // The nearest water of any kind to a point, looking out to `reach`
    // metres: which way it lies and how far, or null.
    water: (u, v, reach) => {
      const k = scale(v);
      for (let r = 40; r <= reach; r += 40) for (let a = 0; a < 16; a++) {
        const dx = Math.cos(a * 0.3927 + r), dz = Math.sin(a * 0.3927 + r);
        if (height(u + dx * r / (k * CELL_M), v + dz * r / CELL_M) < 0) return { toward: [dx, dz], d: r };
      }
      return null;
    }
  };
}

const OUT = { wet: 1, sea: 1, pan: 0, rain: 0, relief: 0, to: null, big: false };

// Where a place lies from another, in words: "about 3 kilometres north-east".
export function whereFrom(dx, dz) {
  const d = Math.hypot(dx, dz);
  const way = ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"][((Math.round(Math.atan2(dz, dx) / (Math.PI / 4)) % 8) + 8) % 8];
  const far = d < 950 ? Math.round(d / 50) * 50 + " metres" : d < 9500 ? (Math.round(d / 100) / 10).toLocaleString("en") + " kilometres" : Math.round(d / 1000).toLocaleString("en") + " kilometres";
  return { d, way, words: "about " + far + " " + way };
}
