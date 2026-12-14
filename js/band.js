// The band and the rules of a season.
//
// A turn is a season. The band chooses where to camp for the coming season
// and walks there. If there is water at the camp it can stay, and how well
// it does depends on what there is to eat there in that season. Without
// water it is a hard season. What the band has seen of a place in a season,
// it knows about that season from then on. That knowledge is the game.
//
// The knowledge lives in people. Everyone in the band has an age, and a
// person carries the country they have walked since they were ten. Country
// is known exactly while someone who carries it lives. When the last of
// them dies it is kept in song: the band still knows that there is water
// somewhere in that country, and in which seasons, but not where. Walking
// it again makes it exact. This is the game's own device: see SOURCES.md.
//
// A band can also be left at a place for a generation, twenty-five years
// at once. The world may have changed by then (js/time.js), and how the
// band fares depends on what the country around the camp has become.

import { W, H, LAKE, closed, onBed, inFlood, flood, floors, SEASONS, CELL_KM, GRAIN, xOf, yOf, latOf, lonOf } from "./land.js";
import { share, airAt } from "./weather.js";
import { LANDMARKS } from "./sites.js";
import { notice, refuge, meet, gather, thinning, others, children, isKin, GRID, NEAR, TIE, YOUNG } from "./others.js";
import * as Life from "./life.js";
import * as Plans from "./plans.js";
import { ENDS, BEGINS, coolAt } from "./time.js";

export const SEEN = 16;          // in `known`: bits 0 to 3 are the seasons
export const REACH = 13 * GRAIN;        // how far a band walks in a season, in cells: about 120 kilometres
const SIGHT = 4 * GRAIN;         // how far it sees from the path, in cells
const HOME = 9 * GRAIN;          // how much country it knows at the start
const KEY = "sahul.save.1";
export { BEGINS };                   // years ago: 48,000, set in js/time.js

// Where a band can begin. Each is a place with a dated record of people at
// or before the game's first year: the record and its sources are in that
// place's note in js/sites.js, and in SOURCES.md. That a band of the game
// camps there in that year is the game's own, and so is what `words` says of
// water and food, which is read from the game's land and not from any source.
// `grade` is how hard the start is, from the trial in SOURCES.md: easier
// where a band that stays at one camp lives, harder where it is lost.
// Warratyi (about 49,000 years) is the hard one: the game's land gives it a
// spring with little to eat, and the great inland lake a season's walk east
// (js/land.js), which falls 45,000 years ago. SOURCES.md, "Starting places".
export const STARTS = [
  { key: "mungo", lon: 143.1, lat: -33.72, name: "Lake Mungo, the inland lakes", grade: "Easier", why: "one camp can feed the band, though a round of camps keeps it better.",
    camp: "Your band is camped on the shore of a lake.",
    words: "A full lake in the dry inland. People were at this lake by 50,000 to 46,000 years ago. In the game\u2019s country there is water in every season and plenty to eat." },
  { key: "madjedbebe", lon: 132.88, lat: -12.52, name: "Madjedbebe, Arnhem Land", grade: "Harder", why: "one camp alone will not feed the band. It must keep a round of camps.",
    camp: "Your band is camped by a rock shelter in the north, in what is now Arnhem Land.",
    words: "The north, by the rock shelter now called Madjedbebe. People were here at least by 50,000 years ago, and possibly by 65,000, a date some researchers question. In the game\u2019s country it is wet: water is easy to find, and there is enough to eat." },
  { key: "devilslair", lon: 115.107, lat: -34.068, name: "Devil\u2019s Lair, the far south-west", grade: "Harder", why: "one camp alone will not feed the band. It must keep a round of camps.",
    camp: "Your band is camped by a limestone cave in the far south-west.",
    words: "The far south-west, by the cave now called Devil\u2019s Lair. One dating puts people here as early as 48,000 years ago; the same page also gives 31,000. A review of 2004 reads the dates as 46,000 to 41,000. In the game\u2019s country there is water in every season, with fish, game and roots: enough to eat." },
  { key: "warratyi", lon: 138.959, lat: -30.592, name: "Warratyi, the Flinders Ranges", grade: "Hardest", why: "the spring has water but little to eat. The band must go out to the great lake in the east and back, and about 45,000 years ago that lake falls.",
    camp: "Your band is camped by a spring in a gorge of dry ranges, below a rock shelter. There is little to eat here. A great lake lies to the east, within a season\u2019s walk.",
    words: "A spring in the dry ranges of the inland, below the rock shelter now called Warratyi. People were using the shelter by about 49,000 years ago, in visits and not for long. A great lake then stood on the plain to the east. In the game\u2019s country the spring has water in every season but too little food, and the lake has plenty until it falls, about 45,000 years ago." },
];
export const startOf = (key) => STARTS.find((s) => s.key === key) || STARTS[0];
export const GEN = 100;          // seasons in a generation of twenty-five years
const RANGE = 6 * GRAIN;         // the country a band keeps to through a generation, in cells
const AROUND = GRAIN;            // a camp draws on the water and food this many cells around it: about nine kilometres

// Who carries what. The land is cut into squares of about 74 kilometres, and each
// keeps the turn it was last walked. A person carries a square if they were
// ten or more at that turn. A turn is a season, so ten years is forty.
export const BLOCK = 8 * GRAIN;
const BW = Math.ceil(W / BLOCK), BH = Math.ceil(H / BLOCK), sq = (v) => Math.floor(v / BLOCK);
const NEVER = -1e6, LOST = NEVER + 1;
export const MIND = 40;
// The band at the start, in years, eldest first. The spread is the game's own.
const AGES = [62, 55, 48, 44, 41, 38, 35, 33, 30, 28, 26, 24, 22, 20, 18, 16, 14, 12, 10, 8, 6, 4, 2, 1];
// Far water at the start: how many seasons ago each place was last walked.
// The first is carried by the eldest alone, the second by the two eldest,
// the third by the three eldest.
const LORE = [196, 164, 144];

// The turn a person will die of age, if nothing else takes them first.
function lifeEnds(birth, now, random) {
  const span = Math.max(4 * (58 + Math.floor(random() * 15)), now - birth + 8 + Math.floor(random() * 24));
  return birth + span;
}

export function newGame(land, random = Math.random, from) {
  // Camp on dry ground: at Lake Mungo, on the east shore of the lake.
  const START = startOf(from);
  let x = xOf(START.lon), y = yOf(START.lat);
  for (let n = 0; n < 12 && land.kind[y * W + x] === LAKE; n++) x++;
  const state = { x, y, from: START.key, people: 24, year: BEGINS, season: 0, turns: 0, over: false,
    known: new Uint8Array(W * H), log: [y * W + x, 24, 1], meat: 0, well: 0, book: {},
    folk: [], walked: new Int32Array(BW * BH).fill(NEVER), born: 0, died: 0,
    kin: {}, shell: -1, ochre: 1, did: {}, old: {}, deep: [], ways: [], wear: [], cover: {}, dry: null, flood: null, sign: null, round: [], read: null, young: [], stems: [], plan: null, planned: [0, 0],
    past: { seasons: 0, good: 0, dry: 0, lean: 0, most: 24, least: 24 } };
  notice(state, land);          // the smoke of other bands within sight
  for (const age of AGES) state.folk.push(-age * 4, lifeEnds(-age * 4, 0, random));
  Life.start(state);            // the child of ten, whose life the player follows
  // The band knows its own country: every season of the ground around the lake.
  for (let season = 0; season < 4; season++) { state.season = season; look(state, land, x, y, HOME); }
  // And the oldest carry far water that they walked when they were young.
  farWater(land, x, y).forEach(([fx, fy], k) => {
    for (let season = 0; season < 4; season++) { state.season = season; look(state, land, fx, fy, SIGHT, -LORE[k]); }
  });
  state.season = 0;
  return state;
}

// Up to three places with water in every season, two to three seasons'
// walk from the start and in three different directions. The farthest
// comes first.
function farWater(land, sx, sy) {
  const best = [null, null, null];
  const R = 36 * GRAIN;
  for (let y = Math.max(0, sy - R); y <= Math.min(H - 1, sy + R); y++) for (let x = Math.max(0, sx - R); x <= Math.min(W - 1, sx + R); x++) {
    const i = y * W + x, d = Math.hypot(x - sx, y - sy) / GRAIN;
    if (d < 20 || d > 36 || land.ocean[i] || land.kind[i] === LAKE || (land.water[i] & 15) !== 15) continue;
    const part = Math.floor((Math.atan2(y - sy, x - sx) + Math.PI) / (Math.PI * 2 / 3)) % 3, off = Math.abs(d - 27);
    if (!best[part] || off < best[part][2]) best[part] = [x, y, off, d];
  }
  return best.filter(Boolean).sort((a, b) => b[3] - a[3]);
}

// Mark what the band can see from a cell, in the season it is now.
// The squares it covers are marked as walked at `stamp`, which is now
// unless told otherwise.
export function look(state, land, cx, cy, r, stamp = state.turns) {
  const bit = (1 << state.season) | SEEN;
  if (state.walked) {
    const x0 = sq(Math.max(0, cx - r)), x1 = sq(Math.min(W - 1, cx + r)), y0 = sq(Math.max(0, cy - r)), y1 = sq(Math.min(H - 1, cy + r));
    for (let by = y0; by <= y1; by++) for (let bx = x0; bx <= x1; bx++) {
      if (state.walked[by * BW + bx] < stamp) state.walked[by * BW + bx] = stamp;
    }
  }
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
    if (x < 0 || y < 0 || x >= W || y >= H) continue;
    if ((x - cx) * (x - cx) + (y - cy) * (y - cy) > r * r + 1) continue;
    const i = y * W + x;
    // A lake is a lake all year, and anyone can see that.
    state.known[i] |= land.kind[i] === LAKE ? 15 | SEEN : bit;
  }
}

// What a season at a camp would be, as far as the band knows:
// "water", "dry" or "unknown". The camp draws on the cells around it too.
export function knownWater(state, land, x, y, season) {
  let unknown = false;
  for (let dy = -AROUND; dy <= AROUND; dy++) for (let dx = -AROUND; dx <= AROUND; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    const i = ny * W + nx;
    if (land.ocean[i]) continue;
    // Country kept only in song is not known cell by cell.
    if (!(state.known[i] & (1 << season)) || inSong(state, land, i)) { unknown = true; continue; }
    if (land.water[i] & (1 << season)) return "water";
  }
  return unknown ? "unknown" : "dry";
}

export function hasWater(land, x, y, season) {
  for (let dy = -AROUND; dy <= AROUND; dy++) for (let dx = -AROUND; dx <= AROUND; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    if (land.water[ny * W + nx] & (1 << season)) return true;
  }
  return false;
}

// What there is to eat at a camp in a season, from the camp's cell and the
// cells around it. Each food has a source in SOURCES.md for where and when
// it is found; the amounts are the game's own. Returns the foods in order,
// each as [name, amount], and the sum.
export const FOOD_WORDS = { fish: "fish", mussels: "mussels", yabbies: "yabbies", shore: "the food of the sea shore",
  eggs: "emu eggs", birds: "water birds and their eggs", game: "game", roots: "roots", seed: "ground seed" };
export function foodAt(land, x, y, season) {
  const bit = 1 << season, lat = latOf(y), lon = lonOf(x), rain = land.rain[y * W + x];
  let lake = false, river = false, creek = false, sea = false, fill = 0;
  for (let dy = -AROUND; dy <= AROUND; dy++) for (let dx = -AROUND; dx <= AROUND; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    const i = ny * W + nx;
    if (land.ocean[i]) sea = true;
    else if (land.kind[i] === LAKE) { lake = true; if (inFlood(land, i)) fill = land.flood.stage; }
    else if (land.stream[i] === 2) river = true;
    else if (land.stream[i] === 1 && (land.water[i] & bit)) creek = true;
  }
  const mainland = lat < -10.8 && lat > -39.3, fresh = lake || river || creek;
  const wet = share(lat, season), list = [];
  const add = (name, n) => { if (n > 0) list.push([name, n]); };
  // Fish in lasting water, and easier to take as the water falls.
  add("fish", lake || river ? 2 + (wet < 0.5 ? 1 : 0) : creek ? 1 : 0);
  // The floodplain mussel: still fresh water of the east and south.
  add("mussels", fresh && mainland && lon > 129 ? 1 : 0);
  // Yabbies: inland water of the south-east, and not in the cold.
  add("yabbies", fresh && lat < -24 && lat > -39.3 && lon > 129 && season !== 2 ? 1 : 0);
  // The sea shore. The shore of this time is under the sea now, so this is the game's guess.
  add("shore", sea ? 2 : 0);
  // Emus lay in late autumn and the male sits through the winter.
  add("eggs", mainland && rain < 1500 && season === 2 ? 1 : 0);
  // Birds, in numbers, on flood water at its height. SOURCES.md, "Flood years".
  add("birds", fill === FULL ? 2 : 0);
  // Game everywhere, more in grass and woodland, and more where rain has brought green feed.
  add("game", Math.min(3, (rain > 250 && rain < 1200 ? 2 : 1) + (wet >= 0.6 && rain >= 200 && rain < 900 ? 1 : 0)));
  // Murnong, the yam daisy, in the wetter south.
  add("roots", lat < -30 && rain > 420 ? 1 : 0);
  return { list, total: Math.max(0, list.reduce((n, f) => n + f[1], 0) - (fill === FALLING ? 1 : 0)) };
}

