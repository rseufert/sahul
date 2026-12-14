// Checks on the land and the rules, run with Node:
//
//     node tools/check.mjs
//
// It reads data/elevation.png itself (the picture is stored unfiltered, so
// inflating it is enough) and runs the same code the page runs.

import assert from "node:assert/strict";
import fs from "node:fs";
import zlib from "node:zlib";
import * as L from "../js/land.js";
import * as B from "../js/band.js";
import { siteAt, SITES, GENERAL, LANDMARKS, wells, genyornisAt, beastsAt, plantsAt, livingAt, KIT, kitAt, paintsOf } from "../js/sites.js";
import * as K from "../js/book.js";
import * as O from "../js/others.js";
import * as Life from "../js/life.js";
import * as Plans from "../js/plans.js";
import * as Children from "../js/children.js";
import { PLACES, cellOf, drowned, placeNear, todayOf } from "../js/dreaming.js";
import { weatherAt, wetness, moonAt, airAt } from "../js/weather.js";
import * as T from "../js/time.js";
import * as Sky from "../js/sky.js";
import * as D from "../js/dreaming.js";
import * as Far from "../js/far.js";

const here = new URL("..", import.meta.url);
const buf = fs.readFileSync(new URL("data/elevation.png", here));
let pos = 8; const idat = [];
while (pos < buf.length) {
  const n = buf.readUInt32BE(pos), kind = buf.toString("latin1", pos + 4, pos + 8);
  if (kind === "IDAT") idat.push(buf.subarray(pos + 8, pos + 8 + n));
  pos += 12 + n;
}
const raw = zlib.inflateSync(Buffer.concat(idat));
const heights = new Int16Array(L.W * L.H);
for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) {
  const o = y * (1 + L.W * 3) + 1 + x * 3;
  heights[y * L.W + x] = raw[o] * 256 + raw[o + 1] - 32768;
}

const land = L.build(heights, -65);
const at = (lon, lat) => L.yOf(lat) * L.W + L.xOf(lon);
const tests = [];
const test = (name, run) => tests.push([name, run]);

test("the sea is lower: Torres Strait and Bass Strait are land or lake", () => {
  assert.equal(land.ocean[at(142.5, -10.3)], 0);
  // Walk dry land from Tasmania to the mainland.
  const seen = new Uint8Array(L.W * L.H), stack = [at(146.7, -42.5)], goal = at(145, -37);
  seen[stack[0]] = 1; let joined = false;
  while (stack.length) {
    const i = stack.pop(); if (i === goal) { joined = true; break; }
    const x = i % L.W, y = (i / L.W) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= L.W || ny >= L.H) continue;
      const j = ny * L.W + nx;
      if (!seen[j] && !land.ocean[j] && land.kind[j] !== L.LAKE) { seen[j] = 1; stack.push(j); }
    }
  }
  assert.ok(joined, "Tasmania is joined to the mainland");
});

test("there is a lake in the Gulf of Carpentaria, and today it is sea", () => {
  const i = at(139.7, -14.9);          // the largest of the pools the heights hold on the gulf floor
  assert.equal(land.kind[i], L.LAKE);
  assert.equal(land.today[i], 1);
});

test("Lake Mungo is a lake with water all year", () => {
  const i = at(143.1, -33.72);
  assert.equal(land.kind[i], L.LAKE);
  assert.equal(land.water[i], 15);
});

test("the centre is dry and Lake Eyre is a pan", () => {
  assert.ok(land.rain[at(133.9, -23.7)] < 300);
  assert.equal(land.kind[at(137.3, -28.5)], L.PAN);
  assert.ok(land.rain[at(143.5, -4.2)] > 2000, "New Guinea is wet");
});

test("a new band camps by the lake, knows its country, and has water every season", () => {
  const s = B.newGame(land);
  assert.notEqual(land.kind[s.y * L.W + s.x], L.LAKE);
  assert.ok(siteAt(s.x, s.y), "the camp is at the Mungo site");
  for (let season = 0; season < 4; season++) {
    assert.ok(B.hasWater(land, s.x, s.y, season));
    assert.equal(B.knownWater(s, land, s.x, s.y, season), "water");
  }
  assert.equal(s.season, 0);
});

test("a season with water is good; a season without costs lives", () => {
  const s = B.newGame(land);
  const here = s.y * L.W + s.x;
  let told = B.camp(s, land, here, B.reach(s, land), () => 0);
  assert.equal(s.season, 1); assert.equal(s.people, 25); assert.equal(s.year, 48000);
  assert.ok(told.join(" ").includes("good season"));
  // Find a reachable cell with no water next season.
  const found = B.reach(s, land), next = B.nextSeason(s);
  let dry = -1;
  for (const i of found.cost.keys()) if (!B.hasWater(land, i % L.W, (i / L.W) | 0, next)) { dry = i; break; }
  assert.ok(dry >= 0, "some dry ground is in reach");
  told = B.camp(s, land, dry, found);
  assert.ok(s.people < 25);
  assert.ok(told.join(" ").includes("no water"));
  assert.ok(s.known[dry] & (1 << next), "and now the band knows it");
});

test("the year turns after four seasons, and a band of six is finished", () => {
  const s = B.newGame(land);
  const here = s.y * L.W + s.x;
  for (let n = 0; n < 4; n++) B.camp(s, land, here, B.reach(s, land), () => 1);
  assert.equal(s.year, 47999); assert.equal(s.season, 0);
  assert.equal(B.BEGINS, 48000);
  assert.equal(B.moved(41990, undefined), 47990, "an old save keeps its ten years played");
  assert.equal(B.moved(44990, 45000), 47990, "and so does one from the start at 45,000");
  assert.equal(B.moved(44990, 48000), 44990);
  s.people = 7;
  const found = B.reach(s, land);
  let dry = -1;
  for (const i of found.cost.keys()) if (!B.hasWater(land, i % L.W, (i / L.W) | 0, 1)) { dry = i; break; }
  B.camp(s, land, dry, found);
  assert.ok(s.over);
  assert.deepEqual(B.camp(s, land, dry, found), []);
});

test("the band cannot walk on water or across the sea", () => {
  const s = B.newGame(land);
  for (const i of B.reach(s, land).cost.keys()) {
    assert.equal(land.ocean[i], 0); assert.notEqual(land.kind[i], L.LAKE);
  }
});

test("every marked place names a people and a source, and stands on land in the game", () => {
  assert.equal(PLACES.length, 21);
  // The Torres Strait: said to be a people apart, in words that are not Islanders' own, and never called the Dreaming's.
  const torres = PLACES.find((q) => q.key === "torres");
  assert.ok(/people apart/.test(torres.whose) && /not Islanders/.test(torres.whose) && !/Dreaming/.test(torres.text) && /draws no Tagai/.test(torres.text));
  // The seven places added from custodians' and parks' own pages: words only, each saying whose words they are.
  for (const key of ["nitmiluk", "burrungkuy", "kandimalal", "ikara", "kgari", "gulaga", "gariwerd"]) {
    const p = PLACES.find((q) => q.key === key);
    assert.ok(p && !p.art && !p.pic && /words here|accounts here/.test(p.whose) && p.today && p.text.length < 1300, key);
  }
  assert.equal(PLACES.filter((p) => p.art).length, 5);
  // A picture is drawn only where the art is shown to the public, and each says how far it is from the game's season.
  const drawn = PLACES.filter((p) => p.pic);
  assert.deepEqual(drawn.map((p) => p.key).sort(), ["elvina", "kangaroo", "murujuga", "ubirr"]);
  for (const p of drawn) assert.ok(p.art && typeof p.why === "string" && p.why.length > 20 && /drawn for the game/.test(p.text), p.key);
  assert.ok(!PLACES.find((p) => p.key === "gabarnmang").pic);
  const xray = PLACES.find((p) => p.key === "ubirr").extra;
  assert.ok(xray && xray.key === "xray" && xray.src.length > 20 && xray.why.length > 20 && xray.from === 4000 && /drawn for the game/.test(xray.text));
  for (const p of PLACES) {
    assert.ok(p.whose && p.text && p.src, p.key);
    assert.equal(land.ocean[cellOf(p)], 0, p.key + " is not under the sea");
    assert.equal(placeNear(cellOf(p), 30), p);
  }
  assert.equal(placeNear(at(133.9, -23.7), 30), null);
});

test("the four coastal places are sea today and dry land in the game", () => {
  const coastal = PLACES.filter((p) => p.sea);
  assert.equal(coastal.length, 4);
  for (const p of coastal) assert.deepEqual(drowned(land, p), { seaToday: true, dryInGame: true }, p.key);
});

test("every note has a source, and Genyornis keeps to the dry country", () => {
  for (const note of GENERAL.concat(...SITES.map((s) => s.notes))) assert.ok(note.title && note.text && note.src);
  const callabonna = siteAt(L.xOf(140.1), L.yOf(-29.7));
  assert.equal(callabonna.key, "callabonna");
  assert.ok(genyornisAt(1200, -30, 3, callabonna), "always at Lake Callabonna");
  assert.ok(genyornisAt(200, -30, 3, null));
  assert.ok(!genyornisAt(200, -30, 4, null), "not everywhere");
  assert.ok(!genyornisAt(900, -30, 3, null), "not in wet country");
  assert.ok(!genyornisAt(200, -6, 3, null), "not in New Guinea");
});

test("the big animals and the plants keep to the country their sources give", () => {
  const callabonna = siteAt(L.xOf(140.1), L.yOf(-29.7));
  assert.deepEqual(beastsAt(180, -29.7, 140.1, 7, callabonna).sort(), ["diprotodon", "genyornis"]);
  assert.ok(beastsAt(400, -32, 145, 5, null).includes("diprotodon"));
  assert.ok(!beastsAt(400, -20, 133, 5, null).includes("diprotodon"), "not in the Territory");
  assert.ok(!beastsAt(400, -42, 146.5, 5, null).includes("diprotodon"), "not in Tasmania");
  assert.ok(beastsAt(300, -32, 142, 6, null).includes("procoptodon"));
  assert.ok(!beastsAt(300, -20, 142, 6, null).includes("procoptodon"), "not in the north");
  assert.ok(beastsAt(2500, -5, 143, 8, null).includes("thylacine"), "New Guinea has the thylacine");
  assert.ok(beastsAt(900, -42, 146.5, 8, null).includes("thylacine"), "and so does Tasmania");
  assert.ok(!beastsAt(2500, -5, 143, 4, null).includes("thylacoleo"));
  assert.ok(plantsAt(170, -25, 131, 0).spinifex && plantsAt(170, -25, 131).mulga);
  assert.ok(plantsAt(277, -33.7, 143.1).saltbush && plantsAt(277, -33.7, 143.1).mulga, "Lake Mungo has saltbush");
  assert.ok(plantsAt(800, -17, 126).boab && !plantsAt(800, -17, 145).boab, "boabs only in the north-west");
  assert.ok(!plantsAt(2500, -5, 143).spinifex);
  for (const kind of ["diprotodon", "procoptodon", "thylacine", "thylacoleo", "ochre", "sky"]) {
    assert.ok(GENERAL.find((n) => n.at === kind), kind + " has a note");
  }
});

test("the band keeps a record: where it lived, how many it was, and a hand for each place", () => {
  const s = B.newGame(land), home = s.y * L.W + s.x;
  assert.deepEqual(s.log, [home, 24, 1]);
  B.camp(s, land, home, B.reach(s, land), () => 0);          // a child is born
  const found = B.reach(s, land);
  let dry = -1;
  for (const i of found.cost.keys()) if (!B.hasWater(land, i % L.W, (i / L.W) | 0, 2)) { dry = i; break; }
  B.camp(s, land, dry, found);
  const lived = B.stays(s);
  assert.equal(lived.size, 2);
  assert.deepEqual(lived.get(home), { seasons: 2, first: 0, last: 1, people: 25 });
  assert.equal(lived.get(dry).last, 2); assert.equal(lived.get(dry).people, s.people);
  assert.deepEqual(B.whenTurn(s, 0), { season: 0, year: 48000 });
  assert.deepEqual(B.whenTurn(s, 2), { season: 2, year: 48000 });
  assert.deepEqual(B.tracks(s), [[home, dry]]);
  const c = B.census(s);
  assert.equal(c.seasons, 2); assert.equal(c.born, 1); assert.equal(c.died, 25 - s.people);
  assert.equal(c.good, 1); assert.equal(c.dry, 1); assert.equal(c.most, 25);
  assert.ok(GENERAL.find((n) => n.at === "hands").text({ hands: { people: 25, seasons: 2, now: true } }).startsWith("25 hands"));
});

test("the weather follows the rain: wet north in summer, wet south in winter, dust only in dry country", () => {
  assert.deepEqual(weatherAt(280, -33.7, 0, 1289130778, 7), weatherAt(280, -33.7, 0, 1289130778, 7));
  assert.ok(wetness(1600, -12, 0) > wetness(1600, -12, 2) * 5);          // the north: summer rain
  assert.ok(wetness(600, -36, 2) > wetness(600, -36, 0) * 2);            // the south: winter rain
  const tally = (rain, lat, season) => {
    const n = { clear: 0, cloud: 0, rain: 0, dust: 0 };
    for (let t = 0; t < 2000; t++) {
      const w = weatherAt(rain, lat, season, 12345 + t * 7919, t);
      n[w.kind] += 1;
      assert.ok(w.cloud >= 0 && w.cloud <= 1 && w.wind >= 0 && w.wind <= 1);
    }
    return n;
  };
  const wet = tally(1600, -12, 0), dry = tally(180, -25, 0), cold = tally(180, -25, 2), south = tally(700, -36, 0);
  assert.ok(wet.rain > 700 && dry.rain < 120);
  assert.ok(dry.dust > 60 && cold.dust === 0 && wet.dust === 0 && south.dust === 0);
  assert.ok(dry.clear > 1000);
  for (let t = 0; t < 50; t++) assert.ok(moonAt(t) >= 0 && moonAt(t) < 1);
  assert.notEqual(moonAt(3), moonAt(4));
});

test("the living animals keep to their ranges: crocodiles north, the shark south, fire in the dry north", () => {
  const has = (r, kind) => r.beasts.includes(kind);
  const river = { wet: true, sea: false, big: true, high: 20, season: 2 }, creek = { wet: true, sea: false, big: false, high: 90, season: 2 };
  const beach = { wet: true, sea: true, big: false, high: 2, season: 2 };
  assert.ok(has(livingAt(1300, -12.5, 131, 4, river), "saltie") && has(livingAt(1300, -12.5, 131, 4, beach), "saltie"));
  assert.ok(!has(livingAt(600, -34, 151, 4, beach), "saltie"), "no crocodiles in the south");
  assert.ok(!has(livingAt(1300, -12.5, 131, 4, { wet: false, sea: false }), "saltie"), "nor away from water");
  assert.ok(!has(livingAt(1300, -17, 145, 4, Object.assign({}, river, { high: 600 })), "saltie"), "nor in the high country");
  assert.ok(has(livingAt(900, -15, 131, 4, creek), "freshie") && !has(livingAt(900, -15, 131, 4, creek), "saltie"));
  assert.ok(has(livingAt(700, -22, 146, 5, creek), "quinkana") && !has(livingAt(700, -22, 120, 5, creek), "quinkana"));
  assert.ok(has(livingAt(200, -26, 140.5, 6, {}), "inlandtaipan") && !has(livingAt(200, -33, 143, 6, {}), "inlandtaipan"));
  assert.ok(has(livingAt(1200, -17, 145.5, 7, {}), "coastaltaipan") && !has(livingAt(600, -37, 145, 7, {}), "coastaltaipan"));
  assert.ok(!has(livingAt(1200, -7, 108, 7, {}), "coastaltaipan") && !has(livingAt(1300, -3, 110, 4, beach), "saltie") && !has(livingAt(1300, 1.7, 124.7, 4, beach), "saltie"),
    "nothing is claimed for the islands to the north-west");
  assert.ok(!beastsAt(2500, 1, 114, 8, null).includes("thylacine"), "and no thylacine there either");
  assert.ok(has(livingAt(500, -37, 140.7, 5, {}), "wonambi") && !has(livingAt(500, -15, 131, 5, {}), "wonambi"));
  assert.ok(has(livingAt(220, -24, 130, 7, {}), "perentie") && !has(livingAt(900, -33, 151, 7, {}), "perentie"));
  assert.ok(has(livingAt(900, -33, 151, 8, {}), "lacemonitor") && !has(livingAt(900, -33, 117, 8, {}), "lacemonitor"));
  assert.equal(livingAt(220, -24, 130, 1, {}).crow, "little");
  assert.equal(livingAt(1200, -13, 132, 1, {}).crow, "torresian");
  assert.equal(livingAt(277, -33.7, 143.1, 1, {}).crow, "raven");
  assert.equal(livingAt(2500, -5, 143, 1, {}).crow, null, "no crow is claimed for New Guinea");
  assert.ok(livingAt(600, -36, 137, 4, beach).shark && !livingAt(1300, -12.5, 131, 4, beach).shark && !livingAt(600, -36, 137, 4, creek).shark);
  assert.ok(livingAt(600, -33, 147, 1, {}).web && !livingAt(150, -25, 131, 1, {}).web);
  assert.ok(livingAt(900, -15, 133, 3, { season: 2 }).fire, "a dry-season fire in the northern grass");
  assert.ok(!livingAt(900, -15, 133, 3, { season: 0 }).fire && !livingAt(900, -15, 133, 3, { season: 2, raining: true }).fire && !livingAt(600, -35, 145, 3, { season: 2 }).fire);
  const spot = { living: { crow: "little" }, hands: { people: 3, seasons: 2, now: true } };
  for (const note of GENERAL) for (const part of ["title", "text", "src"]) {
    const v = typeof note[part] === "function" ? note[part](spot) : note[part];
    assert.ok(typeof v === "string" && v.length > 3, note.at + " has its " + part);
  }
});

test("food follows the season: fish in lasting water, eggs in winter, no yabbies in the cold, and a long stay wears a place out", () => {
  const s = B.newGame(land), names = (q) => B.foodAt(land, s.x, s.y, q).list.map((f) => f[0]);
  for (let q = 0; q < 4; q++) { assert.ok(names(q).includes("fish")); assert.ok(names(q).includes("mussels")); }
  assert.ok(names(2).includes("eggs") && !names(1).includes("eggs") && !names(3).includes("eggs"), "emu eggs are a winter food");
  assert.ok(names(0).includes("yabbies") && !names(2).includes("yabbies"), "yabbies go quiet in winter");
  const png = B.foodAt(land, L.xOf(147.5), L.yOf(-6.417), 2).list.map((f) => f[0]);
  assert.ok(!png.includes("eggs") && !png.includes("mussels") && !png.includes("yabbies"), "none of these in New Guinea");
  let coast = -1;
  for (let x = L.xOf(150); x < L.W && coast < 0; x++) if (land.ocean[L.yOf(-30) * L.W + x]) coast = x - 1;
  assert.ok(B.foodAt(land, coast, L.yOf(-30), 0).list.some((f) => f[0] === "shore"), "the sea shore has its food");
  assert.equal(B.knownFood(s, land, L.xOf(120), L.yOf(-25), 0), null, "nothing is known of country not seen");
  // Stay and stay: the first seasons are good, and then the place wears out.
  const home = s.y * L.W + s.x, totals = [];
  for (let k = 0; k < 6; k++) { B.camp(s, land, home, B.reach(s, land), () => 0.99); totals.push(s.last.total); }
  assert.ok(totals[0] >= 6 && totals[5] < totals[0] && s.last.worn === 3, "a long stay: " + totals.join(" "));
  // A lean season is marked as one, and meat from the hunt lifts it.
  const t = B.newGame(land); let lean = -1;
  const found = B.reach(t, land);
  for (const i of found.cost.keys()) {
    const x = i % L.W, y = (i / L.W) | 0;
    if (B.hasWater(land, x, y, 1) && B.foodAt(land, x, y, 1).total < 4) { lean = i; break; }
  }
  if (lean >= 0) {
    B.camp(t, land, lean, found, () => 0.99);
    assert.equal(t.log[t.log.length - 1], 2); assert.equal(B.census(t).lean, 1);
    const u = B.newGame(land); u.meat = 2;
    B.camp(u, land, lean, B.reach(u, land), () => 0.99);
    assert.equal(u.log[u.log.length - 1], 1, "the hunt carries a lean place"); assert.equal(u.meat, 0);
  }
});

test("the field book: every page has words and a source, ids are unique, and cards come one a season", () => {
  const all = K.catalogue(), ids = new Set(all.map((p) => p.id)), groups = new Set(K.GROUPS.map((g) => g[0]));
  assert.equal(ids.size, all.length);
  for (const p of all) {
    assert.ok(groups.has(p.group), p.id + " has a group");
    for (const part of ["title", "text", "src", "hint"]) assert.ok(typeof p[part] === "string" && p[part].length > 3, p.id + " has its " + part);
  }
  // Every note the walk can show has a page.
  for (const site of SITES) for (const note of site.notes) assert.ok(ids.has(K.noteId(site, note, {})), site.key + "/" + note.at);
  for (const note of GENERAL) for (const crow of ["raven", "torresian", "little"]) assert.ok(ids.has(K.noteId(null, note, { living: { crow } })), note.at);
  const s = B.newGame(land);
  const ctx = { turns: 1, season: 1, lat: -33.7, lon: 143.1, rain: 280, foods: new Set(["fish", "mussels", "game"]), moved: false, born: 0, died: 0,
    good: true, sea: false, drowned: false, mainland: true, camps: 1, people: 24 };
  const first = K.nextCard(s, ctx);
  assert.equal(first.id, "crossing");
  assert.ok(K.keep(s, "card/" + first.id)); assert.ok(!K.keep(s, "card/" + first.id));
  assert.notEqual(K.nextCard(s, ctx).id, "crossing");
  assert.equal(K.nextCard(s, Object.assign({}, ctx, { lat: -42 })).id === "noone" || K.nextCard(s, ctx).id === "willandra", true);
  K.keep(s, "hands", ["Hands", "24 hands on the rock.", "The game's own"]);
  const pages = K.pages(s), camp = pages.find((g) => g.key === "camp");
  assert.equal(camp.found.find((p) => p.id === "hands").text, "24 hands on the rock.");
  assert.equal(pages.reduce((n, g) => n + g.found.length, 0), 2);
  // Every card fits somewhere: none is out of reach.
  for (const c of K.CARDS) assert.equal(typeof c.when(ctx), "boolean", c.id);
});

