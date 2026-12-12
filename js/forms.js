// The great landforms, each with its true shape from every side.
//
// data/forms.png holds, for each one, a square of heights: how far the
// ground stands above the ground around it, north at the top, at the
// landform's true size. tools/forms.py makes that picture from public
// height data and holds the same names, places and sizes as SHAPES below.
// SOURCES.md says where the heights come from and what the game does to
// them. Nothing here is drawn on any rock: the game has only the outward
// form, to the grain of the squares, in plain colour.

export const N = 128;        // heights along each side of a square

// The middle of each square, and half its side in metres, in the order
// the squares lie in the picture.
export const SHAPES = {
  uluru: { lat: -25.3450, lon: 131.0330, half: 3400 },
  katatjuta: { lat: -25.2890, lon: 130.7460, half: 6400 },
  purnululu: { lat: -17.4200, lon: 128.4000, half: 13000 },
  kandimalal: { lat: -19.1717, lon: 127.7958, half: 1300 },
  ikara: { lat: -31.5490, lon: 138.5590, half: 13000 },
  burringurrah: { lat: -24.3300, lon: 116.8400, half: 7500 },
  kosciuszko: { lat: -36.4560, lon: 148.2630, half: 10000 },
  watarrka: { lat: -24.2511, lon: 131.5775, half: 4200 },
  nemangkawi: { lat: -4.0780, lon: 137.1580, half: 10000 }
};
export const ORDER = Object.keys(SHAPES);

// The walk stops this far outside a landform's foot.
export const MARGIN = 30;

// Where the people of a place, or its park, ask that it be pictured only
// from far off, or not photographed, the walk stays back from it.
//   side "all": on every side, `back` metres outside its foot.
//   side "northeast": `back` metres from its middle wherever its north-east
//   face can be seen square on (from a little west of north round to a
//   little south of east), easing to the foot over thirty degrees more.
// Karlu Karlu is not in the height data (its boulders are smaller than
// the grain of it) and stays a flat likeness seen from where it is first
// drawn; js/walk.js holds it there.
export const HELD_BACK = {
  uluru: { side: "northeast", back: 3500, words: "The walk stays far back on this side. The park asks that the north-east face of Uluṟu be pictured only from far off." },
  katatjuta: { side: "all", back: 3000, words: "The walk goes no nearer. Aṉangu ask that sensitive sites here not be photographed, so the game keeps the domes a far shape." },
  watarrka: { side: "all", back: 1000, words: "The walk goes no nearer. Part of the gorge is a sacred site, and the game draws its walls only from far off." },
  karlukarlu: { side: "all", back: 0, words: "The walk goes no nearer. Most of this place is a registered sacred site, and the game draws the boulders only from here." }
};

const BEARINGS = 144;
const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

// One landform's shape, from the heights of all of them (tenths of a metre,
// N * N for each, in ORDER).
export function shapeOf(heights, key) {
  const at = ORDER.indexOf(key);
  if (at < 0 || !heights || heights.length < (at + 1) * N * N) return null;
  const { lat, lon, half } = SHAPES[key], cell = 2 * half / N, h = heights.subarray(at * N * N, (at + 1) * N * N);
  let peak = 0;
  for (let i = 0; i < h.length; i++) if (h[i] > peak) peak = h[i];
  const shape = { key, lat, lon, half, cell, h, peak: peak / 10, foot: new Float32Array(BEARINGS) };
  // How far out its foot lies on each bearing: the farthest part of it
  // from the middle on that line, or on the lines to either side of it.
  const far = new Float32Array(BEARINGS);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    if (!h[j * N + i]) continue;
    const x = -half + (i + 0.5) * cell, z = -half + (j + 0.5) * cell, reach = 1.45 * cell, r = Math.hypot(x, z) + reach, wide = Math.atan2(reach, Math.max(r - reach, cell));      // it slopes to nothing over the next point out
    const mid = Math.atan2(x, -z) / (2 * Math.PI) * BEARINGS, span = wide / (2 * Math.PI) * BEARINGS;
    for (let b = Math.floor(mid - span); b <= Math.ceil(mid + span); b++) { const q = ((b % BEARINGS) + BEARINGS) % BEARINGS; if (r > far[q]) far[q] = r; }
  }
  for (let b = 0; b < BEARINGS; b++) shape.foot[b] = Math.max(far[(b + BEARINGS - 1) % BEARINGS], far[b], far[(b + 1) % BEARINGS]);
  return shape;
}