// Winter in the cold years. Where first light in winter is at or under BITTER
// degrees, a camp out of the wind does better than one in the open. Shelter
// is one of three named caves and rock shelters, within ROOF cells, or hill
// country: a rise or fall of STEEP metres to the next cell, some 4.6
// kilometres off. That is no cliff, so the words for it say hills and not
// rock. A camp without shelter is never made worse. The rule and its
// figures are the game's own.
const BITTER = -5, STEEP = 100, ROOF = GRAIN;
export function bitter(land, x, y, season, year) {
  const i = y * W + x;
  return season === 2 && !land.ocean[i] && Math.round((airAt(latOf(y), land.heights[i], 2, land.coastKm[i]).dawn - coolAt(year)) * 10) / 10 <= BITTER;
}
// "rock" at a named shelter, "hills" in hill country, or "".
export function sheltered(land, x, y) {
  for (const s of LANDMARKS) if (s.shelter && Math.hypot(xOf(s.lon) - x, yOf(s.lat) - y) <= ROOF) return "rock";
  const high = land.heights[y * W + x];
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H || land.ocean[ny * W + nx]) continue;      // a step down to the sea floor is no shelter
    if (Math.abs(land.heights[ny * W + nx] - high) >= STEEP) return "hills";
  }
  return "";
}
// What shelters a camp in a bitter winter, or "". A sheltered camp has one more to eat.
export const lee = (land, x, y, season, year) => (bitter(land, x, y, season, year) ? sheltered(land, x, y) : "");
export const LEE_WORDS = { rock: " The winter is bitter here, and there is rock to camp under, out of the wind.",
  hills: " The winter is bitter here, and the hills give a camp some shelter from the wind." };

// What the band knows of the food at a camp in a season: the foods, or null
// if it has not seen the place in that season.
export function knownFood(state, land, x, y, season) {
  if (!(state.known[y * W + x] & SEEN) || knownWater(state, land, x, y, season) === "unknown") return null;
  return foodAt(land, x, y, season);
}

// How many seasons in a row the band has now camped at a cell.
export function stayed(state, cell) {
  let n = 0;
  for (let k = state.log.length - 3; k >= 0 && state.log[k] === cell; k -= 3) n++;
  return n;
}

const listed = (names) => names.length < 2 ? names.join("") : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];

// Everywhere the band could walk to in a season: cost and the way back.
// By water. The band can follow a shore or cross a narrow strait: sea within
// two cells of some land can be travelled, so the widest water crossed is
// four cells, about 37 kilometres, from one land to the next. Along a shore
// the going is quicker than on foot. That people had craft is certain,
// since they crossed the sea to come here; what the craft were is not
// known, and the limit and the speeds are the game's own.
const SHOALS = new WeakMap();
export function shoals(land) {
  let s = SHOALS.get(land);
  if (s) return s;
  s = new Uint8Array(W * H);
  // Steps out from the land, corner to corner: 1 for the first nine
  // kilometres or so, 2 for the next nine.
  const far = new Uint8Array(W * H);
  let edge = [];
  for (let i = 0; i < far.length; i++) if (!land.ocean[i]) edge.push(i);
  for (let d = 1; d <= 2 * GRAIN && edge.length; d++) {
    const next = [];
    for (const i of edge) {
      const x = i % W, y = (i / W) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const j = ny * W + nx;
        if (!land.ocean[j] || far[j]) continue;
        far[j] = d; s[j] = d <= GRAIN ? 1 : 2; next.push(j);
      }
    }
    edge = next;
  }
  SHOALS.set(land, s);
  return s;
}

// Where the band can get to in a season. `cost` holds the ground it could
// camp on; `water` the sea it could cross on the way; `from` the way back.
// `far` is how far it may go: a season's walk unless told otherwise.
export function reach(state, land, far = REACH) {
  const all = new Map(), from = new Map(), sea = shoals(land);
  const cost = { get: (i) => all.get(i), set: (i, v) => all.set(i, v), has: (i) => all.has(i) };
  const start = state.y * W + state.x;
  cost.set(start, 0);
  const open = [start];
  while (open.length) {
    let best = 0;
    for (let n = 1; n < open.length; n++) if (cost.get(open[n]) < cost.get(open[best])) best = n;
    const i = open.splice(best, 1)[0];
    const c = cost.get(i), x = i % W, y = (i / W) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = ny * W + nx;
      if (land.ocean[j] ? !sea[j] : closed(land, j)) continue;
      let step = dx && dy ? 1.414 : 1;
      if (land.ocean[j]) step *= sea[j] === 1 ? 0.7 : 1.5;      // along the shore, or out across open water
      else if (!land.ocean[i]) {
        step *= 1 + Math.abs(land.heights[j] - land.heights[i]) / 300;
        if (land.rain[j] > 1500) step *= 1.5;       // thick forest is slow going
      }
      const total = c + step;
      if (total > far) continue;
      if (!cost.has(j)) open.push(j);
      if (!cost.has(j) || total < cost.get(j)) { cost.set(j, total); from.set(j, i); }
    }
  }
  const ground = new Map(), water = new Map();
  for (const [i, v] of all) (land.ocean[i] ? water : ground).set(i, v);
  return { cost: ground, from, water };
}

export function pathTo(found, target) {
  const path = [];
  for (let i = target; i !== undefined; i = found.from.get(i)) path.push(i);
  return path.reverse();
}

export const nextSeason = (state) => (state.season + 1) % 4;
export const nextYear = (state) => state.year - (nextSeason(state) === 0 ? 1 : 0);

// Burning country. The band can burn the grass and woodland around its camp
// outside the wet time of year, and not again until it has grown back. For
// a year after, new growth brings more game to that camp. Both rules are
// the game's own: see SOURCES.md for what is known of the practice.
const burnable = (land, i) => !land.ocean[i] && land.rain[i] >= 250 && land.rain[i] <= 1600;
export function canBurn(state, land) {
  if (state.over) return false;
  const i = state.y * W + state.x, lit = state.burnt ? state.burnt[i] : undefined;
  return burnable(land, i) && share(latOf(state.y), state.season) < 0.5 && (lit === undefined || state.turns - lit > 8);
}
export function burn(state, land) {
  if (!canBurn(state, land)) return [];
  if (!state.burnt) state.burnt = {};
  state.burnt[state.y * W + state.x] = state.turns;
  if (!state.did) state.did = {};
  state.did.burnt = 1; Life.tally(state, "burns");
  const told = ["The band burns the country around the camp. The ground is black. In the game, new growth will bring more game here for a year."];
  // Two burns a year or more apart, and not more than four, open the country a step.
  const c = coverOf(state, land, state.y * W + state.x), gap = c[2] < 0 ? -1 : state.turns - c[2];
  c[1] = state.turns;
  if (gap >= 4 && gap <= 16 && c[0] > 0) {
    c[0] -= 1;
    told.push(c[0] ? "Burnt again and again, this country is opening." : "Burnt again and again, this country is open now, and a great fire would find little here to burn.");
    if (!c[0]) state.did.cover = 1;
  }
  // It counts towards the habit of burning even where the country is open already.
  if (gap < 0 || gap >= 4) c[2] = state.turns;
  return told;
}

// Open country and closed. Each square of BLOCK cells that the band has
// camped in, where it can burn, has a cover: 0 open, 1 as the game has it
// everywhere else, 2 thickening, 3 closed with shrubs. Burning takes it down
// and ten years without a burn puts it up. Closed country gives a little
// less, and a great fire can take it, after which there is nothing to eat
// there for two seasons and it is open again. `state.cover` holds, for a
// square, [cover, turn it last changed or burnt, turn of the last burn that
// counted, turn of a great fire, whether the band burns there as a habit].
// In generations it changes only from COVER_FROM years ago. The game's own:
// see SOURCES.md, "Country that changes with fire".
export const COVER_FROM = 6000;
const SHUT_AFTER = 40, FIRE_LASTS = 2;
function coverOf(state, land, cell) {
  if (!state.cover) state.cover = {};
  const b = blockOf(cell);
  return state.cover[b] || (state.cover[b] = [1, state.turns, -1, -1, 0]);
}
// The cover at a cell, or -1 where the game keeps none.
export const coverAt = (state, land, cell) => { const c = state.cover && state.cover[blockOf(cell)]; return c && burnable(land, cell) ? c[0] : -1; };
// Is open country open because a great fire took it, and not by the band's burning since?
export const firedOpen = (state, cell) => { const c = state.cover && state.cover[blockOf(cell)]; return !!c && c[0] === 0 && c[3] >= 0 && c[2] < c[3]; };
// The same for drawing: it runs smoothly from the middle of one square to the
// next, so the map shows no edges. 1 is country as usual.
export function coverShade(state, land, cell) {
  if (!state.cover || !burnable(land, cell)) return 1;
  const u = (cell % W) / BLOCK - 0.5, v = ((cell / W) | 0) / BLOCK - 0.5, bx = Math.floor(u), by = Math.floor(v), fx = u - bx, fy = v - by;
  const of = (x, y) => { const c = x < 0 || y < 0 || x >= BW || y >= BH ? null : state.cover[y * BW + x]; return c ? c[0] : 1; };
  return (of(bx, by) * (1 - fx) + of(bx + 1, by) * fx) * (1 - fy) + (of(bx, by + 1) * (1 - fx) + of(bx + 1, by + 1) * fx) * fy;
}
// 1 where shrubs have closed over the country, and there is so much less to eat.
export const shut = (state, land, cell) => (coverAt(state, land, cell) === 3 ? 1 : 0);
// Has a great fire left nothing to eat at a cell, in the coming season or at `turn`?
export function burntOut(state, land, cell, turn = state.turns + 1) {
  const c = state.cover && state.cover[blockOf(cell)];
  return !!c && c[3] >= 0 && burnable(land, cell) && turn > c[3] && turn <= c[3] + FIRE_LASTS;
}
// A season goes by over the country the band has camped in. Returns what there is to say.
function tend(state, land, random) {
  const told = [], here = state.y * W + state.x, home = blockOf(here);
  if (burnable(land, here)) coverOf(state, land, here);
  const ripe = [];
  for (const key of Object.keys(state.cover || {})) {
    const b = Number(key), c = state.cover[key], x = (b % BW) * BLOCK + BLOCK / 2, y = ((b / BW) | 0) * BLOCK + BLOCK / 2;
    if (c[0] < 3 && state.turns - c[1] >= SHUT_AFTER) {
      c[0] += 1; c[1] = state.turns;
      if (c[0] === 3 && b === home) state.did.cover = 1;
      if (b === home) told.push(c[0] === 3 ? "It is many years since anyone burnt this country. Shrubs have closed over it, and there is less game in it."
        : c[0] === 2 ? "It is ten years since anyone burnt this country, and the shrubs are thickening." : "It is ten years since anyone burnt this country. It is no longer so open.");
    }
    // Shrubs grown thick, and then a long dry, or the growth that follows a flood.
    if (c[0] === 3 && share(latOf(Math.min(H - 1, y)), state.season) < 0.5 && (parched(state, x, y) || afterFlood(state, x, y))) ripe.push([c, x, y, b]);
  }
  if (ripe.length && random() < 0.25) {
    const [c, x, y, b] = ripe[Math.min(ripe.length - 1, Math.floor(random() * ripe.length))], km = Math.round(Math.hypot(x - state.x, y - state.y) * CELL_KM / 10) * 10;
    c[0] = 0; c[1] = state.turns; c[2] = -1; c[3] = state.turns;
    state.did.cover = 1; state.last.wildfire = 1;
    told.push("A great fire " + (b === home ? "has gone through the country around the camp" : "has gone through the country " + (km < 40 ? "close by" : "about " + km + " kilometres to the " + compass(x - state.x, y - state.y)))
      + ", where no one had burnt for many years. There will be nothing to eat there for half a year, and then it will be open country.");
  }
  return told;
}
const afterFlood = (state, x, y) => { const f = state.flood, n = f ? state.turns - f[1] - FLOOD_LASTS : -1; return n >= 0 && n < 8 && Math.hypot(f[0] % W - x, ((f[0] / W) | 0) - y) <= REACH; };
// 1 where a burn of the last year has come up green.
export const green = (state, cell) => { const lit = state.burnt ? state.burnt[cell] : undefined; return lit !== undefined && state.turns - lit >= 1 && state.turns - lit <= 4 ? 1 : 0; };

