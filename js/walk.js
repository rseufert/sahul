// The country on foot. A patch of ground about a kilometre across is made
// from what the map knows of the place: how rough it is, how wet, and whether
// there is a shore, a river or a pan. It is a likeness, not a survey.
//
// The country does not end at the edge of that patch. Past it the ground is
// the map's own, a metre to the metre (js/far.js): the ground under the
// walker is laid again as they go, the plants come round again ahead, and
// every kilometre and a half the animals and plants are those of the
// country they have reached. It is about 4,000 kilometres from one side
// of the continent to the other.

import * as THREE from "../vendor/three/three.module.js";
import * as Art from "./art.js";
import { W, H, LAKE, PAN, SEASONS, CELL_KM, GRAIN, latOf, lonOf, describe } from "./land.js";
import { GENERAL, KIT, SITES, kitAt, paintsOf, beastsAt, plantsAt, livingAt, siteAt } from "./sites.js";
import { country, reliefOf, whereFrom, wave, CELL_M, STRIDE, DAY } from "./far.js";
import { SHAPES, HELD_BACK, MARGIN, N as GRID, shapeOf, stopAt, footAt, heldAt, setBack } from "./forms.js";
import { about, coolAt, rainAt } from "./time.js";
import { bands, NEAR as SMOKE } from "./others.js";
import { airAt } from "./weather.js";
import { burntOut, coverAt, firedOpen, foodAt } from "./band.js";
import { age as ageOf } from "./life.js";
import { noteId } from "./book.js";
import * as Children from "./children.js";
import { placeNear, artNote, extraNote, todayOf, made as artMade } from "./dreaming.js";
import { weatherAt, moonAt } from "./weather.js";
import * as Sky from "./sky.js";

const SIZE = 1200, SEGS = 120, HALF = SIZE / 2, STEP = SIZE / SEGS;
const EYE = 1.62;

// The great landforms. Each has a place: it stands where it stands in the
// world, at its true size, and the walk stops at its foot. Nine of them
// have their true shape from every side (js/forms.js): a solid form made
// from public height data, plainly coloured, with nothing drawn on it.
// Karlu Karlu's boulders are smaller than the grain of that data, so it
// stays a flat likeness, [metres across, metres high, metres off], seen
// only from where it is first drawn.
const BOULDERS = [84, 18, 120];
const HELD = 240;            // a flat likeness farther off than this is drawn this far off, made smaller to match
const SEEN_FROM = 60000;     // a landform is not seen at all from farther than this
const ROOM = 250;            // a camp is never nearer than this to where the walk stops
// The colours of each: its steep faces, its gentler ground, and for some a third.
const ROCK = {
  uluru: ["#a9502c", "#b96136"], katatjuta: ["#96472a", "#b96236"], purnululu: ["#c27338", "#b9703c", "#5c4a40"],
  kandimalal: ["#94623f", "#a67449"], ikara: ["#77675f", "#857469"], burringurrah: ["#7d4f3a", "#96623f"],
  watarrka: ["#8a4326", "#b8663a"], kosciuszko: ["#6d7a78", "#78866f", "#58664f"], nemangkawi: ["#5d6166", "#6e7378", "#4c5a4a"]
};
const SNOW = ["#3f4d5a", "#dfe6ec"], ICE = "#eef2f5";

// The solid form of a landform: its heights as a surface. Ground gentle
// enough to hold soil or snow takes the lighter colour, a steep face the
// darker. `white` is the season's snow on Kosciuszko.
function solid(shape, white) {
  const n = GRID, { h, cell, half, peak, key } = shape, tone = (c) => { const k = new THREE.Color(c); return [k.r, k.g, k.b]; };
  const [face, top, third] = ROCK[key].map(tone), snow = SNOW.map(tone), ice = tone(ICE);
  const at = (i, j) => h[clamp(j, 0, n - 1) * n + clamp(i, 0, n - 1)] / 10;
  const pos = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), uv = new Float32Array(n * n * 2), idx = [];
  const blend = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const q = j * n + i, y = at(i, j), t = y / peak;
    const steep = Math.hypot(at(i + 1, j) - at(i - 1, j), at(i, j + 1) - at(i, j - 1)) / (2 * cell);     // rise over run
    pos[q * 3] = -half + (i + 0.5) * cell; pos[q * 3 + 1] = y > 0 ? y : -30; pos[q * 3 + 2] = -half + (j + 0.5) * cell;
    const gentle = smooth(1 - steep / 0.7);
    let c = blend(face, top, gentle);
    if (key === "kosciuszko") {
      c = white ? blend(snow[0], snow[1], smooth(1 - steep / 0.55)) : c;
      c = blend(third, c, smooth((t - 0.2) / 0.2));                    // the wooded foot of the range, clear of snow
    } else if (key === "nemangkawi") {
      c = blend(third, c, smooth((t - 0.22) / 0.16));                  // forest far below the bare limestone
      c = blend(c, ice, smooth((t - 0.58) / 0.1) * smooth(1 - steep / 0.6));   // ice on its shoulders
    } else if (key === "purnululu") c = [1, 1, 1];                    // its colours are in its bands
    col.set(c, q * 3);
    uv[q * 2] = steep > 0.3 ? 0.25 : 0.75; uv[q * 2 + 1] = y / 16;      // a band of orange and a band of dark to every sixteen metres of a steep face
  }
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
    const a = j * n + i, b = a + 1, c = a + n, d = c + 1;
    if (h[a] || h[b] || h[c] || h[d]) idx.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  if (key === "purnululu") {
    const bands = document.createElement("canvas"); bands.width = 2; bands.height = 16;
    const g = bands.getContext("2d");
    g.fillStyle = ROCK.purnululu[0]; g.fillRect(0, 0, 2, 16);
    g.fillStyle = ROCK.purnululu[2]; g.fillRect(0, 0, 1, 5);          // the left half is banded, for steep faces; the right is plain
    g.fillStyle = ROCK.purnululu[1]; g.fillRect(1, 0, 1, 16);
    const t = new THREE.CanvasTexture(bands);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter;
    mat.map = t;
  }
  const mesh = new THREE.Mesh(geo, mat);
  mesh.layers.set(2);                    // drawn on its own, behind the country near at hand
  return mesh;
}
// The paces of the Explore view, in metres a second of play.
export const PACES = [[0, "Walk"], [STRIDE / 3, "Easy stride: a day\u2019s walk in three days"], [STRIDE, "Stride: a day\u2019s walk in a day"], [STRIDE * 3, "Long stride: three days\u2019 walk in a day"], [STRIDE * 7, "Longest stride: a week\u2019s walk in a day"]];
// The camp's own made-up ground runs to NEAR metres from the fire and has
// given way to the map's ground by FAR. LEAVE metres from where the plants
// and animals were last set out, they are set out again for the country
// reached; within BACK metres of the fire, the camp is there again.
const NEAR = 330, FAR = 530, LEAVE = 1500, BACK = 500;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

// Smooth noise, -1 to 1, the same for the same seed.
function noise(seed) {
  const hash = (x, y) => {
    let n = (x * 374761393 + y * 668265263 + seed * 2147483647) | 0;
    n = (n ^ (n >> 13)) * 1274126177 | 0;
    return ((n ^ (n >> 16)) >>> 0) / 4294967295;
  };
  const one = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), tx = smooth(x - xi), ty = smooth(y - yi);
    return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), tx), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), tx), ty) * 2 - 1;
  };
  return (x, y) => one(x, y) * 0.6 + one(x * 2.1 + 5, y * 2.1 - 3) * 0.28 + one(x * 4.3 - 7, y * 4.3 + 2) * 0.12;
}

const colour = (r, g, b) => new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);

const textures = new Map();
function texture(key, make) {
  if (!textures.has(key)) {
    const t = new THREE.CanvasTexture(make());
    t.colorSpace = THREE.SRGBColorSpace;
    t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    textures.set(key, t);
  }
  return textures.get(key);
}

// A picture that repeats across a wide surface, and softens far off.
function tiled(key, make, plain) {
  if (!textures.has(key)) {
    const t = new THREE.CanvasTexture(make());
    t.colorSpace = plain ? THREE.NoColorSpace : THREE.SRGBColorSpace;      // plain: numbers, not colours
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    textures.set(key, t);
  }
  return textures.get(key);
}