test("the landmarks: on dry land, each its own place, and water where the sources say people found it", () => {
  for (const s of LANDMARKS) {
    const x = L.xOf(s.lon), y = L.yOf(s.lat), i = y * L.W + x;
    assert.equal(land.ocean[i], 0, s.key + " is land");
    assert.equal(siteAt(x, y), s, s.key + " is its own place");
    assert.ok(s.mark && s.notes.length === 1 && s.notes[0].at === "fire");
  }
  const dry = LANDMARKS.filter((s) => s.well);
  assert.deepEqual(dry.map((s) => s.key), ["warratyi", "karnatukul"]);
  // No lake or lasting river of the game's rain is there: the placed water is what makes each a sure camp.
  for (const s of dry) { const i = L.yOf(s.lat) * L.W + L.xOf(s.lon); assert.ok(land.kind[i] !== L.LAKE && land.stream[i] !== 2, s.key + " has no lake or river by the game's rain"); }
  wells(land);
  for (const s of dry) for (let q = 0; q < 4; q++) assert.ok(B.hasWater(land, L.xOf(s.lon), L.yOf(s.lat), q), s.key + " has its water");
  // The snake is at the caves it was named from, and the walk's rule for that holds.
  assert.ok(SITES.find((s) => s.key === "naracoorte").big.includes("wonambi"));
});

test("knowledge lives in people: far water rests on the eldest, goes into song when they die, and is made exact by walking it", () => {
  const far = (st) => { const out = []; for (let i = 0; i < st.known.length; i++) if ((st.known[i] & 16) && Math.hypot(i % L.W - st.x, ((i / L.W) | 0) - st.y) > 14 * L.GRAIN) out.push(i); return out; };
  const s = B.newGame(land, () => 0.5), home = s.y * L.W + s.x;
  assert.deepEqual(B.ages(s).slice(0, 3), [62, 55, 48]); assert.equal(B.ages(s).length, 24);
  // Three far places, resting on one, two and three people, beyond a season's walk.
  const few = B.few(s);
  assert.deepEqual(few.map((f) => f.n), [1, 2, 3]);
  assert.deepEqual(few.map((f) => f.years), [49, 41, 36]);
  for (const f of few) assert.ok(Math.hypot(f.x - s.x, f.y - s.y) > 16 * L.GRAIN);
  const cells = far(s), mine = cells.filter((i) => B.carried(s, i).n === 1);
  assert.ok(mine.length > 20);
  for (const i of mine) assert.equal(s.known[i] & 15, 15);
  assert.ok(B.carried(s, home).n >= 19);
  // No one dies of age in the first seasons, whatever the luck.
  for (const luck of [() => 0, () => 0.999]) assert.ok(B.newGame(land, luck).folk.every((v, k) => k % 2 === 0 || v >= 8));
  // The eldest dies: what only they had walked is kept in song. The band
  // knows there is water in that country and in which seasons, but not where.
  const wet = mine.find((i) => B.knownWater(s, land, i % L.W, (i / L.W) | 0, 0) === "water");
  assert.ok(wet >= 0); assert.equal(B.songs(s, land).length, 0);
  s.folk[1] = 1;
  const told = B.camp(s, land, home, B.reach(s, land), () => 0.99).join(" ");
  assert.ok(/The eldest of the band dies, aged about 62\./.test(told), told);
  assert.ok(/No one now living has walked the country about \d+ kilometres to the [a-z-]+\. It is kept in song now: the band knows there is water there in every season, but not where\./.test(told), told);
  assert.equal(s.people, 23); assert.equal(B.ages(s).length, 23); assert.equal(s.last.died, 1);
  for (const i of mine) { assert.ok(B.carried(s, i).sung); assert.ok(B.inSong(s, land, i)); assert.equal(B.knownWater(s, land, i % L.W, (i / L.W) | 0, 0), "unknown"); }
  assert.equal(B.knownFood(s, land, wet % L.W, (wet / L.W) | 0, 0), null);
  const sung = B.songs(s, land);
  assert.equal(sung.length, 1); assert.equal(sung[0].water, 15); assert.equal(B.seasonWords(15), "every season"); assert.equal(B.seasonWords(5), "summer and winter");
  assert.deepEqual(B.few(s).map((f) => f.n), [1, 2]);
  assert.equal(B.census(s).died, 1);
  // Walking into it makes the whole of it exact again, and the band is told so.
  const v = B.newGame(land, () => 0.5);
  v.folk[1] = 1;
  B.camp(v, land, v.y * L.W + v.x, B.reach(v, land), () => 0.99);
  assert.equal(B.songs(v, land).length, 1);
  const song = B.songs(v, land)[0];
  v.x = song.x - 9 * L.GRAIN; v.y = song.y;
  const near = B.reach(v, land);
  let goal = -1, least = 3 * L.GRAIN;
  for (const i of near.cost.keys()) { const d = Math.hypot(i % L.W - song.x, ((i / L.W) | 0) - song.y); if (d < least) { least = d; goal = i; } }
  assert.ok(goal >= 0);
  const back2 = B.camp(v, land, goal, near, () => 0.99).join(" ");
  assert.ok(/finds it as the song has it/.test(back2), back2);
  assert.equal(B.songs(v, land).length, 0);
  assert.equal(B.knownWater(v, land, wet % L.W, (wet / L.W) | 0, 0), "water");
  assert.ok(B.carried(v, wet).n >= 18);
  // Walked again while the eldest lives, the same country is carried by everyone old enough.
  const t = B.newGame(land, () => 0.5), theirs = far(t).filter((i) => B.carried(t, i).n === 1);
  t.turns = 1;
  B.look(t, land, theirs[0] % L.W, (theirs[0] / L.W) | 0, 6 * L.GRAIN);
  assert.ok(B.carried(t, theirs[0]).n >= 19);
  t.turns = 0; t.folk[1] = 1;
  B.camp(t, land, t.y * L.W + t.x, B.reach(t, land), () => 0.99);
  assert.equal(t.people, 23); assert.equal(t.known[theirs[0]] & 15, 15);
  // Hardship takes people from the list as well as from the count, and a birth adds one.
  const u = B.newGame(land, () => 0.5), found = B.reach(u, land);
  let dry = -1;
  for (const i of found.cost.keys()) if (!B.hasWater(land, i % L.W, (i / L.W) | 0, 1)) { dry = i; break; }
  assert.ok(dry >= 0);
  B.camp(u, land, dry, found, () => 0.5);
  assert.equal(u.folk.length, u.people * 2); assert.equal(u.died, 24 - u.people); assert.ok(u.people < 24);
  // The band and what it carries survive a save.
  const kept = new Map();
  globalThis.localStorage = { setItem: (k, v) => kept.set(k, v), getItem: (k) => kept.get(k) || null, removeItem: (k) => kept.delete(k) };
  B.save(s);
  const back = B.load();
  assert.deepEqual(back.folk, s.folk); assert.deepEqual([...back.walked], [...s.walked]);
  assert.equal(back.born, s.born); assert.equal(back.died, s.died);
  // A game saved before the band had ages is given them, and carries all it knows.
  const old = JSON.parse(kept.values().next().value);
  delete old.folk; delete old.walked; delete old.born; delete old.died;
  kept.set([...kept.keys()][0], JSON.stringify(old));
  const older = B.load();
  assert.equal(older.folk.length, older.people * 2);
  assert.ok(B.carried(older, home).n >= 1); assert.equal(B.fade(older, land), null);
  delete globalThis.localStorage;
});

test("other bands: at lasting water, met by camping near, kin when there is enough, and kin take the band in once", () => {
  const all = O.others(land);
  assert.ok(all.length > 300); assert.equal(new Set(all.map((o) => o.id)).size, all.length);
  for (const o of all) {
    const i = o.y * L.W + o.x;
    assert.ok(!land.ocean[i] && land.kind[i] !== L.LAKE && (land.water[i] & 15) === 15);
    assert.equal(o.sea, land.coastKm[i] < 140);
  }
  // At the start: smoke within sight, and no band so near that the meeting is not a choice.
  const first = B.newGame(land, () => 0.5), seen = O.knownOthers(first, land);
  assert.ok(seen.length >= 1 && seen[0].far > O.NEAR && seen[0].far <= O.SMOKE);
  assert.ok(seen.every((k) => !k.met && !k.kin && !k.owed));
  assert.equal(first.ochre, 1); assert.equal(first.shell, -1);
  // An inland band with enough to eat by its water in autumn, and dry ground a short walk off in winter and spring.
  const luck = () => 0.5, cellOfBand = (o) => o.y * L.W + o.x;
  const dryNear = (s, o, q) => { const f = B.reach(s, land); for (const [i, c] of f.cost) if (c > 3 * L.GRAIN && c < 9 * L.GRAIN && !B.hasWater(land, i % L.W, (i / L.W) | 0, q) && Math.hypot(i % L.W - o.x, ((i / L.W) | 0) - o.y) > O.NEAR + 1 && all.every((b) => Math.hypot(b.x - i % L.W, b.y - ((i / L.W) | 0)) > O.NEAR + 1)) return [i, f]; return null; };
  let done = false;
  for (const o of all) {
    if (o.sea || B.foodAt(land, o.x, o.y, 1).total < 5) continue;
    const s = B.newGame(land, luck);
    s.kin = {}; s.x = o.x; s.y = o.y;
    const probe = Object.assign({}, s), d2 = dryNear(probe, o, 2), d3 = dryNear(probe, o, 3);
    if (!d2 || !d3) continue;
    // Camp by their water in a season with enough: they meet, and are kin.
    let told = B.camp(s, land, cellOfBand(o), B.reach(s, land), luck).join(" ");
    assert.ok(/Another band keeps to water near here\. The two bands meet\./.test(told), told);
    assert.ok(/A marriage is made between them, and they are kin now\./.test(told), told);
    assert.ok(O.isKin(s, o) && O.hasMet(s, o) && !O.owes(s, o)); assert.equal(s.last.met, 1); assert.equal(s.last.kin, 1);
    assert.equal(s.ochre, 1);
    // Caught without water within a season's walk: the kin take the band in, and no one dies of thirst.
    const before = s.people;
    told = B.camp(s, land, d2[0], d2[1], luck).join(" ");
    assert.ok(/The band walks on to its kin at the water to the [a-z-]+, and they take it in\./.test(told), told);
    assert.ok(!/goes thirsty/.test(told), told);
    assert.equal(s.x, o.x); assert.equal(s.y, o.y); assert.equal(s.people, before); assert.equal(s.last.guest, 1);
    assert.equal(s.log[s.log.length - 3], cellOfBand(o)); assert.ok(O.owes(s, o)); assert.equal(O.refuge(s, land, o.x + 2, o.y), null);
    // Owed, they do not take it in again.
    const d = dryNear(s, o, 3);
    told = B.camp(s, land, d[0], d[1], luck).join(" ");
    assert.ok(/goes thirsty/.test(told), told);
    if (s.over) continue;
    // A gift of shell from the sea makes it good.
    s.shell = cellOfBand(o) - 60 * L.GRAIN;
    const home = B.reach(s, land);
    if (!home.cost.has(cellOfBand(o))) continue;
    told = B.camp(s, land, cellOfBand(o), home, luck).join(" ");
    assert.ok(/The band gives them shell from the sea, now about 5[0-9]0 kilometres from the shore it came from\./.test(told), told);
    assert.ok(/What the band owed them is made good\./.test(told), told);
    assert.equal(s.shell, -1); assert.ok(!O.owes(s, o)); assert.equal(s.last.gave, "shell");
    assert.equal(O.refuge(s, land, o.x + 2, o.y), o);
    // The band and its ties survive a save, and a tie left ten years lapses.
    const kept = new Map();
    globalThis.localStorage = { setItem: (k, v) => kept.set(k, v), getItem: (k) => kept.get(k) || null, removeItem: (k) => kept.delete(k) };
    B.save(s);
    const back = B.load();
    assert.deepEqual(back.kin, s.kin); assert.equal(back.shell, -1); assert.equal(back.ochre, s.ochre);
    delete globalThis.localStorage;
    s.turns += O.TIE + 1;
    assert.ok(!O.isKin(s, o)); assert.equal(O.refuge(s, land, o.x + 2, o.y), null);
    done = true;
    break;
  }
  assert.ok(done, "a band was found to play it through with");
  // A band near the sea takes ochre, and the band comes away with shell.
  const coast = all.find((o) => o.sea && B.foodAt(land, o.x, o.y, 1).total >= 4), u = B.newGame(land, luck);
  u.kin = {}; u.x = coast.x; u.y = coast.y;
  const said = B.camp(u, land, cellOfBand(coast), B.reach(u, land), luck).join(" ");
  assert.ok(/The band gives them red ochre from inland\./.test(said), said);
  assert.equal(u.ochre, 0); assert.ok(u.shell >= 0);
});

test("deep time: the sea falls and rises, the lakes dry, the plains go under, and the big animals go", () => {
  // The line runs through the figures the sources give.
  assert.equal(T.seaAt(48000), -65); assert.equal(T.seaAt(21000), -134); assert.equal(T.seaAt(2500), 0); assert.equal(T.seaAt(250), 0);
  assert.ok(T.seaAt(31000) - T.seaAt(29000) >= 38, "about 40 metres in 2,000 years");
  assert.ok(T.seaAt(14000) - T.seaAt(14500) >= 20, "40 millimetres a year for 500 years");
  assert.ok(Math.abs((T.seaAt(8200) - T.seaAt(16500)) / 8.3 - 12) < 0.6, "about 12 metres in a thousand years");
  for (let y = 48000; y > 21000; y -= 250) assert.ok(T.seaAt(y - 250) <= T.seaAt(y), "falling to 21,000");
  for (let y = 21000; y > 0; y -= 250) assert.ok(T.seaAt(y - 250) >= T.seaAt(y), "rising after");
  assert.ok(T.rainAt(21000) < T.rainAt(48000) && T.rainAt(5000) === 1 && T.rainAt(48000) === 1);
  // The first 3,000 years hold the sea and the rain level; what changes in them is the great inland lake.
  assert.equal(T.worldAt(48000).key, T.worldAt(45250).key);
  assert.equal(T.worldAt(48000).sea, T.worldAt(44990).sea); assert.equal(T.worldAt(48000).rain, T.worldAt(44990).rain);
  assert.ok(T.worldAt(45250).great && !T.worldAt(45000).great && T.worldAt(45250).key !== T.worldAt(45000).key);
  // The first world is the one the game has always begun in.
  const w0 = T.worldAt(48000), same = wells(L.build(heights, w0.sea, w0));
  wells(land);
  assert.deepEqual(same.water, land.water); assert.deepEqual(same.kind, land.kind);
  // At the coldest: more land, more desert, and both plains dry.
  const wc = T.worldAt(21000), cold = L.build(heights, wc.sea, wc);
  const count = (l, f) => { let n = 0; for (let i = 0; i < l.ocean.length; i++) if (!l.ocean[i] && f(i)) n++; return n; };
  assert.ok(count(cold, () => true) > count(land, () => true));
  assert.ok(count(cold, (i) => cold.rain[i] < 250) > count(land, (i) => land.rain[i] < 250) * 1.3);
  assert.equal(cold.ocean[at(142.5, -10.3)], 0); assert.equal(cold.ocean[at(146, -39.8)], 0);
  // The Willandra Lakes are lakes until 19,000 years ago, and not after.
  const mungo = at(143.1, -33.72);
  assert.equal(L.build(heights, T.seaAt(19250), T.worldAt(19250)).kind[mungo], L.LAKE);
  const wd = T.worldAt(18750), dried = L.build(heights, wd.sea, wd);
  assert.notEqual(dried.kind[mungo], L.LAKE);
  // Today: the sea is where it is, and Tasmania and New Guinea are cut off.
  const wt = T.worldAt(250), now = L.build(heights, wt.sea, wt);
  assert.deepEqual(now.ocean, now.today);
  assert.equal(now.ocean[at(142.5, -10.3)], 1); assert.equal(now.ocean[at(146, -39.8)], 1);
  // The big animals: named ones stay to their year, the rest thin out, and the thylacine keeps to Tasmania.
  const mungoSite = SITES.find((s) => s.key === "mungo");
  assert.ok(T.about("zygomaturus", 34000, 1, true) && !T.about("zygomaturus", 33000, 1, true));
  let early = 0, late = 0;
  for (let k = 0; k < 4000; k++) {
    const seed = (k * 2654435761) >>> 0;       // as the walk makes it
    if (beastsAt(400, -30, 142, seed, null, 48000).includes("diprotodon")) early++;
    if (beastsAt(400, -30, 142, seed, null, 41000).includes("diprotodon")) late++;
    assert.ok(!beastsAt(400, -30, 142, seed, mungoSite, 39000).some((k) => k !== "thylacine"), "gone by 40,000");
    assert.ok(!beastsAt(400, -30, 142, seed, null, 3000).includes("thylacine"), "the thylacine gone from the mainland");
    assert.ok(!livingAt(500, -34, 140, seed, { year: 39000 }).beasts.includes("wonambi"));
  }
  assert.deepEqual(beastsAt(400, -30, 142, 5, null), beastsAt(400, -30, 142, 5, null, 48000));
  assert.ok(early > 0 && late > 0 && late < early * 0.5, early + " then " + late);
  assert.ok(beastsAt(900, -42, 146.5, 3, null, 1000).includes("thylacine"), "and still in Tasmania");
  // The chronicle: in order of time, each with words and a source, and in the field book.
  for (let k = 0; k < T.CHRONICLE.length; k++) {
    const e = T.CHRONICLE[k];
    assert.ok(e.title && e.text.length > 80 && e.src, e.id);
    assert.ok(e.year < 48000 && e.year > T.ENDS && (!k || e.year < T.CHRONICLE[k - 1].year), e.id);
  }
  assert.deepEqual(T.passed(48000, 43000).map((e) => e.id), ["greatlake", "highvalleys", "southwest"]);
  assert.equal(T.passed(48000, 250).length, T.CHRONICLE.length);
  assert.ok(K.catalogue().some((p) => p.id === "time/lowest" && p.group === "time"));
});

test("a generation: the old die, children are born, the hands pile up, and the band walks on when the water fails", () => {
  let n = 7;
  const luck = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
  const s = B.newGame(land, luck);
  const home = s.y * L.W + s.x;
  assert.equal(B.country(land, s.x, s.y).seasons, 4);
  assert.equal(B.keeps(B.country(land, s.x, s.y)), 40);
  const r = B.generation(s, land, luck, { seasons: 4 });
  assert.equal(s.year, 47975); assert.equal(s.turns, 100); assert.equal(s.season, 0);
  assert.ok(r.born > 0 && r.died > 0 && /Twenty-five years pass\./.test(r.told.join(" ")));
  assert.equal(s.people, s.folk.length / 2);
  assert.ok(s.people >= 24 && s.people <= 31, "grows a little by the lake: " + s.people);
  assert.ok(B.ages(s)[0] <= 72 && B.ages(s).every((a, k, all) => !k || a <= all[k - 1]), "eldest first");
  assert.ok(B.ages(s).some((a) => a < 25), "children of these years");
  const st = B.stays(s).get(home);
  assert.equal(st.seasons, 101); assert.equal(st.last, 100);
  assert.equal(B.whenTurn(s, st.last).year, 47975);
  // The far water the eldest carried is in song by now, and the home country is walked.
  assert.ok(s.walked.some((v) => v === -1e6 + 1)); assert.ok(B.carried(s, home).n >= 5);
  // A season played after it goes on the same record.
  B.camp(s, land, home, B.reach(s, land), luck);
  assert.equal(B.stays(s).get(home).seasons, 102);
  assert.equal(B.census(s).seasons, 1); assert.equal(B.census(s).years, 25);
  // Saved and read back.
  const store = new Map();
  globalThis.localStorage = { setItem: (k, v) => store.set(k, v), getItem: (k) => store.get(k) || null, removeItem: (k) => store.delete(k) };
  B.save(s);
  const back = B.load();
  assert.equal(B.stays(back).get(home).seasons, 102); assert.deepEqual(back.deep, s.deep); assert.deepEqual(back.past, s.past);
  delete globalThis.localStorage;

  // Forty generations by the lake: the band holds near what the country keeps.
  for (let g = 0; g < 40 && !s.over; g++) B.generation(s, land, luck, { seasons: 4 });
  assert.ok(!s.over && s.people >= 34 && s.people <= 44, "about forty: " + s.people);
  assert.ok(B.stays(s).get(home).seasons > 4000);
  assert.equal(s.deep.length, 82);

  // The lake dries and the rain thins: the band walks to water that lasts.
  const wd = T.worldAt(18750), dried = wells(L.build(heights, wd.sea, wd));
  const before = s.people, r2 = B.generation(s, dried, luck, { seasons: 4 });
  if (B.country(dried, home % L.W, (home / L.W) | 0).seasons < 3) {
    assert.ok(r2.stop && /walked about \d+ kilometres/.test(r2.told.join(" ")), r2.told.join(" "));
    assert.ok(s.people < before && s.y * L.W + s.x !== home && s.did.failed === 1);
    assert.equal(B.country(dried, s.x, s.y).seasons, 4);
  } else assert.ok(B.country(dried, home % L.W, (home / L.W) | 0).seasons >= 3);

  // The sea comes over a camp on the low plain.
  const t = B.newGame(land, luck);
  const plain = at(139.5, -12.9);
  assert.equal(land.ocean[plain], 0);
  let cx = plain % L.W, cy = (plain / L.W) | 0;
  for (let k = 0; k < 40 && land.kind[cy * L.W + cx] === L.LAKE; k++) cx++;
  t.x = cx; t.y = cy; t.log = [cy * L.W + cx, 24, 1];
  const wt = T.worldAt(6000), sea = wells(L.build(heights, wt.sea, wt));
  assert.equal(sea.ocean[cy * L.W + cx], 1, "the Gulf is sea by 6,000 years ago");
  const r3 = B.generation(t, sea, luck, { seasons: 4 });
  assert.ok(/The sea has come in over the old camp/.test(r3.told.join(" ")) && r3.stop && t.did.sea === 1);
  assert.equal(sea.ocean[t.y * L.W + t.x], 0);
  assert.ok(B.stays(t).has(cy * L.W + cx), "the hand stays where the camp was");

  // The game stops when ships come.
  const e = B.newGame(land, luck);
  e.year = 270; e.turns = (48000 - 270) * 4;
  const r4 = B.generation(e, now250(), luck, { seasons: 4 });
  assert.ok(e.over && e.ended === 1 && e.year === T.ENDS && /The game stops here/.test(r4.told.join(" ")));
});