// A patchwork: 1 where the green ground at a camp has, within about 45
// kilometres, another burn made at least two seasons apart from it. New feed
// beside older cover brings more game than either alone. The game's own.
export function patch(state, cell) {
  if (!green(state, cell)) return 0;
  const lit = state.burnt[cell], x = cell % W, y = (cell / W) | 0;
  for (const k of Object.keys(state.burnt)) {
    const j = Number(k);
    if (j !== cell && state.turns - state.burnt[k] <= 8 && Math.abs(state.burnt[k] - lit) >= 2 && Math.hypot(j % W - x, ((j / W) | 0) - y) <= 5 * GRAIN) return 1;
  }
  return 0;
}

// Ground seed. In the dry inland, from 25,000 years ago, a band whose coming
// season would be lean can gather grass seed in summer or autumn and grind
// it, if it stays at the camp it is in: the work takes the season. That is
// the choice, to stay on worn ground or to walk and look for better. It is
// enough to live on, with no birth (a lean season brings none either), and
// the country wears a step faster. `cell` is where the band would camp. The
// rule is the game's own: see SOURCES.md for the stones.
export const SEED_FROM = 25000;
const SEED = 2;
export function seedAt(land, x, y, season, year) {
  const lat = latOf(y);
  return year <= SEED_FROM && season < 2 && lat < -20 && lat > -39.3 && land.rain[y * W + x] < 450;
}
// Would grinding carry a season with this much to eat out of lean? Not offered where it would not.
const worthIt = (total) => total < 4 && total + SEED >= 4;
// This works out the season's food as `camp` will, so a new term there is wanted here too. Shelter is left out: it is for winter only.
export function canGrind(state, land, cell) {
  const x = cell % W, y = (cell / W) | 0, next = nextSeason(state), turn = state.turns + 1;
  if (state.over || cell !== state.y * W + state.x || !seedAt(land, x, y, next, state.year - (next === 0 ? 1 : 0))) return false;
  if (knownWater(state, land, x, y, next) !== "water" || parched(state, x, y, turn)) return false;
  const food = knownFood(state, land, x, y, next), then = Object.assign({}, state, { turns: turn });
  if (!food) return false;
  const read = state.sign && state.sign[1] === state.turns && Math.abs(state.sign[0] % W - x) <= 2 && Math.abs(((state.sign[0] / W) | 0) - y) <= 2 ? 1 : 0;
  return !burntOut(state, land, cell) && worthIt(Math.max(0, food.total - tired(state, cell) - shut(state, land, cell)) + Math.min(2, state.meat || 0) + green(then, cell) + patch(then, cell) + read);
}

// Worn country. A season's camp eats down the country around it, out to two
// cells, and a longer stay eats it further. Rest brings it back one step in
// three seasons, so a round of three or more camps a year keeps each one
// fresh, and sitting at one water does not. `state.wear` holds cell, level
// and the turn of the last camp, three numbers to a camp. The game's own.
export const NEARBY = 2 * GRAIN;
const REST = 3, WORN = 4;
function wearOf(state, cell, turn) {
  const x = cell % W, y = (cell / W) | 0, w = state.wear || [];
  let most = 0;
  for (let k = 0; k < w.length; k += 3) {
    if (Math.abs(w[k] % W - x) > NEARBY || Math.abs(((w[k] / W) | 0) - y) > NEARBY) continue;
    most = Math.max(most, w[k + 1] - Math.floor(Math.max(0, turn - w[k + 2]) / REST));
  }
  return most;
}
// How much less there is to eat at a cell for being worn, 0 to 3, in the coming season or at `turn`.
export const tired = (state, cell, turn = state.turns + 1) => Math.min(3, wearOf(state, cell, turn));
// How many seasons of rest the country at a cell wants before it is fresh, counted from the coming season.
export function rest(state, cell) {
  let n = 0;
  while (n < WORN * REST && wearOf(state, cell, state.turns + 1 + n) > 0) n++;
  return n;
}
function wear(state, cell) {
  const level = Math.min(WORN, wearOf(state, cell, state.turns) + 1), w = state.wear || (state.wear = []);
  for (let k = w.length - 3; k >= 0; k -= 3) {
    if (w[k] === cell || w[k + 1] - Math.floor((state.turns - w[k + 2]) / REST) <= 0) w.splice(k, 3);
  }
  w.push(cell, level, state.turns);
  if (w.length > 90) w.splice(0, 3);
}

// The long dry. Now and then the rains fail across a whole country, about
// 150 kilometres around, and after two seasons' warning every water in it
// is gone for a year and a half. Only water beyond it, or kin beyond it,
// keeps a band then, which is what far country is carried for. `state.dry`
// is [x, y, first turn without water, last turn]. The game's own.
export const DRY = 16 * GRAIN;
const DRY_WARNS = 2, DRY_LASTS = 6;
export function parched(state, x, y, turn = state.turns) {
  const d = state.dry;
  return !!d && turn >= d[2] && turn <= d[3] && Math.hypot(x - d[0], y - d[1]) <= DRY;
}
// The turn the water at a cell will fail, if a dry is coming and has not begun; else -1.
export function failing(state, x, y) {
  const d = state.dry;
  return d && state.turns + 1 < d[2] && Math.hypot(x - d[0], y - d[1]) <= DRY ? d[2] : -1;
}

// Flood years, the opposite of the long dry and never at the same time as one.
// Now and then water comes down to the floor of a dry pan. `state.flood` is
// [floor, first turn with water]. The band hears two seasons ahead; then the
// water rises for two seasons, stands full for two, falls for two and is gone.
// The game's own: see SOURCES.md for the floods of recent times.
export const RISING = 1, FULL = 2, FALLING = 3;
const FLOOD_LASTS = 6;
export function floodAt(state, turn = state.turns + 1) {
  const f = state.flood, n = f ? turn - f[1] : -1;
  return n < 0 || n >= FLOOD_LASTS ? 0 : n < 2 ? RISING : n < 4 ? FULL : FALLING;
}
// The land as the coming season will find it: `land` itself, or with a floor
// under water. A pan someone living has walked is known to hold it, cell by
// cell, and in every season; so once it dries the band knows the pan in every
// season too, even one it has not seen there. That is meant.
export function flooded(state, land) {
  const stage = floodAt(state);
  if (!stage) return land;
  const near = others(land), keep = new Set(children(state, land).map((o) => o.y * W + o.x));     // water changes no one's camp but the band's
  const wet = flood(land, state.flood[0], stage === FULL ? 1 : 0.5, stage, keep);
  if (wet === land) return land;
  wet.others = near;
  for (const i of wet.flood.cells) if ((state.known[i] & SEEN) && !inSong(state, wet, i)) state.known[i] |= 15;
  return wet;
}
// Is the water at a camp flood water that the band knows of, and no other? Then it will not last.
export function byFlood(state, land, x, y) {
  let any = false;
  if (!land.flood) return false;
  for (let dy = -AROUND; dy <= AROUND; dy++) for (let dx = -AROUND; dx <= AROUND; dx++) {
    const nx = x + dx, ny = y + dy, i = ny * W + nx;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    if (inFlood(land, i)) any = any || ((state.known[i] & SEEN) > 0 && !inSong(state, land, i));
    else if ((land.water[i] & 15) === 15) return false;
  }
  return any;
}
// What the band knows of a pan: 2 if someone living has walked its floor, 1 if it is kept only in song, else 0.
export const knowsPan = (state, land, i) => (!(state.known[i] & SEEN) ? 0 : inSong(state, land, i) ? 1 : 2);
const panWay = (state, i) => ({ way: compass(i % W - state.x, ((i / W) | 0) - state.y), km: Math.max(10, Math.round(Math.hypot(i % W - state.x, ((i / W) | 0) - state.y) * CELL_KM / 10) * 10) });
// A pan near enough to walk to in two seasons, or -1. Chance is asked only where there is one.
function panFor(state, land, random) {
  const near = [...floors(land).keys()].filter((i) => Math.hypot(i % W - state.x, ((i / W) | 0) - state.y) <= REACH * 2);
  return near.length && random() < 1 / 40 ? near[Math.min(near.length - 1, Math.floor(random() * near.length))] : -1;
}
const seasonIn = (state, n) => SEASONS[(state.season + n) % 4];
// When the flood water will have gone, in words.
export function floodEnds(state) {
  const n = state.flood[1] + FLOOD_LASTS - state.turns;
  return (n > 4 ? "in a little over a year, by the " : n === 4 ? "in a year, by the " : "by the ") + seasonIn(state, n);
}
// What a season's end brings: the flood under way, or word of a new one.
function floodNews(state, land, random) {
  const told = [], f = state.flood;
  if (f) {
    const n = state.turns + 1 - f[1], { way, km } = panWay(state, f[0]), here = byFlood(state, land, state.x, state.y);
    if (n === 0) told.push((knowsPan(state, land, f[0]) === 2 ? "Water is spreading over the floor of the pan to the " + way + ", about " + km + " kilometres away." : "Water is spreading over the floor of a pan somewhere to the " + way + ".") + " It will rise for two seasons.");
    else if (n === 2) told.push("The flood water to the " + way + " stands full, and the birds have come to it in great numbers. Fish breed in it. It will not last: " + floodEnds(state) + " it will be gone.");
    else if (n === 4 || n === 5) told.push((here ? "The water by the camp is flood water, and it is falling. " : "The flood water to the " + way + " is falling. ")
      + (n === 4 ? "It will last two seasons more, and " : "It will last one season more, and ") + floodEnds(state) + " it will be gone.");
    else if (n === 6) told.push(here ? "The water by the camp was flood water, and it has gone. The band must walk to water that lasts." : "The flood water to the " + way + " has gone, and the pan is dry.");
    if (n < FLOOD_LASTS + 24) return told;
  }
  if (state.people <= 6 || state.turns < 16 || (state.dry && state.turns <= state.dry[3])) return told;
  const pan = panFor(state, land, random);
  if (pan < 0) return told;
  state.flood = [pan, state.turns + 3]; state.did.flood = 1; state.last.flood = 1;
  const { way, km } = panWay(state, pan), knows = knowsPan(state, land, pan), when = seasonIn(state, 3);
  told.push("Water is running inland, from rain that fell far off. " + (knows === 2 ? "It is coming down to the dry pan about " + km + " kilometres to the " + way + ", and will be there by the " + when + "."
    : knows === 1 ? "The band has a song of a dry pan to the " + way + ", and will have to look for it. The water will be there by the " + when + "."
      : "Water birds are going over to the " + way + ". Someone who followed them might find it standing by the " + when + ". No one in the band has walked that country.")
    + " It will last a year and a half.");
  return told;
}

// Lasting water beyond the reach of a long dry, as far as the band knows:
// 2 if someone living has walked some, 1 if it is kept only in song, else 0.
export function waterBeyond(state, land, x, y) {
  let best = 0;
  const R = 45 * GRAIN;
  for (let ny = Math.max(0, y - R); ny <= Math.min(H - 1, y + R) && best < 2; ny++) for (let nx = Math.max(0, x - R); nx <= Math.min(W - 1, x + R); nx++) {
    const i = ny * W + nx, d = Math.hypot(nx - x, ny - y);
    if (d <= DRY || d > R || land.ocean[i] || land.kind[i] === LAKE || (land.water[i] & 15) !== 15 || (state.known[i] & 15) !== 15) continue;
    if (inSong(state, land, i)) best = Math.max(best, 1); else { best = 2; break; }
  }
  return best;
}

// Reading country on foot. A band that has looked at three things at its
// camp knows where water stands there in every season, for about 55
// kilometres around; one that has looked at everything the camp shows, for
// about 85. Returns the words, or "" if nothing new came of it. The game's own.
export function scout(state, land, seen, all) {
  const here = state.y * W + state.x, r = all > 0 && seen >= all ? HOME : seen >= 3 ? SIGHT + 2 * GRAIN : 0;
  if (!r || state.over || (state.read && state.read[0] === here && state.read[1] >= r)) return "";
  const season = state.season;
  for (let s = 0; s < 4; s++) { state.season = s; look(state, land, state.x, state.y, r); }
  state.season = season; state.read = [here, r];
  return r === HOME ? "The band has looked at everything this camp has to show. It knows where water stands in every season for about 85 kilometres around."
    : "On foot the band has read this country. It knows where water stands in every season for about 55 kilometres around.";
}

// The tracks read on foot tell where the game will be in the coming season.
export function sign(state) { state.sign = [state.y * W + state.x, state.turns]; }