// The sky: a deep colour overhead, a paler one at the horizon, and a glow
// around the sun when it is low.
const SKY_VERT = "varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
const SKY_FRAG = `uniform vec3 zenith; uniform vec3 horizon; uniform vec3 glow; uniform vec3 sunDir; uniform float glowK;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, 0.0, 1.0), low = 1.0 - h;
  vec3 c = mix(horizon, zenith, pow(h, 0.5));
  float s = max(dot(d, sunDir), 0.0);
  c += glow * glowK * (pow(s, 5.0) * 0.55 + pow(s, 48.0) * 0.6) * (0.3 + 0.7 * low * low);
  c += glow * glowK * 0.35 * pow(low, 7.0);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;

// Cloud: a flat sheet high up. Where the noise is over a mark there is cloud.
const CLOUD_VERT = "varying vec2 vAt; varying vec2 vFrom; void main() { vec4 wp = modelMatrix * vec4(position, 1.0); vAt = wp.xz; vFrom = position.xz; gl_Position = projectionMatrix * viewMatrix * wp; }";
const CLOUD_FRAG = `uniform sampler2D map; uniform vec3 tint; uniform vec3 shade; uniform vec2 drift; uniform float mark;
varying vec2 vAt; varying vec2 vFrom;
void main() {
  float vFar = length(vFrom);
  vec2 uv = vAt / 1900.0 + drift;
  float n = texture2D(map, uv).r * 0.62 + texture2D(map, uv * 2.9 + drift * 1.7 + 0.37).r * 0.38;
  float a = smoothstep(mark - 0.02, mark + 0.14, n) * (1.0 - smoothstep(1300.0, 2900.0, vFar));
  if (a < 0.03) discard;
  gl_FragColor = vec4(mix(tint, shade, smoothstep(mark + 0.08, mark + 0.4, n)), a * 0.93);
  #include <colorspace_fragment>
}`;

// How far each kind of plant bends in the wind, as a share of its width.
const BEND = { grass: 0.16, reeds: 0.1, spinifex: 0.07, shrub: 0.035, saltbush: 0.035, mallee: 0.02, mulga: 0.016, gum: 0.014, forest: 0.01 };
const SHADES = new Set(["gum", "mallee", "forest", "mulga", "boab", "shrub", "saltbush"]);

// Two upright cards crossed, standing on the ground: a plant.
function crossed() {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([
    -0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0, 0, 0, -0.5, 0, 0, 0.5, 0, 1, 0.5, 0, 1, -0.5]), 3));
  g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array([
    0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1]), 2));
  g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  return g;
}

// What the map says about the place where the band is camped.
function read(land, state, site, record, extra, away) {
  // Away from the camp: the ground about a point the walker has reached.
  if (away) {
    state = Object.assign({}, state, { x: clamp(Math.round(away.u), 0, W - 1), y: clamp(Math.round(away.v), 0, H - 1) });
    site = siteAt(state.x, state.y); record = null;
    if (site === away.skip) site = null;          // the camp's own place is told at the camp
  }
  const i = state.y * W + state.x, season = state.season, bit = 1 << season;
  // Water beside the camp: which way it lies, the nearer the more.
  const beside = (r) => {
    let tx = 0, ty = 0, any = false, salt = false;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const nx = state.x + dx, ny = state.y + dy;
      if ((!dx && !dy) || nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = ny * W + nx;
      if (!land.ocean[j] && land.kind[j] !== LAKE) continue;
      any = true; if (land.ocean[j]) salt = true;
      const d = Math.hypot(dx, dy); tx += dx / (d * d * d); ty += dy / (d * d * d);
    }
    return any ? { tx, ty, salt } : null;
  };
  // In the next cell, or failing that within the nine kilometres a camp draws its water from.
  let by = beside(1);
  if (!by && GRAIN > 1 && !land.stream[i] && land.kind[i] !== PAN) by = beside(GRAIN);
  const shore = !!by, sea = !!(by && by.salt), relief = reliefOf(land, state.x, state.y);
  const spot = { rain: land.rain[i], relief, season, shape: "plain", wet: false, sea, site,
    lat: latOf(state.y), words: describe(land, i), toward: [1, 0], big: land.stream[i] === 2,
    seed: (i * 2654435761) >>> 0 };
  spot.lon = lonOf(state.x);
  spot.skyRead = !!(state.did && state.did.sky);      // the night sky has been looked at before
  // The one whose life is followed: a child sees from lower down.
  spot.years = ageOf(state);
  spot.tall = spot.years < 0 ? 1 : Math.max(0.64, Math.min(1, 0.64 + (spot.years - 5) * 0.033));
  spot.hands = record || null;          // the band's own record of this place
  const place = placeNear(i, 30);
  spot.art = place && place.pic ? place : null;   // an ancient picture shown here, if there is one
  // In the reference view every picture is on its rock, whatever the year, and its note gives its year.
  spot.ahead = !!state.explore;
  spot.artMade = !!spot.art && (spot.ahead || artMade(spot.art, state.year));          // is it on its rock yet?
  spot.art2Made = !!(spot.art && spot.art.extra) && (spot.ahead || artMade(spot.art.extra, state.year));
  spot.today = todayOf(site, place);    // whose Country this named place is today, where a source says
  spot.weather = away && away.weather ? away.weather : weatherAt(spot.rain, spot.lat, season, spot.seed, state.turns);
  spot.moon = moonAt(state.turns);
  spot.year = state.year;               // the big animals thin out and go, as the years pass
  // The cold of the early years: frost, snow on high country, and bare dunes in the dry.
  spot.cool = coolAt(state.year);
  const air = airAt(spot.lat, land.heights[i], season, land.coastKm[i]);
  spot.snow = air.day - spot.cool <= 1; spot.frost = !spot.snow && air.dawn - spot.cool <= 0;
  spot.dunes = rainAt(state.year) < 0.8 && spot.rain < 190;
  // Another band near enough for its smoke to be seen.
  spot.other = null;
  for (const o of bands(state, land)) {
    const d = Math.hypot(o.x - state.x, o.y - state.y);
    if (d >= 1 && d <= SMOKE && (!spot.other || d < spot.other.d)) spot.other = { d, toward: [(o.x - state.x) / d, (o.y - state.y) / d], km: Math.max(10, Math.round(d * CELL_KM / 10) * 10) };
  }
  // Country the band has burnt: 1 while it is black, 2 while it is green with new growth.
  const lit = state.burnt ? state.burnt[i] : undefined, since = lit === undefined ? 99 : state.turns - lit;
  spot.burnt = since < 1 ? 1 : since <= 4 ? 2 : 0;
  // Country the band's burning has kept open, and country closed over for want of it (js/band.js).
  spot.cover = coverAt(state, land, i); spot.fired = firedOpen(state, i); spot.ash = burntOut(state, land, i, state.turns + 1);
  if (spot.ash) spot.burnt = 1;
  spot.beasts = beastsAt(spot.rain, spot.lat, spot.lon, spot.seed, site, spot.year);
  spot.plants = plantsAt(spot.rain, spot.lat, spot.lon);
  // A named lake shore, while the lake holds water.
  let lakeNear = false;
  for (let dy = -4 * GRAIN; dy <= 4 * GRAIN && !lakeNear; dy++) for (let dx = -4 * GRAIN; dx <= 4 * GRAIN; dx++) {
    const nx = state.x + dx, ny = state.y + dy;
    if (nx >= 0 && ny >= 0 && nx < W && ny < H && land.kind[ny * W + nx] === LAKE) { lakeNear = true; break; }
  }
  if (site && site.toward && lakeNear) { spot.shape = "shore"; spot.toward = site.toward; spot.wet = true; spot.sea = false; }
  else if (land.kind[i] === PAN) { spot.shape = "pan"; spot.wet = !!(land.water[i] & bit); }
  else if (shore) {
    const d = Math.hypot(by.tx, by.ty) || 1;
    spot.shape = "shore"; spot.toward = [by.tx / d, by.ty / d]; spot.wet = true;
  } else if (land.stream[i]) {
    const d = land.down[i];
    let fx = 1, fy = 0;
    if (d >= 0) { fx = (d % W) - state.x; fy = ((d / W) | 0) - state.y; }
    const n = Math.hypot(fx, fy) || 1;
    spot.shape = "river"; spot.toward = [fx / n, fy / n]; spot.wet = !!(land.water[i] & bit);
  }
  // Where the camp stands in the country at its true size (js/far.js). The
  // band camps in a cell of the map; on foot its fire is put where that
  // cell's water really is: seventy metres from the waterline, or sixty
  // from the river. (u0, v0) is the fire, in cells and parts of a cell.
  const F = country(land, season), k = F.scale(state.y);
  let u0 = state.x, v0 = state.y;
  if (spot.shape === "shore") {
    const m = F.shoreAlong(u0, v0, spot.toward[0], spot.toward[1], (site && site.toward ? 2.5 : GRAIN + 1.5) * CELL_M);
    if (m >= 0) { u0 += spot.toward[0] * (m - 70) / (k * CELL_M); v0 += spot.toward[1] * (m - 70) / CELL_M; }
  } else if (spot.shape === "river") { u0 += 60 * spot.toward[1] / (k * CELL_M); v0 -= 60 * spot.toward[0] / CELL_M; }
  if (away) {
    // No camp here: the ground is the map's own, and water is where the map has it.
    spot.away = away; spot.shape = "plain"; spot.toward = [1, 0]; spot.wet = false; spot.sea = false;
    u0 = away.u; v0 = away.v;
    spot.lay = (spot.seed ^ (Math.floor(away.u * 16) * 7919 + Math.floor(away.v * 16) * 104729)) >>> 0;
    const near = F.water(u0, v0, 480);
    if (near) {
      spot.wet = true; spot.toward = near.toward;
      spot.sea = F.salt(u0 + near.toward[0] * near.d / (k * CELL_M), v0 + near.toward[1] * near.d / CELL_M);
    }
  }
  spot.far = { F, u0, v0, k };
  spot.living = livingAt(spot.rain, spot.lat, spot.lon, spot.seed, { wet: spot.wet, sea: spot.sea, big: spot.big,
    high: land.heights[i] - land.sea, season, raining: spot.weather.kind === "rain", year: spot.year });
  // At a place with a record of its own, the animals that are gone are only the ones that record names.
  if (site) {
    const named = site.big || [];
    const gone = ["wonambi", "quinkana", "megalania", "paludirex"];
    spot.living.beasts = spot.living.beasts.filter((kind) => !gone.includes(kind) || named.includes(kind));
    for (const kind of ["wonambi", "megalania"]) {
      if (named.includes(kind) && !spot.living.beasts.includes(kind) && about(kind, spot.year, spot.seed, true)) spot.living.beasts.push(kind);
    }
  }
  spot.foods = new Set(foodAt(land, state.x, state.y, season).list.map((f) => f[0]));
  spot.well = state.well || 0;                    // good seasons one after another
  spot.kit = kitAt(state.year, spot.lat, spot.lon, { rain: spot.rain, sea: spot.sea && spot.shape === "shore" });   // made things, each from its own year
  // The same ground today: no camp, no band, nothing made by hand but what a dig would find.
  if (state.today) {
    spot.now = extra && extra.now ? extra.now : { title: "This ground today", text: "", src: "" };
    spot.other = null; spot.burnt = 0; spot.ash = false; spot.kit = new Set(); spot.living.fire = false;
    spot.living.beasts = spot.living.beasts.filter((k) => k !== "dingo");
  }
  if (away) {
    spot.kit = new Set(); spot.living.fire = false; spot.hands = null;
    spot.living.beasts = spot.living.beasts.filter((k) => k !== "dingo");
  }
  spot.bare = !!(spot.now || spot.away);          // no camp is drawn
  spot.children = spot.bare ? [] : Children.ages(state);      // the children of the band who go about near the camp
  return spot;
}

// What a spear can bring down, and the big animals it will not.
const GAME = { kangaroo: "a kangaroo", emu: "an emu", fish: "a fish" };
const TOO_BIG = new Set(["diprotodon", "zygomaturus", "genyornis", "procoptodon", "thylacoleo"]);
// Notes that belong to the camp and the band, left out when the ground is shown as it is today.
const CAMP_NOTES = new Set(["fire", "people", "teller", "spears", "hands", "ochre", "shells", "fishing", "etracks", "ktracks", "othersmoke", "burnt", "grassfire", "dingo", "cold", "children"]);
const THROW = 19;                 // metres a second: the game's guess, see SOURCES.md
const THROWER = 1.4;              // and how much faster from a spear-thrower: a guess again

export function createWalk(canvas, hud, sound, on, heights) {
  // The shape of each great landform, where the heights for it have been loaded.
  const shapes = {};
  for (const key in SHAPES) { const sh = shapeOf(heights, key); if (sh) shapes[key] = sh; }
  const haze = new THREE.Fog(0xffffff, 800, SEEN_FROM);      // the air between the walker and a far landform
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "low-power" });
  renderer.localClippingEnabled = true;      // the stars are cut off at the horizon
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.BasicShadowMap;       // hard edges, like the rest of it

  // The wind, shared by every plant: the time, and how hard it blows now.
  const wind = { uTime: { value: 0 }, uGust: { value: 0 } };
  function sway(mat, amount) {
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = wind.uTime; sh.uniforms.uGust = wind.uGust;
      sh.vertexShader = "uniform float uTime;\nuniform float uGust;\n" + sh.vertexShader.replace("#include <begin_vertex>",
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          float ph = uTime * 1.7 + instanceMatrix[3].x * 0.09 + instanceMatrix[3].z * 0.07;
          float bend = (sin(ph) * 0.6 + sin(ph * 2.3 + 1.7) * 0.4) * uGust * ${amount.toFixed(4)} * position.y * position.y;
          transformed.x += bend; transformed.z += bend * 0.6;
        #endif`);
    };
    mat.customProgramCacheKey = () => "sway" + amount;
  }
  const camera = new THREE.PerspectiveCamera(70, 1.6, 0.3, 3400);      // far enough for the cloud to thin out before it ends
  camera.rotation.order = "YXZ";

  let scene = null, world = null, active = false;
  const me = { x: 0, z: 8, yaw: 0, pitch: 0, bob: 0, pace: 0, creep: false, stride: false, fast: STRIDE };
  // The walk as it was entered, where the fire stands in the country, the
  // camp's own weather and hunt (kept while the walker is away from it), and
  // the cells of the map the walker has crossed.
  let args = null, home = { u: 0, v: 0 }, campWeather = null, campHunt = null;
  const walked = new Set();
  const TILE = SIZE * 4 / 700;                   // one tile of the water's ripple, in metres
  const keys = new Set();
  const stick = { x: 0, y: 0 };
  let open = null;                  // the note being read

  function resize() {
    const cw = canvas.clientWidth || 640, ch = canvas.clientHeight || 400;
    const h = 300, w = Math.max(160, Math.round(h * cw / ch));
    renderer.setSize(w, h, false);
    camera.aspect = cw / ch; camera.updateProjectionMatrix();
  }

  function build(spot) {
    const sc = new THREE.Scene();
    const rand = rng(spot.lay || spot.seed), fb = noise(spot.seed % 9973), dune = !spot.away && spot.site && spot.site.dune;
    const [dx, dz] = spot.toward;
    const sand = spot.dunes && spot.shape === "plain";
    const amp = clamp(spot.relief / 25, 2.5, 60);
    const south = spot.lat < -11;                  // the animals drawn are the mainland's

    // The height of the ground at a point. Water lies at zero.
    const raw = (x, z) => {
      let h = Math.max(0.7, 1.2 + amp * (0.5 + 0.5 * fb(x / 260, z / 260)) + amp * 0.18 * fb(x / 55 + 9, z / 55 - 4));
      if (spot.shape === "shore") {
        const s = x * dx + z * dz - 70 + 20 * fb(x / 140 + 3, z / 140 + 7);
        const beach = s < 0 ? -s * 0.02 : -Math.min(7, s * 0.045);
        h = lerp(h, beach, smooth((s + 260) / 220));
        if (dune) h += 28 * Math.exp(-Math.pow((-s - 250) / 55, 2)) * (0.8 + 0.2 * fb(x / 180, z / 180));
      } else if (spot.shape === "river") {
        const c = Math.abs((x - 60 * -dz) * -dz + (z - 60 * dx) * dx) + 8 * fb(x / 90, z / 90);
        const wide = spot.big ? 30 : 11;
        h = lerp(h, spot.big ? -3.5 : -1.6, Math.exp(-Math.pow(c / wide, 2)));
      } else if (spot.shape === "pan") {
        h = 0.5 + 0.25 * fb(x / 120, z / 120);
        h = lerp(h, -0.3, smooth(1 - Math.hypot(x - 150, z + 60) / 240));
      }
      if (sand) h += 11 * Math.pow(0.5 + 0.5 * Math.sin(x / 30 + z / 170 + 1.6 * fb(x / 320, z / 320)), 4);   // ridges running north and south
      return h;
    };
    // Beyond the camp the ground is the map's own (js/far.js): one rule for
    // the whole continent, so it joins up wherever the walker goes. A point
    // x metres east and z metres south of the fire is at (toU(x), toV(z)).
    const { F, u0, v0, k } = spot.far, mx = k * CELL_M;
    const toU = (x) => u0 + x / mx, toV = (z) => v0 + z / CELL_M;
    // Bare ridges of sand in the dry years, running north and south: how high one stands at a point.
    const ridged = (x, z) => {
      if (!spot.dunes) return 0;
      const u = toU(x), v = toV(z);
      if (F.rain(u, v) >= 190 || F.pan(u, v) > 0.3) return 0;
      const ax = u * CELL_M, az = v * CELL_M;
      return 11 * Math.pow(0.5 + 0.5 * Math.sin(ax / 30 + az / 170 + 1.6 * wave(ax / 320, az / 320)), 4);
    };
    const wild = (x, z) => {
      const h = F.height(toU(x), toV(z));
      return h > 0.9 && spot.dunes ? h + ridged(x, z) * smooth((h - 0.9) / 2) : h;
    };
    const base = spot.away ? wild(0, 0) : raw(0, 0);
    const camp = (x, z) => lerp(raw(x, z), base, smooth(1 - Math.hypot(x, z) / 18));   // a flat place for the camp
    const ground = spot.away ? wild : (x, z) => {
      const r = Math.hypot(x, z);
      return r <= NEAR ? camp(x, z) : r >= FAR ? wild(x, z) : lerp(camp(x, z), wild(x, z), smooth((r - NEAR) / (FAR - NEAR)));
    };

    // The great landforms within sight, and where each stands from this
    // ground: `x` and `z` are the metres east and south to its middle.
    // Each stands where it does in the world. A camp that would fall on
    // one, or nearer than the walk may come, has it set back just beyond.
    const forms = [];
    {
      const far = spot.far, east = far.k * CELL_M, cx = (home.u - far.u0) * east, cz = (home.v - far.v0) * CELL_M;
      const local = (lat, lon) => [((lon - lonOf(0)) / (lonOf(1) - lonOf(0)) - far.u0) * east, ((latOf(0) - lat) / (latOf(0) - latOf(1)) - far.v0) * CELL_M];
      for (const s of SITES) {
        if (!s.form) continue;
        const shape = shapes[s.form];
        if (shape) {
          let [x, z] = local(shape.lat, shape.lon);
          const back = setBack(shape, cx - x, cz - z, ROOM);
          x += back[0]; z += back[1];
          if (Math.hypot(x, z) - shape.half > SEEN_FROM + LEAVE) continue;
          forms.push({ site: s, shape, x, z, stop: (px, pz) => stopAt(shape, px - x, pz - z), foot: (px, pz) => footAt(shape, px - x, pz - z),
            held: (px, pz) => heldAt(shape, px - x, pz - z), words: (HELD_BACK[s.form] || {}).words });
        } else if (s.form === "karlukarlu") {
          const [wide, high, off] = BOULDERS, [sx, sz] = local(s.lat, s.lon), x = sx + 40, z = sz - off;
          if (Math.hypot(x, z) > SEEN_FROM + LEAVE) continue;
          forms.push({ site: s, x, z, wide, high, stop: () => off, foot: () => 0, held: () => true, words: HELD_BACK.karlukarlu.words });
        }
      }
    }
    // Nothing grows, and no animal keeps, on a landform.
    const onRock = (x, z, room) => forms.some((f) => f.shape && Math.hypot(f.x - x, f.z - z) < f.foot(x, z) + room);

    // The ground: a square of it, laid again under the walker as they go.
    const n = SEGS + 1, pos = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), idx = [];
    const BIOME = [[140, [196, 120, 72]], [260, [190, 150, 98]], [380, [172, 160, 100]], [600, [128, 140, 84]],
      [950, [80, 112, 66]], [1600, [50, 92, 58]], [3300, [40, 80, 52]]];
    const earthOf = (rain) => {
      if (rain <= BIOME[0][0]) return BIOME[0][1];
      for (let b = 1; b < BIOME.length; b++) if (rain <= BIOME[b][0]) {
        const t = clamp((rain - BIOME[b - 1][0]) / (BIOME[b][0] - BIOME[b - 1][0]), 0, 1);
        return BIOME[b - 1][1].map((v, q) => lerp(v, BIOME[b][1][q], t));
      }
      return BIOME[BIOME.length - 1][1];
    };
    const homeEarth = earthOf(spot.rain), tone = new THREE.Color();
    const fill = (o, x, z) => {
      const h = ground(x, z), r = spot.away ? 1e9 : Math.hypot(x, z), out = r > NEAR;
      pos[o] = x; pos[o + 1] = h; pos[o + 2] = z;
      let c = homeEarth, pan = spot.shape === "pan" ? 1 : 0;
      if (out) {
        const u = toU(x), v = toV(z), t = smooth((r - NEAR) / (FAR - NEAR));
        c = earthOf(lerp(spot.rain, F.rain(u, v), t)); pan = lerp(pan, F.pan(u, v), t);
      }
      if (pan > 0.5) c = [232, 224, 206];
      else if (h < 0.9) c = h < 0 ? [150, 150, 124] : [214, 198, 160];           // bed and beach
      else if (dune && r < FAR && h > base + 4) c = [228, 214, 182];
      else if (out ? ridged(x, z) > 2.4 : sand && h > base + 2.4) c = [228, 160, 100];
      if (spot.burnt === 1 && h > 0.9 && r > 9 && fb(x / 38 + 3, z / 38 - 2) > -0.6) c = [52, 44, 38];      // this noise runs about -0.9 to -0.1: most of the ground, in patches
      else if (spot.burnt === 2 && h > 0.9) c = [c[0] * 0.72, Math.min(255, c[1] * 1.1 + 16), c[2] * 0.66];
      if (spot.snow && h > 0.3) c = [232, 236, 240];
      const v = 1 + 0.1 * fb(x / 14, z / 14) + 0.1 * fb(x / 70 + 4, z / 70 - 9);
      tone.setRGB(c[0] * v / 255, c[1] * v / 255, c[2] * v / 255, THREE.SRGBColorSpace);
      col[o] = tone.r; col[o + 1] = tone.g; col[o + 2] = tone.b;
    };
    for (let j = 0; j < SEGS; j++) for (let i = 0; i < SEGS; i++) { const a = j * n + i; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    geo.setIndex(idx);
    // `settle(x, z)` lays the square about a point. Ground already laid is
    // kept and moved along; only the new edge is worked out.
    let gi = null, gj = 0;
    const settle = (x, z) => {
      const ni = Math.round(x / STEP) - SEGS / 2, nj = Math.round(z / STEP) - SEGS / 2;
      if (gi !== null && ni === gi && nj === gj) return false;
      const di = gi === null ? n : ni - gi, dj = gi === null ? n : nj - gj;
      const was = Math.abs(di) < n && Math.abs(dj) < n ? [pos.slice(), col.slice()] : null;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const o = (j * n + i) * 3, si = i + di, sj = j + dj;
        if (was && si >= 0 && si < n && sj >= 0 && sj < n) {
          const f = (sj * n + si) * 3;
          pos[o] = was[0][f]; pos[o + 1] = was[0][f + 1]; pos[o + 2] = was[0][f + 2];
          col[o] = was[1][f]; col[o + 1] = was[1][f + 1]; col[o + 2] = was[1][f + 2];
        } else fill(o, (ni + i) * STEP, (nj + j) * STEP);
      }
      gi = ni; gj = nj;
      geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true;
      return true;
    };
    settle(0, 0);
    geo.computeVertexNormals();
    const earthMesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
    earthMesh.receiveShadow = true; earthMesh.frustumCulled = false; sc.add(earthMesh);

    // The water. It lies at nought everywhere, under the ground where the country is dry.
    let water = null;
    {
      water = new THREE.Mesh(new THREE.PlaneGeometry(SIZE * 4, SIZE * 4).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: spot.sea ? colour(52, 110, 140) : colour(72, 128, 150), transparent: true, opacity: 0.86,
          map: tiled("ripple", Art.ripple) }));
      const tile = water.geometry.attributes.uv;
      for (let k = 0; k < tile.count; k++) tile.setXY(k, tile.getX(k) * 700, tile.getY(k) * 700);
      sc.add(water);
    }

    // Light, sky and stars.
    const sun = new THREE.DirectionalLight(0xffffff, 2.4), air = new THREE.HemisphereLight(0xffffff, 0x8a7a66, 1.1);
    sc.add(sun, sun.target, air);
    sun.layers.enableAll(); air.layers.enableAll();      // they light the far landforms too, which are drawn on their own
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -110, right: 110, top: 110, bottom: -110, near: 1, far: 900 });
    sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.5;
    sc.fog = new THREE.Fog(0x9fc4e8, 70, 560);
    sc.background = new THREE.Color();
    const weather = spot.weather;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1400, 24, 12), new THREE.ShaderMaterial({
      uniforms: { zenith: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, glow: { value: new THREE.Color() },
        sunDir: { value: new THREE.Vector3(0, 1, 0) }, glowK: { value: 0 } },
      vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false }));
    dome.renderOrder = -5; dome.frustumCulled = false; sc.add(dome);
    const clouds = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000).rotateX(Math.PI / 2), new THREE.ShaderMaterial({
      uniforms: { map: { value: tiled("cloud", Art.cloud, true) }, tint: { value: new THREE.Color() }, shade: { value: new THREE.Color() },
        drift: { value: new THREE.Vector2(rand(), rand()) }, mark: { value: lerp(0.78, 0.22, weather.cloud) } },
      vertexShader: CLOUD_VERT, fragmentShader: CLOUD_FRAG, side: THREE.DoubleSide, transparent: true, depthWrite: false, fog: false }));
    clouds.renderOrder = -1; clouds.frustumCulled = false; sc.add(clouds);
    let rain = null;
    if (weather.kind === "rain") {
      const drops = new Float32Array(700 * 3);
      for (let k = 0; k < 700; k++) { drops[k * 3] = (rand() - 0.5) * 44; drops[k * 3 + 1] = rand() * 20; drops[k * 3 + 2] = (rand() - 0.5) * 44; }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(700 * 6), 3));
      rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xc8d4e0, transparent: true, opacity: 0.4, fog: false }));
      rain.frustumCulled = false; rain.userData.drops = drops; sc.add(rain);
    }
    const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture("moon" + Math.round(spot.moon * 16), () => Art.moon(Math.round(spot.moon * 16) / 16)),
      transparent: true, depthWrite: false, fog: false }));
    moon.scale.set(84, 84, 1); moon.renderOrder = -2; sc.add(moon);
    const lit = [];                    // things near the fire, warmed by it at night
    const casters = [];                // flat cards that only cast a shadow, for the cards that face you
    const upright = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
    const shadowOf = (sprite) => {
      const m = new THREE.Mesh(upright, new THREE.MeshBasicMaterial({ map: sprite.material.map, alphaTest: 0.5, colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
      m.castShadow = true; m.scale.set(sprite.scale.x, sprite.scale.y, 1); sc.add(m);
      casters.push({ mesh: m, sprite });
    };
    const tinted = [];                 // unlit things, dimmed by hand as the day goes
    const wash = spot.sea ? [52, 110, 140] : [72, 128, 150];      // the colour of the water by day
    const card = (key, make, opts) => {
      const m = new THREE.SpriteMaterial(Object.assign({ map: texture(key, make), alphaTest: 0.5 }, opts));
      tinted.push(m); return m;
    };
    const disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture("sun", Art.sun), alphaTest: 0.5, fog: false, depthWrite: false }));
    disc.scale.set(90, 90, 1); sc.add(disc);
    // The stars turn about the sky's pole through the night. The Cross, the
    // Pointers and the Milky Way stand where js/sky.js works them out for
    // this year; the other stars are scattered for show.
    const heavens = new THREE.Group(); heavens.matrixAutoUpdate = false; sc.add(heavens);
    const horizon = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);            // nothing shows below it
    const dots = (size, colour, more) => new THREE.PointsMaterial(Object.assign({ color: colour, size, sizeAttenuation: false, fog: false,
      transparent: true, opacity: 0, depthWrite: false, clippingPlanes: [horizon] }, more));
    const scatter = new Float32Array(1100 * 3);
    for (let s = 0; s < 1100; s++) {
      const a = rand() * 6.283, up = rand() * 2 - 1, flat = Math.sqrt(1 - up * up);
      scatter[s * 3] = Math.cos(a) * flat * 1300; scatter[s * 3 + 1] = up * 1300; scatter[s * 3 + 2] = Math.sin(a) * flat * 1300;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(scatter, 3));
    const stars = new THREE.Points(starGeo, dots(1.5, 0xffffff));
    stars.frustumCulled = false; stars.renderOrder = -3; heavens.add(stars);
    // The point the sky turns about: a faint ring, and a line down to the
    // horizon due south of it. Drawn only once the night sky has been looked
    // at. East is +x, up is +y and south is +z.
    const tilt = Math.abs(spot.lat) * Math.PI / 180, px = 0, py = Math.sin(tilt), pz = Math.cos(tilt), ring = [];
    for (let k = 0; k < 24; k++) {
      for (const t of [k, k + 1]) {
        const a = t / 24 * 6.283, r = 0.028;
        ring.push((px + Math.cos(a) * r) * 1250, (py + Math.sin(a) * r * pz) * 1250, (pz - Math.sin(a) * r * py) * 1250);
      }
    }
    for (let k = 0; k < 9; k += 2) {
      const a = (1 - (k + 0.3) / 9) * tilt, b = (1 - (k + 1.3) / 9) * tilt;
      ring.push(0, Math.sin(a) * 1250, Math.cos(a) * 1250, 0, Math.max(0.02, Math.sin(Math.max(0, b))) * 1250, Math.cos(Math.max(0, b)) * 1250);
    }
    const poleGeo = new THREE.BufferGeometry();
    poleGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(ring), 3));
    const pole = new THREE.LineSegments(poleGeo, new THREE.LineBasicMaterial({ color: 0xdfe6f2, transparent: true, opacity: 0, fog: false, depthWrite: false }));
    pole.frustumCulled = false; pole.renderOrder = -2; sc.add(pole);

    // The Milky Way: a band of faint stars with its dark lanes left out, and
    // the dark patch by the Southern Cross. `t` runs along the band from its heart.
    const [sack, sackD] = Sky.COALSACK, faint = [];
    for (let tries = 0; tries < 17000; tries++) {
      const t = (rand() * 2 - 1) * Math.PI, near = Math.exp(-Math.pow(t / 0.7, 2));
      if (rand() > 0.3 + 0.7 * near) continue;
      const d = (rand() + rand() + rand() - 1.5) * 1.15 * (0.09 + 0.07 * Math.exp(-Math.pow(t / 0.5, 2)));
      if (Math.hypot(t - sack, d - sackD) < 0.062) continue;                       // the dark patch
      if (t > sack + 0.08 && t < 0.35
        && Math.abs(d - 0.03 * Math.sin((t - sack) * 5)) < 0.02 + 0.022 * smooth((t - sack) / 1.2)) continue;   // the dark rift
      const v = Sky.galactic(t, d);
      faint.push(v[0] * 1290, v[1] * 1290, v[2] * 1290);
    }
    const milkyGeo = new THREE.BufferGeometry();
    milkyGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(faint), 3));
    const milky = new THREE.Points(milkyGeo, dots(1, 0xcfd6ee));
    milky.frustumCulled = false; milky.renderOrder = -3; heavens.add(milky);
    // The Southern Cross and the two Pointers, each where its own drift has it in this year.
    const brightAt = [], brightHue = [];
    for (const one of Sky.STARS) {
      const was = Sky.starAt(one, spot.year || 0), lit = clamp(1.15 - 0.22 * (was.mag + 0.3), 0.35, 1);
      brightAt.push(was.at[0] * 1280, was.at[1] * 1280, was.at[2] * 1280); brightHue.push(lit, lit, lit);
    }
    const brightGeo = new THREE.BufferGeometry();
    brightGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(brightAt), 3));
    brightGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(brightHue), 3));
    const bright = new THREE.Points(brightGeo, dots(4, 0xffffff, { vertexColors: true }));
    bright.frustumCulled = false; bright.renderOrder = -3; heavens.add(bright);
    const eye = { up: false };           // looking up at a dark sky

    // Plants: how many of each, by how wet the country is.
    const r = spot.rain;
    const want = r < 250 ? { shrub: 260, mallee: 24, grass: 500 }
      : r < 560 ? { shrub: 420, mallee: 220, gum: 36, grass: 1500 }
      : r < 900 ? { gum: 520, shrub: 300, grass: 1800 }
      : r < 1500 ? { gum: 900, forest: 320, grass: 1400 }
      : { forest: 1500, grass: 500 };
    const more = spot.plants;
    if (more.spinifex) { want.spinifex = r < 250 ? 5000 : 2000; want.grass = Math.round(want.grass * 0.5); }
    if (more.mulga) { want.mulga = 260; want.mallee = Math.round((want.mallee || 0) * 0.5); }
    if (more.saltbush) { want.saltbush = 1500; want.shrub = Math.round(want.shrub * 0.5); }
    if (more.boab) want.boab = 45;
    // Fewer shrubs and more grass where the band has kept the country open; the other way where it has closed.
    if (spot.cover >= 0) { want.shrub = Math.round(want.shrub * [0.4, 1, 1.5, 2.2][spot.cover]); want.grass = Math.round(want.grass * [1.25, 1, 0.8, 0.55][spot.cover]); }
    if (spot.shape === "pan") { want.shrub = 60; want.mallee = 0; want.gum = 0; want.grass = 120; want.spinifex = 0; want.mulga = 0; if (more.saltbush) want.saltbush = 90; }
    if (spot.wet && !spot.sea && spot.shape !== "pan") want.reeds = 420;
    const KINDS = { gum: [Art.gum, 9, 15, 0.75], mallee: [Art.mallee, 3.5, 6, 1], shrub: [Art.shrub, 0.9, 1.7, 1.5],
      grass: [Art.grass, 0.45, 0.9, 1.33], reeds: [Art.reeds, 1.5, 2.4, 0.67], forest: [Art.forest, 16, 27, 0.78],
      spinifex: [Art.spinifex, 0.45, 0.85, 2], mulga: [Art.mulga, 3, 5.5, 0.9], saltbush: [Art.saltbush, 0.7, 1.3, 1.85], boab: [Art.boab, 7, 11, 0.86] };
    const cross = crossed(), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
    // Can a plant of this kind stand here? `home` is where it was first set out.
    const fits = (kind, x, z, h, home) => {
      if (kind === "reeds" ? (h > 0.35 || h < -0.5) : h < 0.6) return false;
      if (onRock(x, z, 12)) return false;
      const r = spot.away ? 1e9 : Math.hypot(x, z);
      if (r < 14) return false;
      if (dune && r < FAR && kind !== "grass" && kind !== "shrub" && h > base + 8) return false;
      if (r > NEAR ? ridged(x, z) > 2.4 : sand && h > base + 2.4) return false;      // the ridges are bare
      return true;
    };
    // Farther on, fewer where the country is drier than where they were set out, and few on a pan.
    const thin = (x, z, q) => {
      const u = toU(x), v = toV(z);
      if (F.pan(u, v) > 0.5 && q % 9) return false;
      return (q * 0.618034) % 1 < clamp(Math.pow(F.rain(u, v) / Math.max(120, spot.rain), 1.3), 0.06, 1);
    };
    const spread = [], p3 = new THREE.Vector3(), s3 = new THREE.Vector3();
    const plant = (sp, q, h, shown) => {
      const t = shown ? sp.T[q] : 0;
      q4.setFromAxisAngle(up, sp.R[q]);
      sp.mesh.setMatrixAt(q, m4.compose(p3.set(sp.X[q], h - 0.05, sp.Z[q]), q4, s3.set(t * sp.wide, t, t * sp.wide)));
    };
    // The plants come round again: one that falls more than half the square
    // behind the walker stands a square farther on, if it can stand there.
    const around = (cx, cz) => {
      for (const sp of spread) {
        let moved = false;
        for (let q = 0; q < sp.n; q++) {
          let x = sp.X[q], z = sp.Z[q];
          if (x - cx > HALF) x -= SIZE * Math.ceil((x - cx - HALF) / SIZE); else if (cx - x > HALF) x += SIZE * Math.ceil((cx - x - HALF) / SIZE);
          if (z - cz > HALF) z -= SIZE * Math.ceil((z - cz - HALF) / SIZE); else if (cz - z > HALF) z += SIZE * Math.ceil((cz - z - HALF) / SIZE);
          if (x === sp.X[q] && z === sp.Z[q]) continue;
          sp.X[q] = x; sp.Z[q] = z; moved = true;
          const h = ground(x, z), home = Math.abs(x - sp.X0[q]) < 1 && Math.abs(z - sp.Z0[q]) < 1;
          plant(sp, q, h, home || (fits(sp.kind, x, z, h, false) && thin(x, z, q)));
        }
        if (moved) sp.mesh.instanceMatrix.needsUpdate = true;
      }
    };
    for (const kind of Object.keys(want)) {
      const [make, lo, hi, wide] = KINDS[kind], total = want[kind];
      for (let v = 0; v < 3; v++) {
        const count = Math.floor(total / 3);
        if (!count) continue;
        const mat = new THREE.MeshBasicMaterial({ map: texture(kind + v, () => make(v * 31 + 7)), alphaTest: 0.5, side: THREE.DoubleSide });
        tinted.push(mat);
        if (BEND[kind]) sway(mat, BEND[kind]);
        const mesh = new THREE.InstancedMesh(cross, mat, count);
        mesh.castShadow = SHADES.has(kind);
        const sp = { mesh, kind, wide, X: new Float32Array(count), Z: new Float32Array(count), X0: new Float32Array(count), Z0: new Float32Array(count),
          T: new Float32Array(count), R: new Float32Array(count), n: 0 };
        let placed = 0;
        for (let tries = 0; placed < count && tries < count * 30; tries++) {
          const x = (rand() - 0.5) * SIZE, z = (rand() - 0.5) * SIZE, h = ground(x, z);
          if (!fits(kind, x, z, h, true)) continue;
          sp.X[placed] = sp.X0[placed] = x; sp.Z[placed] = sp.Z0[placed] = z; sp.T[placed] = lerp(lo, hi, rand()); sp.R[placed] = rand() * 3.1416;
          plant(sp, placed++, h, true);
        }
        sp.n = placed; spread.push(sp);
        mesh.count = placed; mesh.instanceMatrix.needsUpdate = true; mesh.frustumCulled = false;
        sc.add(mesh);
      }
    }

    // The camp: a fire, its smoke, and the band around it.
    const flames = [0, 1, 2].map((f) => new THREE.SpriteMaterial({ map: texture("fire" + f, () => Art.fire(f)), alphaTest: 0.5, fog: false }));
    const fire = new THREE.Sprite(flames[0]);
    const campOnly = [fire];              // hidden when the ground is shown as it is today
    fire.center.set(0.5, 0); fire.scale.set(1.1, 1.4, 1); fire.position.set(0, base, 0); sc.add(fire);
    const glow = new THREE.PointLight(0xff8a3a, 30, 45, 2);
    glow.position.set(0, base + 1, 0); sc.add(glow);
    const flat = (key, make, x, z, s) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ map: texture(key, make), alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      tinted.push(m.material);
      lit.push([m.material, 1.5 / (1 + (x * x + z * z) / 12)]);
      m.position.set(x, ground(x, z) + 0.04, z); sc.add(m); return m;
    };
    campOnly.push(flat("ash", Art.ash, 0, 0, 2.2));
    const puffs = [];
    for (let p = 0; p < 6; p++) {
      const s = new THREE.Sprite(card("smoke", Art.smoke, { alphaTest: 0.3, transparent: true, opacity: 0.5 }));
      s.userData.t = p / 6; sc.add(s); puffs.push(s); campOnly.push(s);
    }
    const column = [];                    // the smoke higher up, seen from far off
    for (let p = 0; p < 10; p++) {
      const s = new THREE.Sprite(card("smoke", Art.smoke, { alphaTest: 0.02, transparent: true, opacity: 0, fog: false, depthWrite: false }));
      s.userData.t = p / 10; sc.add(s); column.push(s); campOnly.push(s);
    }
    let teller = [2.5, 1.5];              // someone sitting by the fire
    let stander = [2.5, -1.5];            // and someone standing
    const paints = paintsOf(spot.well);   // the colours of paint the figures are drawn in
    for (let p = 0; p < 6; p++) {
      const a = 0.6 + p * 0.95 + rand() * 0.3, d = 2.4 + rand() * 1.8, sit = p % 3 === 0;
      if (p === 3) teller = [Math.cos(a) * d, Math.sin(a) * d];      // across the fire from the shells
      const paint = paints[(p + spot.seed % 5) % paints.length];
      if (p === 1) stander = [Math.cos(a) * d, Math.sin(a) * d];
      const s = new THREE.Sprite(card("person" + (sit ? "s" : "u") + p + paint, () => Art.person(sit ? "sit" : "stand", p + 3, paint)));
      const tall = sit ? 0.95 : 1.55 + rand() * 0.2;
      s.center.set(0.5, 0); s.scale.set(tall * (sit ? 0.9 : 0.35), tall, 1);
      s.position.set(Math.cos(a) * d, ground(Math.cos(a) * d, Math.sin(a) * d), Math.sin(a) * d);
      sc.add(s); shadowOf(s); campOnly.push(s);
      lit.push([s.material, 4 / (1 + d * d / 10)]);
    }

    // Children of the band, off by themselves (js/children.js). They have a
    // chance of their own, so that nothing else here is laid out differently.
    const children = Children.gather(spot.children, rng((spot.seed ^ 0x5bd1) >>> 0), (x, z) => ground(x, z) > 0.5 && !onRock(x, z, 4), 0.68);
    for (const [k, c] of children.kids.entries()) {
      const paint = paints[(k + 1 + spot.seed % 3) % paints.length], high = Children.tall(c.age);
      c.cards = {};
      for (const pose of ["stand", "step", "sit"]) c.cards[pose] = card("person" + pose + (k + 20) + paint, () => Art.person(pose, k + 20, paint));
      c.sprite = new THREE.Sprite(c.cards.stand); c.sprite.center.set(0.5, 0); c.high = high;
      sc.add(c.sprite); shadowOf(c.sprite); lit.push([c.cards.sit, 2.5]);
    }

    // Animals. The nearest water to the camp is where they go to drink.
    const beasts = [];
    let edge = null;
    if (spot.wet) {
      for (let d = 30; d < 520 && !edge; d += 12) for (let k = 0; k < 28; k++) {
        const a = k / 28 * 6.283 + d, x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (Math.abs(x) < HALF - 40 && Math.abs(z) < HALF - 40 && ground(x, z) < 0.05) { edge = [x, z]; break; }
      }
    }
    const drink = spot.sea ? null : edge;        // nothing drinks the sea
    const herd = (kind, make, count, size, home, opts) => {
      for (const f of forms) {              // a herd whose ground would be on a landform keeps just off its foot
        const d = Math.hypot(home[0] - f.x, home[1] - f.z) || 1, out = f.shape ? f.foot(home[0], home[1]) + 70 : 0;
        if (d < out) home = [f.x + (home[0] - f.x) / d * out, f.z + (home[1] - f.z) / d * out];
      }
      const frames = make();
      const mats = {};
      for (const side of ["right", "left"]) mats[side] = frames[side].map((c, f) => card(kind + side + f, () => c));
      for (let k = 0; k < count; k++) {
        const s = new THREE.Sprite(mats.right[0]);
        s.center.set(0.5, 0); s.scale.set(size[0], size[1], 1); sc.add(s); shadowOf(s);
        beasts.push(Object.assign({ kind, sprite: s, mats, home, x: home[0] + (rand() - 0.5) * 40, z: home[1] + (rand() - 0.5) * 40,
          drink: drink ? [drink[0] + (rand() - 0.5) * 30, drink[1] + (rand() - 0.5) * 30] : null,
          heading: rand() * 6.283, speed: 0, t: rand() * 4, f: 0, shy: 28, walk: 1.4, run: 9, wade: 0.3, hop: 0, roam: 70, sink: 0.4 }, opts));
      }
    };
    // Another band's smoke, far off in the way it lies.
    const farSmoke = [];
    if (spot.other) {
      for (let p = 0; p < 7; p++) {
        const s = new THREE.Sprite(card("smoke", Art.smoke, { alphaTest: 0.02, transparent: true, opacity: 0, fog: false, depthWrite: false }));
        s.userData.t = p / 7; sc.add(s); farSmoke.push(s);
      }
    }
    const dry = (tries) => {                    // a spot on dry ground, away from camp
      for (let t = 0; t < tries; t++) {
        const a = rand() * 6.283, d = 110 + rand() * 260, x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (ground(x, z) > 0.8) return [x, z];
      }
      return [120, 120];
    };
    if (south && spot.rain < 1500) {
      herd("kangaroo", Art.kangaroo, spot.rain < 250 ? 3 : 6, [1.9, 1.7], dry(30), { hop: 0.55 });
      herd("emu", Art.emu, 3, [1.4, 1.75], dry(30), { run: 11 });
    }
    const BIG = {
      genyornis: [Art.genyornis, 2, [1.95, 2.35], { shy: 16, walk: 1.1, run: 7.5 }],
      diprotodon: [Art.diprotodon, 2, [3.9, 2.35], { shy: 0, walk: 0.6, run: 0.6, wade: -0.3 }],
      procoptodon: [Art.procoptodon, 2, [1.6, 2.2], { shy: 20, walk: 1.2, run: 8, hop: 0.5 }],
      thylacine: [Art.thylacine, 1, [1.7, 0.85], { shy: 30, walk: 1.6, run: 9 }],
      thylacoleo: [Art.thylacoleo, 1, [1.9, 1.08], { shy: 0, walk: 0.9, run: 0.9 }]
    };
    for (const kind of spot.beasts) {
      const [make, count, size, opts] = BIG[kind];
      herd(kind, make, count, size, dry(30), opts);
    }
    // Snakes, goannas and crocodiles. A crocodile keeps to the water's edge:
    // on the bank in the cooler half of the year, in the shallows in the hot.
    const SMALL = {
      inlandtaipan: [() => Art.snake("#8a6a3a", "#c8a86a", null), 1, [2, 0.42], { shy: 9, walk: 0.3, run: 2.2, roam: 30 }],
      coastaltaipan: [() => Art.snake("#7a5a34", "#d6c090", null), 1, [2, 0.42], { shy: 10, walk: 0.3, run: 2.6, roam: 30 }],
      wonambi: [() => Art.snake("#6a5a3c", "#b8a878", "#463a28"), 1, [5.2, 1.08], { shy: 0, walk: 0.25, run: 0.25, roam: 25 }],
      perentie: [() => Art.goanna("#b09058", "#5a4428"), 1, [2.4, 0.6], { shy: 22, walk: 0.8, run: 6 }],
      lacemonitor: [() => Art.goanna("#3c3a34", "#c8c0a0"), 1, [1.9, 0.48], { shy: 16, walk: 0.7, run: 5 }],
      saltie: [() => Art.crocodile("salt"), 2, [4.4, 1.04], { shy: 16, walk: 0.25, run: 2.4, wade: -9, roam: 6, swims: true, sink: 0.72 }],
      freshie: [() => Art.crocodile("fresh"), 3, [2.4, 0.56], { shy: 20, walk: 0.3, run: 3, wade: -9, roam: 6, swims: true, sink: 0.36 }],
      quinkana: [() => Art.crocodile("land"), 1, [3, 0.7], { shy: 0, walk: 0.5, run: 0.5, roam: 40 }],
      megalania: [() => Art.goanna("#6e6248", "#a89a70"), 1, [4.6, 1.15], { shy: 0, walk: 0.45, run: 0.45, roam: 40 }],
      paludirex: [() => Art.crocodile("wide"), 1, [4.8, 1.13], { shy: 16, walk: 0.25, run: 2.4, wade: -9, roam: 6, swims: true, sink: 0.76 }],
      dingo: [Art.dingo, 2, [1.5, 0.9], { shy: 34, walk: 1.5, run: 10 }]
    };
    // And one dingo that keeps to the camp.
    if (spot.living.beasts.includes("dingo")) herd("campdingo", Art.dingo, 1, [1.5, 0.9], [7, -6], { shy: 0, walk: 0.7, run: 0.7, roam: 9 });
    const hot = spot.season === 0 || spot.season === 3;
    for (const kind of spot.living.beasts) {
      const [make, count, size, opts] = SMALL[kind];
      let home = dry(30);
      if (opts.swims && !edge) continue;
      if (opts.swims || kind === "quinkana") {
        home = edge || home;
        for (let t = 0; t < 400; t++) {             // a place on the bank, or in the shallows
          const a = rand() * 6.283, d = rand() * 30, x = edge[0] + Math.cos(a) * d, z = edge[1] + Math.sin(a) * d, h = ground(x, z);
          if (kind === "quinkana" ? h > 0.8 && h < 3 : hot ? h < -0.5 && h > -1.6 : h > 0.08 && h < 0.6) { home = [x, z]; break; }
        }
      }
      const from = beasts.length;
      herd(kind, make, count, size, home, opts);
      if (opts.swims) for (const b of beasts.slice(from)) {       // side by side along the edge, not up the bank
        for (let t = 0; t < 40; t++) {
          const x = home[0] + (rand() - 0.5) * 16, z = home[1] + (rand() - 0.5) * 16, h = ground(x, z);
          b.x = x; b.z = z;
          if (hot ? h < -0.4 && h > -1.7 : h > 0.05 && h < 0.65) break;
        }
        b.home = [b.x, b.z]; b.roam = 3; b.drink = null;
      }
    }
    // An eagle turning high overhead, by day.
    let eagle = null;
    if (south) {
      eagle = new THREE.Sprite(card("eagle", Art.eagle));
      eagle.scale.set(6, 2.5, 1); sc.add(eagle);
    }
    // Birds: flocks that cross the sky, and a few small ones on the ground
    // that go up when you come close. They are no one kind of bird.
    let frames = null;
    const feather = (f) => card("bird" + f, () => (frames || (frames = Art.bird()))[f]);
    const wings = [feather(0), feather(1), feather(2)];
    const flocks = [];
    for (let f = 0; f < 2; f++) {
      const birds = [];
      for (let k = 0; k < 5 + f * 4; k++) { const s = new THREE.Sprite(wings[0]); s.scale.set(3.2, 2.1, 1); s.visible = false; sc.add(s); birds.push(s); }
      flocks.push({ sky: true, birds, going: false, t: 6 + f * 35 + rand() * 20, from: [0, 0], dir: [1, 0], high: 0, s: 0 });
    }
    {
      const at = (() => { for (let t = 0; t < 40; t++) { const a = rand() * 6.283, d = 32 + rand() * 45, x = Math.cos(a) * d, z = Math.sin(a) * d; if (ground(x, z) > 0.8) return [x, z]; } return [40, 30]; })();
      const birds = [];
      for (let k = 0; k < 7; k++) {
        const s = new THREE.Sprite(wings[2]); s.center.set(0.5, 0); s.scale.set(0.62, 0.42, 1); sc.add(s);
        birds.push(s); s.userData.off = [(rand() - 0.5) * 6, (rand() - 0.5) * 6];
      }
      flocks.push({ sky: false, birds, at, to: at, up: false, s: 0, dur: 1 });
    }
    // Crows or ravens near the camp. They go up as the small birds do.
    const living = spot.living;
    let crows = null;
    if (living.crow) {
      let cf = null;
      const feathers = [0, 1, 2].map((f) => card("crow" + f, () => (cf || (cf = Art.crow()))[f]));
      const at = (() => { for (let t = 0; t < 40; t++) { const a = rand() * 6.283, d = 17 + rand() * 9, x = Math.cos(a) * d, z = Math.sin(a) * d; if (ground(x, z) > 0.8) return [x, z]; } return [-18, -12]; })();
      const birds = [];
      for (let k = 0; k < (living.crow === "raven" ? 2 : 4); k++) {
        const s = new THREE.Sprite(feathers[2]); s.center.set(0.5, 0); sc.add(s); shadowOf(s);
        birds.push(s); s.userData.off = [(rand() - 0.5) * 5, (rand() - 0.5) * 5];
      }
      crows = { sky: false, birds, at, to: at, up: false, s: 0, dur: 1, wings: feathers, size: [0.8, 0.53], caws: true, due: 8 + rand() * 20 };
      flocks.push(crows);
    }
    // A golden orb web, hung between two stems a little way from the fire.
    let web = null;
    if (living.web) {
      for (let t = 0; t < 40 && !web; t++) {
        const a = rand() * 6.283, d = 12 + rand() * 9, x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (ground(x, z) > 0.8 && Math.hypot(x + 7.5, z - 6) > 5) web = [x, z];
      }
      if (web) {
        const s = new THREE.Sprite(card("web", Art.web)); s.center.set(0.5, 0); s.scale.set(1.5, 1.5, 1);
        s.position.set(web[0], ground(web[0], web[1]) - 0.02, web[1]); sc.add(s);
      }
    }
    // A fin, a little way off a southern beach.
    let shark = null;
    if (living.shark && spot.shape === "shore" && spot.sea) {
      const mats = Art.fin(), s = new THREE.Sprite(card("finright", () => mats.right[0]));
      s.center.set(0.5, 0); s.scale.set(3, 1, 1); sc.add(s);
      shark = { sprite: s, right: s.material, left: card("finleft", () => mats.left[0]), x: dx * 122, z: dz * 122, phase: rand() * 6.283 };
    }
    // A grass fire away from the camp, with kites over it.
    let blaze = null;
    if (living.fire) {
      let at = null;
      for (let t = 0; t < 60 && !at; t++) {
        const a = rand() * 6.283, d = 150 + rand() * 80, x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (ground(x, z) > 1 && Math.abs(x) < HALF - 120 && Math.abs(z) < HALF - 120) at = [x, z];
      }
      if (at) {
        const wa = spot.weather.toward, along = [-Math.sin(wa), Math.cos(wa)], down = [Math.cos(wa), Math.sin(wa)];
        const fires = [], smokes = [], kites = [];
        const flame = (x, z, tall) => {
          const f = new THREE.Sprite(flames[0]); f.center.set(0.5, 0); f.scale.set(tall * 0.8, tall, 1);
          f.position.set(x, ground(x, z) - 0.05, z); sc.add(f); fires.push(f); return f;
        };
        for (let k = 0; k < 11; k++) {
          const u = (k - 5) * 5.5 + (rand() - 0.5) * 3, v = Math.sin(k * 1.3) * 4;
          flame(at[0] + along[0] * u + down[0] * v, at[1] + along[1] * u + down[1] * v, 1.6 + rand() * 1.6);
        }
        for (let k = 0; k < 5; k++) {                     // where it has already been
          const u = (k - 2) * 13, v = -14 - (k % 2) * 9;
          const m = flat("burnt", Art.burnt, at[0] + along[0] * u + down[0] * v, at[1] + along[1] * u + down[1] * v, 26);
          m.rotation.y = k * 1.1;
        }
        for (let p = 0; p < 9; p++) {
          const m = new THREE.Sprite(card("smoke", Art.smoke, { alphaTest: 0.02, transparent: true, opacity: 0, fog: false, depthWrite: false }));
          m.userData.t = p / 9; m.userData.u = (rand() - 0.5) * 50; sc.add(m); smokes.push(m);
        }
        const wing = card("kite", Art.kite);
        for (let k = 0; k < 6; k++) {
          const m = new THREE.Sprite(wing); m.scale.set(3.4, 1.55, 1); sc.add(m);
          kites.push({ sprite: m, r: 14 + rand() * 34, high: 11 + rand() * 26, a: rand() * 6.283, w: (0.22 + rand() * 0.2) * (k % 2 ? 1 : -1) });
        }
        const ember = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xffa030, fog: false }));
        ember.scale.set(0.4, 0.4, 1); ember.visible = false; sc.add(ember);
        blaze = { at, along, down, fires, smokes, kites, ember, flame, spots: 0,
          carry: { phase: "wait", t: 14 + rand() * 12, kite: null, from: null, to: null, s: 0 } };
      }
    }
    campOnly.push(flat("ochre", Art.ochre, 1.5, -4.5, 1.5));
    // What the camp leaves. The longer the band has lived here, the more
    // lies on the ground: chips of stone, burnt bone, shell, cold hearths.
    const lived = spot.hands ? spot.hands.seasons : 0;
    if (lived >= 2) flat("flakes", Art.flakes, 3.6, -2.2, 2.2);
    if (lived >= 4) flat("bones", Art.bones, -1.9, 2.7, 1.9);
    if (lived >= 8) {
      flat("flakes", Art.flakes, -5.2, -1.4, 2.6).rotation.y = 2;
      if (spot.foods.has("mussels") || spot.foods.has("shore")) flat("shells", Art.shells, 6.4, -0.6, 2.2);
    }
    if (lived >= 16) flat("coldash", Art.coldash, 4.6, 5.6, 2.4);
    for (let g = 0; g < (spot.hands ? spot.hands.old || 0 : 0); g++) flat("coldash", Art.coldash, -6 + g * 2.6, -6.5 - g, 2.6);
    // Tracks: a line of footprints a little way from the fire, leading
    // toward each herd a spear can take. Reading them is the game's own.
    const trails = [];
    const lay = (tr, tx, tz, count) => {
      for (let k = 0; k < count && tr.prints.length < 110; k++) {
        const ex = tx - tr.x, ez = tz - tr.z, d = Math.hypot(ex, ez);
        if (d < 25) break;                       // it stops short of the animals
        const ux = ex / d, uz = ez / d, side = tr.kind === "emu" ? (tr.n % 2 ? 0.16 : -0.16) : Math.sin(tr.n * 0.9) * 0.5;
        const px = tr.x - uz * side, pz = tr.z + ux * side;
        if (Math.abs(px) < HALF - 20 && Math.abs(pz) < HALF - 20 && ground(px, pz) > 0.15) {
          flat(tr.key, tr.make, px, pz, tr.size).rotation.y = Math.atan2(-ux, -uz);
          tr.prints.push([px, pz]);
        }
        tr.x += ux * tr.stride; tr.z += uz * tr.stride; tr.n++;
      }
    };
    const trail = (kind, key, make, size, stride, count) => {
      const lead = beasts.find((b) => b.kind === kind);
      if (!lead) return;
      const way = Math.atan2(lead.home[1], lead.home[0]);
      for (let t = 0; t < 9; t++) {              // a dry place to begin, 30 metres or so from the fire
        const a = way + (t % 2 ? 1 : -1) * Math.ceil(t / 2) * 0.35, d = 30 + t * 2, x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (ground(x, z) <= 0.3) continue;
        const tr = { kind, key, make, size, stride, prints: [], n: 0, x, z, read: false };
        lay(tr, lead.home[0], lead.home[1], count);
        if (tr.prints.length > 3) trails.push(tr);
        return;
      }
    };
    if (!spot.bare) { trail("kangaroo", "ktrack", Art.ktrack, 1, 2, 12); trail("emu", "etrack", Art.etrack, 0.6, 1.05, 18); }
    const COMPASS = ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"];
    const readTrail = (tr) => {
      const name = tr.kind === "kangaroo" ? "kangaroos" : "emus", live = beasts.filter((b) => b.kind === tr.kind && !b.dead);
      tr.read = true;
      if (!live.length) return "These are the tracks of the " + name + " that were here. ";
      if (on && on.read) on.read(tr.kind);
      let cx = 0, cz = 0;
      for (const b of live) { cx += b.x / live.length; cz += b.z / live.length; }
      lay(tr, cx, cz, 45);                       // the trail is marked on toward them
      const ex = cx - me.x, ez = cz - me.z, d = Math.hypot(ex, ez) || 1;
      let s = "You read the trail. The " + name + " went " + COMPASS[(Math.round(Math.atan2(ez, ex) / (Math.PI / 4)) + 8) % 8] + ". ";
      s += d < 120 ? "The edges of the prints are sharp, so they are close: within " + Math.ceil(d / 20) * 20 + " paces. "
        : d < 260 ? "The prints are fresh. They are some " + Math.round(d / 50) * 50 + " paces on. " : "The prints have begun to crumble. They are a long way on. ";
      const scent = (ex * Math.cos(weather.toward) + ez * Math.sin(weather.toward)) / d;
      if (weather.wind * 1.5 > 0.25) s += scent > 0.35 ? "The wind is at your back and will carry your scent to them. Come round. "
        : scent < -0.35 ? "The wind is in your face, which is in your favour. " : "The wind is across the trail. ";
      return s;
    };
    // The band's hands, on a slab of rock by the camp.
    if (spot.hands && !spot.bare) {
      const slab = new THREE.Sprite(card("hands" + spot.hands.people + "-" + (spot.seed % 97) + "-" + (spot.hands.old || 0), () => Art.handrock(spot.hands.people, spot.seed % 97, spot.hands.old || 0)));
      slab.center.set(0.5, 0); slab.scale.set(3.6, 2.4, 1);
      slab.position.set(-7.5, ground(-7.5, 6) - 0.1, 6); sc.add(slab); shadowOf(slab);
      lit.push([slab.material, 0.55]);
    }
    // A likeness of the ancient picture that is shown at this place.
    let pictured = null, wall2 = null;
    if (spot.art) {
      const bare = !spot.artMade, key = "art-" + spot.art.pic + (bare ? "-bare" : ""), make = () => Art.rockart(spot.art.pic, bare);
      const spots = [[11, -9], [-11, -9], [9, 11], [-12, 10]].sort((p, q) => ground(q[0], q[1]) - ground(p[0], p[1]));
      pictured = spots[0];
      if (spot.art.extra) {                       // a second, wider wall: the X-ray paintings
        wall2 = [spots[1][0] * 1.5, spots[1][1] * 1.5];
        const wide = new THREE.Sprite(card("art-" + spot.art.extra.key + (spot.art2Made ? "" : "-bare"), () => Art.xraywall(!spot.art2Made)));
        wide.center.set(0.5, 0); wide.scale.set(9.5, 3.8, 1);
        wide.position.set(wall2[0], ground(wall2[0], wall2[1]) - 0.1, wall2[1]); sc.add(wide); shadowOf(wide);
        lit.push([wide.material, 0.25]);
      }
      if (spot.art.pic === "elvina") flat(key, make, pictured[0], pictured[1], 7);
      else {
        const wall = new THREE.Sprite(card(key, make));
        wall.center.set(0.5, 0); wall.scale.set(5.1, 3.4, 1);
        wall.position.set(pictured[0], ground(pictured[0], pictured[1]) - 0.1, pictured[1]); sc.add(wall); shadowOf(wall);
        lit.push([wall.material, 0.3]);
      }
    }
    // The great landforms, made: a solid form for each that has its
    // heights, and the flat likeness for Karlu Karlu.
    for (const f of forms) {
      if (f.shape) { f.mesh = solid(f.shape, f.site.form === "kosciuszko" && spot.snow); sc.add(f.mesh); }
      else { f.card = new THREE.Sprite(card("form-" + f.site.form, Art.landform, { transparent: true })); f.card.center.set(0.5, 0); sc.add(f.card); }
    }
    // The band's spears, stood by the fire.
    const rack = new THREE.Sprite(card("spears", Art.spears));
    rack.center.set(0.5, 0); rack.scale.set(0.95, 2.2, 1);
    rack.position.set(-3.2, ground(-3.2, -3.4) - 0.05, -3.4); sc.add(rack); shadowOf(rack); campOnly.push(rack);
    lit.push([rack.material, 0.8]);
    const kit = spot.kit, kitAtCamp = {};
    if (kit.has("thrower")) {
      const t = new THREE.Sprite(card("thrower", Art.thrower));
      t.center.set(0.5, 0); t.scale.set(0.24, 0.9, 1); t.position.set(-2.55, ground(-2.55, -3.4) - 0.03, -3.4); sc.add(t); lit.push([t.material, 0.8]);
    }
    const put = (key, make, x, z, s) => { if (kit.has(key)) { flat(key, make, x, z, s); kitAtCamp[key] = [x, z, 2.2]; } };
    put("boomerang", Art.boomerang, -4.7, -2.3, 1.2);
    put("axe", Art.axe, 2.7, -5.9, 1.1);
    put("grindstone", Art.grindstone, -3.1, 4.5, 1.4);
    put("didj", Art.didj, 5.9, -3.9, 2.1);
    if (kit.has("dugout") && edge) {             // drawn up on the beach
      for (let t = 0; t < 80 && !kitAtCamp.dugout; t++) {
        const x = edge[0] + (rand() - 0.5) * 40, z = edge[1] + (rand() - 0.5) * 40, h = ground(x, z);
        if (h < 0.3 || h > 0.9 || Math.hypot(x, z) < 12) continue;
        const d = new THREE.Sprite(card("dugout", Art.dugout));
        d.center.set(0.5, 0); d.scale.set(5.6, 1.03, 1); d.position.set(x, h - 0.08, z); sc.add(d); shadowOf(d);
        kitAtCamp.dugout = [x, z, 6];
      }
    }
    // Fish in the shallows of fresh water. Each is a dark shape under the surface.
    const fish = [];
    if (edge && !spot.sea && spot.foods.has("fish")) {
      const mat = new THREE.MeshBasicMaterial({ map: texture("fish", Art.fish), transparent: true, opacity: 0.72, alphaTest: 0.3, depthWrite: false });
      tinted.push(mat);
      for (let t = 0; t < 400 && fish.length < 7; t++) {
        const x = edge[0] + (rand() - 0.5) * 70, z = edge[1] + (rand() - 0.5) * 70, h = ground(x, z);
        if (h > -0.14 || h < -0.5 || Math.abs(x) > HALF - 30 || Math.abs(z) > HALF - 30) continue;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 1.15).rotateX(-Math.PI / 2), mat);
        m.renderOrder = 2; m.position.set(x, 0.05, z); sc.add(m);
        fish.push({ kind: "fish", sprite: m, x, z, heading: rand() * 6.283, t: rand() * 3, dart: 0, dead: false });
      }
    }
    // Mussels at the edge of fresh water, and in winter an emu's nest out on dry ground.
    let mussels = null, nest = null;
    if (edge && !spot.sea && spot.foods.has("mussels")) {
      for (let t = 0; t < 60 && !mussels; t++) {
        const x = edge[0] + (rand() - 0.5) * 30, z = edge[1] + (rand() - 0.5) * 30, h = ground(x, z);
        if (h > 0.03 && h < 0.22) mussels = [x, z];
      }
      if (mussels) flat("mussels", Art.mussels, mussels[0], mussels[1], 2.6);
    }
    if (south && spot.foods.has("eggs")) {
      for (let t = 0; t < 40 && !nest; t++) {
        const a = rand() * 6.283, d = 55 + rand() * 70, x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (ground(x, z) > 0.9) nest = [x, z];
      }
      if (nest) {
        const n = new THREE.Sprite(card("nest", Art.nest));
        n.center.set(0.5, 0); n.scale.set(1.5, 0.75, 1); n.position.set(nest[0], ground(nest[0], nest[1]) - 0.05, nest[1]); sc.add(n);
      }
    }
    // In the reference view a picture is on its rock before its year, and its note says so.
    const early = (note, p) => (spot.ahead && !artMade(p, spot.year) ? Object.assign({}, note, { text: note.text + " The reference view shows it in every year, and this year is before its own." }) : note);
    const notes = [], site = spot.site, told = (site ? site.notes : []).concat(GENERAL, pictured ? [early(artNote(spot.art, spot.ahead ? undefined : spot.year), spot.art)] : [], wall2 ? [early(extraNote(spot.art, spot.ahead ? undefined : spot.year), spot.art.extra)] : []);
    if (site && (site.big || []).includes("zygomaturus") && about("zygomaturus", spot.year, spot.seed, true)) {
      herd("zygomaturus", Art.zygomaturus, 2, [3.1, 1.9], [70 * dx - 150 * dz, 70 * dz + 150 * dx], { shy: 0, walk: 0.55, run: 0.55, wade: -0.5 });
    }
    if (told.some((note) => note.at === "shells")) campOnly.push(flat("shells", Art.shells, 5, 3, 2.4));
    if (spot.bare) {
      for (const o of campOnly) o.visible = false;
      glow.intensity = 0;
    }
    if (spot.now) {
      // One note where the fire was: what has changed here, by the game's own sums.
      notes.push({ seen: false, at: "now", title: spot.now.title, text: spot.now.text, src: spot.now.src, prompt: "this ground today", where: () => [0, 0, 8] });
    }
    let dug = 0;
    for (const note of told) {
      const made = Object.assign({ seen: false, from: note }, note);
      if (spot.bare) {
        // What is recorded of the place stays, set out on the ground; what belongs to the camp does not.
        const ofPlace = !!site && site.notes.includes(note);
        if (!ofPlace && CAMP_NOTES.has(note.at)) continue;
        if (ofPlace) {
          for (const part of ["title", "text", "src"]) if (typeof note[part] === "function") made[part] = note[part](spot);
          const a = 0.9 + dug * 1.3, d = 9 + dug * 2; dug++;
          made.where = () => [Math.cos(a) * d, Math.sin(a) * d, 5];
          notes.push(made);
          continue;
        }
      }
      if (note.at === "hands" && !spot.hands) continue;
      if (note.at === "leavings" && lived < 2) continue;
      if (note.at in KIT && !kitAtCamp[note.at]) continue;
      if (note.at === "fishing" && !fish.length) continue;
      if ((note.at === "mussels" && !mussels) || (note.at === "nest" && !nest)) continue;
      if ((note.at === "crow" && !crows) || (note.at === "web" && !web) || (note.at === "shark" && !shark) || (note.at === "grassfire" && !blaze)) continue;
      for (const part of ["title", "text", "src"]) if (typeof note[part] === "function") made[part] = note[part](spot);
      if (note.at === "fire") made.where = () => [0, 0, 7];
      else if (note.at === "teller") made.where = () => [teller[0], teller[1], 2.6];
      else if (note.at === "people") made.where = () => [stander[0], stander[1], 2];
      else if (note.at === "shells") made.where = () => [5, 3, 3.5];
      else if (note.at === "ochre") made.where = () => [1.5, -4.5, 2.2];
      else if (note.at === "hands") made.where = () => [-7.5, 6, 5.5];
      else if (note.at === "spears") made.where = () => [-3.2, -3.4, 2.4];
      else if (note.at === "leavings") made.where = () => [3.6, -2.2, 2.2];
      else if (note.at in KIT) made.where = () => kitAtCamp[note.at];
      else if (note.at === "fishing") made.where = () => {      // the nearest fish still in the water
        let best = fish[0], least = 1e9;
        for (const f of fish) { const d = Math.hypot(f.x - me.x, f.z - me.z); if (!f.dead && d < least) { least = d; best = f; } }
        return [best.x, best.z, 7];
      };
      else if (note.at === "ktracks" || note.at === "etracks") {
        const tr = trails.find((t) => t.kind === (note.at === "ktracks" ? "kangaroo" : "emu"));
        if (!tr) continue;
        made.where = () => {                     // the nearest print of the trail
          let best = tr.prints[0], least = 1e9;
          for (const p of tr.prints) { const d = Math.hypot(p[0] - me.x, p[1] - me.z); if (d < least) { least = d; best = p; } }
          return [best[0], best[1], 5];
        };
        made.read = () => readTrail(tr);
      }
      else if (note.at === "rockart") made.where = () => [pictured[0], pictured[1], 8];
      else if (note.at === "rockart2") made.where = () => [wall2[0], wall2[1], 10];
      else if (note.at === "mussels") { made.where = () => [mussels[0], mussels[1], 4]; made.gather = "mussels"; }
      else if (note.at === "nest") { made.where = () => [nest[0], nest[1], 4]; made.gather = "emu eggs"; }
      else if (note.at === "crow") made.where = () => [crows.birds[0].position.x, crows.birds[0].position.z, 26];
      else if (note.at === "web") made.where = () => [web[0], web[1], 6];
      else if (note.at === "shark") made.where = () => [shark.sprite.visible ? shark.sprite.position.x : 9999, shark.sprite.position.z, 120];
      else if (note.at === "grassfire") made.where = () => [blaze.at[0], blaze.at[1], 80];
      else if (note.at === "othersmoke") { if (!spot.other) continue; made.where = () => [spot.other.toward[0] * 60, spot.other.toward[1] * 60, 45]; }
      else if (note.at === "burnt") { if (!spot.burnt) continue; made.where = () => [22, 16, 16]; }
      else if (note.at === "cold") { if (!spot.cool) continue; made.near = (x, z) => Math.hypot(x, z) > 30; }
      else if (note.at === "children") {
        if (!children.kids.length) continue;
        made.where = () => { const c = children.kids.reduce((a, b) => (Math.hypot(b.x - me.x, b.z - me.z) < Math.hypot(a.x - me.x, a.z - me.z) ? b : a)); return [c.x, c.z, 6]; };
      }
      else if (note.at === "dingo") { const b = beasts.find((c) => c.kind === "campdingo"); if (!b) continue; made.where = () => [b.x, b.z, 12]; }
      else if (note.at === "sky") made.near = () => eye.up;
      else if (note.at === "shore") made.near = (x, z) => { const h = ground(x, z); return h < 0.25 && Math.hypot(x, z) < 200; };
      else if (note.at === "dune") made.near = (x, z) => ground(x, z) > base + 15;
      else {
        const b = beasts.find((c) => c.kind === note.at);
        if (!b) continue;
        made.where = () => [b.x, b.z, 30];
      }
      notes.push(made);
    }

    // The sky and what is in it are drawn first, on their own, when a landform is in sight.
    sc.traverse((o) => { if (o.renderOrder < 0 || o === disc) o.layers.set(1); });
    return { scene: sc, spot, ground, base, settle, around, forms, water, wash, sun, air, disc, stars, milky, bright, heavens, horizon, pole, eye, eagle, tinted, fire, flames, glow, puffs, beasts, children, notes,
      weather, dome, clouds, rain, moon, lit, casters, column, flocks, drink, dry, wings, shark, blaze, farSmoke, trails, fish,
      frostMat: spot.frost ? earthMesh.material : null,
      hunt: { spears: 3, shots: [], taken: [], said: "", until: 0 },
      time: 0.68, clock: 0, gust: 0, dusk: false, startled: -9, wet: 99, heard: 0, strides: 0, said: 0 };
  }

  // The sky at a time of day: 0.25 is sunrise, 0.5 noon, 0.75 sunset.
  const across = (ang) => new THREE.Vector3(Math.cos(ang), Math.sin(ang) * 0.85, -Math.sin(ang) * 0.5).normalize();
  const mixed = (p, q, t) => p.map((v, k) => lerp(v, q[k], clamp(t, 0, 1)));
  function sky(w) {
    const a = (w.time - 0.25) * Math.PI * 2, wx = w.weather, turn = w.spot.moon * Math.PI * 2;
    const dir = across(a), y = dir.y, md = across(a - turn), full = (1 - Math.cos(turn)) / 2;
    const over = smooth((wx.cloud - 0.4) / 0.5);                    // how overcast it is
    const moonlight = full * smooth(md.y / 0.15) * clamp(-y * 8, 0, 1) * (1 - over * 0.8);
    const pick = (night, dusk, day) => (y > 0 ? mixed(dusk, day, y / 0.28) : mixed(night, dusk, (y + 0.22) / 0.22));
    const bright = clamp(y * 4 + 0.35, 0, 1);                       // how much daylight there is at all
    const grey = mixed([16, 19, 28], [152, 158, 166], bright);
    let zen = pick([6, 9, 24], [70, 94, 150], [82, 146, 214]);
    let hor = pick([14, 19, 40], [242, 158, 98], [172, 209, 236]);
    let light = pick([0.2, 0.25, 0.42], [1, 0.76, 0.58], [1, 1, 1]);
    let puff = pick([26, 30, 46], [255, 178, 130], [250, 250, 250]), under = pick([14, 16, 28], [150, 108, 122], [172, 182, 196]);
    zen = mixed(zen, grey.map((v) => v * 0.8), over * 0.92); hor = mixed(hor, grey, over * 0.8);
    puff = mixed(puff, grey.map((v) => v * 1.08), over * 0.75); under = mixed(under, grey.map((v) => v * 0.66), over * 0.85);
    if (y > 0) light = mixed(light, [0.8, 0.82, 0.86], over * 0.7);
    if (wx.kind === "dust") {
      const dust = mixed([20, 16, 14], [208, 166, 118], bright);
      zen = mixed(zen, dust, 0.6); hor = mixed(hor, dust, 0.92); light = mixed(light, [1, 0.86, 0.68], 0.5 * bright);
    }
    const lift = [12, 16, 30].map((v) => v * moonlight);
    zen = zen.map((v, k) => v + lift[k] * 0.6); hor = hor.map((v, k) => v + lift[k]); puff = puff.map((v, k) => v + lift[k] * 2.5);
    const sk = colour(hor[0], hor[1], hor[2]);
    w.scene.background.copy(sk); w.scene.fog.color.copy(sk);
    w.scene.fog.near = wx.kind === "rain" ? 25 : wx.kind === "dust" ? 12 : 70;
    w.scene.fog.far = wx.kind === "rain" ? 330 : wx.kind === "dust" ? 210 : 560;
    const sky = w.dome.material.uniforms;
    sky.zenith.value.copy(colour(zen[0], zen[1], zen[2])); sky.horizon.value.copy(sk);
    sky.glow.value.copy(colour(255, 122, 58)); sky.sunDir.value.copy(dir);
    sky.glowK.value = (y > 0 ? 1 - clamp(y / 0.28, 0, 1) : clamp((y + 0.22) / 0.22, 0, 1)) * (1 - over) * (wx.kind === "dust" ? 0.5 : 1);
    w.dome.position.copy(camera.position);
    const cl = w.clouds.material.uniforms;
    cl.tint.value.copy(colour(puff[0], puff[1], puff[2])); cl.shade.value.copy(colour(under[0], under[1], under[2]));
    w.clouds.position.set(camera.position.x, w.base + 320, camera.position.z);

    // One light for the sun by day and the moon by night. Its shadows follow you.
    const from = y > 0 ? dir : md, ld = new THREE.Vector3(from.x, Math.max(from.y, 0.12), from.z).normalize();
    w.sun.target.position.set(Math.round(me.x / 2) * 2, w.base, Math.round(me.z / 2) * 2);
    w.sun.position.copy(w.sun.target.position).addScaledVector(ld, 420);
    w.sun.target.updateMatrixWorld();
    if (y > 0) {
      w.sun.intensity = 1.35 / Math.max(y, 0.3) * smooth(y / 0.12) * (1 - over * 0.6) * (wx.kind === "dust" ? 0.7 : 1);   // flat ground stays evenly lit while the sun is up
      w.sun.color.setRGB(light[0], light[1], light[2]);
      w.sun.shadow.intensity = smooth(y / 0.05) * (1 - over);
    } else {
      w.sun.intensity = 0.4 * moonlight;
      w.sun.color.setRGB(0.6, 0.72, 1);
      w.sun.shadow.intensity = 0.85;
    }
    const lightness = clamp(y * 3 + 0.4, 0, 1);
    w.air.intensity = (0.5 + 1.4 * lightness) * (1 - over * 0.25) + moonlight * 0.1;
    const blue = clamp(-y * 6, 0, 1);                      // the night is blue, not grey
    w.air.color.setRGB(lerp(1, 0.5, blue), lerp(1, 0.62, blue), 1);
    const dim = (0.3 + 0.7 * lightness) * (1 - over * 0.2) + moonlight * 0.3;
    for (const m of w.tinted) m.color.setRGB(light[0] * dim, light[1] * dim, light[2] * dim);
    const flicker = 0.85 + 0.15 * Math.sin(w.clock * 17) * Math.sin(w.clock * 5.3), warm = w.spot.bare ? 0 : clamp(0.5 - y * 2, 0, 1) * flicker;
    for (const [m, k] of w.lit) { m.color.r += k * warm; m.color.g += 0.5 * k * warm; m.color.b += 0.18 * k * warm; }
    if (w.water) {
      const base = colour(w.wash[0], w.wash[1], w.wash[2]);
      w.water.material.color.setRGB(base.r * light[0] * dim, base.g * light[1] * dim, base.b * light[2] * dim);
    }
    w.disc.position.copy(camera.position).addScaledVector(dir, 1200);
    w.disc.visible = over < 0.8;
    w.moon.position.copy(camera.position).addScaledVector(md, 1200);
    w.moon.visible = md.y > -0.06 && full > 0.03 && over < 0.8;
    w.moon.material.opacity = y > 0.02 ? 0.5 : 1;
    const toSun = dir.clone().sub(md).applyQuaternion(camera.quaternion.clone().invert());
    w.moon.material.rotation = Math.atan2(toSun.y, toSun.x);
    const sm = Sky.matrix(w.spot.lat, w.spot.season, w.time, w.spot.year || 0), eyeAt = camera.position;
    w.heavens.matrix.set(sm[0], sm[1], sm[2], eyeAt.x, sm[3], sm[4], sm[5], eyeAt.y, sm[6], sm[7], sm[8], eyeAt.z, 0, 0, 0, 1);
    w.heavens.matrixWorldNeedsUpdate = true;
    w.horizon.constant = -(eyeAt.y + 26);
    const dark = clamp(-y * 5, 0, 1), seen = dark * (1 - over) * (1 - 0.45 * moonlight);
    w.stars.material.opacity = seen;
    w.milky.material.opacity = seen * 0.7;
    w.bright.material.opacity = seen;
    w.eye.up = dark > 0.6 && over < 0.5 && me.pitch > 0.35;
    w.pole.position.copy(eyeAt); w.pole.material.opacity = w.spot.skyRead ? seen * 0.7 : 0;
    // Which way you face, by the sun or by the stars.
    if (hud.bearing) {
      const facing = camera.getWorldDirection(new THREE.Vector3());
      const way = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"][((Math.round(Math.atan2(facing.x, -facing.z) / (Math.PI / 4)) % 8) + 8) % 8];
      const text = y > -0.08 ? (over < 0.9 ? "By the sun, you face " + way + "." : "The sky is covered. There is nothing to steer by.")
        : seen > 0.25 ? (w.spot.skyRead ? "By the stars, you face " + way + "." : "Look up at the night sky to find south.")
          : "The sky is covered. There is nothing to steer by.";
      if (text !== w.bearing) { w.bearing = text; hud.bearing.textContent = text; }
    }
    if (hud.wait) {
      const text = y > 0 ? "Wait for night" : "Wait for morning";
      if (text !== w.waits) { w.waits = text; hud.wait.textContent = text; }
    }
    if (w.eagle) {
      w.eagle.visible = y > 0.05 && wx.kind !== "rain";
      w.eagle.position.set(60 + Math.cos(w.clock * 0.11) * 130, w.base + 95 + Math.sin(w.clock * 0.05) * 12, Math.sin(w.clock * 0.11) * 130);
    }
    w.glow.intensity = w.spot.bare ? 0 : (18 + 60 * clamp(0.5 - y * 2, 0, 1)) * flicker;
    w.sunY = y;
    w.dusk = (w.time > 0.56 && w.time < 0.8) || (w.time > 0.2 && w.time < 0.32);
    const yaw = Math.atan2(ld.x, ld.z);
    for (const c of w.casters) {
      c.mesh.position.copy(c.sprite.position); c.mesh.rotation.y = yaw; c.mesh.visible = c.sprite.visible;
      c.mesh.scale.set(c.sprite.scale.x, c.sprite.scale.y, 1);
      if (c.mesh.material.map !== c.sprite.material.map) c.mesh.material.map = c.sprite.material.map;
    }
  }

  // Birds: flocks crossing the sky, and the small ones that go up from the ground.
  function birds(w, dt) {
    const y = w.sunY || 0;
    for (const f of w.flocks) {
      if (f.sky) {
        if (!f.going) {
          f.t -= dt * (w.dusk ? 2.5 : 1);
          if (f.t <= 0 && y > 0.03 && w.weather.kind !== "rain") {
            const a = Math.random() * 6.283, side = (Math.random() - 0.5) * 420;
            f.dir = [Math.cos(a), Math.sin(a)];
            f.from = [me.x - f.dir[0] * 720 - f.dir[1] * side, me.z - f.dir[1] * 720 + f.dir[0] * side];
            f.high = w.base + 28 + Math.random() * 45; f.s = 0; f.going = true;
          } else if (f.t <= 0) f.t = 10;
        }
        for (let k = 0; k < f.birds.length; k++) {
          const b = f.birds[k];
          b.visible = f.going;
          if (!f.going) continue;
          const rank = Math.ceil(k / 2), side = k % 2 ? 1 : -1, along = f.s - rank * 3.4, wide = side * rank * 2.8;
          b.position.set(f.from[0] + f.dir[0] * along - f.dir[1] * wide, f.high + Math.sin(w.clock * 1.3 + k) * 0.6, f.from[1] + f.dir[1] * along + f.dir[0] * wide);
          b.material = w.wings[Math.floor(w.clock * 4.5 + k * 0.4) & 1];
        }
        if (f.going) { f.s += 14 * dt; if (f.s > 1440) { f.going = false; f.t = 25 + Math.random() * 70; } }
        continue;
      }
      if (!f.up && y > -0.1 && Math.hypot(f.at[0] - me.x, f.at[1] - me.z) < 15) {
        f.up = true; f.s = 0;
        for (let t = 0; t < 30; t++) {
          f.to = w.dry(8);
          if (Math.hypot(f.to[0] - me.x, f.to[1] - me.z) > 90 && Math.hypot(f.to[0] - f.at[0], f.to[1] - f.at[1]) < 260) break;
        }
        f.dur = Math.max(5, Math.hypot(f.to[0] - f.at[0], f.to[1] - f.at[1]) / 11);
        if (sound) { if (f.caws) sound.caw(0.9); else sound.flutter(); }
      }
      if (f.caws && sound && y > 0 && !f.up) {              // now and then one calls
        f.due -= dt;
        if (f.due <= 0) { f.due = 14 + Math.random() * 40; const far = Math.hypot(f.at[0] - me.x, f.at[1] - me.z); if (far < 160) sound.caw(clamp(1 - far / 180, 0.15, 0.8)); }
      }
      if (f.up) { f.s += dt / f.dur; if (f.s >= 1) { f.up = false; f.at = f.to; f.s = 0; } }
      const s = f.up ? smooth(f.s) : 0, arc = f.up ? Math.sin(Math.PI * f.s) : 0;
      for (let k = 0; k < f.birds.length; k++) {
        const b = f.birds[k], off = b.userData.off, spread = 1 + arc * 1.5;
        const x = lerp(f.at[0], f.to[0], s) + off[0] * spread, z = lerp(f.at[1], f.to[1], s) + off[1] * spread;
        const hop = !f.up && Math.sin(w.clock * 3 + k * 2.1) > 0.96 ? 0.12 : 0;
        b.position.set(x, Math.max(w.ground(x, z), 0) + arc * (9 + k * 1.2) + hop, z);
        const wings = f.wings || w.wings, size = f.size || [0.62, 0.42];
        b.material = f.up ? wings[Math.floor(w.clock * (f.caws ? 7 : 11) + k) & 1] : wings[2];
        b.scale.set(size[0] * (f.up ? 1.45 : 1), size[1] * (f.up ? 1.45 : 1), 1);
        b.visible = y > -0.12;
      }
    }
  }

  function animals(w, dt) {
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    // How close an animal lets you come: nearer if you creep or stand still,
    // nearer again if the wind blows from it to you. The game's own rule.
    const blow = clamp(w.weather.wind * 1.5, 0, 1), wx = Math.cos(w.weather.toward), wz = Math.sin(w.weather.toward);
    const quiet = me.pace < 0.05 ? 0.4 : me.pace < 0.6 ? 0.5 : me.pace > 1.5 ? 1.5 : 1;
    for (const b of w.beasts) {
      if (b.dead) continue;
      const away = Math.hypot(b.x - me.x, b.z - me.z);
      b.t -= dt;
      const thirsty = w.dusk && !!b.drink, goal = thirsty ? b.drink : b.home;
      const scent = away > 0.5 ? ((b.x - me.x) * wx + (b.z - me.z) * wz) / away : 0;
      if (b.shy && (b.spooked || away < b.shy * quiet * (1 + 0.4 * scent * blow))) {
        b.spooked = false;
        const fresh = b.speed !== b.run;
        b.heading = Math.atan2(b.z - me.z, b.x - me.x) + (Math.sin(b.x) * 0.4); b.speed = b.run; b.t = 2.5;
        if (b.swims) {                     // a crocodile goes to the water, wherever you stand
          let low = 1e9;
          for (let k = 0; k < 12; k++) { const h = w.ground(b.x + Math.cos(k * 0.5236) * 14, b.z + Math.sin(k * 0.5236) * 14); if (h < low) { low = h; b.heading = k * 0.5236; } }
          if (w.ground(b.x, b.z) < -1.2) b.speed = 0;
        }
        if (fresh) {                       // one goes, and the rest of its kind go with it
          for (const o of w.beasts) {
            if (o === b || o.kind !== b.kind || !o.shy || o.speed === o.run || Math.hypot(o.x - b.x, o.z - b.z) > 45) continue;
            o.heading = b.heading + (Math.random() - 0.5) * 0.6; o.speed = o.run; o.t = 2 + Math.random();
          }
          if (sound && w.clock - w.startled > 1.5) { w.startled = w.clock; sound.thump(away); }
        }
      } else if (b.t <= 0) {
        b.t = 2 + Math.random() * 5;
        const far = Math.hypot(b.x - goal[0], b.z - goal[1]) > (thirsty ? 6 : b.roam);
        if (!far && (thirsty || Math.random() < 0.45)) b.speed = 0;
        else if (far || Math.random() >= 0.45) {
          b.speed = b.walk * (far && thirsty ? 2.2 : 1);          // it knows where it is going
          b.heading = far ? Math.atan2(goal[1] - b.z, goal[0] - b.x) + (thirsty ? (Math.random() - 0.5) * 0.3 : 0) : Math.random() * 6.283;
        } else b.speed = 0;
      }
      if (b.speed) {
        const nx = b.x + Math.cos(b.heading) * b.speed * dt, nz = b.z + Math.sin(b.heading) * b.speed * dt;
        const deep = w.ground(nx, nz) < b.wade;
        if (deep && thirsty && b.speed !== b.run) { b.speed = 0; b.t = 4 + Math.random() * 7; }      // at the edge: it drinks
        else if (deep || Math.abs(nx) > HALF - 20 || Math.abs(nz) > HALF - 20) { b.heading += Math.PI * (0.7 + Math.random() * 0.6); b.t = Math.max(b.t, 1); }
        else { b.x = nx; b.z = nz; }
        b.f += dt * (b.speed >= b.run && b.run > b.walk ? 7 : 3.5);
      }
      const frame = b.speed ? (Math.floor(b.f) & 1) : 0;
      const side = Math.cos(b.heading) * right.x + Math.sin(b.heading) * right.z >= 0 ? "right" : "left";
      b.sprite.material = b.mats[side][frame];
      const lift = b.hop && b.speed ? Math.abs(Math.sin(b.f * 1.57)) * b.hop * (b.speed >= b.run ? 1.6 : 0.6) : 0;
      b.sprite.position.set(b.x, Math.max(w.ground(b.x, b.z), -b.sink) + lift, b.z);
    }
  }

  // The children, where js/children.js has them.
  function childrenPlay(w, dt) {
    if (!w.children.kids.length) return;
    if (!w.prints) w.prints = w.trails.flatMap((t) => t.prints.map((p) => [p[0], p[1]]));
    Children.play(w.children, dt, w.time, w.prints);
    for (const c of w.children.kids) {
      const sit = c.pose === "sit", high = sit ? c.high * 0.58 : c.high;
      c.sprite.material = c.cards[c.pose];
      c.sprite.scale.set(high * (sit ? 0.9 : 0.35), high, 1);
      c.sprite.position.set(c.x, w.ground(c.x, c.z), c.z);
    }
  }

  // Say one short thing in the middle of the view for a few seconds.
  function say(w, words) { w.hunt.said = words; w.hunt.until = w.clock + 4.5; }

  // The nearest great landform in sight, and which way its foot lies.
  function formWords(w, lead) {
    let best = null;
    for (const f of w.forms) { const d = Math.hypot(f.x - me.x, f.z - me.z); if (d < SEEN_FROM - 15000 && (!best || d < best.d)) best = { f, d }; }
    if (!best) return "";
    const stop = best.f.stop(me.x, me.z), held = best.f.held(me.x, me.z), gap = best.d - stop;
    if (gap < 60) return lead + (held ? "You are as near " + best.f.site.name + " as the walk goes." : "You are at the foot of " + best.f.site.name + ".");
    return lead + (held ? best.f.site.name.charAt(0).toUpperCase() + best.f.site.name.slice(1) : "The foot of " + best.f.site.name) + " is " + whereFrom((best.f.x - me.x) * gap / best.d, (best.f.z - me.z) * gap / best.d).words + ".";
  }

  function tally(w) {
    if (!hud.hunt) return;
    if (w.spot.now) { const a = fromFire(w, true); hud.hunt.textContent = a + formWords(w, a ? " " : ""); return; }
    if (w.spot.away) { const a = fromFire(w, false); hud.hunt.textContent = a + formWords(w, a ? " " : ""); return; }
    const h = w.hunt, n = h.spears;
    hud.hunt.textContent = (n === 1 ? "One spear" : n ? n + " spears" : "No spear") + " in hand."
      + (h.taken.length ? " Brought in: " + h.taken.join(", ") + "." : "")
      + (w.trails.length && !w.trails.some((t) => t.read) ? " Tracks lead off from the fire." : "")
      + fromFire(w, false, " ") + formWords(w, " ");
  }

  // Where the walker is in the country: the fire stands at `home`, and
  // `far` says where the square of ground they stand on lies (js/far.js).
  function whereAmI(w) {
    const f = w.spot.far, u = f.u0 + me.x / (f.k * CELL_M), v = f.v0 + me.z / CELL_M;
    const k = f.F.scale(v), dx = (u - home.u) * k * CELL_M, dz = (v - home.v) * CELL_M;
    return { u, v, cell: f.F.at(u, v), dx, dz, d: Math.hypot(dx, dz) };
  }
  // How far the walker has come from the fire, in words. Nothing is said close by.
  function fromFire(w, today, lead) {
    const at = whereAmI(w);
    if (at.d < 250) return "";
    return (lead || "") + "You are " + whereFrom(at.dx, at.dz).words + " of " + (today ? "where the fire was." : "the fire.");
  }

  // Throw a spear the way you are looking, a little above the line of sight.
  function cast() {
    const w = world;
    if (!active || !w || open) return;
    if (w.spot.now) { say(w, "This is the ground as it is today. No one hunts here."); return; }
    if (w.spot.away) { say(w, "The spears are back at the fire."); return; }
    if (w.hunt.spears < 1) { say(w, "No spear in hand. Walk to one and pick it up."); return; }
    const a = me.pitch + 0.19, cp = Math.cos(a);      // thrown a little high, so the dot is true at a dozen metres
    const dir = new THREE.Vector3(-Math.sin(me.yaw) * cp, Math.sin(a), -Math.cos(me.yaw) * cp);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 2.3, 5), new THREE.MeshBasicMaterial({ color: 0x6b4a2b }));
    w.tinted.push(mesh.material);
    const p = camera.position.clone().addScaledVector(dir, 0.9); p.y -= 0.2;
    w.scene.add(mesh);
    // A child under twelve does not throw as far.
    const arm = w.spot.years >= 0 && w.spot.years < 12 ? 0.7 + Math.max(0, w.spot.years - 5) * 0.04 : 1;
    w.hunt.shots.push({ mesh, p, v: dir.multiplyScalar((w.spot.kit.has("thrower") ? THROW * THROWER : THROW) * arm), flying: true, kill: null });
    w.hunt.spears -= 1; tally(w);
  }

  // Fish idle in the shallows, and dart from a heavy step or a spear.
  function fishSwim(w, dt) {
    for (const f of w.fish) {
      if (f.dead) continue;
      const away = Math.hypot(f.x - me.x, f.z - me.z);
      if (f.dart <= 0 && away < 5 && me.pace > 0.6) { f.dart = 1.3; f.heading = Math.atan2(f.z - me.z, f.x - me.x); }
      f.t -= dt; f.dart = Math.max(0, f.dart - dt);
      if (f.t < 0) { f.t = 1.5 + Math.random() * 3; f.heading += (Math.random() - 0.5) * 1.6; }
      const v = f.dart > 0 ? 3.2 : 0.22, nx = f.x + Math.cos(f.heading) * v * dt, nz = f.z + Math.sin(f.heading) * v * dt, h = w.ground(nx, nz);
      if (h < -0.12 && h > -0.55) { f.x = nx; f.z = nz; } else f.heading += 2.4 + Math.random();   // it keeps to the shallows
      f.sprite.position.set(f.x, w.water ? w.water.position.y + 0.05 : 0.05, f.z);
      f.sprite.rotation.y = Math.atan2(-Math.cos(f.heading), -Math.sin(f.heading));
    }
  }

  const UP = new THREE.Vector3(0, 1, 0);
  function spearsFly(w, dt) {
    const h = w.hunt;
    for (let k = h.shots.length - 1; k >= 0; k--) {
      const s = h.shots[k];
      if (s.flying) {
        s.v.y -= 9.8 * dt; s.p.addScaledVector(s.v, dt);
        const floor = w.ground(s.p.x, s.p.z);
        for (const b of w.beasts) {
          if (b.dead || !(GAME[b.kind] || TOO_BIG.has(b.kind))) continue;
          const base = w.ground(b.x, b.z), wide = Math.max(0.5, b.sprite.scale.x * 0.4);
          if (Math.hypot(b.x - s.p.x, b.z - s.p.z) > wide || s.p.y < base + 0.1 || s.p.y > base + b.sprite.scale.y * 0.95) continue;
          if (GAME[b.kind]) {                    // it is down where it stood
            b.dead = true; b.speed = 0; s.kill = b; s.flying = false;
            const m = b.sprite.material.clone(); m.rotation = Math.PI / 2; w.tinted.push(m);
            b.sprite.material = m; b.sprite.position.y = base + b.sprite.scale.x * 0.3;
            s.p.set(b.x, base + 1.1, b.z); s.v.set(0.25, -1, 0.1);
            say(w, "The spear strikes, and " + GAME[b.kind].replace(/^an? /, "the ") + " is down. Walk to it.");
          } else {                               // too big for one spear
            s.v.set(-s.v.x * 0.12, 1.5, -s.v.z * 0.12);
            say(w, "The spear glances off. An animal this size will not fall to one spear.");
          }
          for (const o of w.beasts) if (!o.dead && o.shy && Math.hypot(o.x - b.x, o.z - b.z) < 60) o.spooked = true;
          if (sound) sound.thump(Math.hypot(b.x - me.x, b.z - me.z));
          break;
        }
        if (s.flying && floor < 0 && s.p.y <= 0.08 && w.fish.length) {      // into the water: is there a fish under it?
          const f = w.fish.find((q) => !q.dead && Math.hypot(q.x - s.p.x, q.z - s.p.z) < 0.8);
          if (f) {
            f.dead = true; s.kill = f; s.flying = false;
            s.p.set(f.x, 0.5, f.z); s.v.set(0.2, -1, 0.1);
            say(w, "The spear takes a fish. Wade in for it.");
            if (sound) sound.thump(Math.hypot(f.x - me.x, f.z - me.z));
          }
          for (const q of w.fish) if (!q.dead && Math.hypot(q.x - s.p.x, q.z - s.p.z) < 5) q.dart = 1.3;
        }
        if (s.flying && s.p.y <= floor) {
          s.flying = false; s.p.y = floor + 0.55;
          for (const o of w.beasts) if (!o.dead && o.shy && Math.hypot(o.x - s.p.x, o.z - s.p.z) < 14) o.spooked = true;
          if (floor < -1.1) {                    // out of reach, in deep water
            w.scene.remove(s.mesh); s.mesh.geometry.dispose(); s.mesh.material.dispose(); h.shots.splice(k, 1);
            say(w, "The spear is lost in deep water."); tally(w);
            continue;
          }
        }
        s.mesh.position.copy(s.p);
        if (s.v.lengthSq() > 0.0001) s.mesh.quaternion.setFromUnitVectors(UP, s.v.clone().normalize());
      } else if (Math.hypot(s.p.x - me.x, s.p.z - me.z) < 2.4) {      // walk up to it and it is in your hand again
        w.scene.remove(s.mesh); s.mesh.geometry.dispose(); s.mesh.material.dispose(); h.shots.splice(k, 1);
        h.spears += 1;
        if (s.kill) {
          s.kill.sprite.visible = false;
          const c = w.casters.find((q) => q.sprite === s.kill.sprite); if (c) c.mesh.visible = false;
          h.taken.push(GAME[s.kill.kind]);
          if (on) on.take(1);
          say(w, "You take up the spear and carry " + GAME[s.kill.kind].replace(/^an? /, "the ") + " back for the camp.");
        } else say(w, "You pick up the spear.");
        tally(w);
      }
    }
    if (hud.told) {
      const show = w.clock < h.until && !open;
      hud.told.hidden = !show;
      if (show) hud.told.textContent = h.said;
    }
  }

  // The grass fire: its flames and smoke, the kites over it, and now and
  // then a kite that takes a burning stick to grass the fire has not reached.
  function grassfire(w, dt, blow, wdx, wdz) {
    const z = w.blaze, day = (w.sunY || 0) > 0.02, c = z.carry;
    z.fires.forEach((f, k) => { f.material = w.flames[(Math.floor(w.clock * 9) + k) % 3]; });
    for (const p of z.smokes) {
      p.userData.t = (p.userData.t + dt / 26) % 1;
      const t = p.userData.t, lean = t * (14 + blow * 70), u = p.userData.u;
      p.position.set(z.at[0] + z.along[0] * u + wdx * lean, w.ground(z.at[0], z.at[1]) + 3 + t * 60, z.at[1] + z.along[1] * u + wdz * lean);
      p.scale.setScalar(5 + t * 22); p.material.opacity = 0.42 * (1 - t) * smooth(t * 8);
    }
    const floor = w.ground(z.at[0], z.at[1]);
    for (const k of z.kites) {
      k.a += k.w * dt;
      k.sprite.visible = day;
      if (k === c.kite) continue;
      k.sprite.position.set(z.at[0] + Math.cos(k.a) * k.r, floor + k.high + Math.sin(k.a * 2.3) * 2, z.at[1] + Math.sin(k.a) * k.r);
    }
    if (!day) { z.ember.visible = false; if (c.kite) { c.kite = null; c.phase = "wait"; c.t = 20; } return; }
    if (c.phase === "wait") {
      c.t -= dt;
      if (c.t > 0 || z.spots >= 5) return;
      c.kite = z.kites[Math.floor(Math.random() * z.kites.length)];
      const f = z.fires[Math.floor(Math.random() * 11)];
      c.from = c.kite.sprite.position.clone(); c.to = new THREE.Vector3(f.position.x, f.position.y + 1.2, f.position.z);
      c.phase = "stoop"; c.s = 0; c.dur = 3;
      return;
    }
    c.s += dt / c.dur;
    const s = smooth(clamp(c.s, 0, 1)), at = c.kite.sprite.position;
    if (c.phase !== "fall") at.lerpVectors(c.from, c.to, s);
    if (c.phase === "carry") { at.y += Math.sin(Math.PI * s) * 9; z.ember.position.set(at.x, at.y - 0.7, at.z); }
    if (c.phase === "fall") z.ember.position.y -= 9 * dt;
    if (c.s < 1) return;
    if (c.phase === "stoop") {                    // it has the stick: now to unburnt grass, ahead of the fire
      let to = null;
      for (let t = 0; t < 30 && !to; t++) {
        const u = (Math.random() - 0.5) * 70, v = 28 + Math.random() * 40, x = z.at[0] + z.along[0] * u + z.down[0] * v, zz = z.at[1] + z.along[1] * u + z.down[1] * v;
        if (w.ground(x, zz) > 0.8 && Math.abs(x) < HALF - 30 && Math.abs(zz) < HALF - 30) to = [x, zz];
      }
      if (!to) { c.phase = "back"; c.from = at.clone(); c.to = new THREE.Vector3(z.at[0] + Math.cos(c.kite.a) * c.kite.r, floor + c.kite.high, z.at[1] + Math.sin(c.kite.a) * c.kite.r); c.s = 0; return; }
      c.from = at.clone(); c.to = new THREE.Vector3(to[0], w.ground(to[0], to[1]) + 7, to[1]);
      c.phase = "carry"; c.s = 0; c.dur = 5.5; z.ember.visible = true;
    } else if (c.phase === "carry") {
      c.drop = [at.x, at.z]; c.phase = "fall"; c.s = 0; c.dur = 0.85;
    } else if (c.phase === "fall") {
      z.ember.visible = false; z.spots++;
      for (let k = 0; k < 2; k++) z.flame(c.drop[0] + (Math.random() - 0.5) * 2.5, c.drop[1] + (Math.random() - 0.5) * 2.5, 0.9 + Math.random() * 0.8);
      c.from = at.clone(); c.to = new THREE.Vector3(z.at[0] + Math.cos(c.kite.a) * c.kite.r, floor + c.kite.high, z.at[1] + Math.sin(c.kite.a) * c.kite.r);
      c.phase = "back"; c.s = 0; c.dur = 4;
    } else { c.kite = null; c.phase = "wait"; c.t = 22 + Math.random() * 30; }
  }

  // What can be heard from where you stand.
  function hear(w, dt) {
    w.heard -= dt;
    if (w.heard <= 0) {                  // how far off the nearest water is, now and then
      w.heard = 0.3; w.wet = 99;
      if (w.water && w.ground(me.x, me.z) < 0.1) w.wet = 0;
      else if (w.water) {
        for (const r of [5, 12, 24, 45, 75]) {
          for (let k = 0; k < 10 && w.wet > 98; k++) if (w.ground(me.x + Math.cos(k * 0.628) * r, me.z + Math.sin(k * 0.628) * r) < 0.02) w.wet = r;
          if (w.wet < 99) break;
        }
      }
    }
    const y = w.sunY || 0, raining = w.weather.kind === "rain", far = Math.hypot(me.x, me.z) || 0.01;
    const strides = Math.floor(me.bob / Math.PI);
    if (strides !== w.strides) { w.strides = strides; sound.foot(w.ground(me.x, me.z) < 0.05); }
    sound.frame(dt, {
      wind: w.gust, leaves: clamp(w.spot.rain / 900, 0.15, 1),
      water: Math.pow(clamp(1 - w.wet / 75, 0, 1), 2), rain: raining ? 1 : 0,
      fire: w.spot.bare ? 0 : Math.max(0.9 / (1 + Math.pow(far / 7, 2)), w.blaze ? 1.2 / (1 + Math.pow(Math.hypot(w.blaze.at[0] - me.x, w.blaze.at[1] - me.z) / 30, 2)) : 0), pan: (me.z * Math.sin(me.yaw) - me.x * Math.cos(me.yaw)) / far,
      birds: clamp(y * 4 + 0.3, 0, 1) * (w.time > 0.22 && w.time < 0.34 ? 1.6 : 1) * (raining ? 0.15 : 1) * clamp(w.spot.rain / 500, 0.35, 1),
      insects: clamp(-y * 6, 0, 1) * [1, 0.7, 0.25, 0.7][w.spot.season] * (raining ? 0.2 : 1) * 0.45
    });
  }

  function nearest(w) {
    const sky = w.eye.up && w.notes.find((n) => n.at === "sky");
    if (sky) return sky;                 // looking up at night, the sky comes first
    let best = null, least = 1e9;
    for (const note of w.notes) {
      if (note.near) { if (note.near(me.x, me.z) && least > 50) { best = note; least = 50; } continue; }
      const [x, z, r] = note.where(), d = Math.hypot(x - me.x, z - me.z);
      if (d <= r && d < least) { best = note; least = d; }
    }
    return best;
  }

  function step(dt) {
    if (!active || !world) return;
    const w = world;
    dt = clamp(dt, 0, 0.1);
    w.clock += dt; w.time = (w.time + dt / DAY) % 1;
    const blow = w.weather.wind, wdx = Math.cos(w.weather.toward), wdz = Math.sin(w.weather.toward);
    w.gust = blow * (0.55 + 0.45 * (Math.sin(w.clock * 0.37) * 0.5 + Math.sin(w.clock * 0.83 + 2) * 0.3 + Math.sin(w.clock * 0.13 + 5) * 0.2));
    wind.uGust.value = w.gust; wind.uTime.value += dt * (0.8 + blow);

    // Walking.
    let fwd = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) - stick.y;
    let side = (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0) + stick.x;
    if (keys.has("ArrowLeft")) me.yaw += dt * 1.8;
    if (keys.has("ArrowRight")) me.yaw -= dt * 1.8;
    const len = Math.hypot(fwd, side);
    if (len > 1) { fwd /= len; side /= len; }
    if (len > 0.01 && !open) {
      const creep = me.creep || keys.has("KeyC") || keys.has("ControlLeft");
      // The old walk and run a little slower.
      const pace = world.spot.years >= 55 ? 0.88 : 1;
      // At a stride the walker covers a day's walk in the game's day (js/far.js). In water, a wade.
      const wading = w.ground(me.x, me.z) < 0.15;
      let speed = Math.min(wading ? 3 : 999, (creep ? 1.8 : me.stride ? me.fast : keys.has("ShiftLeft") || keys.has("ShiftRight") ? 9 : 4.6) * pace);
      const sin = Math.sin(me.yaw), cos = Math.cos(me.yaw);
      const hx = -sin * fwd + cos * side, hz = -cos * fwd - sin * side;
      // Coming up to the foot of a great landform, a stride shortens, so that the walker arrives and does not run on.
      for (const f of w.forms) {
        const dx = f.x - me.x, dz = f.z - me.z, d = Math.hypot(dx, dz) || 1, gap = d - f.stop(me.x, me.z);
        const toward = (hx * dx + hz * dz) / (d * (Math.hypot(hx, hz) || 1));       // 1 straight at it, 0 along its foot
        if (toward > 0) speed = Math.min(speed, Math.max(4.6, gap / 3) / Math.max(0.12, toward));
      }
      me.pace = Math.min(2, speed * Math.min(1, len) / 4.6);
      const vx = hx * speed * dt, vz = hz * speed * dt;
      // No one walks into deep water, but a river or a creek can be waded: it is water with land beyond it.
      const far = w.spot.far;
      // And no one walks onto a great landform: the walk stops at its foot. (A walker set down inside one can walk out.)
      // How far inside a landform's line a point is. A step is refused if it would go inside, or deeper inside.
      const inside = (f, x, z) => f.stop(x, z) - Math.hypot(f.x - x, f.z - z);
      // A step that leads mostly away from its middle is always allowed, so no one is held in.
      const onForm = (x, z) => w.forms.find((f) => {
        const p = inside(f, x, z);
        if (p <= 0) return false;
        const out = Math.hypot(f.x - x, f.z - z) - Math.hypot(f.x - me.x, f.z - me.z);
        return out < 0.5 * Math.hypot(x - me.x, z - me.z) && p > Math.max(0, inside(f, me.x, me.z)) + 1e-6;
      });
      // Nor onto the bed of Kati Thanda, wet or dry. Who is on it may walk off.
      const bedAt = (x, z) => { const c = far.F.at(far.u0 + x / (far.k * CELL_M), far.v0 + z / CELL_M); return c >= 0 && far.F.bed(c); };
      const kept = !bedAt(me.x, me.z) && bedAt(me.x + vx, me.z + vz);
      if (kept) say(w, "The bed of Kati Thanda, the lake also called Lake Eyre. The walk stops here.");
      const ok = (x, z) => !onForm(x, z) && (!bedAt(x, z) || bedAt(me.x, me.z)) && (w.ground(x, z) > -1.15 || far.F.inland(far.u0 + x / (far.k * CELL_M), far.v0 + z / CELL_M) > 80);
      const stopped = onForm(me.x + vx, me.z + vz);
      if (stopped) say(w, stopped.held(me.x + vx, me.z + vz) ? stopped.words : "The foot of " + stopped.site.name + ". The walk stops here, and goes round.");
      // Stopped at a foot, the walker goes along it: the part of the step
      // that leads in is taken off, and where the foot curves toward them
      // they are kept just outside it.
      let tx = me.x + vx, tz = me.z + vz;
      if (stopped) {
        const lean = (x, z) => { const gx = inside(stopped, x + 2, z) - inside(stopped, x - 2, z), gz = inside(stopped, x, z + 2) - inside(stopped, x, z - 2), gl = Math.hypot(gx, gz) || 1; return [gx / gl, gz / gl]; };
        const [nx, nz] = lean(me.x, me.z), into = vx * nx + vz * nz;
        if (into > 0) { tx -= into * nx; tz -= into * nz; }
        for (let k = 0; k < 3; k++) {
          const deep = inside(stopped, tx, tz);
          if (deep <= 0) break;
          const [ox, oz] = lean(tx, tz); tx -= ox * (deep + 0.05); tz -= oz * (deep + 0.05);
        }
      }
      if (ok(tx, tz)) { me.x = tx; me.z = tz; }
      else if (ok(tx, me.z)) me.x = tx;
      else if (ok(me.x, tz)) me.z = tz;
      me.bob += dt * speed * 1.5;
    } else me.pace = 0;
    // Away from where the plants and animals were set out, they are set out
    // again for the country reached; near the fire again, the camp is there.
    if (!w.spot.now && (Math.hypot(me.x, me.z) > LEAVE || (w.spot.away && whereAmI(w).d < BACK))) { reseat(); return; }
    w.settle(me.x, me.z); w.around(me.x, me.z);
    w.water.position.x = Math.round(me.x / TILE) * TILE; w.water.position.z = Math.round(me.z / TILE) * TILE;
    // Each landform stands in its place, on the level of the ground under
    // the walker. A flat likeness farther off than HELD is drawn HELD
    // metres off and made smaller by the same share, with its foot lifted
    // toward the level of the eye, which looks the same from here.
    {
      const here = Math.max(w.ground(me.x, me.z), -0.85), eye = here + EYE * w.spot.tall;
      for (const f of w.forms) {
        const dx = f.x - me.x, dz = f.z - me.z, d = Math.hypot(dx, dz) || 1;
        if (f.mesh) { f.mesh.position.set(f.x, here - 1, f.z); f.mesh.visible = d - f.shape.half < SEEN_FROM; continue; }
        const r = Math.min(1, HELD / d), foot = (r < 1 ? here : w.ground(f.x, f.z)) - 1.5;
        f.card.position.set(me.x + dx * r, eye - (eye - foot) * r, me.z + dz * r);
        f.card.scale.set(f.wide * r, f.high * r, 1);
        f.card.material.opacity = Math.min(1, Math.max(0, (SEEN_FROM - d) / 15000));
        f.card.visible = d < SEEN_FROM;
      }
    }
    w.said -= dt;
    if (w.said <= 0) { w.said = 0.5; tally(w); const c = whereAmI(w).cell; if (c >= 0) walked.add(c); }
    camera.position.set(me.x, Math.max(w.ground(me.x, me.z), -0.85) + EYE * w.spot.tall + Math.sin(me.bob) * 0.035, me.z);
    camera.rotation.set(me.pitch, me.yaw, 0);

    // The fire and its smoke.
    w.fire.material = w.flames[Math.floor(w.clock * 9) % 3];
    for (const p of w.puffs) {
      p.userData.t = (p.userData.t + dt / 7) % 1;
      const t = p.userData.t;
      const lean = t * t * (2 + w.gust * 9);
      p.position.set(wdx * lean, w.base + 1.2 + t * 11, wdz * lean);
      p.scale.setScalar(0.6 + t * 2.6); p.material.opacity = 0.5 * (1 - t);
    }
    for (const p of w.column) {
      p.userData.t = (p.userData.t + dt / 45) % 1;
      const t = p.userData.t, lean = 2 + blow * 5 + t * (20 + blow * 110);
      p.position.set(wdx * lean, w.base + 12 + t * 85, wdz * lean);
      p.scale.setScalar(3.5 + t * 17);
      p.material.opacity = 0.34 * (1 - t) * smooth(t * 10) * (w.rain ? 0.4 : 1);
    }
    for (const p of w.farSmoke) {         // another band's fire, on the skyline
      p.userData.t = (p.userData.t + dt / 60) % 1;
      const t = p.userData.t, [ox, oz] = w.spot.other.toward, lean = t * (20 + blow * 80);
      p.position.set(ox * 330 + wdx * lean, w.base + 6 + t * 110, oz * 330 + wdz * lean);
      p.scale.setScalar(10 + t * 34);
      p.material.opacity = 0.62 * (1 - t) * smooth(t * 10) * (w.rain ? 0.3 : 1);
    }
    // Frost: pale ground from before first light until the sun is well up.
    if (w.frostMat) w.frostMat.emissive.setScalar(0.15 * (w.time < 0.3 ? 1 : w.time < 0.4 ? (0.4 - w.time) * 10 : w.time > 0.9 ? 0.6 : 0));
    if (w.shark) {                       // along the beach and back, up for a while and then under
      const k = w.shark, [tx, tz] = w.spot.toward, a = w.clock * 0.028 + k.phase;
      const px = k.x - tz * 150 * Math.sin(a) + tx * 9 * Math.sin(a * 2.7), pz = k.z + tx * 150 * Math.sin(a) + tz * 9 * Math.sin(a * 2.7);
      const up = smooth((Math.sin(w.clock * 0.07 + k.phase * 2) - 0.1) * 4), deep = w.ground(px, pz) < -1.2;
      k.sprite.visible = up > 0.02 && deep;
      k.sprite.position.set(px, -1 + up + Math.sin(w.clock * 1.1) * 0.04, pz);
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion), go = Math.cos(a) >= 0 ? 1 : -1;
      k.sprite.material = (-tz * right.x + tx * right.z) * go >= 0 ? k.right : k.left;
    }
    if (w.blaze) grassfire(w, dt, blow, wdx, wdz);
    if (w.water) {
      w.water.position.y = Math.sin(w.clock * 0.7) * 0.03;
      w.water.material.map.offset.set(wdx * w.clock * 0.02 + Math.sin(w.clock * 0.5) * 0.02, wdz * w.clock * 0.02);
    }
    w.clouds.material.uniforms.drift.value.x += wdx * dt * (0.002 + blow * 0.006);
    w.clouds.material.uniforms.drift.value.y += wdz * dt * (0.002 + blow * 0.006);
    if (w.rain) {
      const d = w.rain.userData.drops, at = w.rain.geometry.attributes.position, c = camera.position;
      const sx = wdx * (0.15 + w.gust * 0.5), sz = wdz * (0.15 + w.gust * 0.5);
      for (let k = 0; k < 700; k++) {
        d[k * 3 + 1] -= 24 * dt; if (d[k * 3 + 1] < 0) d[k * 3 + 1] += 20;
        const x = c.x + d[k * 3], h = c.y - 6 + d[k * 3 + 1], z = c.z + d[k * 3 + 2];
        at.setXYZ(k * 2, x, h, z); at.setXYZ(k * 2 + 1, x + sx, h + 1.1, z + sz);
      }
      at.needsUpdate = true;
    }
    animals(w, dt);
    childrenPlay(w, dt);
    fishSwim(w, dt);
    spearsFly(w, dt);
    birds(w, dt);
    sky(w);
    if (sound) hear(w, dt);

    // Things to look at.
    const note = nearest(w);
    if (open && open !== note) close();
    hud.prompt.hidden = !note || !!open;
    hud.look.hidden = !note || !!open;
    if (note && !open) hud.prompt.textContent = "Look: " + (note.prompt || note.title.toLowerCase());
    w.near = note;
    if (!w.forms.some((f) => f.mesh && f.mesh.visible)) { camera.layers.enableAll(); renderer.render(w.scene, camera); return; }
    // With a great landform in sight the picture is made in three goes:
    // the sky; then the landforms, at their true size and distance, paled
    // by the air between; then the country near at hand, over them.
    const fog = w.scene.fog, near = camera.near, far = camera.far, shadows = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    camera.layers.set(1); renderer.render(w.scene, camera);
    renderer.autoClearColor = false;
    haze.color.copy(fog.color); w.scene.fog = haze;
    camera.layers.set(2); camera.near = 8; camera.far = 2.5 * SEEN_FROM; camera.updateProjectionMatrix();
    renderer.render(w.scene, camera);
    w.scene.fog = fog; camera.near = near; camera.far = far; camera.updateProjectionMatrix();
    renderer.shadowMap.autoUpdate = shadows;
    camera.layers.set(0); renderer.render(w.scene, camera);
    renderer.autoClearColor = true;
  }

  function look() {
    if (open) { close(); return; }
    const note = world && world.near;
    if (!note) return;
    open = note; note.seen = true;
    if (note.at === "sky" && !world.spot.skyRead) { world.spot.skyRead = true; if (on && on.sky) on.sky(); }
    let more = "";
    const lead = note.read ? note.read() : "";      // a trail is read afresh each time
    if (lead) tally(world);
    if (note.gather && !note.gathered && !world.spot.bare) {
      note.gathered = true; world.hunt.taken.push(note.gather);
      if (on) on.take(1);
      more = " You gather some for the camp."; tally(world);
    }
    if (on && note.from) {
      const own = note.at !== "crow" && ["title", "text", "src"].some((k) => typeof note.from[k] === "function");
      on.seen(noteId(world.spot.site, note.from, world.spot), own ? [note.title, note.text, note.src] : null);
    }
    hud.noteTitle.textContent = note.title;
    hud.noteText.textContent = lead + note.text + more;
    hud.noteSrc.textContent = "Source: " + note.src + ".";
    hud.note.hidden = false;
    count();
  }

  function close() { open = null; hud.note.hidden = true; }

  function count() {
    const w = world;
    let s = w.spot.words.charAt(0).toUpperCase() + w.spot.words.slice(1) + ", " + SEASONS[w.spot.season] + ".";
    if (w.spot.site && !w.spot.away) s = w.spot.site.title + ", " + SEASONS[w.spot.season] + ".";
    if (w.spot.now) s = "Today. " + s;
    if (w.spot.away) s += " No camp here: the band's fire is behind you.";
    if (w.spot.today) s += " " + w.spot.today;
    if (w.spot.snow) s += " Snow on the ground."; else if (w.spot.frost) s += " Frost at first light.";
    if (!w.spot.burnt && w.spot.cover === 0) s += w.spot.fired ? " Open country, since a great fire." : " Kept open by the band\u2019s burning.";
    if (!w.spot.burnt && w.spot.cover === 3) s += " Shrubs have closed over it, for want of burning.";
    if (w.spot.ash) s += " A great fire has been through.";
    else if (w.spot.burnt) s += w.spot.burnt === 1 ? " The band has burnt this country." : " New growth on burnt ground.";
    if (w.spot.other) s += " Smoke of another band, " + w.spot.other.km + " kilometres off.";
    if (w.notes.length) s += " " + w.notes.filter((n) => n.seen).length + " of " + w.notes.length + " things looked at.";
    hud.where.textContent = s;
  }

  // The plants and animals set out again about the walker, for the country
  // they have reached: the camp itself, if the fire is near, and otherwise
  // open country with no camp in it. The ground is the same ground.
  function reseat() {
    const w = world, at = whereAmI(w), a = args, back = at.d < BACK + 150;
    if (!w.spot.away) { campHunt = w.hunt; campHunt.shots = []; }
    const spot = back ? read(a.land, a.state, a.site, a.record, a.extra)
      : read(a.land, a.state, null, null, a.extra, { u: at.u, v: at.v, weather: campWeather, skip: a.site });
    clear();
    world = build(spot); scene = world.scene;
    world.time = w.time; world.clock = w.clock;
    if (back) {
      if (campHunt) world.hunt = campHunt;
      me.x = (at.u - home.u) * spot.far.k * CELL_M; me.z = (at.v - home.v) * CELL_M;
    } else { me.x = 0; me.z = 0; }
    open = null; hud.note.hidden = true;
    // A blink, so that the change of plants is not a jolt. At the longer strides the ground changes too often for one.
    if (!(me.stride && me.fast > STRIDE)) {
      canvas.style.transition = "none"; canvas.style.opacity = "0.2"; void canvas.offsetWidth;
      canvas.style.transition = "opacity 0.7s"; canvas.style.opacity = "1";
    }
    count(); tally(world); step(0);
  }

  function setStride(on) {
    me.stride = !!on;
    if (hud.stride) hud.stride.setAttribute("aria-pressed", String(me.stride));
    if (hud.pace) hud.pace.value = String(me.stride ? me.fast : 0);
    const named = PACES.find((p) => p[0] === me.fast);
    if (world && me.stride) say(world, named && named[0] !== STRIDE ? named[1] + "." : "At a stride: a day's walk in a day.");
  }
  // The Explore view's choice of pace: nought is a walk, anything more is a stride of that many metres a second.
  function setPace(v) {
    if (v > 0) me.fast = v;
    setStride(v > 0);
  }

  function enter(land, state, site, record, extra) {
    leave();
    args = { land, state, site, record, extra };
    const spot = read(land, state, site, record, extra);
    home = { u: spot.far.u0, v: spot.far.v0 }; campWeather = spot.weather; campHunt = null; walked.clear();
    if (!hud.pace || hud.pace.hidden) me.fast = STRIDE;      // the choice of pace is the Explore view's; the band strides
    setStride(false);
    world = build(spot); scene = world.scene;
    // Stand back from the fire and face it, with the water beyond if there is a shore.
    const face = spot.shape === "shore" ? spot.toward : [0, -1];
    me.x = -face[0] * 11; me.z = -face[1] * 11; me.pitch = 0; me.bob = 0;
    me.yaw = Math.atan2(-face[0], -face[1]);
    active = true; open = null; hud.note.hidden = true;
    if (sound) sound.play();
    resize(); count(); tally(world); step(0);
  }

  function leave() {
    active = false; keys.clear(); stick.x = stick.y = 0; me.pace = 0;
    if (hud.told) hud.told.hidden = true;
    if (sound) sound.hush();
    if (document.pointerLockElement === canvas) document.exitPointerLock();
    clear();
  }

  function clear() {
    if (!scene) return;
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const m of mats) m.dispose();
    });
    scene = null; world = null;
  }

  // Keys, mouse and thumbs.
  window.addEventListener("keydown", (e) => {
    if (!active) return;
    if (e.code === "KeyE" || e.code === "Enter" || e.code === "Space") { e.preventDefault(); if (!e.repeat) look(); return; }
    if (e.code === "KeyF") { if (!e.repeat) cast(); return; }
    if (e.code === "KeyT") { if (!e.repeat) setStride(!me.stride); return; }
    if (e.code.startsWith("Arrow")) e.preventDefault();
    keys.add(e.code);
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("resize", () => { if (active) resize(); });
  const turn = (dx, dy, k) => {
    me.yaw -= dx * k; me.pitch = clamp(me.pitch - dy * k, -1.2, 1.2);
  };
  document.addEventListener("mousemove", (e) => {
    if (active && document.pointerLockElement === canvas) turn(e.movementX, e.movementY, 0.0024);
  });
  const touches = new Map();
  canvas.addEventListener("pointerdown", (e) => {
    if (!active) return;
    if (sound) sound.start();
    if (e.pointerType === "mouse") {
      if (document.pointerLockElement === canvas && e.button === 0) cast();      // a click, once the mouse is held, throws
      if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
        try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (err) { /* drag to look instead */ }
      }
    }
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* a made-up pointer */ }
    const box = canvas.getBoundingClientRect();
    const walk = e.pointerType !== "mouse" && e.clientX - box.left < box.width * 0.45;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, walk });
  });
  canvas.addEventListener("pointermove", (e) => {
    const t = touches.get(e.pointerId);
    if (!t || !active) return;
    if (t.walk) {
      stick.x = clamp((e.clientX - t.sx) / 50, -1, 1); stick.y = clamp((e.clientY - t.sy) / 50, -1, 1);
    } else if (document.pointerLockElement !== canvas) turn(e.clientX - t.x, e.clientY - t.y, 0.005);
    t.x = e.clientX; t.y = e.clientY;
  });
  const lift = (e) => {
    const t = touches.get(e.pointerId);
    if (t && t.walk) { stick.x = 0; stick.y = 0; }
    touches.delete(e.pointerId);
  };
  canvas.addEventListener("pointerup", lift);
  canvas.addEventListener("pointercancel", lift);
  hud.look.addEventListener("click", look);
  if (hud.throw) hud.throw.addEventListener("click", cast);
  // Sit out the day, or the night.
  if (hud.wait) hud.wait.addEventListener("click", () => { if (active && world) { world.time = (world.sunY || 0) > 0 ? 0.86 : 0.27; close(); } });
  if (hud.creep) hud.creep.addEventListener("click", () => { me.creep = !me.creep; hud.creep.setAttribute("aria-pressed", String(me.creep)); });
  if (hud.stride) hud.stride.addEventListener("click", () => setStride(!me.stride));
  if (hud.pace) hud.pace.addEventListener("change", () => { setPace(Number(hud.pace.value)); hud.pace.blur(); });
  hud.noteShut.addEventListener("click", close);

  return { enter, leave, step, look, cast, me, keys, say: (words) => { if (world) say(world, words); }, get active() { return active; }, get world() { return world; },
    // Where the walker stands in the country, and the cells of the map they have crossed on this walk.
    where: () => (world ? whereAmI(world) : null), walked: () => [...walked], stride: setStride, pace: setPace, paces: PACES,
    forms: () => (world ? world.forms.map((f) => ({ key: f.site.key, d: Math.hypot(f.x - me.x, f.z - me.z), stop: f.stop(me.x, me.z), foot: f.foot(me.x, me.z), held: f.held(me.x, me.z), solid: !!f.mesh, peak: f.shape ? f.shape.peak : f.high, half: f.shape ? f.shape.half : f.wide / 2, shown: (f.mesh || f.card).visible, at: [f.x - me.x, f.z - me.z] })) : []) };
}