test("the dingo, the cold and burning: each keeps to its years, its country and its season", () => {
  // The dingo: the mainland, from 4,000 years ago, and never Tasmania.
  let seen = 0;
  for (let k = 0; k < 400; k++) {
    const seed = (k * 2654435761) >>> 0;
    assert.ok(!livingAt(500, -30, 145, seed, { year: 4025 }).beasts.includes("dingo"));
    assert.ok(!livingAt(900, -42, 146.5, seed, { year: 1000 }).beasts.includes("dingo"), "never Tasmania");
    assert.ok(!livingAt(500, -30, 145, seed, {}).beasts.includes("dingo"), "not without a year");
    if (livingAt(500, -30, 145, seed, { year: 4000 }).beasts.includes("dingo")) seen++;
  }
  assert.ok(seen > 100 && seen < 300, String(seen));
  // The cold: nine degrees to 16,000 years ago, none from 10,000.
  assert.equal(T.coolAt(48000), 9); assert.equal(T.coolAt(16000), 9); assert.equal(T.coolAt(10000), 0); assert.equal(T.coolAt(250), 0);
  assert.ok(T.coolAt(13000) > 0 && T.coolAt(13000) < 9);
  const mungo = airAt(-33.7, 60, 2, 600), darwin = airAt(-12.4, 30, 2, 5), high = airAt(-36.4, 2000, 2, 120);
  assert.ok(mungo.dawn > 0 && mungo.dawn - 9 <= 0, "frost by the lake in a cold-years winter, none in later times");
  assert.ok(darwin.dawn - 9 > 5, "no frost in the far north");
  assert.ok(high.day <= 1, "snow on the high country in winter even now");
  assert.ok(airAt(-36.4, 2000, 0, 120).day > 1 && airAt(-36.4, 2000, 0, 120).day - 9 <= 1, "and all year in the cold years");
  // Burning: grass and woodland, outside the wet time of year, and not again until it has grown back.
  let n = 11;
  const luck = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
  const s = B.newGame(land, luck), cell = () => s.y * L.W + s.x;
  const spot = (lon, lat) => { s.x = L.xOf(lon); s.y = L.yOf(lat); return land.rain[cell()]; };
  assert.ok(spot(134, -25) < 250); s.season = 2; assert.equal(B.canBurn(s, land), false, "desert does not carry a fire");
  const rain = spot(147.5, -34.5);
  assert.ok(rain >= 250 && rain <= 1600, String(rain));
  s.season = 2; assert.equal(B.canBurn(s, land), false, "not in the wet of the southern winter");
  s.season = 0; assert.equal(B.canBurn(s, land), true);
  s.log = [cell(), 24, 1];
  assert.ok(/burns the country/.test(B.burn(s, land).join(" ")));
  assert.equal(s.did.burnt, 1); assert.equal(B.canBurn(s, land), false); assert.equal(B.green(s, cell()), 0);
  const told = B.camp(s, land, cell(), B.reach(s, land), luck).join(" ");
  assert.equal(B.green(s, cell()), 1); assert.ok(/New growth on the ground the band burnt/.test(told), told);
  for (let k = 0; k < 4; k++) B.camp(s, land, cell(), B.reach(s, land), luck);
  assert.equal(B.green(s, cell()), 0, "a year, and no more");
  const pages = K.catalogue();
  for (const id of ["dingo", "othersmoke", "burnt", "cold", "card/burning"]) assert.ok(pages.some((p) => p.id === id && p.text.length > 80 && p.src), id);
});

test("named places: a line on whose Country each is today, said of today and only where a page read says", () => {
  const lines = SITES.concat(PLACES).filter((p) => p.today);
  assert.ok(lines.length >= 30, String(lines.length));
  for (const p of lines) assert.ok(/^(Today|In later times)[ ,]/.test(p.today) && p.today.endsWith(".") && !/future/i.test(p.today), p.key);
  // No line where the pages read name no people, or disagree.
  for (const key of ["callabonna", "devilslair", "naracoorte", "cuddie", "warreen", "kosciuszko", "carpentaria", "bassian", "arafura"]) assert.equal(SITES.find((s) => s.key === key).today, undefined, key);
  assert.equal(PLACES.find((p) => p.key === "elvina").today, undefined);
  assert.ok(/names no one/.test(PLACES.find((p) => p.key === "elvina").whose));
  // The line is the place's own, and only within the place's reach.
  const kgari = SITES.find((s) => s.key === "kgari"), x = L.xOf(kgari.lon), y = L.yOf(kgari.lat);
  assert.equal(todayOf(siteAt(x, y), placeNear(y * L.W + x, 30)), "Today, the Country of the Butchulla people.");
  assert.equal(todayOf(siteAt(x - 30, y), placeNear(y * L.W + x - 30, 30)), "");
  assert.equal(todayOf(null, PLACES.find((p) => p.key === "budjbim")), "Today, the Country of the Gunditjmara people.");
  // The new places: thirteen of them, four with a far shape, and one more dated event.
  for (const key of ["wadjemup", "koonalda", "koroitj", "kosciuszko", "kgari", "reef", "nitmiluk", "burringurrah", "kuk", "watarrka", "madjedbebe", "berrin", "nemangkawi"]) {
    const s = LANDMARKS.find((m) => m.key === key);
    assert.ok(s && s.notes[0].text.length > 300 && /Wikipedia/.test(s.notes[0].src), key);
  }
  assert.deepEqual(LANDMARKS.filter((s) => s.form).map((s) => s.form).sort(), ["burringurrah", "ikara", "kandimalal", "karlukarlu", "katatjuta", "kosciuszko", "nemangkawi", "purnululu", "uluru", "watarrka"]);
  assert.equal(T.CHRONICLE.find((e) => e.id === "gardens").year, 9000);
  // The sea takes Wadjemup and the reef's ground, and leaves K'gari.
  const late = L.build(heights, T.seaAt(250)), at = (k) => { const s = SITES.find((m) => m.key === k); return L.yOf(s.lat) * L.W + L.xOf(s.lon); };
  assert.equal(late.ocean[at("reef")], 1); assert.equal(late.ocean[at("kgari")], 0);
  // Wadjemup is an island by then, as it is: the finer heights hold it, where the coarser ones drowned it.
  assert.equal(late.ocean[at("wadjemup")], 0); assert.ok(L.tides(heights).bridge[at("wadjemup")] < 0);
});

function now250() { const w = T.worldAt(250); return wells(L.build(heights, w.sea, w)); }

test("the sky of a year, the sea's arrival and the lake in the gulf: worked out, and said to be", () => {
  // Today's sky comes out as it is: the Cross 30 degrees from the pole, six degrees long, the Milky Way's heart up on winter evenings.
  const now = Sky.reading(0, -33.7), old = Sky.reading(48000, -33.7), mid = Sky.reading(12000, -33.7);
  assert.ok(Math.abs(now.pole - 30) < 1 && Math.abs(now.bar - 6) < 0.3 && now.season === 2 && now.cross === "never" && now.moved < 0.01);
  // And the sums agree with what the pages say of the past and the future.
  const greek = Sky.reading(2000, -33.7).pole, briton = Sky.reading(5500, -33.7).pole;
  assert.ok(greek > 40 && greek < 43, "seen north of 40 degrees in Greek and Roman times: " + greek);
  assert.ok(briton > 52, "seen from Britain in the fourth millennium BC: " + briton);
  const alpha = Sky.STARS.find((s) => s.key === "alpha");
  let near = [9, 0];
  for (let y = 0; y >= -40000; y -= 100) { const a = Sky.starAt(alpha, y); if (a.far < near[0]) near = [a.far, -y]; }
  assert.ok(near[0] > 0.85 && near[0] < 1 && near[1] > 23000 && near[1] < 29000, "Alpha Centauri nearest: " + near);
  // Over the game's years the Cross is pulled out of shape and the nearer Pointer is far off and fainter.
  assert.ok(old.bar > 8.5 && old.bar < 10 && old.moved > 20 && old.moved < 30 && old.mag > 0.9 && old.far > 7.5 && old.far < 9.5);
  assert.ok(mid.pole > 55 && mid.cross === "sets" && mid.season === 0);
  // The turn to the ground is a true turn, and the sky's south pole stands as high as the place is far south.
  for (const [lat, season, time, years] of [[-33.7, 2, 0.9, 48000], [-12, 0, 0.1, 21000], [-42, 3, 0.5, 0]]) {
    const m = Sky.matrix(lat, season, time, years);
    const det = m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]);
    assert.ok(Math.abs(det - 1) < 1e-9);
    const pole = Sky.toGround([0, 0, -1], lat, Sky.turnAt(season, time));
    assert.ok(Math.abs(pole[0]) < 1e-9 && Math.abs(pole[1] - Math.sin(-lat * Math.PI / 180)) < 1e-9 && pole[2] > 0);
  }
  // The Coalsack lies on the band, on the Cross's side of the heart.
  assert.ok(Sky.COALSACK[0] < -0.9 && Sky.COALSACK[0] > -1.1 && Math.abs(Sky.COALSACK[1]) < 0.03);
  // The words say what they are.
  const sky = GENERAL.find((n) => n.at === "sky");
  for (const spot of [{ year: 48000, lat: -33.7 }, { year: 12000, lat: -12 }, { year: 300, lat: -20 }, {}]) {
    const said = sky.text(spot);
    assert.ok(/Kamilaroi/.test(said) && /does not guess/.test(said), "the note keeps its own words");
    if (spot.year >= 1000) assert.ok(/computed, not observed/.test(said) && /scattered for show/.test(said));
  }
  assert.ok(/About 48,000 years ago/.test(sky.text({ year: 48000, lat: -33.7 })) && /close to today/.test(sky.text({ year: 300, lat: -20 })));

  // The sea: one pass over the heights says the same as the land of any sea.
  const tide = L.tides(heights), cell = (lon, lat) => L.yOf(lat) * L.W + L.xOf(lon);
  for (const sea of [-65, -20]) {
    const land = L.build(heights, sea);
    let bad = 0;
    for (let i = 0; i < L.W * L.H; i++) if ((tide.drown[i] < sea ? 1 : 0) !== land.ocean[i]) bad++;
    assert.equal(bad, 0, "sea " + sea);
  }
  const year = (lon, lat, reach) => { const f = L.fate(tide, cell(lon, lat), reach); return f ? [f.what, T.seaComes(f.level)] : null; };
  const tas = year(146.5, -42), png = year(143, -6);
  assert.ok(tas[0] === "island" && tas[1] > 8000 && tas[1] < 9000, String(tas));
  assert.ok(png[0] === "island" && png[1] >= 6500 && png[1] <= 7000, String(png));
  // The land is cut off in that year and not before.
  for (const [lon, lat, when] of [[146.5, -42, tas[1]], [143, -6, png[1]]]) {
    assert.ok(tide.bridge[cell(lon, lat)] >= T.seaAt(when + 100) && tide.bridge[cell(lon, lat)] < T.seaAt(when));
  }
  assert.equal(year(144.0, -39.85)[0], "island");                    // King Island
  assert.equal(year(146.25, -18.37), null);                          // Hinchinbrook: never parted in these heights
  assert.equal(year(130.8, -11.6), null);                            // the Tiwi Islands: parted by water too shallow to tell
  assert.equal(year(131.04, -25.34, 3), null);                       // Uluru: the sea never comes
  const wadj = SITES.find((s) => s.key === "wadjemup");
  assert.equal(year(wadj.lon, wadj.lat), null);                       // Wadjemup: parted by water too shallow to tell
  assert.equal(year(137.2, -35.8)[0], "island");                     // Kangaroo Island, which the coarser heights joined to the mainland
  assert.equal(T.seaComes(5), undefined); assert.equal(T.seaComes(-90), undefined); assert.equal(T.seaComes(-60), T.seaComes(-60));
  const line = T.seaWords({ what: "island", level: -23 }, 48000), after = T.seaWords({ what: "island", level: -23 }, 5000);
  assert.ok(/^In the game the sea cuts this ground off from the mainland about 8,[0-9]00 years ago: /.test(line) && /not a survey\.$/.test(line), line);
  assert.ok(/the sea cut this ground off/.test(after), after);
  assert.ok(/comes within about 30 kilometres/.test(T.seaWords({ what: "near", level: -30, km: 30 }, 48000)));
  assert.equal(T.seaWords(null, 48000), ""); assert.equal(T.seaWords({ what: "under", level: -100 }, 48000), "");

  // The lake in the gulf is the hollow the heights hold, and the note gives its numbers as they are.
  const start = L.build(heights, T.seaAt(48000)), gulf = SITES.find((s) => s.key === "carpentaria");
  let cells = 0, km2 = 0, rim = -999, floor = 0, inRing = 0;
  const pool = [cell(139.7, -14.9)], inPool = new Set(pool);        // the largest pool, cell by cell
  for (let n = 0; n < pool.length; n++) {
    const i = pool[n], x = i % L.W, y = (i / L.W) | 0;
    assert.equal(start.kind[i], L.LAKE);
    cells++; km2 += L.CELL_KM * L.CELL_KM * Math.cos(L.latOf(y) * Math.PI / 180);
    rim = Math.max(rim, start.level[i]); floor = Math.min(floor, heights[i]);
    if (siteAt(x, y) === gulf) inRing++;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const j = (y + dy) * L.W + x + dx;
      if (!inPool.has(j) && start.kind[j] === L.LAKE) { inPool.add(j); pool.push(j); }
    }
  }
  assert.ok(inRing > cells * 0.6, "most of the lake lies inside the ring that tells of it: " + inRing + " of " + cells);
  assert.ok(cells > 45 && km2 > 1000 && km2 < 1200 && rim === -34 && floor === -44, [cells, km2, rim, floor].join(" "));
  // The floor of the gulf is flat in these heights, and the sea comes over it in one stretch of years.
  const floorOf = tide.drown[cell(139.5, -14)];
  assert.equal(floorOf, -37); assert.equal(Math.round(T.seaComes(floorOf) / 100) * 100, 9700);
  const told = gulf.notes[0].text;
  assert.ok(/1,100 square kilometres/.test(told) && /9,700 years ago/.test(told) && /37 metres/.test(told) && /holds no such lake/.test(told) && /not a survey/.test(told));
  // The hills that are islands in later times: land at the start, each with its page.
  for (const key of ["king", "aru", "torres", "hinchinbrook"]) {
    const s = LANDMARKS.find((m) => m.key === key);
    assert.ok(s && /Wikipedia/.test(s.notes[0].src) && start.ocean[cell(s.lon, s.lat)] === 0 && siteAt(L.xOf(s.lon), L.yOf(s.lat)) === s, key);
  }
});

test("the four documents of December 2026: new cards are sourced, and what was set aside stays out", () => {
  const all = K.catalogue(), page = (id) => all.find((p) => p.id === id);
  for (const id of ["card/trackstone", "card/howlong", "card/paintstone", "card/ochre1"]) {
    const p = page(id); assert.ok(p && p.text.length > 200, id); assert.ok(/Flood 1996/.test(p.src), id + " names its source");
  }
  assert.ok(/233 engraved kangaroo tracks/.test(page("card/trackstone").text) && /draws none/.test(page("card/trackstone").text));
  assert.ok(/1938/.test(page("card/howlong").text) && /165/.test(page("card/howlong").text));
  assert.ok(/seven to ten days/.test(page("card/crossing").text) && /70 kilometres/.test(page("card/crossing").text) && /90 kilometres/.test(page("card/crossing").text));
  assert.ok(/300,000 and 950,000/.test(page("card/after").text) && /Dudgeon/.test(page("card/after").src));
  assert.ok(/22 pierced cone shells/.test(page("card/shellfar").text));
  // Each card can come up in a game.
  const ctx = { turns: 20, foods: new Set(["game"]), did: {} };
  for (const id of ["trackstone", "howlong", "paintstone", "ochre1"]) assert.equal(K.CARDS.find((c) => c.id === id).when(ctx), true, id);
  // Set aside in SOURCES.md, so never stated by the game: the Olary age, the 700-year thylacine.
  const said = all.map((p) => p.text).join(" ");
  for (const no of [/Olary/, /(^|[^\d,])700 years ago/, /Dreamtime/, /Aborigine\b/]) assert.ok(!no.test(said), String(no));
});

test("tracks to read, what a camp leaves, and each picture in its own year", () => {
  const at = (k) => PLACES.find((p) => p.key === k), ubirr = at("ubirr"), roo = at("kangaroo");
  // A picture is on its rock from its own year on, and the rock is bare before.
  assert.ok(!D.made(ubirr, 48000) && !D.made(ubirr, 10001) && D.made(ubirr, 10000) && D.made(ubirr, 250));
  assert.ok(!D.made(ubirr.extra, 4001) && D.made(ubirr.extra, 4000));
  assert.ok(!D.made(roo, 17301) && D.made(roo, 17300) && !D.made(at("elvina"), 5001) && D.made(at("elvina"), 5000));
  assert.ok(D.made(at("murujuga"), 48000), "estimates only: shown in every year");
  for (const p of [ubirr, roo, at("elvina")]) assert.ok(D.made(p, undefined) && /from [\d,]+ years ago/.test(D.whenOf(p, undefined)), p.key);
  const early = D.artNote(roo, 48000), late = D.artNote(roo, 5000);
  assert.equal(early.prompt, "the bare rock"); assert.ok(/rock is bare/.test(early.text) && /30,700 years from now/.test(early.text) && /Dreaming page/.test(early.text));
  assert.equal(late.prompt, "the painted rock"); assert.ok(/on its rock/.test(late.text) && !/bare/.test(late.text));
  assert.equal(D.extraNote(ubirr, 9000).prompt, "the bare wall"); assert.equal(D.extraNote(ubirr, 3000).prompt, "the painted wall");
  // The three new things to look at each have a page, and each says what is the game's own.
  const all = K.catalogue();
  for (const id of ["ktracks", "etracks", "leavings"]) {
    const p = all.find((q) => q.id === id);
    assert.ok(p && p.text.length > 150 && /game’s own/.test(p.src) && /Flood 1996/.test(p.src), id);
  }
  const leave = GENERAL.find((n) => n.at === "leavings");
  assert.ok(!/Burnt bone/.test(leave.text({ hands: { seasons: 2 } })) && /Burnt bone/.test(leave.text({ hands: { seasons: 4 } })) && /older one/.test(leave.text({ hands: { seasons: 16 } })));
  assert.ok(/not known/.test(GENERAL.find((n) => n.at === "ktracks").text));
});

test("made things come in their own year and their own country, and fishing is sourced", () => {
  const mungo = [-33.7, 143.1], kakadu = [-12.4, 132.9], tas = [-42, 146.5], png = [-6, 145];
  assert.equal(kitAt(48000, ...mungo, { rain: 280 }).size, 0, "nothing in the dry inland at the start");
  assert.deepEqual([...kitAt(48000, ...kakadu, { rain: 1400 })].sort(), ["axe", "grindstone"], "an axe and a grinding stone in Arnhem Land from the first year, and no more");
  assert.ok(!kitAt(48000, -16, 145, { rain: 1400 }).has("grindstone"), "Arnhem Land and Kakadu only");
  assert.ok(kitAt(48000, -17.4, 125, { rain: 700 }).has("axe") && !kitAt(48000, -21, 119, { rain: 300 }).has("axe") && !kitAt(1000, ...mungo, { rain: 280 }).has("axe"), "an axe in the north from the first year, and never in the south");
  assert.ok(!kitAt(30001, ...mungo, { rain: 280 }).has("grindstone") && kitAt(30000, ...mungo, { rain: 280 }).has("grindstone"));
  assert.ok(!kitAt(10001, ...mungo, {}).has("boomerang") && kitAt(10000, ...mungo, {}).has("boomerang"));
  assert.ok(!kitAt(5001, ...mungo, {}).has("thrower") && kitAt(5000, ...mungo, {}).has("thrower"));
  for (const far of [tas, png]) assert.ok(!kitAt(300, ...far, {}).has("boomerang") && !kitAt(300, ...far, {}).has("thrower"), "not Tasmania, not New Guinea");
  assert.ok(!kitAt(1001, ...kakadu, {}).has("didj") && kitAt(1000, ...kakadu, {}).has("didj") && !kitAt(300, ...mungo, {}).has("didj"));
  assert.ok(!kitAt(301, ...kakadu, { sea: true }).has("dugout") && kitAt(300, ...kakadu, { sea: true }).has("dugout") && !kitAt(290, ...kakadu, { sea: false }).has("dugout"));
  const all = K.catalogue();
  for (const id of [...Object.keys(KIT).filter((k) => k !== "thrower"), "fishing"]) {
    const p = all.find((q) => q.id === id);
    assert.ok(p && p.text.length > 150 && p.src.length > 15, id);
  }
  // The didgeridoo is shown and not sounded, and no design is put on it.
  assert.ok(/no sound/.test(all.find((q) => q.id === "didj").text) && /unpainted/.test(all.find((q) => q.id === "didj").text));
  assert.ok(/game’s choice/.test(all.find((q) => q.id === "fishing").text) && /not known/.test(all.find((q) => q.id === "fishing").text));
  const spears = GENERAL.find((n) => n.at === "spears");
  assert.ok(/thrown by hand/.test(spears.text({ kit: new Set() })) && /faster and further/.test(spears.text({ kit: new Set(["thrower"]) })) && /thrown by hand/.test(spears.text({})));
  for (const id of ["boomerang", "thrower", "didj", "dugout"]) assert.ok(T.CHRONICLE.find((e) => e.id === id && e.year === KIT[id]), id);
  for (const id of ["hook", "eels"]) assert.ok(K.CARDS.find((c) => c.id === id && c.src.length > 10), id);
});

test("people are drawn in the colours of paint, and more of them after good seasons", () => {
  assert.deepEqual(paintsOf(0), ["charcoal", "red"]);
  assert.deepEqual(paintsOf(4), ["charcoal", "red", "yellow"]);
  assert.deepEqual(paintsOf(8), ["charcoal", "red", "yellow", "white"]);
  const note = GENERAL.find((n) => n.at === "people");
  assert.ok(/not skin/.test(note.text({})) && /not body paint/.test(note.text({})) && /game’s own device/.test(note.text({})) && /no faces and no designs/.test(note.text({})));
  assert.ok(/charcoal and red ochre\./.test(note.text({ well: 0 })) && /yellow ochre and white clay\./.test(note.text({ well: 9 })));
  // Good seasons one after another are counted, a hard one ends the run, and the count is saved.
  const s = B.newGame(land), here = s.y * L.W + s.x;
  assert.equal(s.well, 0);
  for (let k = 0; k < 4; k++) B.camp(s, land, here, B.reach(s, land), () => 0.5);
  assert.ok(s.well >= 1 && s.well <= 4, "good seasons at the first camp are counted: " + s.well);
  const kept = new Map();
  globalThis.localStorage = { setItem: (k, v) => kept.set(k, v), getItem: (k) => kept.get(k) || null, removeItem: (k) => kept.delete(k) };
  s.well = 7; B.save(s); assert.equal(B.load().well, 7);
  delete globalThis.localStorage;
});