// The band's round: the camps with water of its last two years, nearest in
// time first, the camp it is at now leading. At most six, and none farther
// than two seasons' walk. A band left for a generation keeps this round.
export function round(state, land) {
  const here = state.y * W + state.x, out = [here];
  const add = (i) => {
    if (out.length < 6 && !out.includes(i) && !closed(land, i)
      && Math.hypot(i % W - state.x, ((i / W) | 0) - state.y) <= REACH * 2) out.push(i);
  };
  // Camps kept before this band left another are that band's now.
  const since = leftHome(state);
  for (let k = state.log.length - 3, n = 0; k >= 0 && n < 8 && state.turns - n > since; k -= 3, n++) if (state.log[k + 2] !== 0) add(state.log[k]);
  if (state.log.length < 24) for (const i of state.round || []) add(i);
  return out;
}

// Spend the coming season at a cell. Returns the words for what happened.
export function camp(state, land, target, found, random = Math.random, grind = false) {
  if (state.over) return [];
  if (closed(land, target)) target = state.y * W + state.x;      // no camp on the water
  const told = [];
  const path = pathTo(found, target);
  state.season = nextSeason(state);
  if (state.season === 0) state.year -= 1;
  state.turns += 1;
  const inSongBefore = state.walked.reduce((n, v) => n + (v === LOST), 0);
  for (const i of path) look(state, land, i % W, (i / W) | 0, SIGHT);
  const moved = path.length > 1;
  state.x = target % W; state.y = (target / W) | 0;
  look(state, land, state.x, state.y, SIGHT + 2 * GRAIN);
  const found2 = inSongBefore - state.walked.reduce((n, v) => n + (v === LOST), 0);
  const season = SEASONS[state.season];
  const km = Math.round((found.cost.get(target) || 0) * CELL_KM / 10) * 10;
  // How far in all, and how much of it over water, measured along the way taken.
  let long = 0, afloat = 0;
  for (let k = 1; k < path.length; k++) {
    const d = Math.hypot(path[k] % W - path[k - 1] % W, ((path[k] / W) | 0) - ((path[k - 1] / W) | 0));
    long += d; if (land.ocean[path[k]] || land.ocean[path[k - 1]]) afloat += d;
  }
  const tens = (cells) => Math.max(10, Math.round(cells * CELL_KM / 10) * 10);
  if (afloat) {
    state.did.raft = 1;
    told.push("The band goes about " + tens(long) + " kilometres, " + (afloat >= long - 0.5 ? "nearly all" : "some " + tens(afloat)) + " of it by water, and makes camp for the " + season + ".");
  } else if (moved) told.push("The band walks about " + km + " kilometres and makes camp for the " + season + ".");
  else told.push("The band stays where it is for the " + season + ".");
  if (found2 > 0) told.push("The band walks country it knew only from song, and finds it as the song has it. It is walked country again.");
  // Age: those whose time has come this season.
  let old = 0;
  for (let k = 0; k < state.folk.length && state.folk.length > 2;) {
    if (state.folk[k + 1] > state.turns) { k += 2; continue; }
    if (Life.spared(state, k)) told.push(Life.close(state, false) + " Choose a child of the band to follow.");
    else told.push((k === 0 ? "The eldest of the band dies" : "One of the old people dies") + ", aged about "
      + Math.round((state.turns - state.folk[k]) / 4) + ".");
    state.folk.splice(k, 2); old += 1;
  }
  state.people -= old; state.died += old;
  if (old) gone(state, land, told);
  // No water at the camp: kin within a season's walk take the band in.
  let at = target, guest = null;
  const wet = (x, y) => hasWater(land, x, y, state.season) && !parched(state, x, y);
  const taken = hasWater(land, state.x, state.y, state.season) && parched(state, state.x, state.y);
  if (!wet(state.x, state.y)) {
    guest = refuge(state, land, state.x, state.y, (o) => !parched(state, o.x, o.y));
    if (guest) {
      told.push((taken ? "The long dry has taken the water here" : "There is no water here in the " + season) + ". The band walks on to its kin at the water to the "
        + compass(guest.x - state.x, guest.y - state.y) + ", and they take it in.");
      state.x = guest.x; state.y = guest.y; at = guest.y * W + guest.x;
      look(state, land, state.x, state.y, SIGHT + 2 * GRAIN);
      state.kin[guest.id][2] = 1; state.did.guest = 1;
    }
  }
  const good = wet(state.x, state.y);
  // Food: what the country gives, less what a long stay has used up, plus
  // what was brought in from the hunt on foot last season.
  const food = foodAt(land, state.x, state.y, state.season);
  const worn = tired(state, at, state.turns), fed = Math.min(2, state.meat || 0);
  wear(state, at);
  const patched = patch(state, at), grown = green(state, at) + patched;
  // The tracks read on foot last season, at this camp or beside it.
  const read = state.sign && state.sign[1] === state.turns - 1 && Math.abs(state.sign[0] % W - state.x) <= 2 && Math.abs(((state.sign[0] / W) | 0) - state.y) <= 2 ? 1 : 0;
  state.sign = null;
  const cold = bitter(land, state.x, state.y, state.season, state.year), out = cold ? sheltered(land, state.x, state.y) : "";
  const scrub = shut(state, land, at), ash = burntOut(state, land, at, state.turns);
  if (ash) food.list.length = 0;
  let total = (ash ? 0 : Math.max(0, food.total - worn - scrub - (guest ? 2 : 0))) + fed + grown + read + (out ? 1 : 0);      // two bands on one water
  const ground = !!grind && !moved && good && !guest && seedAt(land, state.x, state.y, state.season, state.year) && worthIt(total);
  if (ground) { total += SEED; food.list.push(["seed", SEED]); wear(state, at); }
  const eaten = listed(food.list.map((f) => FOOD_WORDS[f[0]]));
  let mark = good ? 1 : 0;
  state.meat = 0;
  state.last = { foods: food.list.map((f) => f[0]), total, worn, fed, good, born: 0, died: old, moved, km, lost: 0, guest: guest ? 1 : 0,
    lee: out, cold: cold ? 1 : 0 };
  let hard = 0;
  if (guest) told.push("Two bands are on one water, and there is less for each.");
  if (worn >= 2) told.push("The band has camped in this country too long. Food near the camp is hard to find, and the country wants rest.");
  else if (worn) told.push("The band was in this country not long ago, and food near the camp is harder to find.");
  if (ash) told.push("The great fire has left nothing to eat here.");
  else if (scrub) told.push("Shrubs have closed over this country, and there is less game in it.");
  if (patched) told.push("The country near the camp was burnt at different times: new feed lies beside older cover, and it has brought more small game than one burn would.");
  else if (grown) told.push("New growth on the ground the band burnt has brought small game to it.");
  if (read && good) told.push("The band had read the tracks here, and knew where the game would be.");
  if (out && good) told.push(out === "rock" ? "The winter is bitter, but there is rock at the camp’s back and it keeps the wind off."
    : "The winter is bitter, but the hills keep some of the wind off the camp.");
  if (ground) told.push("The band gathers grass seed and grinds it on stone. It is a season’s work, and it carries the band through a season that would have been lean.");
  if (good) {
    if (fed) told.push("The band comes to the season well fed from the hunt.");
    if (total >= 6) {
      told.push("There is water here and plenty to eat: " + eaten + ". It is a good season.");
      if (state.people < 50 && random() < 0.4) { birth(state, random); told.push("A child is born."); }
    } else if (total >= 4) {
      told.push("There is water here, and enough to eat: " + eaten + ".");
      if (!ground && state.people < 50 && random() < 0.2) { birth(state, random); told.push("A child is born."); }
    } else {
      mark = 2;
      told.push("There is water here but little to eat" + (eaten ? ": " + eaten : "") + ". It is a lean season.");
      if (random() < 0.25) { take(state, random); hard = 1; told.push("One person dies."); }
    }
  } else {
    const lost = Math.max(1, Math.round(state.people * 0.15));
    for (let n = 0; n < lost; n++) take(state, random);
    hard = lost;
    told.push((taken ? "The long dry has taken the water here" : "There is no water here in the " + season) + ". The band digs for it and goes thirsty.");
    told.push(lost === 1 ? "One person dies." : lost + " people die.");
  }
  if (hard) gone(state, land, told);
  // The sea shore gives shell, and the band carries it on.
  if (state.shell < 0 && food.list.some((f) => f[0] === "shore")) {
    state.shell = at; state.last.shell = 1; state.did.shell = 1;
    told.push("The band gathers shell at the shore to carry with it.");
  }
  // Another band near the camp: the two meet.
  const said = told.length;
  for (const line of meet(state, land, good && total >= 4, !!guest)) told.push(line);
  for (const line of gather(state, land, good && total >= 6 && !guest)) told.push(line);
  for (const line of Plans.check(state, land)) told.push(line);
  const withKin = told.length > said;
  for (const line of thinning(state, land)) told.push(line);
  // Far country that rests on the eldest alone: said once for each stretch.
  const thin = few(state)[0];
  if (thin && thin.n === 1 && state.warned !== thin.stamp && state.people > 6) {
    state.warned = thin.stamp;
    const km = Math.round(Math.hypot(thin.x - state.x, thin.y - state.y) * CELL_KM / 10) * 10;
    const mine = Life.index(state) === 0;
    told.push((mine ? "Only the one you follow, the eldest now at about " + ages(state)[0] + "," : "Only the eldest, who is about " + ages(state)[0] + ",")
      + " has walked the country about " + km + " kilometres to the " + compass(thin.x - state.x, thin.y - state.y)
      + (mine ? ". Walk it again while they live, or the band will know it only from song." : ". Walk it again while the eldest lives, or the band will know it only from song."));
  }
  // The long dry: its end, and now and then a new one, told two seasons ahead.
  if (state.dry && state.turns === state.dry[3] + 1) told.push("The rains have come back. Water stands again in the country the long dry took.");
  for (const line of floodNews(state, land, random)) told.push(line);
  const inFloodYears = state.flood && state.turns + 1 < state.flood[1] + FLOOD_LASTS;
  if (!inFloodYears && state.people > 6 && state.turns >= 16 && (!state.dry || state.turns > state.dry[3] + 24) && random() < 1 / 30) {
    state.dry = [state.x, state.y, state.turns + 1 + DRY_WARNS, state.turns + DRY_WARNS + DRY_LASTS];
    state.did.dry = 1; state.last.dry = 1;
    told.push("The rains have failed. Water is falling across this country, for about 150 kilometres around the camp. By the "
      + SEASONS[(state.season + 1 + DRY_WARNS) % 4] + " it will be gone, and the dry will last a year and a half. The band must walk to water beyond it, or to kin beyond it.");
  }
  for (const line of tend(state, land, random)) told.push(line);
  // The life the player follows: what this season added to it.
  for (const line of Life.season(state, { km: moved ? km : 0, sung: found2 > 0, kin: withKin, dry: !!state.last.dry })) told.push(line);
  if (state.people <= 6) {
    state.over = true;
    told.push("Too few are left to keep a camp. They walk to their kin in the next country, and take with them what they know of this one.");
  }
  // The record: where the band lived this season, how many it was, and how the season went.
  state.log.push(at, state.people, mark);
  state.well = mark === 1 ? Math.min(99, (state.well || 0) + 1) : 0;      // good seasons one after another
  if (state.log.length > 9000) fold(state, 1000);
  ended(state, told);
  return told;
}

// News a player should not miss: a death, water gone or going, country
// slipping into song, a tie about to lapse, the end. The map's folded panel
// opens itself for these. Each is the opening, or the close, of a line told
// in this file or in js/others.js, and tools/check.mjs holds them to it.
const GRAVE = [
  /^The eldest of the band dies/, /^One of the old people dies/, /Choose a child of the band to follow\.$/,
  /^One person dies\.$/, /^\d+ people die\.$/,
  /^The long dry has taken the water here/, /^There is no water here in the /, /^The rains have failed/, /^A great fire has gone through the country around the camp/, /^The water by the camp (is|was) flood water/,
  /^Only the eldest,/, /^Only the one you follow,/, /^No one now living has walked/,
  /^The band has camped in this country too long/, /^It is \d+ years since the band met its kin/,
  /^Too few are left to keep a camp/, /^The game stops here/,
];
export const grave = (line) => GRAVE.some((r) => r.test(line));
// News worth a look that is not grave: the folded panel does not open for it, but its button is marked.
export const notable = (line) => /It is a lean season\.$/.test(line) || /^Two bands are on one water/.test(line)
  || /^The plan is kept: |^The plan cannot be kept\.|^The time for the plan has gone by\.|^One season is left for the plan: /.test(line);
// A warning that is told again every season the band stays: news the first time only.
export const standing = (line) => /^The band has camped in this country too long/.test(line);

// The game stops when ships come from Britain.
const ENDING = "The game stops here, about " + ENDS + " years ago, when ships came from Britain. What followed is in the field book, under What came of it. The peoples of this land are here still.";
function ended(state, told) {
  if (state.over || state.year > ENDS) return false;
  state.year = ENDS; state.over = true; state.ended = 1;
  told.push(ENDING);
  return true;
}