// The height of a landform, in metres above the ground around it, at a
// point x metres east and z metres south of its middle.
export function heightAt(shape, x, z) {
  const fi = (x + shape.half) / shape.cell - 0.5, fj = (z + shape.half) / shape.cell - 0.5;
  if (fi < 0 || fj < 0 || fi > N - 1 || fj > N - 1) return 0;
  const i = Math.min(N - 2, Math.floor(fi)), j = Math.min(N - 2, Math.floor(fj)), tx = fi - i, ty = fj - j, h = shape.h;
  const a = h[j * N + i] * (1 - tx) + h[j * N + i + 1] * tx, b = h[(j + 1) * N + i] * (1 - tx) + h[(j + 1) * N + i + 1] * tx;
  return (a * (1 - ty) + b * ty) / 10;
}

// How far from the middle of a landform its foot lies, toward a point
// (ex, ez) metres east and south of that middle.
export function footAt(shape, ex, ez) {
  const k = ((Math.atan2(ex, -ez) / (2 * Math.PI) * BEARINGS) % BEARINGS + BEARINGS) % BEARINGS;
  const a = Math.floor(k) % BEARINGS, t = k - Math.floor(k);
  return shape.foot[a] * (1 - t) + shape.foot[(a + 1) % BEARINGS] * t;
}

// How near the middle of a landform the walk may come, for a walker who
// stands (ex, ez) metres east and south of that middle.
export function stopAt(shape, ex, ez) {
  const foot = footAt(shape, ex, ez) + MARGIN, held = HELD_BACK[shape.key];
  if (!held) return foot;
  if (held.side === "all") return foot + held.back;
  // Degrees round from north-east, either way.
  const off = Math.abs(((Math.atan2(ex, -ez) * 180 / Math.PI - 45) % 360 + 540) % 360 - 180);
  return foot + Math.max(0, held.back - foot) * smooth(1 - (off - 75) / 30);
}

// Is the walk held back from this landform at this point, beyond its foot?
export function heldAt(shape, ex, ez) {
  return stopAt(shape, ex, ez) > footAt(shape, ex, ez) + MARGIN + 1;
}

// Where a landform stands, for a camp that lies (cx, cz) metres east and
// south of its true middle. A camp that would fall on it, or nearer than
// the walk may come, has the landform set back from it along the line
// from the camp to its middle, by the metres returned: [east, south].
export function setBack(shape, cx, cz, room) {
  let d = Math.hypot(cx, cz);
  if (d < 1) { cx = 0; cz = 1; d = 1; }          // a camp at its very middle looks north to it
  const need = stopAt(shape, cx, cz) + room;
  if (d >= need) return [0, 0];
  return [-cx / d * (need - d), -cz / d * (need - d)];
}

// Heights from the picture: (R * 256 + G) tenths of a metre.
export async function loadShapes(url) {
  let picture;
  try {
    const blob = await (await fetch(url)).blob();
    picture = await createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  } catch (e) {
    picture = new Image();
    picture.src = url;
    await new Promise((done, fail) => { picture.onload = done; picture.onerror = () => fail(new Error("no shapes at " + url)); });
  }
  const w = N, h = N * ORDER.length, c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(picture, 0, 0);
  const px = g.getImageData(0, 0, w, h).data, out = new Uint16Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = px[i * 4] * 256 + px[i * 4 + 1];
  return out;
}