test("the loops: worn country and its rest, the round, the long dry, country read on foot, patch burns, a gathering", () => {
  const never = () => 0.99, cheb = (i, j) => Math.max(Math.abs(i % L.W - j % L.W), Math.abs(((i / L.W) | 0) - ((j / L.W) | 0)));
  // Three camps with water all year, each beyond the wear of the others.
  const s = B.newGame(land, never), home = s.y * L.W + s.x, lasting = [];
  const first = B.reach(s, land);
  for (const i of first.cost.keys()) {
    if (first.cost.get(i) > 6 * L.GRAIN || lasting.length === 3) continue;
    if ([0, 1, 2, 3].every((q) => B.hasWater(land, i % L.W, (i / L.W) | 0, q)) && lasting.every((j) => cheb(i, j) > B.NEARBY)) lasting.push(i);
  }
  assert.equal(lasting.length, 3, "three waters near the lake");
  // A round of three stays fresh.
  for (let k = 0; k < 12; k++) {
    const f = B.reach(s, land);
    assert.ok(f.cost.has(lasting[k % 3]));
    B.camp(s, land, lasting[k % 3], f, never);
    assert.equal(s.last.worn, 0, "a round of three stays fresh");
  }
  assert.equal(B.round(s, land).length, 3);
  // Sitting at one water wears it down, and a short absence is not rest enough.
  for (let k = 0; k < 5; k++) B.camp(s, land, lasting[0], B.reach(s, land), never);
  assert.equal(s.last.worn, 3);
  assert.equal(B.tired(s, lasting[0]), 3); assert.ok(B.rest(s, lasting[0]) >= 9, "years to come back from a long stay");
  assert.equal(B.tired(s, 5), 0, "country far off is not worn");
  B.camp(s, land, lasting[1], B.reach(s, land), never); B.camp(s, land, lasting[2], B.reach(s, land), never);
  assert.ok(B.tired(s, lasting[0]) >= 2 && B.tired(s, lasting[0] + 1) >= 2, "and a camp beside it shares the wear");
  // Left for a generation, the band keeps its round: hands at each camp, and the round into the next generation.
  assert.ok(B.outlook(s, land).food >= B.country(land, s.x, s.y).food);
  const r = B.generation(s, land, never, { seasons: 4 });
  assert.ok(/kept its round of three camps/.test(r.told.join(" ")), r.told.join(" "));
  const lived = B.stays(s);
  for (const i of lasting) assert.ok(lived.get(i).seasons >= 33, "hands at each camp of the round");
  assert.equal(s.wear.length, 0); assert.equal(B.round(s, land).length, 3);
  // The saved game keeps the new things.
  const store = {};
  globalThis.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } };
  s.dry = [s.x, s.y, s.turns + 3, s.turns + 8]; s.wear = [home, 2, s.turns]; s.sign = [home, s.turns]; s.read = [home, 6 * L.GRAIN]; s.warned = 5; s.gathered = 7;
  B.save(s);
  const back = B.load();
  for (const k of ["dry", "wear", "sign", "read", "round", "warned", "gathered"]) assert.deepEqual(back[k], s[k], k);
  delete globalThis.localStorage;

  // A long dry in a generation: what the band knows of water beyond it decides the cost.
  const one = B.newGame(land, never), often = () => 0.3;
  assert.equal(B.waterBeyond(one, land, one.x, one.y), 2, "the eldest carry far water");
  assert.ok(/came through whole/.test(B.generation(one, land, often, { seasons: 4 }).told.join(" ")));
  assert.equal(B.waterBeyond(one, land, one.x, one.y), 1, "and then it is kept in song");
  assert.ok(/only a song to follow/.test(B.generation(one, land, often, { seasons: 4 }).told.join(" ")));
  const none = B.newGame(land, never);
  none.known.fill(0);
  assert.ok(/knew of no water beyond it, and \d+ people died/.test(B.generation(none, land, often, { seasons: 4 }).told.join(" ")));

  // A long dry season by season: two seasons' warning, then no water for 150 kilometres around.
  const d = B.newGame(land, never), dh = d.y * L.W + d.x;
  for (let k = 0; k < 16; k++) B.camp(d, land, dh, B.reach(d, land), never);
  assert.equal(d.dry, null, "none without the luck of it");
  assert.ok(/The rains have failed/.test(B.camp(d, land, dh, B.reach(d, land), () => 0).join(" ")));
  assert.equal(d.dry[2], d.turns + 3); assert.equal(d.dry[3], d.turns + 8);
  assert.equal(B.failing(d, d.x, d.y), d.dry[2]); assert.equal(B.failing(d, d.x + B.DRY + 1, d.y), -1);
  assert.ok(!B.parched(d, d.x, d.y, d.turns + 2) && B.parched(d, d.x, d.y, d.turns + 3) && !B.parched(d, d.x + B.DRY + 1, d.y, d.turns + 3));
  for (let k = 0; k < 2; k++) { B.camp(d, land, dh, B.reach(d, land), never); assert.ok(d.last.good, "water for two seasons more"); }
  const gone = B.camp(d, land, dh, B.reach(d, land), never).join(" ");
  assert.ok(/The long dry has taken the water here/.test(gone) && !d.last.good, gone);
  d.turns = d.dry[3];
  assert.ok(/The rains have come back/.test(B.camp(d, land, dh, B.reach(d, land), never).join(" ")) && d.last.good);

  // Country read on foot: three things looked at, and then everything.
  const w = B.newGame(land, never), f = B.reach(w, land);
  let tgt = -1, most = 0;
  for (const i of f.cost.keys()) { const far = Math.hypot(i % L.W - w.x, ((i / L.W) | 0) - w.y); if (far > most) { most = far; tgt = i; } }
  assert.ok(most > 10 * L.GRAIN);
  B.camp(w, land, tgt, f, never);
  assert.notEqual(w.known[tgt] & 15, 15, "a new camp is known in one season only");
  assert.equal(B.scout(w, land, 2, 13), "", "two things looked at is not a reading");
  assert.ok(/55 kilometres/.test(B.scout(w, land, 3, 13)));
  assert.equal(w.known[tgt] & 15, 15, "now in every season");
  assert.equal(B.scout(w, land, 5, 13), "", "said once");
  assert.ok(/85 kilometres/.test(B.scout(w, land, 13, 13)));
  // Tracks read on foot help the next season at that camp, and only the next.
  const z = B.newGame(land, never), zh = z.y * L.W + z.x;
  B.sign(z);
  assert.ok(/had read the tracks/.test(B.camp(z, land, zh, B.reach(z, land), never).join(" ")) && z.sign === null);
  B.sign(z); z.sign[1] -= 1;
  assert.ok(!/had read the tracks/.test(B.camp(z, land, zh, B.reach(z, land), never).join(" ")));
  // The eldest alone carries far country, and the band is told so once.
  assert.ok(/Only the eldest, who is about 6\d, has walked/.test(B.camp(B.newGame(land, never), land, zh, B.reach(z, land), never).join(" ")));
  assert.ok(!/Only the eldest/.test(B.camp(z, land, zh, B.reach(z, land), never).join(" ")), "once");

  // Burns of different ages close together.
  const p = B.newGame(land, never), ph = p.y * L.W + p.x;
  p.turns = 10; p.burnt = { [ph]: 8, [ph + 3 * L.GRAIN]: 5 };
  assert.equal(B.green(p, ph), 1); assert.equal(B.patch(p, ph), 1);
  p.burnt = { [ph]: 8, [ph + 3 * L.GRAIN]: 8 }; assert.equal(B.patch(p, ph), 0, "one age");
  p.burnt = { [ph]: 8, [ph + 9 * L.GRAIN]: 5 }; assert.equal(B.patch(p, ph), 0, "too far apart");

  // A gathering renews the ties of kin a season's walk off, and a thinning tie is told.
  const g = B.newGame(land, never), o = O.others(land).find((c) => c.x + 8 * L.GRAIN < L.W);
  g.x = o.x + 8 * L.GRAIN; g.y = o.y; g.turns = 60; g.kin = { [o.id]: [0, 30, 0, 1] };
  assert.deepEqual(O.gather(g, land, false), []);
  assert.equal(O.gather(g, land, true).length, 1); assert.equal(g.kin[o.id][1], 60);
  assert.deepEqual(O.gather(g, land, true), [], "not again so soon");
  g.kin[o.id][1] = g.turns - (O.TIE - 8);
  assert.ok(/In two years more/.test(O.thinning(g, land).join(" ")));
  assert.equal(O.refuge(g, land, g.x, g.y, () => false), null, "kin inside a long dry cannot take the band in");
});

test("one life: a child followed to old age, never taken by hardship, and a child to follow after", () => {
  const never = () => 0.99, s = B.newGame(land, never), home = s.y * L.W + s.x;
  assert.equal(Life.age(s), 10); assert.equal(Life.stage(s), "a child"); assert.ok(Life.index(s) >= 0);
  assert.ok(/about 10, a child/.test(Life.words(s)));
  // Country walked from the first season is theirs to keep; what the old walked long ago is not.
  assert.ok(B.carried(s, home).mine);
  const thin = B.few(s)[0];
  assert.ok(thin && !B.carried(s, thin.y * L.W + thin.x).mine, "far water rests on the old");
  // Hardship passes them over: a band worn down by many dry seasons still has them.
  const t = B.newGame(land, () => 0), f = B.reach(t, land);
  let dry = -1;
  for (const i of f.cost.keys()) if ([0, 1, 2, 3].every((q) => !B.hasWater(land, i % L.W, (i / L.W) | 0, q))) { dry = i; break; }
  assert.ok(dry >= 0);
  B.camp(t, land, dry, f, () => 0);
  for (let k = 0; k < 12 && !t.over; k++) B.camp(t, land, dry, B.reach(t, land), () => 0);
  assert.ok(t.people < 20 && Life.index(t) >= 0, "the followed child is still there at " + t.people);
  // Milestones are said once, as the years come.
  const told = [];
  for (let k = 0; k < 9; k++) told.push(...B.camp(s, land, home, B.reach(s, land), never));
  assert.equal(told.filter((l) => /about twelve/.test(l)).length, 1);
  assert.equal(s.life.led, 9); assert.equal(s.life.seasons, 9);
  Life.tally(s, "meat", 6); Life.tally(s, "tracks", 4);
  assert.ok(/hunted and read tracks/.test(Life.words(s)), Life.words(s));
  // A generation left to itself: the life goes on.
  B.generation(s, land, never, { seasons: 4 });
  assert.equal(Life.age(s), 37); assert.ok(Life.index(s) >= 0);
  // The saved game keeps the life.
  const store = {};
  globalThis.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } };
  B.save(s);
  const back = B.load();
  assert.deepEqual(back.me, s.me); assert.deepEqual(back.life, s.life);
  // A game saved before lives were followed is given a child of about ten.
  const old = JSON.parse(store[Object.keys(store)[0]]);
  delete old.me; delete old.life; delete old.lives;
  store[Object.keys(store)[0]] = JSON.stringify(old);
  const given = B.load();
  assert.ok(Life.index(given) >= 0 && given.life.led === 0, "the one nearest ten of those there");
  delete globalThis.localStorage;
  // They die old, and of age alone; then a child is chosen.
  let seasons = 0, last = [];
  while (s.me && seasons < 200) { last = B.camp(s, land, home, B.reach(s, land), never); seasons++; }
  assert.equal(s.me, null);
  assert.ok(/The one you followed has died, aged about (5[89]|6\d|7[0-3])\./.test(last.join(" ")), last.join(" "));
  assert.ok(Life.waiting(s));
  const heirs = Life.heirs(s);
  assert.ok(heirs.length >= 1 && heirs.length <= 3, "the youngest there are, when no child is of an age");
  assert.ok(Life.follow(s, heirs[0].k)); assert.ok(!Life.waiting(s)); assert.equal(Life.age(s), heirs[0].age);
  const lives = Life.line(s);
  assert.equal(lives.length, 1); assert.ok(lives[0].led === 8 + seasons && lives[0].did.includes("hunted") && lives[0].count === 1);
  // Lives that pass in deep time are kept as one line.
  for (let g = 0; g < 8; g++) B.generation(s, land, never, { seasons: 4 });
  const after = Life.line(s);
  assert.ok(Life.index(s) >= 0 && after.length <= 3 && after[0].count >= 2, JSON.stringify(after));
});

test("by water: along a shore, across a narrow strait, and no farther", () => {
  const now = L.build(heights, 0), sea = B.shoals(now);
  // Sea beside land is 1, the next cell out is 2, and beyond that the band does not go.
  let ones = 0, twos = 0;
  for (let i = 0; i < sea.length; i++) { if (sea[i] === 1) ones++; if (sea[i] === 2) twos++; if (sea[i]) assert.ok(now.ocean[i]); }
  assert.ok(ones > 1000 && twos > 1000);
  // The islands of today's coast: label each piece of land.
  const piece = new Int32Array(L.W * L.H).fill(-1), size = [];
  for (let s0 = 0; s0 < piece.length; s0++) {
    if (now.ocean[s0] || piece[s0] >= 0) continue;
    const id = size.length, open = [s0]; let n = 0; piece[s0] = id;
    while (open.length) {
      const i = open.pop(), x = i % L.W, y = (i / L.W) | 0; n++;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= L.W || ny >= L.H) continue;
        const j = ny * L.W + nx;
        if (!now.ocean[j] && piece[j] < 0) { piece[j] = id; open.push(j); }
      }
    }
    size.push(n);
  }
  // An island that stands off a great land across a narrow water, and the shore facing it.
  let shore = -1, isle = -1;
  for (let i = 0; i < piece.length && shore < 0; i++) {
    if (piece[i] < 0 || size[piece[i]] < 48 || size[piece[i]] > 2400) continue;
    const x = i % L.W, y = (i / L.W) | 0;
    for (let dy = -8; dy <= 8 && shore < 0; dy++) for (let dx = -8; dx <= 8; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= L.W || ny >= L.H) continue;
      const j = ny * L.W + nx;
      if (piece[j] >= 0 && size[piece[j]] > 20000 && now.kind[j] !== L.LAKE) { shore = j; isle = piece[i]; break; }
    }
  }
  assert.ok(shore >= 0, "an island near a great land");
  const s = B.newGame(land, () => 0.99);
  s.x = shore % L.W; s.y = (shore / L.W) | 0;
  const f = B.reach(s, now);
  assert.ok(f.water.size > 20 && [...f.water.keys()].every((i) => now.ocean[i] && sea[i]), "the sea it can cross");
  assert.ok([...f.cost.keys()].every((i) => !now.ocean[i]), "only ground to camp on");
  const over = [...f.cost.keys()].filter((i) => piece[i] === isle);
  assert.ok(over.length > 0, "the island is in reach");
  const told = B.camp(s, now, over[0], f, () => 0.99).join(" ");
  assert.ok(/of it by water/.test(told) && s.did.raft === 1, told);
  assert.equal(piece[s.y * L.W + s.x], isle);
  // Along a shore the band goes farther in a season than it could on foot.
  assert.ok(Math.max(...f.water.values()) <= 13 * L.GRAIN && [...f.cost.keys()].some((i) => Math.hypot(i % L.W - shore % L.W, ((i / L.W) | 0) - ((shore / L.W) | 0)) > 13 * L.GRAIN));
  // Tasmania today, across the whole of Bass Strait, cannot be reached by any number of such crossings.
  const tas = piece[L.yOf(-42) * L.W + L.xOf(146.5)], main = piece[L.yOf(-25.5) * L.W + L.xOf(134.4)];
  assert.ok(tas >= 0 && size[tas] > 400 && main >= 0 && size[main] > 50000 && tas !== main);
  const seen = new Uint8Array(L.W * L.H), open = [L.yOf(-25.5) * L.W + L.xOf(134.4)];
  seen[open[0]] = 1;
  let reached = false;
  while (open.length && !reached) {
    const i = open.pop(), x = i % L.W, y = (i / L.W) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= L.W || ny >= L.H) continue;
      const j = ny * L.W + nx;
      if (seen[j] || (now.ocean[j] && !sea[j])) continue;
      seen[j] = 1; open.push(j);
      if (piece[j] === tas) reached = true;
    }
  }
  assert.ok(!reached, "Bass Strait is too wide");
  // New Guinea today can be: the finer heights hold enough of the islands of Torres Strait to cross from one to the next.
  const png = piece[L.yOf(-6) * L.W + L.xOf(143)];
  assert.ok(png >= 0 && png !== main && size[png] > 20000);
  assert.ok([...seen.keys()].some((j) => seen[j] && piece[j] === png), "Torres Strait can be crossed from island to island");
  let isles = 0;
  for (let y = L.yOf(-9.2); y <= L.yOf(-10.8); y++) for (let x = L.xOf(141.8); x <= L.xOf(143.9); x++) { const q = piece[y * L.W + x]; if (q >= 0 && q !== main && q !== png) isles++; }
  assert.ok(isles >= 40, "islands in the strait: " + isles);
  // The water is no camp.
  const w = [...f.water.keys()][0], u = B.newGame(land, () => 0.99), was = u.y * L.W + u.x;
  B.camp(u, land, land.ocean.indexOf(1), B.reach(u, land), () => 0.99);
  assert.equal(u.y * L.W + u.x, was); assert.ok(w >= 0);
});

test("the sky as a clock: where the Cross stands at nightfall, today and in the game's years", () => {
  // Today from Lake Mungo: rising in the east on summer evenings, high and upright in autumn, west in winter, low in spring.
  const now = [0, 1, 2, 3].map((q) => Sky.crossAt(0, -33.7, q));
  assert.deepEqual(now.map((c) => c.side), [3, 0, 1, 2]);
  assert.ok(Math.abs(now[1].up - 63.7) < 1.5, "it culminates about 64 degrees up: " + now[1].up);
  // The four seasons are always a quarter turn apart, in any year.
  for (const year of [48000, 30000, 12000]) {
    const sides = [0, 1, 2, 3].map((q) => Sky.crossAt(year, -33.7, q).side);
    assert.deepEqual(sides.map((v) => (v - sides[0] + 4) % 4), [0, 1, 2, 3], year + ": " + sides);
  }
  // 48,000 years back the axis has turned most of twice round, and the calendar has slipped.
  assert.notEqual(Sky.crossAt(48000, -33.7, 1).side, 0);
  // Through a night it turns a quarter of the way in six hours.
  assert.equal((Sky.crossAt(0, -33.7, 1, 0.875 + 0.25).side - Sky.crossAt(0, -33.7, 1, 0.875).side + 4) % 4, 1);
  const words = Sky.clock(48000, -33.7, 0);
  assert.ok(/about 34 degrees above the horizon/.test(words) && /At nightfall in this season, summer/.test(words) && /not observed/.test(words));
  assert.ok(/lies on the horizon/.test(Sky.clock(0, -1, 0)));
  assert.ok(GENERAL.find((n) => n.at === "sky").text({ year: 48000, lat: -33.7, season: 2 }).startsWith("The sky is a compass and a clock."));
});

test("the giant goanna and the wide-snouted crocodile: where, until when, and a note for each", () => {
  const has = (r, kind) => r.beasts.includes(kind), creek = { wet: true, sea: false, big: false, high: 90, season: 2 };
  let east = 0, croc = 0;
  for (let seed = 0; seed < 440; seed++) {
    const at = (extra) => Object.assign({ year: 48000 }, extra);
    if (has(livingAt(500, -27, 150, seed, at({})), "megalania")) east++;
    if (has(livingAt(700, -22, 148.5, seed, at(creek)), "paludirex")) croc++;
    assert.ok(!has(livingAt(500, -27, 120, seed, at({})), "megalania"), "not the west");
    assert.ok(!has(livingAt(900, -42, 146.5, seed, at({})), "megalania") && !has(livingAt(2500, -6, 142, seed, at({})), "megalania"), "nor Tasmania or New Guinea");
    assert.ok(!has(livingAt(700, -22, 148.5, seed, at({})), "paludirex"), "fresh water only");
    assert.ok(!has(livingAt(900, -15, 127, seed, at(creek)), "paludirex") && !has(livingAt(600, -36, 146, seed, at(creek)), "paludirex"), "Queensland only");
    assert.ok(!has(livingAt(500, -27, 150, seed, { year: 40000 }), "megalania"), "gone by 40,000");
    assert.ok(!has(livingAt(700, -22, 148.5, seed, Object.assign({ year: 40000 }, creek)), "paludirex"), "gone by 40,000");
  }
  assert.ok(east >= 30 && east <= 50, "about one place in eleven: " + east);
  assert.ok(croc >= 70 && croc <= 100, "about one place in five: " + croc);
  assert.equal(T.LAST.megalania, 40000); assert.equal(T.LAST.paludirex, 40000);
  for (const kind of ["megalania", "paludirex"]) {
    const note = GENERAL.find((n) => n.at === kind);
    assert.ok(note && /Barada Barna/.test(note.text) && /guess/.test(note.text) && /Hocknull/.test(note.src), kind);
    assert.equal(K.WHERE[kind][0], "gone");
  }
  for (const key of ["naracoorte", "cuddie"]) assert.ok(SITES.find((s) => s.key === key).big.includes("megalania"), key);
  assert.equal(T.BEGINS, 48000); assert.equal(T.seaAt(T.BEGINS), T.seaAt(45000)); assert.equal(T.worldAt(T.BEGINS).rain, T.worldAt(45000).rain);
});