// The long record. The log holds the seasons played one by one. Its oldest
// entries are folded into `old`, which keeps for each place how many seasons
// the band has lived there, the first and last turn, and how many it was;
// into `ways`, the walks between camps; and into `past`, the tallies.
// `count` is how many entries to fold: all of them if it is left out.
function fold(state, count) {
  const n = state.log.length / 3, k1 = Math.min(n, count === undefined ? n : count), first = state.turns - (n - 1);
  const old = state.old || (state.old = {}), ways = state.ways || (state.ways = []);
  const past = state.past || (state.past = { seasons: 0, good: 0, dry: 0, lean: 0, most: state.people, least: state.people });
  for (let k = 0; k < k1; k++) {
    const i = state.log[k * 3], p = state.log[k * 3 + 1], m = state.log[k * 3 + 2], turn = first + k;
    const s = old[i] || (old[i] = [0, turn, turn, p]);
    s[0] += 1; s[2] = turn; s[3] = p;
    past.most = Math.max(past.most, p); past.least = Math.min(past.least, p);
    if (turn > 0 && m !== 3) { past.seasons += 1; if (m === 2) past.lean += 1; else if (m) past.good += 1; else past.dry += 1; }
    const next = k + 1 < n ? state.log[k * 3 + 3] : i;
    if (next !== i && ways.length < 1200 && !ways.some((v, w) => w % 2 === 0 && ((v === i && ways[w + 1] === next) || (v === next && ways[w + 1] === i)))) ways.push(i, next);
  }
  state.log.splice(0, k1 * 3);
}

// How well the country around a camp would keep a band through a year: in
// how many seasons there is water within its range, and what there is to
// eat by that water, at the best place in each season.
const BESTS = new WeakMap();
function bests(land, x, y) {
  let made = BESTS.get(land);
  if (!made) BESTS.set(land, made = new Map());
  const key = y * W + x;
  if (made.has(key)) return made.get(key);
  const out = [];
  for (let s = 0; s < 4; s++) {
    let best = -1;
    for (let dy = -RANGE; dy <= RANGE; dy++) for (let dx = -RANGE; dx <= RANGE; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H || dx * dx + dy * dy > RANGE * RANGE + 1) continue;
      const i = ny * W + nx;
      if (closed(land, i) || !hasWater(land, nx, ny, s)) continue;
      const t = foodAt(land, nx, ny, s).total;
      if (t > best) best = t;
    }
    out.push(best);
  }
  made.set(key, out);
  return out;
}
// The same for a round of camps: in each season the band is at the best of them.
export function countryOf(land, cells) {
  let seasons = 0, food = 0;
  const each = cells.map((i) => bests(land, i % W, (i / W) | 0));
  for (let s = 0; s < 4; s++) {
    const best = Math.max(...each.map((b) => b[s]));
    if (best >= 0) { seasons += 1; food += best; }
  }
  return { seasons, food: seasons ? food / seasons : 0 };
}
export const country = (land, x, y) => countryOf(land, [y * W + x]);
// What the country of the band's round would keep through a year.
export const outlook = (state, land) => countryOf(land, round(state, land));

// How many people that country keeps: the game's own figures.
export const keeps = (c) => (c.seasons === 4 ? (c.food >= 6 ? 40 : c.food >= 4.5 ? 30 : 20) : c.seasons === 3 ? 14 : 0);

// Is there a pan that a flood could fill within a season's walk of any of these camps?
const panNear = (land, cells) => [...floors(land).keys()].some((p) => cells.some((i) => Math.hypot(p % W - i % W, ((p / W) | 0) - ((i / W) | 0)) <= REACH));

// The nearest cell within `r` cells that passes `ok`, or -1.
function nearest(x, y, r, ok) {
  let best = -1, least = r + 1;
  for (let ny = Math.max(0, y - r); ny <= Math.min(H - 1, y + r); ny++) for (let nx = Math.max(0, x - r); nx <= Math.min(W - 1, x + r); nx++) {
    const d = Math.hypot(nx - x, ny - y);
    if (d < least && ok(ny * W + nx, nx, ny)) { least = d; best = ny * W + nx; }
  }
  return best;
}

// Leave the band at its camp for a generation: twenty-five years. `land` is
// the land as it is at the end of those years, and `was` what the country
// around the camp was at their start ({ seasons }). Returns the words, the
// births and deaths, and `stop` if something happened that the band's
// keeper should see before more time passes. `alone` is true when more than
// one generation is to pass: then a big band splits by itself, and `left` is
// how many went. The rules are the game's own.
export function generation(state, land, random = Math.random, was, alone = false) {
  const out = { told: [], born: 0, died: 0, left: 0, stop: false };
  if (state.over) return out;
  const told = out.told, before = state.people, season = state.season;
  // The round the band keeps, and what it knows of water beyond a long dry, as the years begin.
  const kept = round(state, land), beyond = waterBeyond(state, land, state.x, state.y);
  // Does the band burn the squares it keeps? A burn in the four years before
  // it was left is taken as its habit, and kept until it is led again for two
  // years or more.
  const led = state.log.length / 3 > 8;
  for (const i of kept) if (burnable(land, i)) coverOf(state, land, i);
  for (const key of Object.keys(state.cover || {})) { const c = state.cover[key]; if (c[2] >= 0 && state.turns - c[2] <= 16) c[4] = 1; else if (led) c[4] = 0; }
  fold(state);
  state.turns += GEN; state.year -= GEN / 4; state.meat = 0; state.burnt = {};
  state.wear = []; state.dry = null; state.flood = null; state.sign = null; state.read = null; state.plan = null;
  let x = state.x, y = state.y;
  const from = y * W + x, dry = (i) => !closed(land, i);
  const km = (i) => Math.round(Math.hypot(i % W - x, ((i / W) | 0) - y) * CELL_KM / 10) * 10;
  state.last = { foods: [], total: 0, worn: 0, fed: 0, good: true, born: 0, died: 0, moved: false, km: 0, lost: 0, guest: 0, years: GEN / 4 };
  told.push("Twenty-five years pass.");
  // The sea, or a lake, has come over the camp.
  if (!dry(from)) {
    const to = nearest(x, y, 80 * GRAIN, dry);
    if (to < 0) { state.over = true; told.push("The water has covered this country, and the people have gone to their kin in the next."); out.stop = true; return out; }
    told.push((land.ocean[from] ? "The sea has come in over the old camp. " : "Water stands over the old camp. ")
      + "The band has moved to dry ground about " + Math.max(10, km(to)) + " kilometres to the " + compass(to % W - x, ((to / W) | 0) - y) + ".");
    if (land.ocean[from]) { state.did.sea = 1; state.last.sea = 1; }
    x = to % W; y = (to / W) | 0; state.last.moved = true; out.stop = true;
  }
  // Water in too few seasons: the band walks until it finds water that lasts.
  let ring = [y * W + x, ...kept.filter((i) => i !== from && i !== y * W + x && dry(i))];
  let c = countryOf(land, ring), failed = false;
  if (c.seasons < 3) {
    const all = (i, nx, ny) => dry(i) && [0, 1, 2, 3].every((s) => hasWater(land, nx, ny, s));
    const to = nearest(x, y, 45 * GRAIN, all);
    out.stop = true; state.last.good = false;
    if (to < 0) {
      state.over = true;
      told.push("In these years the water failed here, and there is none that lasts within the band’s reach. The people leave this country and go to their kin in the next. They take with them what they know of it.");
      state.x = x; state.y = y;
      state.log = [y * W + x, state.people, 3];
      return out;
    }
    told.push("In these years the water near the camp failed. The band walked about " + Math.max(10, km(to)) + " kilometres to the "
      + compass(to % W - x, ((to / W) | 0) - y) + ", to water that lasts. It was a hard crossing.");
    x = to % W; y = (to / W) | 0; failed = true; state.last.moved = true; state.did.failed = 1;
    ring = [to]; c = country(land, x, y);
  } else if (was && was.seasons === 4 && c.seasons === 3) {
    told.push("Water can no longer be found near here in every season of the year."); out.stop = true;
  } else if (was && was.seasons === 3 && c.seasons === 4) told.push("There is water near here in every season now.");
  state.x = x; state.y = y;
  if (ring.length > 1) told.push("The band kept its round of " + ["two", "three", "four", "five", "six"][ring.length - 2] + " camps, and the country of all of them fed it.");
  // Open country and closed: from COVER_FROM years ago, the squares of the round go a step one way or the other.
  // Before that no source says people opened the country, or let it close: it is as the game has it everywhere.
  const squares = [...new Set(ring.filter((i) => burnable(land, i)).map(blockOf))];
  for (const i of ring) if (burnable(land, i)) coverOf(state, land, i);
  if (state.year >= COVER_FROM) for (const key of Object.keys(state.cover || {})) state.cover[key][0] = 1;
  else for (const b of squares) {
    const cover = state.cover[b], was0 = cover[0];
    cover[0] = Math.max(0, Math.min(3, was0 + (cover[4] ? -1 : 1)));
    if (b === blockOf(y * W + x) && cover[0] !== was0) {
      if (cover[0] % 3 === 0) state.did.cover = 1;
      if (cover[0] === 3) told.push("No one has burnt the country of the camp in these years. Shrubs have closed over it, and it keeps fewer people.");
      else if (cover[0] === 0) told.push("The band has gone on burning the country of the camp, a little at a time, and it is open.");
    }
  }
  for (const key of Object.keys(state.cover || {})) { const cover = state.cover[key]; cover[1] = state.turns; cover[2] = cover[3] = -1; }
  const holds = Math.max(0, keeps(c) - Math.round(4 * ring.filter((i) => shut(state, land, i)).length / ring.length));
  // People: the old die, and the country decides how many the band can be.
  let want = failed ? Math.round(before * 0.67) : before + Math.max(-10, Math.min(6, holds - before)) + Math.floor(random() * 3) - 1;
  want = Math.max(0, Math.min(50, want));
  // A long dry comes in most generations. What the band knows of water beyond it decides the cost.
  if (!failed && before > 6 && random() < 0.6) {
    const toll = beyond === 2 ? 0 : beyond === 1 ? 1 : Math.max(2, Math.round(before * 0.12));
    want = Math.max(0, want - toll);
    state.last.dry = 1; state.did.dry = 1;
    told.push("A long dry came in those years. " + (beyond === 2 ? "The band walked to water it knew beyond it, and came through whole."
      : beyond === 1 ? "The band had only a song to follow to water beyond it. It found the water, and lost one person on the way."
        : "The band knew of no water beyond it, and " + toll + " people died."));
  }
  // Flood water at a pan within a season's walk of the round, in about one generation in three: plenty for a time.
  if (!failed && before > 6 && panNear(land, ring) && random() < 1 / 3) {
    want = Math.min(50, want + 2); state.last.flood = 1; state.did.flood = 1;
    told.push("Flood water came to a pan within a season\u2019s walk in those years. The band lived well beside it until it dried.");
  }
  let died = 0, born = 0;
  for (let k = 0; k < state.folk.length;) {
    if (state.folk[k + 1] > state.turns) { k += 2; continue; }
    state.folk.splice(k, 2); died += 1;
  }
  state.people = state.folk.length / 2; state.died += died;
  while (state.folk.length / 2 > want) { take(state, random); died += 1; }
  while (state.folk.length / 2 < want) {
    const birth = state.turns - Math.floor(random() * GEN);
    state.folk.push(birth, lifeEnds(birth, state.turns, random)); born += 1;
  }
  const pairs = [];
  for (let k = 0; k < state.folk.length; k += 2) pairs.push([state.folk[k], state.folk[k + 1]]);
  state.folk = pairs.sort((a, b) => a[0] - b[0]).flat();
  state.people = state.folk.length / 2; state.born += born;
  Life.generation(state, told);
  state.last.born = born; state.last.died = died; out.born = born; out.died = died;
  const count = (n, one, many) => (n === 1 ? "one " + one : n + " " + many);
  told.push("In that time " + count(died, "person has", "people have") + " died and " + count(born, "child has", "children have")
    + " been born. The band is " + state.people + " people" + (holds < before - 3 && !failed ? ", and this country keeps fewer than it did." : "."));
  // The band knows its own country in every season; the rest rests on who is left.
  // The camps of its round stay walked country too.
  for (let s = 0; s < 4; s++) { state.season = s; ring.forEach((i, k) => look(state, land, i % W, (i / W) | 0, k ? SIGHT + 2 * GRAIN : HOME)); }
  state.season = season;
  gone(state, land, told);
  notice(state, land);
  told.push(...resettle(state, land));
  state.well = state.last.good && state.people >= before ? Math.max(state.well || 0, 8) : 0;   // a generation that fared well
  // Left to itself, a band that has grown big splits evenly, at most once in ten
  // generations, and to an empty square before a neighbour's.
  if (alone && canSplit(state) && state.turns - lastSplit(state) >= SOON) {
    const to = newHomes(state, land, true).sort((a, b) => a.kin - b.kin || b.worth - a.worth)[0];
    if (to) { const n = state.people; told.push(...split(state, land, "even", to.cell)); out.left = n - state.people; }
  }
  // The hands: a hundred seasons more at this place.
  // Shared among the camps of the round, the most at the camp the band is left at.
  const at = y * W + x, each = Math.floor((GEN - 1) / ring.length);
  ring.forEach((i, k) => {
    const s = state.old[i] || (state.old[i] = [0, state.turns - GEN + 1, state.turns, state.people]);
    s[0] += k ? each : GEN - 1 - each * (ring.length - 1); s[2] = state.turns - 1; s[3] = state.people;
    if (k && state.ways.length < 1200) state.ways.push(ring[k - 1], i);
  });
  state.round = ring.slice();
  state.past.most = Math.max(state.past.most, state.people); state.past.least = Math.min(state.past.least, state.people);
  if (from !== at && state.ways.length < 1200) state.ways.push(from, at);
  state.log = [at, state.people, 3];
  state.deep.push(state.turns, state.people);
  if (state.deep.length > 4000) state.deep.splice(0, 2);
  if (state.people <= 6) {
    state.over = true; out.stop = true;
    told.push("Too few are left to keep a camp. They walk to their kin in the next country, and take with them what they know of this one.");
  } else if (state.people <= 10) out.stop = true;
  if (ended(state, told)) out.stop = true;
  return out;
}