test("the finer grid: cells of about 4.6 kilometres, the rules still in nine, and an older save carried over", () => {
  assert.equal(L.W, 1320); assert.equal(L.H, 1128); assert.equal(L.GRAIN, 2); assert.ok(Math.abs(L.CELL_KM - 111.2 / L.PER) < 0.01);
  assert.equal(B.BLOCK, 16); assert.equal(B.NEARBY, 4); assert.equal(B.DRY, 32); assert.equal(O.NEAR, 12);
  // A season's reach is still about 120 kilometres on open ground.
  const s = B.newGame(land, () => 0.5), f = B.reach(s, land);
  let far = 0;
  for (const i of f.cost.keys()) far = Math.max(far, Math.hypot(i % L.W - s.x, ((i / L.W) | 0) - s.y) * L.CELL_KM);
  assert.ok(far > 100 && far < 180, "reach in kilometres: " + far);
  // Lakes, rivers and creeks: about as much as the coarser grid had, counted in its cells
  // (158,393 of land, 3,276 of lake, 13,399 of river, 51,360 of creek).
  let lake = 0, river = 0, creek = 0, dry = 0, lost = 0, farthest = 0;
  for (let i = 0; i < land.kind.length; i++) {
    if (land.ocean[i]) continue;
    dry++; if (land.kind[i] === L.LAKE) lake++; if (land.stream[i] === 2) river++; if (land.stream[i] === 1) creek++;
    if (land.coastKm[i] > 1e8) lost++; else farthest = Math.max(farthest, land.coastKm[i]);
  }
  assert.ok(dry / 4 > 150000 && dry / 4 < 165000 && lake / 4 > 2600 && lake / 4 < 3600 && river / 2 > 12000 && river / 2 < 16500 && creek / 2 > 46000 && creek / 2 < 62000, [dry, lake, river, creek].join(" "));
  // Every cell of land knows how far the sea is, to the middle of the continent.
  assert.equal(lost, 0); assert.ok(farthest > 1200 && farthest < 1800, "the farthest ground from the sea, in kilometres: " + farthest);
  assert.ok(Math.abs(land.coastKm[at(131.04, -25.34)] - 740) < 60, "Uluru from the sea of that time");
  // No pool smaller than the old cell.
  const seen = new Uint8Array(L.W * L.H);
  for (let s0 = 0; s0 < seen.length; s0++) {
    if (seen[s0] || land.kind[s0] !== L.LAKE) continue;
    const open = [s0]; seen[s0] = 1; let n = 0, old = false;
    while (open.length) {
      const i = open.pop(), x = i % L.W, y = (i / L.W) | 0; n++;
      if (land.level[i] > 0 || land.level[i] - heights[i] < 1) old = true;      // one of the named old lakes
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= L.W || ny >= L.H) continue;
        const j = ny * L.W + nx;
        if (!seen[j] && land.kind[j] === L.LAKE) { seen[j] = 1; open.push(j); }
      }
    }
    assert.ok(old || n >= 4, "a pool of " + n);
  }
  // A game saved on the coarser grid: every cell it names is carried to the finer one.
  const w0 = 660, h0 = 564, cx = 458, cy = 428, c0 = cy * w0 + cx, known = new Uint8Array(w0 * h0);
  for (let y = cy - 9; y <= cy + 9; y++) for (let x = cx - 9; x <= cx + 9; x++) known[y * w0 + x] = 31;
  const runs = [];
  for (let i = 0, k = 0; i < known.length; i = k) { while (k < known.length && known[k] === known[i]) k++; runs.push(known[i], k - i); }
  const store = {};
  globalThis.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } };
  B.save(s);
  const key = Object.keys(store)[0], d = JSON.parse(store[key]);
  delete d.grid;
  Object.assign(d, { x: cx, y: cy, runs, turns: 40, year: 47990, season: 0, log: [c0, 24, 0, c0 + 3, 24, 1], round: [c0, c0 + 3], wear: [c0, 2, 39], ways: [c0, c0 + 3],
    dry: [cx, cy, 50, 55], read: [c0, 6], sign: [c0, 40], shell: c0 - 60, burnt: [c0 + 1, 38], old: [c0, 4, 0, 3, 24], walked: undefined });
  d.life = Object.assign({}, d.life, { at: c0, far: 5 });
  store[key] = JSON.stringify(d);
  const back = B.load(), up = (c) => ((c / w0) | 0) * 2 * L.W + (c % w0) * 2;
  assert.ok(back && back.regrid, "the old save loads");
  assert.equal(back.x, cx * 2); assert.equal(back.y, cy * 2);
  let seenCells = 0; for (let i = 0; i < back.known.length; i++) if (back.known[i] & 16) seenCells++;
  assert.equal(seenCells, 19 * 19 * 4);
  assert.deepEqual(back.log, [up(c0), 24, 0, up(c0 + 3), 24, 1]); assert.deepEqual(back.round, [up(c0), up(c0 + 3)]); assert.deepEqual(back.wear, [up(c0), 2, 39]);
  assert.deepEqual(back.dry, [cx * 2, cy * 2, 50, 55]); assert.deepEqual(back.read, [up(c0), 12]); assert.equal(back.shell, up(c0 - 60));
  assert.equal(back.burnt[up(c0 + 1)], 38); assert.deepEqual(back.old[up(c0)], [4, 0, 3, 24]); assert.equal(back.life.at, up(c0)); assert.equal(back.life.far, 10);
  B.settle(back, land);
  const camp = back.y * L.W + back.x;
  assert.ok(!land.ocean[camp] && land.kind[camp] !== L.LAKE && !back.regrid, "the camp stands on dry ground");
  assert.ok(Math.hypot(back.x - cx * 2, back.y - cy * 2) <= 6); assert.equal(back.log[0], camp); assert.equal(back.round[0], camp); assert.equal(back.life.at, camp);
  // Saved again, it is a save of the finer grid and loads as it is.
  B.save(back);
  const again = B.load();
  assert.ok(again && !again.regrid); assert.equal(again.x, back.x); assert.deepEqual(again.log, back.log);
  delete globalThis.localStorage;
});

test("the country at its true size: a metre to the metre, water where the map has it, and a day's walk in a day", () => {
  const land = L.build(heights, -65), F = Far.country(land, 0), at = (lon, lat) => [L.xOf(lon), L.yOf(lat)];
  // A cell is 2.5 minutes of arc: about 4.6 kilometres north to south, and less east to west the farther south.
  assert.ok(Math.abs(Far.CELL_M - 4630) < 5);
  assert.ok(Math.abs(F.scale(L.yOf(-25)) - Math.cos(25 * Math.PI / 180)) < 0.002 && F.scale(L.yOf(-42)) < F.scale(L.yOf(-12)));
  // Across the mainland at 25 degrees south: about 4,000 kilometres.
  const y = L.yOf(-25); let x0 = -1, x1 = -1;
  for (let x = L.xOf(110); x < L.xOf(156); x++) if (!land.ocean[y * L.W + x]) { if (x0 < 0) x0 = x; x1 = x; }
  const across = (x1 - x0) * F.scale(y) * Far.CELL_M / 1000;
  assert.ok(across > 3900 && across < 4300, "across at 25 south, in kilometres: " + Math.round(across));
  // At a stride, a day's walk in the game's day: 24 kilometres, so about 170 days across.
  assert.equal(Far.STRIDE, 50); assert.equal(Far.STRIDE * Far.DAY, Far.DAY_WALK * 1000);
  assert.ok(Math.abs(across / Far.DAY_WALK - 171) < 8);
  // The sea is under water and the middle of the continent is not.
  const [sx, sy] = at(155, -40), [ux, uy] = at(131.04, -25.34);
  assert.ok(F.height(sx, sy) < -5 && F.inland(sx, sy) < -1000);
  assert.ok(F.height(ux, uy) >= 0.7 && F.inland(ux, uy) > 1000);
  // A shore lies between a cell of land and a cell of water beside it, and no more than a cell out of place.
  let shores = 0;
  for (let yy = 700; yy < 900 && shores < 40; yy += 3) for (let xx = 700; xx < 1100; xx++) {
    const i = yy * L.W + xx;
    if (land.ocean[i] || land.kind[i] === L.LAKE || !land.ocean[i + 1]) continue;
    const m = F.shoreAlong(xx, yy, 1, 0, 2 * Far.CELL_M);
    assert.ok(m >= 0 && m <= 1.5 * Far.CELL_M, "a shore " + m + " metres east of " + xx + "," + yy);
    shores++;
  }
  assert.ok(shores >= 10);
  // A river runs from the middle of its cell to the middle of the next one down: water in it, dry ground beside it.
  let r = -1;
  for (let i = 0; i < land.stream.length && r < 0; i++) {
    const d = land.down[i];
    if (land.stream[i] === 2 && (land.water[i] & 1) && d >= 0 && !land.ocean[d] && land.kind[i] !== L.LAKE && land.kind[d] !== L.LAKE && i % L.W > 800 && L.latOf((i / L.W) | 0) < -30) r = i;
  }
  assert.ok(r >= 0);
  const rx = r % L.W, ry = (r / L.W) | 0, d = land.down[r];
  assert.ok(F.stream(rx, ry).d < 120 && F.stream(rx, ry).big);
  let low = 9;
  for (let t = 0.2; t <= 0.8; t += 0.02) {
    const u = rx + ((d % L.W) - rx) * t, v = ry + (((d / L.W) | 0) - ry) * t;
    for (let o = -0.03; o <= 0.03; o += 0.003) low = Math.min(low, F.height(u + o, v + o * 0.7));
  }
  assert.ok(low < -2.5, "the river's bed: " + low);
  // The ground has no cliffs in it: never more than a quarter of a metre in a metre.
  let steep = 0;
  for (let q = 0; q < 3000; q++) {
    const u = 900 + (q % 63) * 0.37, v = 840 + ((q * 7) % 61) * 0.41;
    steep = Math.max(steep, Math.abs(F.height(u, v) - F.height(u + 1 / Far.CELL_M, v)));
  }
  assert.ok(steep < 0.25, "the steepest metre: " + steep);
  // The same ground every time it is asked for, in any season's country that has the same water.
  assert.equal(F.height(917.31, 856.4), Far.country(land, 0).height(917.31, 856.4));
  // How rough a cell is: counted over nine kilometres, as it was on the coarser grid.
  assert.ok(Far.reliefOf(land, ...at(148.3, -36.4)) > 150 && Far.reliefOf(land, ...at(131.04, -25.34)) < 150);
  // In words.
  assert.equal(Far.whereFrom(3000, -3000).words, "about 4.2 kilometres north-east");
  assert.equal(Far.whereFrom(300, 0).words, "about 300 metres east");
  assert.equal(Far.whereFrom(0, 25000).words, "about 25 kilometres south");
});

test("the Dreaming cards: each is marked as one man's, and none tells a rite or a story", () => {
  const cards = K.CARDS.filter((c) => c.group === "dreaming");
  assert.equal(cards.length, 7);
  assert.ok(K.GROUPS.some((g) => g[0] === "dreaming"));
  for (const c of cards) {
    assert.ok(/Stanner/.test(c.text) && /Stanner (1979|2014)/.test(c.src), c.id);
    assert.ok(!/Aborigines|blackfellow|tribe|primitive|Dreamtime/.test(c.text), c.id);
    assert.ok(!/Punj|Karwadi|Kunmanggur|Mutjingga|Kukpi|Rainbow/.test(c.text), c.id);
    assert.ok(c.text.length < 1100, c.id);
  }
  const own = cards.filter((c) => /one outsider|one region/.test(c.text)).length;
  assert.ok(own >= 5, "said to be one reading: " + own);
});

test("the two doors: the reference view opens everything, earns nothing and is never saved", () => {
  // The whole field book is open, and the band's own book is untouched by that.
  const blank = { book: {} };
  const open = K.pages(blank, true), shut = K.pages(blank);
  const total = K.catalogue().length;
  assert.equal(open.reduce((n, g) => n + g.found.length, 0), total);
  assert.equal(open.reduce((n, g) => n + g.missing.length, 0), 0);
  assert.equal(shut.reduce((n, g) => n + g.found.length, 0), 0);
  assert.deepEqual(blank.book, {});
  // Every picture is on its rock when no year is asked about, and its note then gives its year.
  for (const p of PLACES.filter((q) => q.pic)) {
    assert.ok(D.made(p, undefined), p.key);
    if (p.from) { assert.ok(!D.made(p, p.from + 1), p.key); assert.match(D.artNote(p).text, /on its rock from/, p.key); }
  }
  // The page has both doors, and the main module saves through one guarded line only.
  const page = fs.readFileSync(new URL("index.html", here), "utf8"), main = fs.readFileSync(new URL("js/main.js", here), "utf8");
  for (const id of ["title", "door-band", "door-explore", "title-sound", "x-year", "x-places", "x-times", "title-open"]) assert.ok(page.includes('id="' + id + '"'), id);
  assert.match(page, /Nothing here is earned, and nothing is saved/);
  assert.match(page, /may name people who have died/);
  assert.equal(main.split("Band.save(").length - 1, 1, "one way to save");
  assert.match(main, /const save = \(\) => \{ if \(!exploring\) Band\.save\(state\); \};/);
  assert.ok(!/Band\.forget\(\)/.test(main.split("function begin(")[0]), "nothing before the band's game forgets a save");
  // The opening screen's drone is plain tones, and the sound module says what it is not.
  const snd = fs.readFileSync(new URL("js/sound.js", here), "utf8");
  assert.match(snd, /it is no instrument/);
  assert.ok(!/didg|yidaki|formant/i.test(snd));
  // The panel can be folded away, and keeps its main buttons when it is.
  const css = fs.readFileSync(new URL("css/sahul.css", here), "utf8");
  assert.ok(page.includes('id="fold"') && page.includes('id="acts-main"'));
  assert.match(css, /#panel \{ max-height: calc\(100% - 2rem/);      // never taller than the screen
  assert.match(css, /#panel\.min > \*:not\(#fold\):not\(#tell\):not\(#place\):not\(#acts-main\) \{ display: none; \}/);
  // The year slider runs from the game's first year to its last.
  assert.ok(page.includes('max="' + (T.BEGINS - T.ENDS) + '"'));
});

test("every page opens at its top: one way to open a dialog, and each dialog goes through it", () => {
  const page = fs.readFileSync(new URL("index.html", here), "utf8"), main = fs.readFileSync(new URL("js/main.js", here), "utf8");
  const ids = [...page.matchAll(/<dialog id="([a-z-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, ["about", "record", "plans", "parting", "life", "book", "dreaming"]);
  assert.equal(main.split("showModal(").length - 1, 1, "showModal is called in one place");
  assert.match(main.split("function openPage(")[1].split("\n}")[0], /showModal\(\)[\s\S]*scrollTop = 0[\s\S]*requestAnimationFrame\(settle\)/);
  for (const id of ids) assert.ok(main.includes('openPage($("' + id + '")'), id);
});

test("plans: offered only where the band can get there in time, kept or let go at no cost, and an agreed meeting holds in a lean season", () => {
  const never = () => 0.999, find = (s, kind) => Plans.offers(s, land).find((o) => o.kind === kind);
  const bare = (s) => [s.people, s.died, s.born, s.meat, s.well, s.shell, s.ochre, s.x, s.y, s.turns, JSON.stringify(s.kin), s.folk.join()].join("|");
  for (const start of B.STARTS) {
    const s = B.newGame(land, never, start.key), list = Plans.offers(s, land), far = B.reach(s, land, 3 * B.REACH).cost;
    assert.ok(list.length >= 1, start.key); assert.deepEqual(Plans.offers(s, land), list, "the same until the season turns");
    for (const o of list) {
      assert.ok(Plans.KINDS.includes(o.kind) && Plans.WHY[o.kind]); assert.ok(o.need >= 1 && o.need <= 3 && o.by - s.turns >= o.need && o.by - s.turns <= o.need + 2);
      const to = Plans.aim(s, land, o); assert.ok(to && Plans.deed(s, land, o).length > 10);
      if (to.o) assert.ok(Math.ceil((far.get(to.y * L.W + to.x) ?? 1e9) / B.REACH) <= o.need + 1);
      // Making one, and giving it up, changes nothing else.
      const was = bare(s); Plans.make(s, o); assert.match(Plans.words(s, land), /^The plan, (by the|in the coming) (summer|autumn|winter|spring) \(.*\): ./); Plans.drop(s); assert.equal(bare(s), was); assert.equal(Plans.words(s, land), "");
    }
  }
  // A meeting. First by chance and in a lean season: met, and no tie. Then agreed, and the tie is made.
  const game = () => { const s = B.newGame(land, never, "devilslair"), o = O.others(land).find((b) => b.id === find(s, "find").to); s.x = o.x; s.y = o.y; s.turns = 10; s.kin[o.id] = [0, -1, 0, 1]; return [s, o]; };
  const lean = { total: 2, good: true };
  let [s, o] = game(); s.last = { ...lean }; O.meet(s, land, false, false); assert.ok(!O.isKin(s, o)); assert.deepEqual(Plans.check(s, land), []);
  [s, o] = game(); s.last = { ...lean }; s.plan = { kind: "meet", to: o.id, by: 10, at: 7 }; s.planned = [1, 0];
  let said = Plans.check(s, land); assert.match(said[0], /^The plan is kept: .*little to share.*A marriage is made/); assert.ok(O.isKin(s, o) && s.plan === null && s.planned[1] === 1); assert.ok(!s.did.kin, "a lean meeting does not bring the card on seasons with enough"); assert.ok(B.notable(said[0]) && !B.grave(said[0]));
  s.plan = { kind: "meet", to: o.id, by: 14, at: 10 }; s.turns = 12; assert.match(Plans.check(s, land)[0], /The tie between them is made new/); assert.equal(s.kin[o.id][1], 12);
  // Two bands near one camp: the season meets the nearer, and the plan its own.
  [s, o] = game(); s.last = { total: 5, good: true }; s.young = [(o.y + 8) * L.W + o.x, 0, 12, -1]; s.kin[O.YOUNG] = [0, -1, 0, 0];
  const two = { kind: "find", to: O.YOUNG, by: 10, at: 7 }; O.meet(s, land, true, false); assert.ok(O.isKin(s, o) && s.kin[O.YOUNG][3] === 0);
  s.plan = two; assert.match(Plans.check(s, land)[0], /a second band\u2019s, near here too/); assert.equal(s.kin[O.YOUNG][3], 1); assert.ok(!s.did.plan);
  s.plan = { ...two, kind: "meet" }; s.kin[O.YOUNG][1] = -1; assert.match(Plans.check(s, land)[0], /keeps near here too, and the two have met in time\. A marriage/); assert.ok(s.kin[O.YOUNG][1] === s.turns && s.did.kin);
  // Too late: said once, and no one is the worse for it. A season before, it is said that one is left.
  [s, o] = game(); s.x = B.STARTS[0] && L.xOf(138.959); s.y = L.yOf(-30.592); s.plan = { kind: "meet", to: o.id, by: 11, at: 7 };
  said = Plans.check(s, land); assert.match(said[0], /^One season is left for the plan: to meet /); assert.ok(s.plan && B.notable(said[0]));
  s.turns = 11; let was = bare(s); said = Plans.check(s, land); assert.match(said[0], /^The time for the plan has gone by\..*Nothing is lost by it\.$/); assert.equal(bare(s), was); assert.equal(s.plan, null); assert.ok(B.notable(said[0]));
  // The band is gone from that water.
  s.plan = { kind: "meet", to: 9999, by: 20, at: 10 }; assert.equal(Plans.words(s, land), ""); assert.match(Plans.check(s, land)[0], /^The plan cannot be kept\./); assert.equal(s.plan, null);
  // A gift: offered only with the thing in hand, and kept once nothing is owed.
  s = B.newGame(land, never, "devilslair"); o = O.others(land).find((b) => b.id === find(s, "find").to); s.kin[o.id] = [0, 0, 1, 1];
  s.ochre = 0; s.shell = -1; assert.ok(!find(s, "gift"));
  s.ochre = 1; s.shell = 5; const gift = find(s, "gift"); assert.ok(gift && gift.to === o.id && !Plans.offers(s, land).some((p) => p.kind === "meet" && p.to === o.id));
  Plans.make(s, gift); assert.ok(!s.did.plan, "the card is for a meeting agreed"); s.x = o.x; s.y = o.y; assert.deepEqual(Plans.check(s, land), [], "there, and still owed"); O.meet(s, land, false, false); assert.match(Plans.check(s, land)[0], /the gift that was owed has been given/);
  // The eldest's country: kept when someone has walked it, in a real season.
  s = B.newGame(land, never, "devilslair"); const old = find(s, "country"); assert.ok(old); Plans.make(s, old);
  assert.deepEqual(Plans.check(s, land), []); s.turns += 1; const to = Plans.aim(s, land, s.plan); B.look(s, land, to.x, to.y, 4);
  assert.match(Plans.check(s, land)[0], /more than the eldest know it now/);
  // A flood on a pan the band knows: only while it lasts, and kept beside its water.
  s = B.newGame(land, never, "warratyi"); const pan = [...L.floors(land).keys()].filter((i) => Math.hypot(i % L.W - s.x, ((i / L.W) | 0) - s.y) < 200).sort((a, b) => Math.hypot(a % L.W - s.x, ((a / L.W) | 0) - s.y) - Math.hypot(b % L.W - s.x, ((b / L.W) | 0) - s.y))[0];
  const px = pan % L.W, py = (pan / L.W) | 0; let side = -1;
  for (let r = 8; side < 0 && r < 60; r++) for (let dx = -r; dx <= r && side < 0; dx++) for (const dy of [-r, r]) { const i = (py + dy) * L.W + px + dx; if (!L.closed(land, i)) side = i; }
  s.x = side % L.W; s.y = (side / L.W) | 0; B.look(s, land, px, py, 8); s.turns = 20; s.flood = [pan, 23];
  const fl = find(s, "flood"); assert.ok(fl && fl.by <= 28 && fl.by >= 23); s.turns = 28; assert.ok(!find(s, "flood"), "too late to set out"); s.turns = 24;
  const wet = B.flooded(s, land), edge = wet.flood.cells.find((i) => !wet.ocean[i]); Plans.make(s, fl); s.x = edge % L.W; s.y = (edge / L.W) | 0; assert.match(Plans.check(s, wet)[0], /camped by the flood water/);
  s.plan = { kind: "flood", to: pan, by: 40, at: 20 }; s.flood = null; assert.match(Plans.check(s, land)[0], /The flood water has gone/);
  // A landmark, and not one the book has.
  s = B.newGame(land, never, "devilslair"); s.x += 12; assert.ok(!Plans.offers(s, land).some((p) => p.to === "devilslair"), "the band came from there"); s.log = []; const mark = find(s, "place"); assert.ok(mark); s.book[mark.to + "/fire"] = 1; assert.ok(!Plans.offers(s, land).some((p) => p.to === mark.to));
  Plans.make(s, mark); const m = LANDMARKS.find((l) => l.key === mark.to); s.x = L.xOf(m.lon); s.y = L.yOf(m.lat); assert.match(Plans.check(s, land)[0], /the band has come to /);
  // Never one with no water to camp by.
  const rock = LANDMARKS.find((l) => l.key === "uluru"); s = B.newGame(land, never, "mungo"); s.log = []; s.x = L.xOf(rock.lon) + 6; s.y = L.yOf(rock.lat);
  assert.ok(!Plans.offers(s, land).some((p) => p.to === "uluru"));
  // Years that run on, and a parting, end a plan. Saved and read again; nonsense is not.
  s = B.newGame(land, never, "mungo"); const any = Plans.offers(s, land)[0]; Plans.make(s, any); s.planned = [5, 3];
  const box = new Map(); globalThis.localStorage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v), removeItem: (k) => box.delete(k) };
  B.save(s); assert.deepEqual(B.load().plan, s.plan); assert.deepEqual(B.load().planned, [5, 3]);
  const key = [...box.keys()][0], d = JSON.parse(box.get(key));
  for (const bad of [undefined, "x", { kind: "raid", to: 1, by: 5, at: 1 }, { kind: "meet", to: -1, by: 5, at: 1 }, { kind: "meet", to: 1, by: 1, at: 1 }, { kind: "place", to: "nowhere", by: 5, at: 1 }, { kind: "country", to: 1e6, by: 5, at: 1 }]) { box.set(key, JSON.stringify({ ...d, plan: bad })); assert.equal(B.load().plan, null); }
  for (const bad of [undefined, [1], [1, 2], "x"]) { box.set(key, JSON.stringify({ ...d, planned: bad })); assert.deepEqual(B.load().planned, [0, 0]); }
  delete globalThis.localStorage;
  B.generation(s, land, never); assert.equal(s.plan, null); assert.deepEqual(s.planned, [5, 3]);
  const card = K.CARDS.find((c) => c.id === "word"); assert.ok(card.when({ did: { plan: 1 } }) && !card.when({ did: {} })); assert.match(card.text, /accounts of recent times/); assert.match(card.src, /read in part.*game\u2019s own/);
  // The word itself is for other things in Australia, and the game does not use it.
  const page = fs.readFileSync(new URL("index.html", here), "utf8");
  assert.ok(!/\bmissions?\b/i.test(page + fs.readFileSync(new URL("js/plans.js", here), "utf8")));
  for (const id of ["plan", "plan-open", "plan-now", "plan-words", "plan-show", "plan-drop", "plan-head", "plan-offers", "plan-count"]) assert.ok(page.includes('id="' + id + '"'), id);
});

test("the field book's contents: made with the book, a link to every page and to what is left, and a way back that does not close it", () => {
  const page = fs.readFileSync(new URL("index.html", here), "utf8"), main = fs.readFileSync(new URL("js/main.js", here), "utf8");
  const dialog = page.split('<dialog id="book">')[1].split("</dialog>")[0];
  assert.ok(dialog.indexOf('id="book-parts"') > 0 && dialog.indexOf('id="book-parts"') < dialog.indexOf('id="book-pages"'), "the contents come before the pages");
  assert.match(dialog, /<button id="book-top" type="button">/);      // type="button", or it would close the book
  // Run the book's own code on a page that only remembers what was put in it.
  const make = (tag) => ({ tag, kids: [], text: "", set textContent(t) { this.text = t; this.kids = []; }, get textContent() { return this.text; },
    appendChild(e) { this.kids.push(e); }, addEventListener(_, f) { this.click = f; } });
  const src = "function book() {" + main.split("\nfunction book() {")[1].split("\n}\n")[0] + "\n}";
  const run = (state, exploring) => {
    const at = {}; let went = null;
    const $ = (id) => at[id] || (at[id] = make(id));
    new Function("$", "document", "Book", "state", "exploring", "turnTo", "openPage", src + "; book();")($, { createElement: make }, K, state, exploring, (e) => { went = e; }, () => {});
    const parts = at["book-parts"].kids, groups = K.pages(state, exploring);
    assert.deepEqual(parts.map((p) => p.kids[0].text.trim()), groups.map((g) => g.name));
    parts.forEach((part, k) => {
      const links = part.kids[1].kids.map((li) => li.kids[0]), g = groups[k];
      assert.equal(links.length, g.found.length + (g.missing.length ? 1 : 0), g.name);
      g.found.forEach((p, i) => { links[i].click(); assert.equal(links[i].text, p.title); assert.ok(went.tag === "h4" && went.text === p.title && went.tabIndex === -1, p.title); });
      if (g.missing.length) { links.at(-1).click(); assert.ok(g.found.length ? went.text === "Still to find:" : went.tag === "h3" && went.text === g.name, g.name); }
    });
  };
  run({ book: {} }, true);
  run({ book: {} }, false);
  run({ book: { "card/eels": 1, "card/fish": 1, teller: 1 } }, false);
});

test("great landforms on foot: nine with their true shape from every side, the walk stopped at the foot, and held back where that is asked", async () => {
  const Wk = await import("../js/walk.js"), Fm = await import("../js/forms.js");
  // The shapes, read as the game reads them: (R * 256 + G) tenths of a metre.
  const file = fs.readFileSync(new URL("data/forms.png", here));
  let at = 8; const parts = [];
  while (at < file.length) { const n = file.readUInt32BE(at); if (file.toString("latin1", at + 4, at + 8) === "IDAT") parts.push(file.subarray(at + 8, at + 8 + n)); at += 12 + n; }
  const bytes = zlib.inflateSync(Buffer.concat(parts)), w = Fm.N, h = Fm.N * Fm.ORDER.length, all = new Uint16Array(w * h);
  assert.equal(file.readUInt32BE(16), w); assert.equal(file.readUInt32BE(20), h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = y * (1 + w * 3) + 1 + x * 3; all[y * w + x] = bytes[o] * 256 + bytes[o + 1]; }
  // Every landform but Karlu Karlu has a shape, and each stands where its place on the map is.
  const forms = [...new Set(SITES.filter((s) => s.form).map((s) => s.form))];
  assert.deepEqual(forms.filter((k) => k !== "karlukarlu").sort(), [...Fm.ORDER].sort());
  const shapes = {};
  for (const k of Fm.ORDER) {
    const sh = shapes[k] = Fm.shapeOf(all, k), site = SITES.find((s) => s.form === k);
    assert.ok(sh && sh.peak > 20, k + " has a shape");
    assert.ok(Math.hypot((site.lat - sh.lat) * 111, (site.lon - sh.lon) * 111 * Math.cos(sh.lat * Math.PI / 180)) < 20, k + " is by its place on the map");
    // Nothing of it reaches the edge of its square, so it has a foot all round.
    for (let i = 0; i < Fm.N; i++) assert.equal(sh.h[i] + sh.h[(Fm.N - 1) * Fm.N + i] + sh.h[i * Fm.N] + sh.h[i * Fm.N + Fm.N - 1], 0, k + " at the edge");
    for (let a = 0; a < 360; a += 5) {
      const ex = Math.sin(a * Math.PI / 180), ez = -Math.cos(a * Math.PI / 180), foot = Fm.footAt(sh, ex, ez), stop = Fm.stopAt(sh, ex, ez);
      assert.ok(foot > 0 && foot <= sh.half + 2 * sh.cell, k + " has a foot at " + a);
      assert.ok(stop >= foot + Fm.MARGIN - 1e-6, k + ": the walk stops outside the foot at " + a);
      assert.ok(Fm.heightAt(sh, ex * (stop + 5), ez * (stop + 5)) < 0.3, k + ": nothing of it stands where the walk stops, at " + a);
    }
  }
  // Heights that the places' own notes give, a little lowered by the averaging.
  assert.ok(shapes.uluru.peak > 310 && shapes.uluru.peak <= 348, "Uluṟu " + shapes.uluru.peak);
  assert.ok(shapes.kandimalal.peak > 20 && shapes.kandimalal.peak < 40);
  assert.ok(shapes.burringurrah.peak > 600 && shapes.burringurrah.peak < 860);
  // A true shape is not the same from every side: Uluṟu is far longer from west to east than from south to north,
  // Burringurrah runs from north-west to south-east, and Kandimalal is a ring with a hollow middle.
  const reach = (sh, deg) => Fm.footAt(sh, Math.sin(deg * Math.PI / 180), -Math.cos(deg * Math.PI / 180));
  assert.ok(reach(shapes.uluru, 90) + reach(shapes.uluru, 270) > 1.4 * (reach(shapes.uluru, 0) + reach(shapes.uluru, 180)));
  assert.ok(reach(shapes.burringurrah, 135) + reach(shapes.burringurrah, 315) > 1.8 * (reach(shapes.burringurrah, 45) + reach(shapes.burringurrah, 225)));
  let rim = 0;
  for (let a = 0; a < 360; a += 10) for (const r of [340, 380, 420, 460]) rim = Math.max(rim, Fm.heightAt(shapes.kandimalal, Math.sin(a * Math.PI / 180) * r, -Math.cos(a * Math.PI / 180) * r));
  assert.ok(Fm.heightAt(shapes.kandimalal, 0, 0) < 1 && rim > 15, "Kandimalal: a rim " + rim + " metres high round a hollow");
  // Uluṟu: to its foot from the south and the west, and 3.5 kilometres back from the north round to the east.
  const u = shapes.uluru;
  for (const [x, z] of [[0, 1], [-1, 0], [-1, 1]]) { assert.equal(Fm.stopAt(u, x, z), Fm.footAt(u, x, z) + Fm.MARGIN); assert.equal(Fm.heldAt(u, x, z), false); }
  for (const [x, z] of [[0, -1], [1, -1], [1, 0], [-0.4, -1], [1, 0.4]]) { assert.equal(Fm.stopAt(u, x, z), 3500); assert.equal(Fm.heldAt(u, x, z), true); }
  // Kata Tjuṯa and Watarrka: back from the foot on every side.
  for (const [k, back] of [["katatjuta", 3000], ["watarrka", 1000]]) for (const [x, z] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) assert.equal(Fm.stopAt(shapes[k], x, z), Fm.footAt(shapes[k], x, z) + Fm.MARGIN + back);
  assert.deepEqual(Object.keys(Fm.HELD_BACK).sort(), ["karlukarlu", "katatjuta", "uluru", "watarrka"]);
  for (const k of ["uluru", "katatjuta", "watarrka"]) assert.match(SITES.find((s) => s.key === k).notes[0].text, /comes no nearer than/);
  // A camp begun on a landform has it set back: just beyond where the walk stops, on the same line.
  for (const k of Fm.ORDER) for (const [cx, cz] of [[0, 0], [300, -200], [-900, 1500]]) {
    const [mx, mz] = Fm.setBack(shapes[k], cx, cz, 250), nx = cx - mx, nz = cz - mz;
    assert.ok(Math.hypot(nx, nz) >= Fm.stopAt(shapes[k], nx, nz) + 249, k + ": the camp is clear of it");
    if (cx || cz) assert.ok(Math.abs(Math.atan2(nx, nz) - Math.atan2(cx, cz)) < 1e-6, k + ": set back along the line from the camp");
  }
  assert.deepEqual(Fm.setBack(u, 0, 9000, 250), [0, 0]);              // a camp well clear of it leaves it where it is
  // The Explore view's paces: a walk first, then strides that lengthen, with the band's own stride among them.
  assert.equal(Wk.PACES[0][0], 0);
  for (let i = 1; i < Wk.PACES.length; i++) assert.ok(Wk.PACES[i][0] > Wk.PACES[i - 1][0]);
  assert.ok(Wk.PACES.some((p) => p[0] === 50));
});

test("small waters: rock holes and waterholes that last, counted against the survey, and no band of their own", () => {
  const today = now250(), N = L.W * L.H;
  assert.deepEqual(L.HOLES, { rock: 37, rockOneIn: 8, creek: 420, creekOneIn: 12 });
  let rock = 0, creek = 0;
  for (let i = 0; i < N; i++) {
    if (!today.hole[i]) continue;
    assert.equal(today.water[i], 15); assert.ok(!today.ocean[i] && today.kind[i] !== L.LAKE);
    if (today.hole[i] === L.ROCKHOLE) rock++; else { creek++; assert.equal(today.stream[i], 1); }
  }
  assert.ok(rock > 5000 && creek > 200, rock + " rock holes, " + creek + " waterholes");
  // How much of today's mainland is far from water that lasts. Bird and others 2016: about 11% beyond 50 km;
  // and 65% of its later sites within 20 km, which it says is like the land itself, so about 35% beyond 20.
  const d = new Float32Array(N).fill(1e9);
  for (let i = 0; i < N; i++) if (!today.ocean[i] && today.water[i] === 15) d[i] = 0;
  const sweep = (x0, x1, dx, y0, y1, dy) => {
    for (let y = y0; y !== y1; y += dy) for (let x = x0; x !== x1; x += dx) {
      let v = d[y * L.W + x];
      for (const [ax, ay, c] of [[-dx, 0, 1], [0, -dy, 1], [-dx, -dy, 1.414], [dx, -dy, 1.414]]) {
        const nx = x + ax, ny = y + ay;
        if (nx >= 0 && ny >= 0 && nx < L.W && ny < L.H) v = Math.min(v, d[ny * L.W + nx] + c);
      }
      d[y * L.W + x] = v;
    }
  };
  sweep(0, L.W, 1, 0, L.H, 1); sweep(L.W - 1, -1, -1, L.H - 1, -1, -1);
  let all = 0, far50 = 0, far20 = 0;
  for (let y = 0; y < L.H; y++) {
    const lat = L.latOf(y); if (lat > -10.8 || lat < -39.3) continue;
    const a = Math.cos(lat * Math.PI / 180);
    for (let x = 0; x < L.W; x++) { const i = y * L.W + x; if (today.ocean[i]) continue; all += a; if (d[i] * L.CELL_KM > 50) far50 += a; if (d[i] * L.CELL_KM > 20) far20 += a; }
  }
  assert.ok(far50 / all > 0.09 && far50 / all < 0.14, "beyond 50 km: " + (100 * far50 / all).toFixed(1) + "%");
  assert.ok(far20 / all > 0.30 && far20 / all < 0.40, "beyond 20 km: " + (100 * far20 / all).toFixed(1) + "%");
  // Rock holes are in the same places from year to year: one of the first year is a hole or better water today.
  // (A creek's waterholes go with the creek.)
  let moved = 0, first = 0;
  for (let i = 0; i < N; i++) if (land.hole[i] === L.ROCKHOLE && !today.ocean[i]) { first++; if (!today.hole[i] && today.water[i] !== 15) moved++; }
  assert.ok(first > 5000 && moved === 0, moved + " of " + first + " moved");
  // Named in the place words, and no other band lives on one.
  const one = land.hole.indexOf(L.ROCKHOLE), two = land.hole.indexOf(L.WATERHOLE);
  assert.match(L.describe(land, one), /rock hole that holds water/); assert.match(L.describe(land, two), /waterhole that lasts/);
  for (const o of O.others(land)) assert.equal(land.hole[o.y * L.W + o.x], 0);
  for (const id of ["smallwaters", "findwater", "daywalk", "moundsprings"]) assert.ok(K.CARDS.find((c) => c.id === id && c.src.length > 20), id);
  // The food cards of the same day: each says its accounts are recent, and the game makes no claim to their age.
  for (const id of ["oven", "staple", "carried", "madesafe"]) { const c = K.CARDS.find((k) => k.id === id); assert.ok(c && c.src.length > 20, id); assert.match(c.text, /game/); }
  assert.match(K.CARDS.find((c) => c.id === "oven").text, /do not call ovens/);
  assert.match(K.CARDS.find((c) => c.id === "daywalk").text, /11\.2 parts in a hundred/);
});

test("the great inland lake: full at 15 metres until 45,000 years ago, about the size its sources give, then a dry bed", () => {
  const at = (lon, lat) => L.yOf(lat) * L.W + L.xOf(lon);
  const cells = L.greatLake(heights);
  let km2 = 0;
  for (const i of cells) km2 += L.CELL_KM * L.CELL_KM * Math.cos(L.latOf((i / L.W) | 0) * Math.PI / 180);
  assert.ok(km2 > 6000 && km2 < 7000, "about 6,500 square kilometres: " + Math.round(km2));
  for (const i of cells) assert.ok(heights[i] <= L.GREAT_LAKE.level);
  assert.equal(L.GREAT_LAKE.level, 15);
  // Frome, Callabonna and Blanche are in it; Gregory, Eyre and Torrens are not.
  const inIt = new Set(cells), near = (lon, lat) => { for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) if (inIt.has(at(lon, lat) + dy * L.W + dx)) return true; return false; };
  assert.ok(near(139.8, -30.7) && near(140.1, -29.7) && near(139.5, -29.25));
  assert.ok(!near(137.3, -28.4) && !near(137.8, -31.0));
  // Full in the game's first world, with water in every season; gone when the years pass 45,000.
  for (const i of cells) { assert.equal(land.kind[i], L.LAKE); assert.equal(land.water[i] & 15, 15); }
  assert.ok(T.greatAt(48000) && T.greatAt(45250) && !T.greatAt(45000) && T.GREAT_FALLS === 45000);
  const w = T.worldAt(45000), after = L.build(heights, w.sea, w);
  for (const i of cells) assert.notEqual(after.kind[i], L.LAKE);
  assert.equal(after.water[at(139.8, -30.7)] & 15, 0);
  // The Willandra Lakes do not go with it.
  assert.equal(after.kind[at(143.1, -33.72)], L.LAKE);
  const told = T.CHRONICLE.find((e) => e.id === "greatlake");
  assert.ok(told && told.year === T.GREAT_FALLS && /game\u2019s own/.test(told.text) && /Cohen and others 2011/.test(told.src));
  assert.ok(fs.readFileSync(new URL("js/main.js", here), "utf8").includes("w.great !== world.great"));
});

test("starting places: four, each a recorded site with water, and Warratyi the hard one beside its lake", () => {
  assert.deepEqual(B.STARTS.map((s) => s.key), ["mungo", "madjedbebe", "devilslair", "warratyi"]);
  assert.equal(B.startOf("nowhere").key, "mungo");
  assert.equal(B.newGame(land, () => 0.5).from, "mungo");
  const dated = { mungo: ["50,000 to 46,000"], madjedbebe: ["65,000", "50,000"], devilslair: ["48,000", "31,000"], warratyi: ["49,000"] };
  const grades = { mungo: "Easier", madjedbebe: "Harder", devilslair: "Harder", warratyi: "Hardest" };
  for (const st of B.STARTS) {
    // The place is one the game has a sourced note for, and the chooser gives the note's own figures.
    const site = SITES.find((s) => s.key === st.key);
    assert.ok(site && site.lon === st.lon && site.lat === st.lat, st.key);
    for (const figure of dated[st.key]) assert.ok(site.notes[0].text.includes(figure) && st.words.includes(figure), st.key + " " + figure);
    assert.match(st.words, /In the game\u2019s country/);
    assert.equal(st.grade, grades[st.key]); assert.ok(st.why.length > 20);
    // A band begins there on dry ground, with water in every season and enough to eat.
    const s = B.newGame(land, () => 0.5, st.key), i = s.y * L.W + s.x;
    assert.equal(s.from, st.key);
    assert.ok(!land.ocean[i] && land.kind[i] !== L.LAKE);
    assert.ok(Math.hypot(s.x - L.xOf(st.lon), s.y - L.yOf(st.lat)) <= 12);
    for (let q = 0; q < 4; q++) {
      assert.ok(B.hasWater(land, s.x, s.y, q), st.key + " water " + q);
      // Enough to eat at the camp itself, except at Warratyi, where the spring is lean.
      if (st.key === "warratyi") assert.ok(B.foodAt(land, s.x, s.y, q).total < 4, "the spring is lean " + q);
      else assert.ok(B.foodAt(land, s.x, s.y, q).total >= 4, st.key + " food " + q);
    }
    assert.equal(s.people, 24); assert.ok(s.me && s.life);
  }
  // From Warratyi the great lake is within a season's walk, on country the band knows, with plenty in every season.
  {
    const s = B.newGame(land, () => 0.5, "warratyi");
    let near = 1e9, shore = -1;
    for (const i of L.greatLake(heights)) { const d = Math.hypot(i % L.W - s.x, ((i / L.W) | 0) - s.y); if (d < near) { near = d; shore = i; } }
    assert.equal(land.kind[shore], L.LAKE);
    assert.ok(near * L.CELL_KM > 40 && near * L.CELL_KM < 90, "the lake is " + Math.round(near * L.CELL_KM) + " km off");
    assert.ok(s.known[shore] & 15, "the band knows the near shore");
    const bx = shore % L.W - 2, by = (shore / L.W) | 0;
    for (let q = 0; q < 4; q++) assert.ok(B.foodAt(land, bx, by, q).total >= 6, "plenty by the lake " + q);
    assert.match(B.startOf("warratyi").why, /45,000/); assert.match(B.startOf("warratyi").words, /until it falls, about 45,000 years ago/);
  }
  // Where a band began is saved with it, and a save from before there was a choice began at Lake Mungo.
  const kept = new Map();
  globalThis.localStorage = { setItem: (k, v) => kept.set(k, v), getItem: (k) => kept.get(k) || null, removeItem: (k) => kept.delete(k) };
  B.save(B.newGame(land, () => 0.5, "devilslair"));
  assert.equal(B.load().from, "devilslair");
  const [k0, v0] = [...kept][0], old = JSON.parse(v0); delete old.from; kept.set(k0, JSON.stringify(old));
  assert.equal(B.load().from, "mungo");
  delete globalThis.localStorage;
  const main = fs.readFileSync(new URL("js/main.js", here), "utf8"), page = fs.readFileSync(new URL("index.html", here), "utf8");
  assert.ok(page.includes('id="start-at"') && main.includes("Band.newGame(land, Math.random, at)") && main.includes("Band.startOf(state.from).camp"));
});

test("grave news: the folded panel opens for deaths and warnings, and for nothing routine", () => {
  const src = fs.readFileSync(new URL("js/band.js", here), "utf8") + fs.readFileSync(new URL("js/others.js", here), "utf8");
  // Each opening is still the game's own wording, and is grave.
  const openings = ["The eldest of the band dies", "One of the old people dies", "One person dies.", "The long dry has taken the water here",
    "There is no water here in the ", "The rains have failed", "Only the eldest,", "Only the one you follow,", "No one now living has walked",
    "The band has camped in this country too long", " years since the band met its kin", "Too few are left to keep a camp", "The game stops here",
    " Choose a child of the band to follow."];
  for (const o of openings) assert.ok(src.includes(o), "the game no longer says: " + o);
  for (const line of ["The eldest of the band dies, aged about 61.", "One of the old people dies, aged about 58.", "One person dies.", "3 people die.",
    "The long dry has taken the water here. The band digs for it and goes thirsty.", "There is no water here in the summer. The band walks on to its kin at the water to the north, and they take it in.",
    "The rains have failed. Water is falling across this country.", "Only the eldest, who is about 60, has walked the country about 120 kilometres to the east.",
    "Only the one you follow, the eldest now at about 60, has walked the country.", "No one now living has walked the country close by. It is kept in song now.",
    "The band has camped in this country too long. Food near the camp is hard to find, and the country wants rest.",
    "It is 6 years since the band met its kin at the water about 90 kilometres off.", "Too few are left to keep a camp.",
    "The game stops here, about 250 years ago, when ships came from Britain.", "The one you followed has died. Choose a child of the band to follow."]) assert.ok(B.grave(line), line);
  for (const line of ["The band stays where it is for the spring.", "There is water here, and enough to eat: fish and game.", "A child is born.",
    "There is water here but little to eat. It is a lean season.", "The band was in this country not long ago, and food near the camp is harder to find.",
    "The rains have come back. Water stands again in the country the long dry took.", "Another band keeps to water near here. The two bands meet."]) assert.ok(!B.grave(line), line);
  // News worth a look that is not grave marks the folded panel's button.
  for (const o of ["It is a lean season.", "Two bands are on one water"]) assert.ok(src.includes(o), "the game no longer says: " + o);
  assert.ok(B.notable("There is water here but little to eat: game. It is a lean season.") && B.notable("Two bands are on one water, and there is less for each."));
  assert.ok(!B.notable("A child is born.") && !B.notable("One person dies.") && !B.grave("Two bands are on one water, and there is less for each."));
  assert.match(fs.readFileSync(new URL("css/sahul.css", here), "utf8"), /#fold\.new::after/);
  // The season's news, a generation's and a parting's all go through the one teller.
  const main = fs.readFileSync(new URL("js/main.js", here), "utf8");
  assert.match(main, /Band\.grave\(l\) && !\(stood && Band\.standing\(l\)\)/);
  assert.ok(B.standing("The band has camped in this country too long. Food near the camp is hard to find.") && !B.standing("One person dies."));
  assert.equal((main.match(/ news\(told(, true)?\);/g) || []).length, 3);
});

test("shelter: a rock shelter or hills help in a bitter winter, and never costs a camp without it", () => {
  const at = (key) => { const s = LANDMARKS.find((m) => m.key === key); return [L.xOf(s.lon), L.yOf(s.lat)]; };
  // The three places the rule names.
  assert.deepEqual(LANDMARKS.filter((m) => m.shelter).map((m) => m.key).sort(), ["devilslair", "warratyi", "warreen"]);
  for (const key of ["devilslair", "warratyi", "warreen"]) {
    const [x, y] = at(key);
    assert.equal(B.lee(land, x, y, 2, 48000), "rock", key);
    for (const q of [0, 1, 3]) assert.equal(B.lee(land, x, y, q, 48000), "", key + " in " + L.SEASONS[q]);
  }
  // Devil's Lair is not in hill country, so it is the name that shelters it; and the cold is over by 5,000 years ago.
  assert.equal(B.lee(land, ...at("devilslair"), 2, 5000), "");
  // Lake Mungo is bitter and open: no help, and no penalty.
  const [mx, my] = [L.xOf(143.1), L.yOf(-33.72)];
  assert.ok(B.bitter(land, mx, my, 2, 48000) && !B.sheltered(land, mx, my));
  assert.equal(B.lee(land, mx, my, 2, 48000), "");
  assert.equal(B.bitter(land, ...at("madjedbebe"), 2, 21000), false);
  // A season there: one more to eat, the words for it, and the mark the card reads.
  const winter = (x, y) => {
    const s = B.newGame(land, () => 0.5, "mungo");
    s.x = x; s.y = y; s.season = 1; s.wear = []; s.burnt = {}; s.sign = null; s.meat = 0;
    const told = B.camp(s, land, y * L.W + x, B.reach(s, land), () => 0.99);
    assert.equal(s.season, 2);
    return { told, last: s.last, plain: B.foodAt(land, x, y, 2).total };
  };
  const w = winter(...at("warratyi")), m = winter(mx, my);
  assert.equal(w.last.total, w.plain + 1); assert.equal(w.last.lee, "rock");
  assert.ok(w.told.some((l) => /rock at the camp’s back/.test(l) && !B.grave(l)));
  assert.equal(m.last.total, m.plain); assert.equal(m.last.cold, 1); assert.equal(m.last.lee, "");
  assert.ok(!m.told.some((l) => /bitter/.test(l)));
  // Hill country away from the three is told as hills, and never as rock.
  let hill = -1;
  for (let y = L.yOf(-35.5); y < L.yOf(-37) && hill < 0; y++) for (let x = L.xOf(147.5); x < L.xOf(149); x++) {
    const i = y * L.W + x;
    if (!land.ocean[i] && land.kind[i] !== L.LAKE && B.hasWater(land, x, y, 2) && B.lee(land, x, y, 2, 48000) === "hills") { hill = i; break; }
  }
  assert.ok(hill > 0);
  const h = winter(hill % L.W, (hill / L.W) | 0);
  assert.equal(h.last.total, h.plain + 1);
  assert.ok(h.told.some((l) => /the hills keep some of the wind/.test(l)) && !h.told.some((l) => /rock/.test(l)));
  assert.ok(/rock/.test(B.LEE_WORDS.rock) && !/rock/.test(B.LEE_WORDS.hills));
  const card = K.CARDS.find((c) => c.id === "shelter");
  assert.equal(card.when({ cold: true }), true); assert.match(card.text, /game’s own/); assert.match(card.src, /abstract/);
});

test("ground seed: it carries a lean season of the dry inland, from 25,000 years ago, at a cost", () => {
  const w = T.worldAt(20000), ice = wells(L.build(heights, w.sea, w));
  // A dry-country camp with water that summer, lean, and one step from enough.
  let cell = -1;
  for (let y = L.yOf(-22); y < L.yOf(-34) && cell < 0; y++) for (let x = L.xOf(120); x < L.xOf(146); x++) {
    const t = ice.ocean[y * L.W + x] || ice.kind[y * L.W + x] === L.LAKE ? 0 : B.foodAt(ice, x, y, 0).total;
    if ((t === 2 || t === 3) && ice.rain[y * L.W + x] < 450 && B.hasWater(ice, x, y, 0)) { cell = y * L.W + x; break; }
  }
  assert.ok(cell > 0);
  const x = cell % L.W, y = (cell / L.W) | 0;
  const at = (year, season) => { const s = B.newGame(ice, () => 0.5, "mungo"); Object.assign(s, { x, y, year, season, wear: [], burnt: {}, sign: null, meat: 0 }); for (const q of [0, 1, 2, 3]) { s.season = q; B.look(s, ice, x, y, 8); } s.season = season; return s; };
  assert.ok(B.canGrind(at(20000, 3), ice, cell), "offered in the spring, for the summer");
  assert.ok(!B.canGrind(at(25002, 3), ice, cell) && B.canGrind(at(25001, 3), ice, cell), "not before 25,000 years ago");
  assert.ok(!B.canGrind(at(20000, 1), ice, cell) && !B.canGrind(at(20000, 2), ice, cell), "not for winter or spring");
  const off = at(20000, 3); off.x += 1; assert.ok(!B.canGrind(off, ice, cell), "only at the camp the band is in");
  off.known.set(at(20000, 3).known); const walked = B.camp(off, ice, cell, B.reach(off, ice), () => 0.5, true);
  assert.ok(off.last.moved && off.y * L.W + off.x === cell && !off.last.foods.includes("seed") && !walked.some((l) => /grinds it/.test(l)), "a band that moves does not grind");
  const unseen = at(20000, 3); unseen.known[cell] = 0; assert.ok(!B.canGrind(unseen, ice, cell), "not where the band has not been");
  const fed = at(20000, 3); fed.meat = 2; assert.ok(!B.canGrind(fed, ice, cell), "not when the hunt has seen to it");
  // With the worst luck a lean season takes someone; ground seed does not, and it brings no child and wears the country a step more.
  const go = (grind, year = 20000) => { const s = at(year, 3), told = B.camp(s, ice, cell, B.reach(s, ice), () => 0.0001, grind); return { s, told }; };
  const plain = go(false), seed = go(true), early = go(true, 30000);
  assert.equal(seed.s.last.total, plain.s.last.total + 2);
  assert.ok(seed.s.last.foods.includes("seed") && !plain.s.last.foods.includes("seed") && !early.s.last.foods.includes("seed"));
  assert.ok(plain.told.some((l) => /lean season\.$/.test(l)) && plain.told.includes("One person dies."));
  assert.ok(!seed.told.includes("One person dies.") && !seed.told.includes("A child is born.") && seed.told.some((l) => /grinds it on stone/.test(l) && !B.grave(l)));
  assert.equal(B.tired(seed.s, cell), B.tired(plain.s, cell) + 1);
  // Never in the north, nor in the wetter south.
  assert.ok(!B.seedAt(land, L.xOf(132.9), L.yOf(-12.5), 0, 10000) && !B.seedAt(land, L.xOf(146), L.yOf(-37.8), 0, 10000));
  const card = K.CARDS.find((c) => c.id === "grinding");
  assert.match(card.text, /only three stones/); assert.match(card.text, /game’s own/); assert.match(card.src, /abstracts/);
  const main = fs.readFileSync(new URL("js/main.js", here), "utf8"), page = fs.readFileSync(new URL("index.html", here), "utf8");
  assert.ok(page.includes('id="seed"') && main.includes("Band.canGrind(state, land,") && main.includes("grind === true"));
});

test("the band splits: a third go to a water of their own, no one is counted dead, and they stay kin while anyone remembers", () => {
  const luck = () => 0.5;
  const big = (from, n = 36) => { const s = B.newGame(land, luck, from); while (s.folk.length < n * 2) s.folk.push(-4 * (1 + s.folk.length % 9), 200); const p = []; for (let k = 0; k < s.folk.length; k += 2) p.push([s.folk[k], s.folk[k + 1]]); s.folk = p.sort((a, b) => a[0] - b[0]).flat(); s.people = n; s.well = 1; return s; };
  // When: 36 people, after a season with enough, and not again for ten years.
  assert.ok(B.canSplit(big("warratyi")) && !B.canSplit(big("warratyi", 35)));
  const poor = big("warratyi"); poor.well = 0; assert.ok(!B.canSplit(poor));
  // Where: known water in all four seasons, dry ground, off the band's own country, and no strangers in its square.
  const square = (c) => Math.floor(((c / L.W) | 0) / O.GRID) * 64 + Math.floor((c % L.W) / O.GRID);
  let seen = 0;
  for (const { key } of B.STARTS) {
    const s = big(key);
    for (const h of B.newHomes(s, land)) {
      const x = h.cell % L.W, y = (h.cell / L.W) | 0; seen++;
      assert.ok(!land.ocean[h.cell] && land.kind[h.cell] !== L.LAKE && Math.hypot(x - s.x, y - s.y) > O.NEAR);
      for (let q = 0; q < 4; q++) assert.equal(B.knownWater(s, land, x, y, q), "water");
      for (const o of O.others(land)) if (square(o.y * L.W + o.x) === square(h.cell)) assert.ok(O.isKin(s, o), "only kin share a square");
    }
  }
  assert.ok(seen >= 2);
  // A stranger's square opens once the two are kin.
  const s0 = big("devilslair"), before = B.newHomes(s0, land).length;
  for (const o of O.others(land)) s0.kin[o.id] = [0, 0, 0, 1];
  assert.ok(B.newHomes(s0, land).length > before);
  // Left to itself, a band is let in by neighbours whose smoke it has seen, and by no others.
  const s1 = big("devilslair"), open = (s) => B.newHomes(s, land, true).filter((h) => h.kin).map((h) => square(h.cell));
  s1.kin = {}; assert.equal(open(s1).length, 0, "no smoke seen, no welcome");
  for (const o of O.others(land)) s1.kin[o.id] = [0, -1, 0, 0];
  assert.ok(open(s1).length > 0 && !B.newHomes(s1, land).some((h) => h.kin), "smoke is enough only when left to itself");
  // Who: a third, never the one followed; the old are older and the young younger than an even share, and only the old take the far water with them.
  const mean = (a) => a.reduce((t, v) => t + v, 0) / a.length, part = {};
  for (const who of ["young", "old", "even"]) {
    const s = big("warratyi"), me = Life.index(s) * 2;
    assert.equal(B.leavers(s, who).length, 12); assert.equal(new Set(B.leavers(s, who)).size, 12); assert.ok(!B.leavers(s, who).includes(me));
    part[who] = B.parting(s, who);
  }
  assert.ok(mean(part.old.go) > mean(part.even.go) && mean(part.even.go) > mean(part.young.go));
  assert.ok(part.old.lost > 0 && part.young.lost === 0 && part.even.lost === 0);
  // The parting itself: everyone is in one band or the other, and none is dead.
  const s = big("warratyi"), home = B.newHomes(s, land)[0], died = s.died, me = s.me.slice();
  const told = B.split(s, land, "old", home.cell), kid = O.children(s, land)[0];
  assert.equal(s.people, 24); assert.equal(s.folk.length, 48); assert.equal(s.young[2], 12); assert.equal(s.died, died); assert.deepEqual(s.me, me);
  assert.ok(/^The band had grown big for one camp\. 12 of its people go/.test(told[0]) && /^No one who stays has walked .*kept in song now/.test(told[1]), told.join(" "));
  assert.ok(B.songs(s, land).length > 0); assert.ok(!B.canSplit(s));
  assert.ok(O.isKin(s, kid) && O.knownOthers(s, land).some((k) => k.o.id === kid.id) && kid.id >= O.YOUNG && O.others(land).every((o) => o.id < O.YOUNG));
  assert.ok(!B.newHomes(s, land).some((h) => square(h.cell) === square(home.cell)), "one to a square");
  // Kin for longer than ten years, while anyone at home was alive then; after that an ordinary tie.
  s.turns += 200; assert.ok(O.isKin(s, kid) && !O.thinning(s, land).length);
  s.folk = s.folk.map((v, k) => (k % 2 ? v + 900 : 150)); assert.ok(!O.isKin(s, kid));
  s.kin[kid.id][1] = s.turns - 5; assert.ok(O.isKin(s, kid));
  // The water goes: they move to water that lasts, and where there is none their smoke goes out.
  const sea = T.worldAt(8000), later = wells(L.build(heights, sea.sea, sea));
  let shelf = -1; for (let i = 0; i < later.ocean.length && shelf < 0; i++) if (later.ocean[i] && !land.ocean[i]) { const x = i % L.W, y = (i / L.W) | 0; if (later.coastKm && [...Array(9)].some((v, k) => { const j = (y + (k / 3 | 0) * 8 - 8) * L.W + x + k % 3 * 8 - 8; return j > 0 && j < later.ocean.length && !later.ocean[j]; })) shelf = i; }
  s.young[0] = shelf; B.resettle(s, later);
  assert.ok(s.young[3] >= 0 || (!later.ocean[s.young[0]] && later.kind[s.young[0]] !== L.LAKE && [0, 1, 2, 3].every((q) => B.hasWater(later, s.young[0] % L.W, (s.young[0] / L.W) | 0, q))));
  // Two whose water goes do not end in one square while there is another in reach.
  const pair = big("mungo"), wet = O.others(land).find((o) => !o.sea && o.y > L.yOf(-14)), dry = new Uint8Array(land.water), c0 = wet.y * L.W + wet.x;
  for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) dry[c0 + dy * L.W + dx] = 0;
  pair.young = [c0, 0, 12, -1, c0, 0, 12, -1]; B.resettle(pair, Object.assign({}, land, { water: dry, others: undefined }));
  assert.ok(pair.young[0] !== c0 && pair.young[4] !== c0 && square(pair.young[0]) !== square(pair.young[4]));
  const lone = big("mungo"), none = Object.assign({}, land, { water: new Uint8Array(land.water.length) });
  B.split(lone, land, "even", lone.y * L.W + lone.x); B.resettle(lone, none);
  assert.equal(lone.young[3], lone.turns); assert.equal(O.children(lone, land).length, 0); assert.equal(B.lineage(lone).length, 1);
  // Deep time: never in a single generation, by itself when more are to pass, and at most once in ten.
  const one = big("warratyi", 45), many = big("warratyi", 45);
  for (let g = 0; g < 4; g++) { B.generation(one, land, luck); B.generation(many, land, luck, undefined, true); }
  assert.equal(one.young.length, 0); assert.ok(many.young.length >= 4);
  for (let g = 0; g < 60; g++) B.generation(many, land, luck, undefined, true);
  for (let k = 5; k < many.young.length; k += 4) assert.ok(many.young[k] - many.young[k - 4] >= 1000);
  // Saved and read again, and a game saved before bands could split has none.
  const box = new Map(); globalThis.localStorage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v), removeItem: (k) => box.delete(k) };
  B.save(lone); let back = B.load();
  assert.deepEqual(back.young, lone.young); assert.equal(back.did.split, 1); assert.equal(back.died, lone.died); assert.deepEqual(back.kin[O.YOUNG], lone.kin[O.YOUNG]);
  const key = [...box.keys()][0], d = JSON.parse(box.get(key));
  for (const bad of [undefined, [1, 2, 3], [-1, 0, 12, -1], [5, 0, 0, -1], "x"]) { const c = Object.assign({}, d); if (bad === undefined) delete c.young; else c.young = bad; box.set(key, JSON.stringify(c)); assert.deepEqual(B.load().young, []); }
  delete globalThis.localStorage;
  const card = K.CARDS.find((c) => c.id === "split");
  assert.ok(card.when({ did: { split: 1 } }) && !card.when({ did: {} })); assert.match(card.text, /A model is not a record/); assert.match(card.src, /game’s own/);
  const page = fs.readFileSync(new URL("index.html", here), "utf8");
  for (const id of ["part", "part-now", "part-who", "part-where", "part-form", "part-no", "part-you", "part-yes", "record-young", "record-young-all", "record-young-key"]) assert.ok(page.includes('id="' + id + '"'), id);
});