// The way from one cell to another, in words. South is down the map.
export const compass = (dx, dy) => ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"][((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) % 8) + 8) % 8];

function birth(state, random) {
  state.folk.push(state.turns, lifeEnds(state.turns, state.turns, random));
  state.people += 1; state.born += 1; state.last.born = 1;
}

// Hardship takes one person. The very young and the old are the likeliest.
function take(state, random) {
  const w = [];
  let sum = 0;
  for (let k = 0; k < state.folk.length; k += 2) {
    // The one whose life is followed is passed over while anyone else is left.
    const age = (state.turns - state.folk[k]) / 4, v = Life.spared(state, k) && state.folk.length > 2 ? 0 : age < 5 ? 3 : age > 45 ? 2 + (age - 45) / 5 : 1;
    w.push(v); sum += v;
  }
  let r = random() * sum, k = 0;
  while (k < w.length - 1 && r >= w[k]) { r -= w[k]; k++; }
  state.folk.splice(k * 2, 2);
  state.people -= 1; state.died += 1; state.last.died += 1;
}

// After a death, or a parting: forget what no one here carries, and say so.
function gone(state, land, told, who = "No one now living has") {
  const lost = fade(state, land);
  if (!lost) return;
  if (state.last) state.last.lost = lost.cells;
  const dx = lost.x - state.x, dy = lost.y - state.y, km = Math.round(Math.hypot(dx, dy) * CELL_KM / 10) * 10;
  const way = compass(dx, dy);
  told.push(who + " walked the country " + (km < 40 ? "close by" : "about " + km + " kilometres to the " + way)
    + ". It is kept in song now" + (lost.water ? ": the band knows there is water there in " + seasonWords(lost.water) + ", but not where." : "."));
}

// How many living people carry country last walked at `stamp`.
function carriers(state, stamp) {
  let n = 0;
  for (let k = 0; k < state.folk.length; k += 2) if (state.folk[k] + MIND <= stamp) n++;
  return n;
}

// Every square that no one living carries is from now on kept in song.
// Nothing is thrown away: the cells keep what was known, and the square is
// marked, so that walking it again brings all of it back. Returns how many
// cells went into song, where their middle is, and whether the song tells
// of water there, or null.
export function fade(state, land) {
  if (!state.folk.length) return null;
  const floor = Math.min(state.folk[0] + MIND, state.turns);     // the eldest's tenth year
  let cells = 0, sx = 0, sy = 0, water = 0;
  for (let b = 0; b < state.walked.length; b++) {
    const s = state.walked[b];
    if (s <= LOST || s >= floor) continue;
    state.walked[b] = LOST;
    const x0 = (b % BW) * BLOCK, y0 = ((b / BW) | 0) * BLOCK;
    let had = 0;
    for (let y = y0; y < Math.min(H, y0 + BLOCK); y++) for (let x = x0; x < Math.min(W, x0 + BLOCK); x++) {
      const i = y * W + x;
      if (land.ocean[i] || land.kind[i] === LAKE || !(state.known[i] & 15)) continue;
      had++;
    }
    water |= sungOf(state, land, b);
    cells += had; sx += (x0 + BLOCK / 2) * had; sy += (y0 + BLOCK / 2) * had;
  }
  return cells ? { cells, x: sx / cells, y: sy / cells, water } : null;
}

// What the song holds of one square: a bit for each season in which the
// band once saw water somewhere in it.
export function sungOf(state, land, b) {
  const x0 = (b % BW) * BLOCK, y0 = ((b / BW) | 0) * BLOCK;
  let mask = 0;
  for (let y = y0; y < Math.min(H, y0 + BLOCK); y++) for (let x = x0; x < Math.min(W, x0 + BLOCK); x++) {
    const i = y * W + x;
    if (!land.ocean[i] && land.kind[i] !== LAKE) mask |= state.known[i] & land.water[i] & 15;
  }
  return mask;
}

// Is this cell in country that is kept only in song?
export const inSong = (state, land, i) => !!state.walked && state.walked[blockOf(i)] === LOST && !land.ocean[i] && (land.kind[i] !== LAKE || inFlood(land, i));

// The same for every square at once, for drawing: 0 where the square is
// not in song, else 16 plus the seasons the song tells of water.
export function songMap(state, land) {
  const out = new Uint8Array(BW * BH);
  for (let b = 0; b < out.length; b++) if (state.walked[b] === LOST) out[b] = 16 | sungOf(state, land, b);
  return out;
}

// The stretches of country kept only in song: squares that touch are one
// stretch. Each has its middle, its size in squares and its seasons of water.
export function songs(state, land) {
  const done = new Uint8Array(BW * BH), out = [];
  for (let b = 0; b < done.length; b++) {
    if (done[b] || state.walked[b] !== LOST) continue;
    const g = { squares: 0, x: 0, y: 0, water: 0 }, open = [b];
    done[b] = 1;
    while (open.length) {
      const c = open.pop(), cx = c % BW, cy = (c / BW) | 0;
      g.squares++; g.x += cx * BLOCK + BLOCK / 2; g.y += cy * BLOCK + BLOCK / 2; g.water |= sungOf(state, land, c);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy, n = ny * BW + nx;
        if (nx < 0 || ny < 0 || nx >= BW || ny >= BH || done[n] || state.walked[n] !== LOST) continue;
        done[n] = 1; open.push(n);
      }
    }
    g.x = Math.min(W - 1, Math.round(g.x / g.squares)); g.y = Math.min(H - 1, Math.round(g.y / g.squares));
    out.push(g);
  }
  return out.sort((p, q) => q.squares - p.squares).slice(0, 8);
}

// The seasons of a mask, in words.
export function seasonWords(mask) {
  const names = SEASONS.filter((n, k) => mask & (1 << k));
  return names.length === 4 ? "every season" : names.length < 2 ? names.join("") : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
}

// What is carried of a cell: how many living people have walked it and how
// many years ago it was last walked. `sung` if it is kept only in song.
export function carried(state, i) {
  const s = state.walked[blockOf(i)];
  if (s === LOST) return { n: 0, sung: true };
  if (s === NEVER) return { n: 0, sung: false };
  return { n: carriers(state, s), years: Math.round((state.turns - s) / 4), sung: false, mine: Life.keeps(state, s) };
}

// One number for each square of the map: how many living people carry it,
// up to 9, and 255 where it is kept only in song. For drawing.
export function resting(state) {
  const out = new Uint8Array(BW * BH), seen = new Map();
  for (let b = 0; b < out.length; b++) {
    const s = state.walked[b];
    if (s === LOST) { out[b] = 255; continue; }
    if (s === NEVER) continue;
    if (!seen.has(s)) seen.set(s, Math.min(9, carriers(state, s)));
    out[b] = seen.get(s);
  }
  return out;
}
export function blockOf(i) { return sq((i / W) | 0) * BW + sq(i % W); }

// The ages of the band in years, eldest first.
export const ages = (state) => state.folk.filter((v, k) => k % 2 === 0).map((b) => Math.floor((state.turns - b) / 4));

// The far country that rests on few people: each stretch walked at one
// time and carried by three or fewer, with where it is and how long ago.
export function few(state) {
  const groups = new Map();
  for (let b = 0; b < state.walked.length; b++) {
    const s = state.walked[b];
    if (s <= LOST) continue;
    let g = groups.get(s);
    if (!g) groups.set(s, g = { n: carriers(state, s), years: Math.round((state.turns - s) / 4), squares: 0, x: 0, y: 0, stamp: s });
    g.squares++; g.x += (b % BW) * BLOCK + BLOCK / 2; g.y += ((b / BW) | 0) * BLOCK + BLOCK / 2;
  }
  return [...groups.values()].filter((g) => g.n <= 3 && g.n < state.folk.length / 2)
    .map((g) => Object.assign(g, { x: Math.round(g.x / g.squares), y: Math.round(g.y / g.squares) }))
    .sort((a, b) => a.n - b.n || b.years - a.years).slice(0, 6);
}

// The season and year of a turn, counted from the turn it is now.
export function whenTurn(state, turn) {
  const now = (BEGINS - state.year) * 4 + state.season, t = Math.max(0, now - (state.turns - turn));
  return { season: t % 4, year: BEGINS - Math.floor(t / 4) };
}

// Every place the band has lived, from the record: how many seasons, when
// first and last (as turns), and how many people it was the last time.
export function stays(state) {
  const out = new Map(), n = state.log.length / 3, first = state.turns - (n - 1);
  for (const key of Object.keys(state.old || {})) {
    const s = state.old[key];
    out.set(Number(key), { seasons: s[0], first: s[1], last: s[2], people: s[3] });
  }
  for (let k = 0; k < n; k++) {
    const i = state.log[k * 3], turn = first + k;
    let s = out.get(i);
    if (!s) out.set(i, s = { seasons: 0, first: turn });
    s.seasons += 1; s.last = turn; s.people = state.log[k * 3 + 1];
  }
  return out;
}

// A band splits. One that is BIG or more, after a season with enough to eat,
// may let a third of its people go to a water of their own, and not again
// for ten years. They are a band like the others from then on, and kin.
// What only they carried goes with them. The rule, the numbers and the
// choice of who goes are the game's own: SOURCES.md, "The band splits".
const BIG = 36, APART = TIE, SOON = 10 * GEN, MOST = 400;
const lastSplit = (state) => (state.young && state.young.length ? state.young[state.young.length - 3] : -1e6);
export const canSplit = (state) => !state.over && !Life.waiting(state) && state.people >= BIG && (state.well || 0) >= 1
  && state.turns - lastSplit(state) >= APART && (state.young || []).length < MOST * 4;

// The turn this band last left another, or long ago if it never has.
const leftHome = (state) => ((state.stems || []).length ? state.young[state.stems[state.stems.length - 1] * 4 + 1] : -1e6);

// Who would go: "young", "old" or "even". A third of the band. The one whose
// life is followed stays, unless `going`: then they are one of the third. For the young or the old, two in three of those
// who go are the youngest of those over fourteen, or the eldest. The rest are
// drawn evenly from the others, and for the young from those under
// thirty-five. Returns their places in `folk`.
export function leavers(state, who, going = false) {
  const me = going ? Life.index(state) * 2 : -1, n = Math.round(state.people / 3) - (me >= 0 ? 1 : 0), all = [];
  for (let k = 0; k < state.folk.length; k += 2) if (!Life.spared(state, k)) all.push(k);        // eldest first
  const some = who === "even" ? 0 : Math.round(n * 2 / 3), go = new Set();
  const pool = who === "old" ? all : all.filter((k) => state.turns - state.folk[k] >= 14 * 4).reverse();
  for (const k of pool) { if (go.size >= some) break; go.add(k); }
  let rest = all.filter((k) => !go.has(k) && (who !== "young" || state.turns - state.folk[k] < 35 * 4));
  const more = n - go.size;
  if (rest.length < more) rest = all.filter((k) => !go.has(k));
  for (let j = 0; j < more; j++) go.add(rest[Math.floor((j + 0.5) * rest.length / more)]);
  if (me >= 0) go.add(me);
  return [...go].sort((a, b) => a - b);
}

// What the parting would mean: how many, their ages, and how many squares of
// country someone carries now and no one in the player's band would: those
// at home, or those who go if the player is `going`.
export function parting(state, who, going = false) {
  const go = leavers(state, who, going), gone = new Set(go), left = [];
  for (let k = 0; k < state.folk.length; k += 2) if (!gone.has(k)) left.push(state.folk[k]);
  const floor = Math.min((going ? state.folk[go[0]] : left[0]) + MIND, state.turns);
  let lost = 0;
  for (const s of state.walked) if (s > LOST && s < floor) lost++;
  const years = (list) => list.map((b) => Math.floor((state.turns - b) / 4));
  return { go: years(go.map((k) => state.folk[k])), stay: years(left), lost };
}