test("flood years: water comes to the floor of a pan and goes, no other band is moved, never in a long dry, and no camp on the bed of Kati Thanda", () => {
  // After the great lake has fallen: while it stands, the pans beside it are only its shore.
  const never = () => 0.999, wt = T.worldAt(44000), base = wells(L.build(heights, wt.sea, wt));
  const w48 = T.worldAt(48000), now48 = L.build(heights, w48.sea, w48);
  // The bed: its size, no way over it, no band on it, no camp on it.
  let km2 = 0;
  for (let i = 0; i < base.bed.length; i++) if (base.bed[i]) km2 += L.CELL_KM ** 2 * Math.cos(L.latOf((i / L.W) | 0) * Math.PI / 180);
  assert.ok(km2 > 7000 && km2 < 8200, "the bed is about 7,500 square kilometres: " + km2);
  const middle = at(137.35, -28.02);
  assert.ok(L.onBed(base, middle)); assert.match(L.describe(base, middle), /the bed of Kati Thanda/);
  const s = B.newGame(base, never, "warratyi");
  let edge = middle; while (L.onBed(base, edge)) edge -= 1;
  s.x = edge % L.W; s.y = (edge / L.W) | 0;
  const f = B.reach(s, base);
  for (const i of f.cost.keys()) assert.ok(!L.onBed(base, i), "no way onto the bed");
  assert.ok(f.cost.size > 200);
  B.camp(s, base, middle, f, never); assert.equal(s.y * L.W + s.x, edge, "and no camp on it");
  s.x = middle % L.W; s.y = (middle / L.W) | 0;
  assert.match(B.ashore(s, base), /keeps every camp off the bed/); assert.ok(!L.closed(base, s.y * L.W + s.x));
  // Every pan, flooded in turn: only its own cells change, no band is under it or moved.
  for (const i of L.floors(now48).keys()) assert.ok(Math.hypot(i % L.W - L.xOf(139.8), ((i / L.W) | 0) - L.yOf(-30.7)) > 12, "no flood beside the standing lake");
  const floors = L.floors(base), bands = O.others(base);
  assert.ok(floors.size > 40);
  for (const [floor, size] of floors) {
    const wet = L.flood(base, floor, 1, B.FULL);
    assert.ok(wet.flood.cells.length <= size && wet.flood.cells.length <= 400 && wet.flood.cells.includes(floor));
    for (const i of wet.flood.cells) assert.ok(base.kind[i] === L.PAN && wet.kind[i] === L.LAKE && wet.water[i] === 15);
    for (const o of bands) assert.ok(!L.inFlood(wet, o.y * L.W + o.x));
  }
  const floor = [...floors.keys()].find((i) => Math.hypot(i % L.W - L.xOf(138.83), ((i / L.W) | 0) - L.yOf(-30.63)) <= 26), wet = L.flood(base, floor, 1, B.FULL);
  let changed = 0; for (let i = 0; i < base.kind.length; i++) if (base.kind[i] !== wet.kind[i] || base.water[i] !== wet.water[i]) changed++;
  assert.ok(changed <= wet.flood.cells.length); assert.equal(base.flood, undefined);
  // Its course: word, two seasons to wait, then rising, full and falling, two seasons each.
  const g = B.newGame(base, never, "warratyi"), home = g.y * L.W + g.x;
  const turn = (luck) => { const now = B.flooded(g, base); return B.camp(g, now, home, B.reach(g, now), luck).join(" "); };
  for (let k = 0; k < 16; k++) assert.doesNotMatch(turn(never), /running inland/);
  // Luck enough for a flood and not for a long dry: the flood is asked first.
  g.people = g.folk.length / 2;
  const word = turn(() => 0.02);
  assert.match(word, /Water is running inland/); assert.equal(g.flood[1], g.turns + 3); assert.equal(g.dry, null, "never both at once");
  assert.equal(g.did.flood, 1);
  const first = g.flood[1], stages = []; for (let t = first - 2; t < first + 8; t++) stages.push(B.floodAt(g, t));
  assert.deepEqual(stages, [0, 0, 1, 1, 2, 2, 3, 3, 0, 0]);
  const said = []; for (let k = 0; k < 10; k++) said.push(turn(() => 0.03));
  assert.match(said[1], /Water is spreading/); assert.match(said[3], /stands full/); assert.match(said[5], /is falling\. It will last two seasons more/);
  assert.match(said[6], /one season more/); assert.match(said[7], /has gone, and the pan is dry/);
  assert.ok(g.dry === null || g.dry[2] > first + 5, "no long dry until it is over");
  // And none begins in a long dry.
  const d = B.newGame(base, never, "warratyi"); d.turns = 40; d.dry = [d.x, d.y, 42, 47];
  B.camp(d, base, home, B.reach(d, base), () => 0); assert.equal(d.flood, null);
  // Food beside it: two more while it is full, one less as it falls.
  const c = wet.flood.cells[0];
  let shore = -1; for (const i of wet.flood.cells) for (const j of [i - 1, i + 1, i - L.W, i + L.W]) if (shore < 0 && !L.closed(wet, j) && ![0, 1, 2, 3].some((q) => B.hasWater(base, j % L.W, (j / L.W) | 0, q))) shore = j;
  const eat = (stage) => B.foodAt(L.flood(base, floor, 1, stage), shore % L.W, (shore / L.W) | 0, 0);
  assert.equal(eat(B.FULL).total, eat(B.RISING).total + 2); assert.equal(eat(B.FALLING).total, eat(B.RISING).total - 1);
  assert.ok(eat(B.FULL).list.some((e) => e[0] === "birds") && !eat(B.FALLING).list.some((e) => e[0] === "birds"));
  // What is known of it: walked, it is known at once; in song, that and no more; never seen, nothing.
  const k = B.newGame(base, never, "warratyi"), see = (i) => B.knownWater(k, B.flooded(k, base), shore % L.W, (shore / L.W) | 0, B.nextSeason(k));
  k.flood = [floor, k.turns - 1];
  k.known.fill(0); assert.equal(B.knowsPan(k, base, floor), 0); assert.notEqual(see(), "water");
  for (const i of wet.flood.cells) { k.known[i] = 16; k.walked[B.blockOf(i)] = k.turns; }
  k.known[shore] = 16; k.walked[B.blockOf(shore)] = k.turns;
  assert.equal(B.knowsPan(k, base, floor), 2); assert.equal(see(), "water"); assert.ok(B.byFlood(k, B.flooded(k, base), shore % L.W, (shore / L.W) | 0));
  for (const i of wet.flood.cells) { k.known[i] = 31; k.walked[B.blockOf(i)] = -1e6 + 1; }
  assert.equal(B.knowsPan(k, base, floor), 1); assert.notEqual(see(), "water");
  // The band is told two seasons before the water goes, and lasting water is within two seasons' walk.
  for (const p of [...floors.keys()].filter((i) => Math.hypot(i % L.W - L.xOf(138.83), ((i / L.W) | 0) - L.yOf(-30.63)) <= 52)) {
    const low = L.flood(base, p, 0.5, B.FALLING), e = { x: 0, y: 0 };
    let by = -1; for (const i of low.flood.cells) for (const j of [i - 1, i + 1, i - L.W, i + L.W]) if (by < 0 && !L.closed(low, j)) by = j;
    e.x = by % L.W; e.y = (by / L.W) | 0;
    assert.ok([...B.reach(e, low, 52).cost.keys()].some((i) => [0, 1, 2, 3].every((q) => B.hasWater(base, i % L.W, (i / L.W) | 0, q))), "a way out of the pan at " + L.lonOf(p % L.W) + " " + L.latOf((p / L.W) | 0));
  }
  // Deep time: a line, two people more, and no flood left standing.
  const e1 = B.newGame(base, never, "warratyi"); e1.flood = [floor, 2];
  const near = [...floors.keys()].some((p) => Math.hypot(p % L.W - e1.x, ((p / L.W) | 0) - e1.y) <= 26), told = B.generation(e1, base, () => 0.3).told.join(" ");
  assert.equal(/Flood water came to a pan/.test(told), near); assert.equal(near, true); assert.equal(e1.flood, null);
  // Saved and read again; bad values are dropped.
  const box = new Map(); globalThis.localStorage = { getItem: (q) => box.get(q) ?? null, setItem: (q, v) => box.set(q, v), removeItem: (q) => box.delete(q) };
  k.flood = [floor, 12]; B.save(k); assert.deepEqual(B.load().flood, [floor, 12]);
  const key = [...box.keys()][0], raw1 = JSON.parse(box.get(key));
  for (const bad of [undefined, [1], [-1, 4], "x"]) { const q = Object.assign({}, raw1, { flood: bad }); box.set(key, JSON.stringify(q)); assert.equal(B.load().flood, null); }
  delete globalThis.localStorage;
  const card = K.CARDS.find((q) => q.id === "flood");
  assert.ok(card.when({ did: { flood: 1 } }) && !card.when({ did: {} })); assert.match(card.text, /Nothing read for the game shows people of these years/); assert.match(card.src, /game’s own/);
  assert.ok(B.grave("The water by the camp is flood water, and it is falling. It will last")); assert.ok(B.grave("The water by the camp was flood water, and it has gone. The band")); assert.ok(!B.grave("The flood water to the north is falling. "));
  assert.ok(c >= 0);
});