// The square of the land a cell is in: the others keep one band to each (js/others.js).
const square = (x, y) => Math.floor(y / GRID) * 64 + Math.floor(x / GRID);

// Where they could go. A water the band knows in all four seasons, within
// two seasons' walk and not so near that the two would be on one camp's
// country. In its square there is no other band, or only kin: no one settles
// on another band's water without a tie. And a square takes one band that
// came from this one and no more. `alone` is for years the band is left to
// itself: a tie lasts ten years and a generation is twenty-five, so there
// the band is taken to have made its ties with the neighbours it knows,
// which are those whose smoke it has seen.
// The best fed place of each square, nearest first, as { cell, food (the
// leanest season), km, kin }.
export function newHomes(state, land, alone = false) {
  const best = new Map(), held = new Map();
  for (const o of others(land)) held.set(square(o.x, o.y), (alone && !!state.kin[o.id]) || isKin(state, o));
  for (const o of children(state, land)) held.set(square(o.x, o.y), false);
  for (const [i, c] of reach(state, land, 2 * REACH).cost) {
    const x = i % W, y = (i / W) | 0, q = square(x, y);
    if (held.get(q) === false || Math.hypot(x - state.x, y - state.y) <= NEAR || parched(state, x, y, state.turns + 1) || failing(state, x, y) >= 0) continue;
    let food = 99, sum = 0;
    for (let s = 0; s < 4 && food >= 0; s++) {
      if (knownWater(state, land, x, y, s) !== "water") { food = -1; break; }
      const t = foodAt(land, x, y, s).total;
      food = Math.min(food, t); sum += t;
    }
    if (food < 0) continue;
    const b = best.get(q), worth = food * 100 + sum - c / 1000;
    if (!b || worth > b.worth) best.set(q, { cell: i, food, worth, km: Math.max(10, Math.round(Math.hypot(x - state.x, y - state.y) * CELL_KM / 10) * 10), kin: held.get(q) === true });
  }
  return [...best.values()].sort((a, b) => a.km - b.km);
}

// Let them go. Returns the words for it. No time passes, and no chance is used.
export function split(state, land, who, cell) {
  const told = [], go = leavers(state, who), x = cell % W, y = (cell / W) | 0;
  for (const k of go.slice().reverse()) state.folk.splice(k, 2);
  state.people = state.folk.length / 2;
  if (!state.young) state.young = [];
  state.young.push(cell, state.turns, go.length, -1);
  state.kin[YOUNG + state.young.length / 4 - 1] = [state.turns, state.turns, 0, 1];
  state.did.split = 1;
  told.push("The band had grown big for one camp. " + go.length + " of its people go to keep the water about "
    + Math.max(10, Math.round(Math.hypot(x - state.x, y - state.y) * CELL_KM / 10) * 10) + " kilometres to the " + compass(x - state.x, y - state.y)
    + ", and they are kin. The band is " + state.people + " people now.");
  gone(state, land, told, "No one who stays has");
  return told;
}

// The player goes with them. The smaller band is the player's from now on,
// at the new water, and those who stay are another band, kin by the same
// rule. They keep the lasting water nearest the old camp. The places lived
// in, the ties and the goods carried stay with the player's band; the round,
// the food put by and the tracks read do not. No one is counted as dead, no
// time passes, and no chance is used. The game's own.
export function leave(state, land, who, cell) {
  const told = [], go = new Set(leavers(state, who, true)), folk = [], x = cell % W, y = (cell / W) | 0, from = state.y * W + state.x;
  const path = pathTo(reach(state, land, 2 * REACH), cell);
  for (const k of go) folk.push(state.folk[k], state.folk[k + 1]);
  const stay = state.people - go.size, held = new Set(children(state, land).map((o) => square(o.x, o.y)));
  let home = lasting(land, from, state.x, state.y) ? from : nearest(state.x, state.y, 45 * GRAIN, (i, nx, ny) => !held.has(square(nx, ny)) && lasting(land, i, nx, ny));
  if (home < 0) home = nearest(state.x, state.y, 45 * GRAIN, (i, nx, ny) => lasting(land, i, nx, ny));
  const km = Math.max(10, Math.round(Math.hypot(x - state.x, y - state.y) * CELL_KM / 10) * 10), way = compass(x - state.x, y - state.y);
  state.folk = folk; state.people = folk.length / 2;
  if (!state.young) state.young = [];
  if (!state.stems) state.stems = [];
  state.young.push(home < 0 ? from : home, state.turns, stay, -1);
  state.stems.push(state.young.length / 4 - 1);
  state.kin[YOUNG + state.young.length / 4 - 1] = [state.turns, state.turns, 0, 1];
  state.did.split = 1; state.did.left = 1;
  state.round = []; state.meat = 0; state.sign = null; state.read = null;
  const planned = Plans.drop(state);
  if (state.ways && state.ways.length < 1200) state.ways.push(from, cell);
  if (state.life) state.life.km += km;
  state.x = x; state.y = y;
  told.push("The band had grown big for one camp. The one you follow goes with " + (state.people - 1) + " others, about " + km + " kilometres to the " + way
    + ", to keep a water of their own. " + stay + " people stay, and they are kin. The band you lead is " + state.people + " people now.");
  if (planned) told.push("What the band had planned is left to those who stay.");
  gone(state, land, told, "No one who goes has");
  // What they cross on the way, and where they camp, is walked country again.
  for (const i of path) look(state, land, i % W, (i / W) | 0, SIGHT);
  look(state, land, x, y, SIGHT + 2 * GRAIN);
  return told;
}
// Dry ground a band can keep to all year.
const lasting = (land, i, x, y) => !closed(land, i) && [0, 1, 2, 3].every((s) => hasWater(land, x, y, s));

// The land has changed. A band that came from this one, and whose water the
// sea or the drying has taken, moves to the nearest water that lasts, as far
// as the band itself would. If there is none its smoke goes out. The band
// hears of it only from kin.
export function resettle(state, land) {
  const told = [], young = state.young || [];
  const good = (i, x, y) => lasting(land, i, x, y);
  for (const o of children(state, land)) {
    const k = (o.id - YOUNG) * 4;
    if (good(young[k], o.x, o.y)) continue;
    const kin = isKin(state, o), held = new Set(children(state, land).filter((c) => c.id !== o.id).map((c) => square(c.x, c.y)));
    // To a square no other band from this one keeps, if there is one.
    let to = nearest(o.x, o.y, 45 * GRAIN, (i, x, y) => !held.has(square(x, y)) && good(i, x, y));
    if (to < 0) to = nearest(o.x, o.y, 45 * GRAIN, good);
    if (to < 0) {
      young[k + 3] = state.turns;
      if (kin) told.push("The water failed " + (o.stem ? "the band this one came from, " : "the people who left the band ") + "to the " + compass(o.x - state.x, o.y - state.y) + ", and their smoke has gone out. They went to kin of their own.");
      continue;
    }
    young[k] = to;
    if (kin) told.push("The water failed " + (o.stem ? "the band this one came from" : "the people who left the band") + ", and they have moved to water about "
      + Math.max(10, Math.round(Math.hypot(to % W - state.x, ((to / W) | 0) - state.y) * CELL_KM / 10) * 10) + " kilometres to the " + compass(to % W - state.x, ((to / W) | 0) - state.y) + " of this camp.");
  }
  return told;
}

// Every band that came from this one, and any that this one came from, for the record: newest first.
export function lineage(state) {
  const out = [], y = state.young || [];
  for (let k = 0; k < y.length; k += 4) out.push({ id: YOUNG + k / 4, cell: y[k], left: y[k + 1], people: y[k + 2], out: y[k + 3], stem: (state.stems || []).includes(k / 4) });
  return out.reverse();
}

// The band's tracks: each walk from one camp to the next, once, as a pair of
// cells. Only the two ends are on record, so a track is a straight line.
export function tracks(state) {
  const seen = new Set(), out = [];
  for (let k = 0; k + 1 < (state.ways || []).length; k += 2) {
    const a = state.ways[k], b = state.ways[k + 1], key = a < b ? a + ":" + b : b + ":" + a;
    if (!seen.has(key)) { seen.add(key); out.push([a, b]); }
  }
  for (let k = 3; k < state.log.length; k += 3) {
    const a = state.log[k - 3], b = state.log[k];
    if (a === b) continue;
    const key = a < b ? a + ":" + b : b + ":" + a;
    if (!seen.has(key)) { seen.add(key); out.push([a, b]); }
  }
  return out;
}

// The count of the band over the seasons on record.
export function census(state) {
  const n = state.log.length / 3, people = [];
  let born = 0, died = 0, good = 0, dry = 0, lean = 0;
  for (let k = 0; k < n; k++) {
    const p = state.log[k * 3 + 1];
    const m = state.log[k * 3 + 2], standing = m === 3 || state.turns - (n - 1) + k <= 0;
    if (k) { if (p > people[k - 1]) born += p - people[k - 1]; else died += people[k - 1] - p; }
    if (!standing) { if (m === 2) lean += 1; else if (m) good += 1; else dry += 1; }
    people.push(p);
  }
  const past = state.past || { seasons: 0, good: 0, dry: 0, lean: 0, most: state.people, least: state.people };
  const played = good + dry + lean;
  good += past.good; dry += past.dry; lean += past.lean;
  // A birth and a death in one season leave the count as it was, so the
  // band keeps its own tally where it has one.
  if (Number.isInteger(state.born)) born = state.born;
  if (Number.isInteger(state.died)) died = state.died;
  return { seasons: past.seasons + played, people, now: state.people, most: Math.max(state.people, past.most, ...people),
    least: Math.min(state.people, past.least, ...people), born, died, good, dry, lean,
    years: Math.round(state.turns / 4), deep: state.deep || [] };
}

export function when(state) {
  return state.year.toLocaleString("en") + " years ago, " + SEASONS[state.season];
}

// Saving. The known map is mostly runs of the same number, so it is kept as
// runs: value, count, value, count.
export function save(state) {
  const runs = [];
  let v = state.known[0], n = 0;
  for (let i = 0; i < state.known.length; i++) {
    if (state.known[i] === v) n++;
    else { runs.push(v, n); v = state.known[i]; n = 1; }
  }
  runs.push(v, n);
  const walked = [];
  for (let b = 0, k = 0; b < state.walked.length; b = k) {
    while (k < state.walked.length && state.walked[k] === state.walked[b]) k++;
    walked.push(state.walked[b], k - b);
  }
  const { x, y, people, year, season, turns, over } = state;
  try { localStorage.setItem(KEY, JSON.stringify({ x, y, people, year, season, turns, over, runs, start: BEGINS, grid: GRAIN, log: state.log,
    meat: state.meat || 0, well: state.well || 0, book: state.book || {}, folk: state.folk, walked, born: state.born, died: state.died,
    kin: state.kin || {}, shell: state.shell, ochre: state.ochre, did: state.did || {},
    old: Object.keys(state.old || {}).flatMap((k) => [Number(k), ...state.old[k]]), deep: state.deep || [], ways: state.ways || [],
    past: state.past, ended: state.ended ? 1 : 0, wear: state.wear || [], dry: state.dry || null, flood: state.flood || null, sign: state.sign || null,
    round: state.round || [], read: state.read || null, me: state.me || null, life: state.life || null, lives: state.lives || [], warned: Number.isInteger(state.warned) ? state.warned : null,
    gathered: Number.isInteger(state.gathered) ? state.gathered : null, young: state.young || [], stems: state.stems || [], plan: state.plan || null, planned: state.planned || [0, 0], cover: Object.keys(state.cover || {}).flatMap((k) => [Number(k), ...state.cover[k]]), from: startOf(state.from).key,
    burnt: Object.keys(state.burnt || {}).filter((k) => state.turns - state.burnt[k] <= 8).flatMap((k) => [Number(k), state.burnt[k]]) })); }
  catch (e) { /* no room, or no storage: the game goes on unsaved */ }
}