test("going with the leavers: the one followed goes too, those who stay are kin at lasting water, knowledge goes with the people, and no one is counted dead", () => {
  const luck = () => 0.5, LOST = -1e6 + 1;
  const big = (from) => { const s = B.newGame(land, luck, from); while (s.folk.length < 72) s.folk.push(-4 * (1 + s.folk.length % 9), 200); const p = []; for (let k = 0; k < s.folk.length; k += 2) p.push([s.folk[k], s.folk[k + 1]]); s.folk = p.sort((a, b) => a[0] - b[0]).flat(); s.people = 36; s.well = 1; return s; };
  for (const key of ["warratyi", "madjedbebe", "devilslair", "mungo"]) for (const who of ["young", "old", "even"]) {
    const s = big(key), home = B.newHomes(s, land)[0]; if (!home) continue;
    const go = B.leavers(s, who, true), all = s.folk.slice(), me = s.me.slice(), old = s.y * L.W + s.x, p = B.parting(s, who, true);
    assert.equal(go.length, 12); assert.equal(new Set(go).size, 12); assert.ok(go.includes(Life.index(s) * 2)); assert.ok(!B.leavers(s, who).includes(Life.index(s) * 2));
    const before = s.walked.slice(), born = s.born, died = s.died, log = s.log.slice(), turn = s.turns, year = s.year;
    const told = B.leave(s, land, who, home.cell), stem = O.children(s, land)[0];
    // The people: every one is on one side, the one followed with the player, none dead, no time gone.
    assert.equal(s.people, 12); assert.equal(s.folk.length, 24); assert.equal(s.young[2], 24);
    assert.deepEqual(s.folk, go.flatMap((k) => [all[k], all[k + 1]])); for (let k = 2; k < 24; k += 2) assert.ok(s.folk[k] >= s.folk[k - 2]);
    assert.deepEqual(s.me, me); assert.ok(Life.index(s) >= 0); assert.ok(s.life);
    assert.deepEqual([s.born, s.died, s.turns, s.year], [born, died, turn, year]); assert.deepEqual(s.log, log, "the record stays");
    // Where: the player at the new water, the others at water that lasts by the old camp, and kin.
    assert.equal(s.y * L.W + s.x, home.cell);
    assert.ok(stem.stem && O.isKin(s, stem) && stem.id === O.YOUNG); for (let q = 0; q < 4; q++) assert.ok(B.hasWater(land, stem.x, stem.y, q));
    assert.ok(Math.hypot(stem.x - old % L.W, stem.y - ((old / L.W) | 0)) < 45);
    assert.equal(B.lineage(s)[0].stem, true); assert.ok(!B.canSplit(s));
    // Knowledge: what no one who goes has walked is in song, less what they crossed on the way. The forecast says how much.
    const floor = Math.min(s.folk[0] + B.MIND, s.turns); let lost = 0;
    for (let b = 0; b < before.length; b++) if (before[b] > LOST && before[b] < floor) { lost++; assert.ok(s.walked[b] === LOST || s.walked[b] === s.turns); }
    assert.equal(p.lost, lost); assert.equal(p.go.length, 12); assert.equal(p.stay.length, 24);
    assert.match(told[0], /The one you follow goes with 11 others, .* 24 people stay, and they are kin\. The band you lead is 12 people now\.$/);
    assert.ok(!told.some((l) => /No one who stays/.test(l)));
    for (let q = 0; q < 4; q++) assert.equal(B.knownWater(s, land, s.x, s.y, q), "water", "they know the water they came to");
    // The round is begun again: the old camps feed the band that kept them.
    assert.deepEqual(B.round(s, land), [home.cell]);
    const r = B.generation(Object.assign({}, s, { folk: s.folk.slice(), walked: s.walked.slice(), known: s.known.slice() }), land, luck, { seasons: 4 }); assert.ok(r.told.length);
  }
  // The round after it counts only camps kept since.
  const s = big("warratyi"), old = s.y * L.W + s.x, home = B.newHomes(s, land)[0];
  s.turns += 4; for (let k = 0; k < 4; k++) s.log.push(old, 36, 1);
  B.leave(s, land, "even", home.cell); B.camp(s, land, home.cell, B.reach(s, land), luck);
  assert.ok(!B.round(s, land).includes(old)); assert.equal(B.census(s).died, s.died);
  // Deep time never chooses it, and parts the player's band as before.
  const many = big("warratyi"); for (let g = 0; g < 30; g++) B.generation(many, land, luck, undefined, true);
  assert.ok(many.young.length >= 4); assert.deepEqual(many.stems, []);
  // Their water goes: the words say which band it is.
  const c = s.young[0]; const none = Object.assign({}, land, { water: new Uint8Array(land.water.length) });
  assert.match(B.resettle(s, none).join(" "), /The water failed the band this one came from/); assert.equal(s.young[0], c);
  // Saved and read again. An older game has no such band, and bad values are dropped.
  const box = new Map(); globalThis.localStorage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v), removeItem: (k) => box.delete(k) };
  B.save(s); const back = B.load(); assert.deepEqual(back.stems, [0]); assert.deepEqual(back.me, s.me); assert.equal(back.did.left, 1); assert.deepEqual(back.young, s.young);
  const key = [...box.keys()][0], d = JSON.parse(box.get(key));
  for (const bad of [undefined, [1], [-1], [0, 0], "x"]) { box.set(key, JSON.stringify(Object.assign({}, d, { stems: bad }))); assert.deepEqual(B.load().stems, []); }
  delete globalThis.localStorage;
});

test("country and fire: burning opens it, neglect closes it, a great fire takes only closed country, and the years alone change it only from 6,000 years ago", () => {
  const never = () => 0.999, s = B.newGame(land, never, "mungo"), cell = s.y * L.W + s.x, key = B.blockOf(cell);
  const c = () => s.cover[key], dryTime = () => { while (!B.canBurn(s, land)) { s.season = (s.season + 1) % 4; s.turns += 1; } };
  assert.deepEqual(s.cover, {}); assert.equal(B.coverAt(s, land, cell), -1, "nothing is kept of country not camped in");
  const stay = (luck = never) => B.camp(s, land, cell, B.reach(s, land), luck).join(" ");
  // Burnt twice, a year or more apart, it opens. One burn does not do it, and nor do two far apart.
  s.log = [cell, 24, 1]; dryTime(); B.burn(s, land); assert.equal(c()[0], 1);
  s.turns += 30; dryTime(); B.burn(s, land); assert.equal(c()[0], 1, "too far apart");
  s.turns += 9; dryTime(); assert.match(B.burn(s, land).join(" "), /open now/); assert.equal(c()[0], 0); assert.equal(s.did.cover, 1);
  // Left alone: a step in ten years, and closed at three.
  s.burnt = {}; s.wear = []; const said = [];
  for (let k = 1; k <= 3; k++) { s.turns = c()[1] + 40; s.people = 24; said.push(stay()); assert.equal(c()[0], k); }
  assert.match(said[2], /Shrubs have closed over it/); assert.equal(B.shut(s, land, cell), 1); assert.equal(B.coverAt(s, land, cell), 3);
  // Less game in it by one.
  const eat = () => { const t = JSON.parse(JSON.stringify({ ...s, walked: [], known: [] })); Object.assign(t, { walked: s.walked.slice(), known: s.known.slice(), wear: [], meat: 0, burnt: {}, sign: null }); B.camp(t, land, cell, B.reach(t, land), never); return t.last.total; };
  const closed = eat(); c()[0] = 1; assert.equal(eat() - closed, 1); c()[0] = 3;
  // A great fire wants closed country and a long dry or the years after a flood, and the drier half of the year.
  const burns = (set) => { const t = B.newGame(land, never, "mungo"); t.cover = { [key]: [3, 100, -1, -1, 0] }; t.turns = 100; t.season = s.season; set(t); t.season = (seasonFor + 3) % 4; return B.camp(t, land, cell, B.reach(t, land), () => 0.2).join(" "); };
  let seasonFor = 0; while (!(s.season = seasonFor, s.burnt = {}, B.canBurn(s, land))) seasonFor++;
  const dry = (t) => { t.dry = [t.x, t.y, 90, 110]; }, pan = (t) => { t.flood = [cell, 93]; };
  assert.match(burns(dry), /A great fire has gone through the country around the camp/); assert.match(burns(pan), /A great fire/);
  assert.doesNotMatch(burns(() => {}), /great fire/); assert.doesNotMatch(burns((t) => { dry(t); t.cover[key][0] = 2; }), /great fire/);
  assert.doesNotMatch(burns((t) => { t.flood = [cell, 80]; }), /great fire/, "the flood was too long ago");
  const wetSeason = seasonFor; seasonFor = (seasonFor + 2) % 4; assert.doesNotMatch(burns(dry), /great fire/, "not in the wet"); seasonFor = wetSeason;
  assert.ok(B.grave("A great fire has gone through the country around the camp, where no one had burnt for many years."));
  // After it: no food for two seasons, then food, and open country. No one dies of it.
  const f = B.newGame(land, never, "mungo"); f.turns = 50; f.cover = { [key]: [0, 50, -1, 50, 0] };
  const ate = []; for (let k = 0; k < 3; k++) { assert.equal(B.burntOut(f, land, cell), k < 2); const t = B.camp(f, land, cell, B.reach(f, land), never).join(" "); ate.push(f.last.total); assert.equal(/nothing to eat here/.test(t), k < 2); assert.doesNotMatch(t, /person dies|people die/); }
  assert.deepEqual(ate.slice(0, 2), [0, 0]); assert.ok(ate[2] > 0);
  assert.ok(B.firedOpen(f, cell)); f.cover[key][2] = 60; assert.ok(!B.firedOpen(f, cell), "burnt by the band since");
  // Where the game allows no burning there is no cover, and no loss.
  const d = B.newGame(land, never, "warratyi"), there = d.y * L.W + d.x; assert.ok(land.rain[there] < 250);
  d.cover = { [B.blockOf(there)]: [3, 0, -1, 0, 0] }; assert.equal(B.coverAt(d, land, there), -1); assert.equal(B.shut(d, land, there), 0); assert.equal(B.burntOut(d, land, there, 1), false);
  // Years left to themselves: before 6,000 years ago it goes back to the usual, and after it the habit of burning decides.
  const w = T.worldAt(5900), late = wells(L.build(heights, w.sea, w));
  const run = (ld, year, burnt, n = 3) => { const g = B.newGame(ld, never, "mungo"), k = B.blockOf(g.y * L.W + g.x); g.year = year; g.turns = 60; g.cover = { [k]: [burnt === null ? 3 : 1, 60, burnt ? 55 : -1, -1, 0] };
    const told = []; for (let q = 0; q < n; q++) told.push(...B.generation(g, ld, never).told); return [B.coverAt(g, ld, g.y * L.W + g.x), g.people, told.join(" "), g]; };
  assert.equal(run(land, 40000, true)[0], 1); assert.equal(run(land, 40000, false)[0], 1); assert.equal(run(land, 40000, null, 1)[0], 1);
  const kept = run(late, 5900, true), left = run(late, 5900, false);
  assert.equal(kept[0], 0); assert.match(kept[2], /burning the country of the camp/); assert.equal(left[0], 3); assert.match(left[2], /No one has burnt the country of the camp/);
  const many = (b) => run(late, 5900, b, 12)[1]; assert.ok(many(true) - many(false) >= 3 && many(true) - many(false) <= 5, many(true) + " " + many(false));
  // Open country burnt on is still burnt country: the habit holds past the last step, and the years leave it open.
  const h = B.newGame(late, never, "mungo"), hk = B.blockOf(h.y * L.W + h.x), hc = h.y * L.W + h.x; h.year = 5900; h.log = [hc, 24, 1];
  for (const turn of [4, 16, 28]) { h.turns = turn; h.season = seasonFor; assert.ok(B.canBurn(h, late)); B.burn(h, late); }
  assert.deepEqual(h.cover[hk].slice(0, 3), [0, 28, 28]);
  h.turns = 34; h.log = Array.from({ length: 10 }, () => [hc, 24, 1]).flat(); B.generation(h, late, never);
  assert.equal(h.cover[hk][4], 1); assert.equal(h.cover[hk][0], 0, "kept open by a band that went on burning");
  // Saved and read again, and nothing else let in. A save from before this loads with none.
  const box = new Map(); globalThis.localStorage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v), removeItem: (k) => box.delete(k) };
  B.save(s); assert.deepEqual(B.load().cover, s.cover); const [name] = box.keys(), data = JSON.parse(box.get(name));
  for (const bad of [undefined, [1], [key, 4, 0, 0, 0, 0], [-1, 1, 0, 0, 0, 0], [key, 1, 0, 0, 0, 2], "x"]) { box.set(name, JSON.stringify({ ...data, cover: bad })); assert.deepEqual(B.load().cover, {}); }
  delete globalThis.localStorage;
  const card = K.catalogue().find((p) => p.id === "card/cover"); assert.ok(card && /game\u2019s own/.test(card.text) && /Mariani/.test(card.src));
});

test("children near the camp: by themselves by day, never far and never in the water, at the fire by dark, and no rule is changed", () => {
  // Who they are: children of the band from five to twelve, three at most, and never the one who is followed.
  const s = B.newGame(land, () => 0.5, "mungo"), of = (ages) => Object.assign(s, { turns: 100, folk: ages.flatMap((a) => [100 - a * 4, 400]), me: null });
  assert.deepEqual(Children.ages(of([60, 30, 12, 9, 7, 5, 4])), [5, 7, 9]); assert.deepEqual(Children.ages(of([60, 30, 13, 4])), []);
  of([60, 9, 8, 6]); s.me = [100 - 36, 400]; assert.deepEqual(Children.ages(s), [6, 8]); of([60, 9, 8]); s.me = [100 - 36, 400]; assert.deepEqual(Children.ages(s), [], "one alone stays by the fire");
  of([60, 9, 9, 7]); s.me = [100 - 36, 400]; assert.deepEqual(Children.ages(s), [7, 9], "one of two born in the same season is still there");
  assert.ok(Children.tall(5) >= 1 && Children.tall(12) < 1.55 && Children.tall(5) < Children.tall(12));
  // Their places at the fire are clear of the grown people's, by the sum js/walk.js uses for those.
  const adults = /const a = ([\d.]+) \+ p \* ([\d.]+) \+ rand\(\) \* ([\d.]+), d = ([\d.]+) \+ rand\(\) \* ([\d.]+), sit = /.exec(fs.readFileSync(new URL("js/walk.js", here), "utf8"));
  assert.ok(adults, "the sum for the grown people's places has changed: look at SEATS in js/children.js");
  const [a0, gap, loose, d0, deep] = adults.slice(1).map(Number);
  for (const [x, z] of Children.SEATS) for (let p = 0; p < 6; p++) for (let u = 0; u <= 20; u++) for (let v = 0; v <= 20; v++) {
    const a = a0 + p * gap + u / 20 * loose, d = d0 + v / 20 * deep;
    assert.ok(Math.hypot(Math.cos(a) * d - x, Math.sin(a) * d - z) >= 0.9, "a child's place is on a grown person's");
  }
  assert.equal(Children.SEATS.length, 3);
  // How they go about, over water on one side and not, for many camps and whole days.
  for (let seed = 1; seed <= 40; seed++) {
    let n = seed * 7919; const luck = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
    const side = seed % 4, clear = (x, z) => side === 0 || Math.hypot(x, z) < 6 || (side === 1 ? x < 9 : side === 2 ? z > -7 : Math.hypot(x - 22, z - 6) > 13);
    const band = Children.gather([5, 8, 11], luck, clear, 0.68), tracks = [[20, -5], [-18, 22], [200, 0]];
    assert.ok(band.kids.some((c) => Math.hypot(c.x, c.z) > 8), "out already when the walk begins");
    let time = 0.68, far = 0, moved = 0, stood = 0;
    for (let k = 0; k < 20 * 960; k++) {
      const was = band.kids.map((c) => [c.x, c.z]), before = time; time = (time + 0.05 / 480) % 1;
      Children.play(band, 0.05, time, tracks);
      band.kids.forEach((c, q) => {
        const d = Math.hypot(c.x, c.z), step = Math.hypot(c.x - was[q][0], c.z - was[q][1]);
        assert.ok(Number.isFinite(c.x + c.z) && d <= Children.FAR + 0.01, "never far: " + d); assert.ok(clear(c.x, c.z), "never in the water");
        if (time > 0.83 || time < 0.28) assert.ok(Math.hypot(c.x - c.home[0], c.z - c.home[1]) < 0.06 && c.pose === "sit", "at the fire in the dark");
        else assert.ok(step < 0.2 || before > 0.81, "no leap in the light: " + step);
        assert.ok(["stand", "step", "sit"].includes(c.pose)); if (time > 0.35 && time < 0.7) { far = Math.max(far, d); if (step) moved++; else stood++; }
      });
    }
    assert.ok(far > 12 && moved > 500 && stood > 500, seed + ": they go out, they move and they stop: " + [far, moved, stood]);
  }
  // On the walk: none on the ground as it is today, or away from the camp; and the rules know nothing of them.
  const read = (f) => fs.readFileSync(new URL(f, here), "utf8");
  assert.match(read("js/walk.js"), /spot\.children = spot\.bare \? \[\] : Children\.ages\(state\)/); assert.match(read("js/walk.js"), /CAMP_NOTES = new Set\(\[.*"children"/);
  for (const f of ["js/band.js", "js/life.js", "js/others.js"]) assert.doesNotMatch(read(f), /children\.js/);
  const note = GENERAL.find((q) => q.at === "children"); assert.ok(/one people, and our own time/.test(note.text) && /is not known/.test(note.text) && /game\u2019s own/.test(note.text) && /abstract/.test(note.src));
  assert.ok(K.catalogue().some((p) => p.id === "children" && p.hint));
});

let failed = 0;
for (const [name, run] of tests) {
  try { await run(); console.log("ok   " + name); }
  catch (e) {
    failed++;
    const where = /check\.mjs:(\d+)/.exec(e.stack || "");
    console.log("FAIL " + name + (where ? " (line " + where[1] + ")" : "") + "\n     " + e.message);
  }
}
console.log(failed ? failed + " failed" : "all " + tests.length + " pass");
process.exit(failed ? 1 : 0);