export function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (!d || !Array.isArray(d.runs)) return null;
    const whole = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
    // A game saved when a cell was nine kilometres across: every cell it
    // names becomes the first of the four that now stand in its place.
    const coarse = d.grid !== GRAIN && GRAIN === 2;
    const w0 = coarse ? W / 2 : W, h0 = coarse ? H / 2 : H;
    let known = new Uint8Array(w0 * h0);
    let i = 0;
    for (let n = 0; n < d.runs.length && i <= known.length; n += 2) {
      if (!whole(d.runs[n + 1], 0, known.length)) return null;
      known.fill(d.runs[n] & 31, i, i + d.runs[n + 1]); i += d.runs[n + 1];
    }
    if (i !== known.length) return null;
    if (coarse) {
      const fine = new Uint8Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) fine[y * W + x] = known[(y >> 1) * w0 + (x >> 1)];
      known = fine;
      const up = (c) => (whole(c, 0, w0 * h0 - 1) ? ((c / w0) | 0) * 2 * W + (c % w0) * 2 : c);
      const each = (list, every) => { if (Array.isArray(list)) for (let k = 0; k < list.length; k += every) list[k] = up(list[k]); };
      if (whole(d.x, 0, w0 - 1) && whole(d.y, 0, h0 - 1)) { d.x *= 2; d.y *= 2; }
      each(d.log, 3); each(d.old, 5); each(d.ways, 1); each(d.wear, 3); each(d.round, 1); each(d.burnt, 2);
      if (Array.isArray(d.sign)) d.sign[0] = up(d.sign[0]);
      if (Array.isArray(d.read) && whole(d.read[1], 0, 49)) { d.read[0] = up(d.read[0]); d.read[1] *= 2; }
      if (Array.isArray(d.dry) && whole(d.dry[0], 0, w0 - 1) && whole(d.dry[1], 0, h0 - 1)) { d.dry[0] *= 2; d.dry[1] *= 2; }
      d.shell = up(d.shell);
      if (d.life && typeof d.life === "object") { d.life.at = up(d.life.at); if (typeof d.life.far === "number") d.life.far *= 2; }
      if (Array.isArray(d.lives)) for (const v of d.lives) if (Array.isArray(v)) v[2] = up(v[2]);
    }
    d.year = moved(d.year, d.start);
    if (!whole(d.x, 0, W - 1) || !whole(d.y, 0, H - 1) || !whole(d.people, 0, 99)
      || !whole(d.year, 0, BEGINS) || !whole(d.season, 0, 3)) return null;
    const state = { x: d.x, y: d.y, from: startOf(d.from).key, people: d.people, year: d.year, season: d.season,
      turns: whole(d.turns, 0, 1e7) ? d.turns : 0, over: d.over === true, known, regrid: coarse,
      log: Array.isArray(d.log) && d.log.length % 3 === 0 && d.log.length <= 9000
        && d.log.every((v, k) => whole(v, 0, k % 3 === 0 ? W * H - 1 : k % 3 === 1 ? 99 : 3)) ? d.log : [],
      meat: whole(d.meat, 0, 9) ? d.meat : 0, well: whole(d.well, 0, 99) ? d.well : 0, book: readBook(d.book) };
    // Who is in the band, and what they carry. A game saved before the
    // band had ages is given a spread of them, and carries all it knows.
    const far = (v) => whole(v, -1e7, 2e7);
    if (Array.isArray(d.folk) && d.folk.length === d.people * 2 && d.folk.every(far)) {
      const pairs = [];
      for (let k = 0; k < d.folk.length; k += 2) pairs.push([d.folk[k], d.folk[k + 1]]);
      state.folk = pairs.sort((a, b) => a[0] - b[0]).flat();
    } else {
      state.folk = [];
      for (let k = 0; k < d.people; k++) {
        const born = state.turns - AGES[Math.floor(k * AGES.length / d.people)] * 4;
        state.folk.push(born, lifeEnds(born, state.turns, Math.random));
      }
    }
    state.walked = new Int32Array(BW * BH).fill(NEVER);
    let b = 0;
    if (Array.isArray(d.walked) && d.walked.length % 2 === 0 && d.walked.every(far)) {
      for (let n = 0; n < d.walked.length && b <= state.walked.length; n += 2) {
        state.walked.fill(d.walked[n], b, Math.min(state.walked.length, b + d.walked[n + 1])); b += d.walked[n + 1];
      }
    }
    if (b !== state.walked.length) {
      state.walked.fill(NEVER);
      for (let c = 0; c < known.length; c++) if (known[c] & SEEN) state.walked[blockOf(c)] = state.turns;
    }
    // Other bands: what is between this band and each it knows of.
    state.kin = {};
    if (d.kin && typeof d.kin === "object" && !Array.isArray(d.kin)) {
      for (const id of Object.keys(d.kin).slice(0, 2000)) {
        const t = d.kin[id];
        if (/^\d{1,5}$/.test(id) && Array.isArray(t) && t.length === 4 && whole(t[0], 0, 1e7) && whole(t[1], -1, 1e7)
          && whole(t[2], 0, 1) && whole(t[3], 0, 1)) state.kin[id] = t;
      }
    }
    state.did = {};
    if (d.did && typeof d.did === "object") for (const k of ["met", "kin", "guest", "shell", "ochre", "sea", "failed", "burnt", "dry", "gathered", "read", "raft", "sky", "split", "flood", "left", "cover", "plan", "signs"]) if (d.did[k] === 1) state.did[k] = 1;
    // The long record: places lived, walks between them, the count by generation, the tallies.
    state.old = {}; state.deep = []; state.ways = [];
    const cellOk = (v) => whole(v, 0, W * H - 1);
    if (Array.isArray(d.old) && d.old.length % 5 === 0 && d.old.length <= 20000) {
      for (let k = 0; k < d.old.length; k += 5) {
        const [i, n, a, b, p] = d.old.slice(k, k + 5);
        if (cellOk(i) && whole(n, 1, 1e6) && whole(a, -1e6, 1e7) && whole(b, -1e6, 1e7) && whole(p, 0, 99)) state.old[i] = [n, a, b, p];
      }
    }
    if (Array.isArray(d.deep) && d.deep.length % 2 === 0 && d.deep.length <= 4000 && d.deep.every((v, k) => whole(v, 0, k % 2 ? 99 : 1e7))) state.deep = d.deep;
    if (Array.isArray(d.ways) && d.ways.length % 2 === 0 && d.ways.length <= 1200 && d.ways.every(cellOk)) state.ways = d.ways;
    const t = d.past, tally = (v) => whole(v, 0, 1e7);
    state.past = t && typeof t === "object" && [t.seasons, t.good, t.dry, t.lean].every(tally) && whole(t.most, 0, 99) && whole(t.least, 0, 99)
      ? { seasons: t.seasons, good: t.good, dry: t.dry, lean: t.lean, most: t.most, least: t.least }
      : { seasons: 0, good: 0, dry: 0, lean: 0, most: state.people, least: state.people };
    if (d.ended === 1) state.ended = 1;
    // Worn country, a long dry, tracks read, the round, and what has been said already.
    const turnOk = (v) => whole(v, -1e6, 2e7);
    state.wear = Array.isArray(d.wear) && d.wear.length % 3 === 0 && d.wear.length <= 90
      && d.wear.every((v, k) => (k % 3 === 0 ? cellOk(v) : k % 3 === 1 ? whole(v, 1, 4) : turnOk(v))) ? d.wear : [];
    state.dry = Array.isArray(d.dry) && d.dry.length === 4 && whole(d.dry[0], 0, W - 1) && whole(d.dry[1], 0, H - 1) && turnOk(d.dry[2]) && turnOk(d.dry[3]) ? d.dry : null;
    state.flood = Array.isArray(d.flood) && d.flood.length === 2 && cellOk(d.flood[0]) && turnOk(d.flood[1]) ? d.flood : null;
    state.sign = Array.isArray(d.sign) && d.sign.length === 2 && cellOk(d.sign[0]) && turnOk(d.sign[1]) ? d.sign : null;
    state.read = Array.isArray(d.read) && d.read.length === 2 && cellOk(d.read[0]) && whole(d.read[1], 0, 99) ? d.read : null;
    state.round = Array.isArray(d.round) && d.round.length <= 6 && d.round.every(cellOk) ? d.round : [];
    // The bands that came from this one. None in a game saved before bands could split.
    state.young = Array.isArray(d.young) && d.young.length % 4 === 0 && d.young.length <= MOST * 4
      && d.young.every((v, k) => (k % 4 === 0 ? cellOk(v) : k % 4 === 2 ? whole(v, 1, 99) : whole(v, k % 4 === 3 ? -1 : 0, 2e7))) ? d.young : [];
    state.stems = Array.isArray(d.stems) && d.stems.length <= MOST && d.stems.every((v, k) => whole(v, k ? d.stems[k - 1] + 1 : 0, state.young.length / 4 - 1)) ? d.stems : [];
    state.plan = Plans.read(d.plan, whole);
    state.planned = Array.isArray(d.planned) && d.planned.length === 2 && d.planned.every((v) => whole(v, 0, 1e6)) && d.planned[1] <= d.planned[0] ? d.planned : [0, 0];
    if (turnOk(d.warned)) state.warned = d.warned;
    if (turnOk(d.gathered)) state.gathered = d.gathered;
    Life.load(state, d, whole, cellOk);
    state.cover = {};
    if (Array.isArray(d.cover) && d.cover.length % 6 === 0 && d.cover.length <= BW * BH * 6) {
      for (let k = 0; k < d.cover.length; k += 6) {
        const [sqr, level, since, lit, fire, habit] = d.cover.slice(k, k + 6);
        if (whole(sqr, 0, BW * BH - 1) && whole(level, 0, 3) && turnOk(since) && turnOk(lit) && turnOk(fire) && whole(habit, 0, 1)) state.cover[sqr] = [level, since, lit, fire, habit];
      }
    }
    state.burnt = {};
    if (Array.isArray(d.burnt) && d.burnt.length % 2 === 0 && d.burnt.length <= 400) {
      for (let k = 0; k < d.burnt.length; k += 2) if (cellOk(d.burnt[k]) && whole(d.burnt[k + 1], 0, 1e7)) state.burnt[d.burnt[k]] = d.burnt[k + 1];
    }
    state.shell = whole(d.shell, 0, W * H - 1) ? d.shell : -1;
    state.ochre = d.ochre === 0 ? 0 : 1;
    const c = census(state);
    state.born = whole(d.born, 0, 1e6) ? d.born : c.born;
    state.died = whole(d.died, 0, 1e6) ? d.died : c.died;
    return state;
  } catch (e) { return null; }
}

// A game saved on the coarser grid may find its camp on a cell that the
// finer heights make sea or lake. Move it to the nearest dry ground, and
// the record of the place with it.
export function settle(state, land) {
  if (!state.regrid) return;
  state.regrid = false;
  const from = state.y * W + state.x, wet = (i) => closed(land, i);
  if (!wet(from)) return;
  const to = nearest(state.x, state.y, 6, (i) => !wet(i));
  if (to < 0) return;
  state.x = to % W; state.y = (to / W) | 0;
  for (let k = 0; k < state.log.length; k += 3) if (state.log[k] === from) state.log[k] = to;
  for (let k = 0; k < (state.wear || []).length; k += 3) if (state.wear[k] === from) state.wear[k] = to;
  state.round = (state.round || []).map((c) => (c === from ? to : c));
  state.ways = (state.ways || []).map((c) => (c === from ? to : c));
  if (state.old && state.old[from]) { state.old[to] = state.old[from]; delete state.old[from]; }
  if (state.burnt && state.burnt[from] !== undefined) { state.burnt[to] = state.burnt[from]; delete state.burnt[from]; }
  if (state.life && state.life.at === from) state.life.at = to;
}

// The camp, if water stands over it, moved to the nearest dry ground. For
// when the land has been worked out again under a band (js/main.js).
export function ashore(state, land) {
  const from = state.y * W + state.x, dry = (i) => !closed(land, i);
  if (dry(from)) return "";
  const to = nearest(state.x, state.y, 80 * GRAIN, dry);
  if (to < 0) { state.over = true; return "The water has covered this country, and the people have gone to their kin in the next."; }
  const km = Math.max(10, Math.round(Math.hypot(to % W - state.x, ((to / W) | 0) - state.y) * CELL_KM / 10) * 10);
  const said = (land.ocean[from] ? "The sea has come in over the old camp. " : onBed(land, from) ? "The game keeps every camp off the bed of Kati Thanda. " : "Water stands over the old camp. ")
    + "The band has moved to dry ground about " + km + " kilometres to the " + compass(to % W - state.x, ((to / W) | 0) - state.y) + ".";
  if (land.ocean[from]) state.did.sea = 1;
  state.x = to % W; state.y = (to / W) | 0;
  look(state, land, state.x, state.y, SIGHT);
  return said;
}

// The field book as saved: each page's id, with 1 or the page's own words
// (title, text, source) where those depend on when it was read.
function readBook(b) {
  const out = {};
  if (!b || typeof b !== "object" || Array.isArray(b)) return out;
  for (const id of Object.keys(b).slice(0, 400)) {
    const v = b[id];
    if (id.length > 60) continue;
    if (v === 1) out[id] = 1;
    else if (Array.isArray(v) && v.length === 3 && v.every((t) => typeof t === "string" && t.length < 2000)) out[id] = v;
  }
  return out;
}

// A game saved when the game began at another date keeps its seasons played.
export function moved(year, start) {
  return year + BEGINS - (Number.isInteger(start) ? start : 42000);
}

export function forget() {
  try { localStorage.removeItem(KEY); } catch (e) { /* nothing to forget */ }
}
