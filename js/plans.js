// Plans: something to aim for, if the player wants it.
//
// None has to be made. A plan is one thing the band means to do by a certain
// season: to meet another band, to find out whose smoke it has seen, to take
// a gift that is owed, to walk country that only the eldest has walked, to
// camp by flood water, to come to a landmark. Each rests on a rule the game
// has already, and is offered only where the band could walk there in time.
// One is made at a time. A plan that fails, or is given up, costs nothing.
// A plan that is kept is counted. A plan can gain the band a tie in two
// ways. A meeting that was agreed holds even in a season with little to eat,
// when bands that met by chance would not stay together long enough to make a
// tie or renew one. And the plan's band is met though another stands nearer,
// where a season by itself brings only the nearest.
//
// `state.plan` is { kind, to, by, at }: what it is, what it is about, the
// last turn that counts and the turn it was made. `to` is another band's
// number, a square of country, a pan's cell, or a landmark's key.
// `state.planned` is how many plans have been made, and how many kept.
//
// The plans, their times and those two gains are the game's own. What is read
// of people agreeing on a time to meet is from recent times: SOURCES.md, "Plans".

import { W, H, CELL_KM, GRAIN, SEASONS, inFlood, xOf, yOf } from "./land.js";
import { LANDMARKS, siteAt } from "./sites.js";
import { bands, knownOthers, isKin, hasMet, owes, NEAR } from "./others.js";
import { REACH, BLOCK, reach, hasWater, few, compass, parched, blockOf, floodAt, knowsPan } from "./band.js";

export const KINDS = ["meet", "find", "gift", "country", "flood", "place"];
const FAR = 3, SPARE = 2;          // at most three seasons' walk off, and two seasons to spare
const PAN = 6 * GRAIN;             // how near a pan's middle its water may be camped by, for reckoning the walk

const across = () => Math.ceil(W / BLOCK);
const apart = (state, p) => Math.hypot(p.x - state.x, p.y - state.y);

// Where a plan leads, as { x, y, o (the band) or site }, or null if it is no longer there.
export function aim(state, land, plan) {
  if (plan.kind === "country") return { x: (plan.to % across()) * BLOCK + BLOCK / 2, y: Math.floor(plan.to / across()) * BLOCK + BLOCK / 2 };
  if (plan.kind === "flood") return state.flood && state.flood[0] === plan.to ? { x: plan.to % W, y: (plan.to / W) | 0 } : null;
  if (plan.kind === "place") { const site = LANDMARKS.find((s) => s.key === plan.to); return site ? { x: xOf(site.lon), y: yOf(site.lat), site } : null; }
  const o = bands(state, land).find((b) => b.id === plan.to);
  return o ? { x: o.x, y: o.y, o } : null;
}

// Is the band, at its camp, where the plan meant it to be?
function there(state, land, plan, to) {
  if (plan.kind === "country") return state.walked[plan.to] > plan.at;
  if (plan.kind === "place") return siteAt(state.x, state.y) === to.site;
  if (plan.kind === "flood") {
    for (let dy = -GRAIN; dy <= GRAIN; dy++) for (let dx = -GRAIN; dx <= GRAIN; dx++) {
      const x = state.x + dx, y = state.y + dy;
      if (x >= 0 && y >= 0 && x < W && y < H && inFlood(land, y * W + x)) return true;
    }
    return false;
  }
  return apart(state, to) <= NEAR && (plan.kind !== "gift" || !owes(state, to.o));
}

const way = (state, p) => {
  const km = Math.round(apart(state, p) * CELL_KM / 10) * 10;
  return km < 40 ? "close by" : "about " + km + " kilometres to the " + compass(p.x - state.x, p.y - state.y);
};
const giftOf = (o) => (o.sea ? "red ochre" : "shell from the sea");
const carries = (state, o) => (o.sea ? !!state.ochre : state.shell >= 0);

// What the band means to do, to follow "to": "meet the band's kin at the water about 140 kilometres to the north".
export function deed(state, land, plan) {
  const to = aim(state, land, plan);
  if (!to) return "";
  const off = way(state, to), kin = to.o && isKin(state, to.o);
  const whom = !to.o ? "" : to.o.stem ? "the band this one came from" : to.o.left !== undefined ? "the band that came from this one" : kin ? "the band\u2019s kin" : "the other band";
  if (plan.kind === "meet") return "meet " + whom + " at the water " + off;
  if (plan.kind === "find") return (hasMet(state, to.o) ? "camp near the other band " : "find out whose smoke stands ") + off;
  if (plan.kind === "gift") return "take " + giftOf(to.o) + " to " + whom + " at the water " + off + ", who took the band in";
  if (plan.kind === "country") return "walk again the country " + off + (state.walked[plan.to] > -1e6 + 1 ? ", which only the eldest has walked" : ", which is kept only in song");
  if (plan.kind === "flood") return "camp by the flood water " + off;
  return "come to " + to.site.name + ", " + off;
}
// The same in front of the plan, where a folded panel may cut the rest short.
const inTime = (state, plan) => {
  const n = plan.by - state.turns, season = SEASONS[(state.season + n) % 4];
  return n <= 1 ? "in the coming " + season + " (the last season)" : "by the " + season + " (" + n + " seasons)";
};
// By when: "by the winter, 3 seasons from now".
export function byWhen(state, plan) {
  const n = plan.by - state.turns, season = SEASONS[(state.season + n) % 4];
  return n <= 1 ? "in the coming " + season + ", the last season for it" : "by the " + season + ", " + n + " seasons from now";
}
// The plan as it stands, in a line, or "" if there is none.
export function words(state, land) {
  const p = state.plan, what = p && !state.over ? deed(state, land, p) : "";
  if (!what) return "";
  const to = aim(state, land, p);
  return "The plan, " + inTime(state, p) + ": " + what + "." + (p.kind === "gift" && !carries(state, to.o) ? " The band has no " + giftOf(to.o) + " to give now." : "");
}

// What there is in it, for the page where a plan is made.
export const WHY = {
  meet: "Two bands that have agreed to meet stay together a while even when there is little to eat, and are kin after it.",
  find: "Camping near another band is how the two first meet.",
  gift: "Until it is given they will not take the band in again.",
  country: "When the eldest dies, country no one else has walked is kept only in song.",
  flood: "There are fish in it, and great numbers of birds while it stands full. It does not last.",
  place: "What is known of it goes in the field book."
};

// What the band could plan now: the same until the season turns. Each is
// { kind, to, by, need }, `need` being how many seasons the walk takes.
export function offers(state, land) {
  if (state.over) return [];
  const { cost } = reach(state, land, FAR * REACH), out = [];
  // Seasons to walk to within `r` cells of a place, or 0 if it is too far.
  const walk = (x, y, r, ok) => {
    let best = Infinity;
    for (let ny = Math.max(0, y - r); ny <= Math.min(H - 1, y + r); ny++) for (let nx = Math.max(0, x - r); nx <= Math.min(W - 1, x + r); nx++) {
      const c = cost.get(ny * W + nx);
      if (c !== undefined && c < best && (!ok || ok(nx, ny))) best = c;
    }
    return best === Infinity ? 0 : Math.max(1, Math.ceil(best / REACH));
  };
  const add = (kind, to, need, last = Infinity) => {
    const by = Math.min(state.turns + need + SPARE, last);
    if (need && state.turns + need <= by) out.push({ kind, to, by, need });
  };
  // Other bands, but not those the camp is beside already, nor any whose water the long dry has.
  const known = knownOthers(state, land).filter((k) => k.far > NEAR).map((k) => Object.assign(k, { need: walk(k.o.x, k.o.y, 1) }))
    .filter((k) => k.need && !parched(state, k.o.x, k.o.y, state.turns + k.need));
  const owed = known.filter((k) => k.owed && carries(state, k.o)), met = known.filter((k) => k.met && !owed.includes(k));
  for (const k of owed.slice(0, 1)) add("gift", k.o.id, k.need);
  // The kin it is longest since the band met, and the nearest band it has met.
  const oldest = met.filter((k) => k.kin).sort((a, b) => a.last - b.last)[0], near = met.find((k) => k !== oldest);
  for (const k of [oldest, near]) if (k) add("meet", k.o.id, k.need);
  for (const k of known.filter((k) => !k.met).slice(0, 2)) add("find", k.o.id, k.need);
  // Country that rests on the eldest alone: the square of it nearest its middle.
  const thin = few(state)[0];
  if (thin && thin.n === 1) {
    let b = -1, least = Infinity;
    for (let k = 0; k < state.walked.length; k++) {
      if (state.walked[k] !== thin.stamp) continue;
      const d = Math.hypot((k % across()) * BLOCK + BLOCK / 2 - thin.x, Math.floor(k / across()) * BLOCK + BLOCK / 2 - thin.y);
      if (d < least) { least = d; b = k; }
    }
    if (b >= 0) add("country", b, walk((b % across()) * BLOCK + BLOCK / 2, Math.floor(b / across()) * BLOCK + BLOCK / 2, BLOCK / 2, (x, y) => blockOf(y * W + x) === b));
  }
  // Flood water on a pan someone living has walked, while it lasts.
  if (state.flood && knowsPan(state, land, state.flood[0]) === 2) {
    let first = state.turns + 1, last = -1;
    while (first < state.flood[1]) first++;
    for (let t = first; floodAt(state, t); t++) last = t;
    const x = state.flood[0] % W, y = (state.flood[0] / W) | 0;
    if (last > 0) { const need = walk(x, y, PAN); if (need) add("flood", state.flood[0], Math.max(need, first - state.turns), last); }
  }
  // The nearest landmark that is not in the field book yet, and where the band has not camped.
  // It is offered only if there is water to camp by in every season: at Uluṟu the game's land has none.
  const been = new Set([...state.log.filter((v, k) => k % 3 === 0), ...Object.keys(state.old || {}).map(Number)].map((i) => siteAt(i % W, (i / W) | 0)));
  const site = LANDMARKS.filter((s) => !been.has(s) && !(state.book && state.book[s.key + "/fire"])).map((s) => ({ s, x: xOf(s.lon), y: yOf(s.lat) }))
    .sort((a, b) => apart(state, a) - apart(state, b))[0];
  if (site && siteAt(state.x, state.y) !== site.s) add("place", site.s.key, walk(site.x, site.y, Math.ceil(site.s.km / CELL_KM) + 1, (x, y) => siteAt(x, y) === site.s && [0, 1, 2, 3].every((s) => hasWater(land, x, y, s))));
  return out;
}

export function make(state, offer) {
  state.plan = { kind: offer.kind, to: offer.to, by: offer.by, at: state.turns };
  const n = state.planned || (state.planned = [0, 0]);
  n[0] += 1;
  if (offer.kind === "meet") state.did.plan = 1;
}

// The band gives up its plan, or the years take it. Nothing is lost by it.
export function drop(state) { const had = !!state.plan; state.plan = null; return had; }

// After a season, when the band has made camp and met whom it met: is the
// plan kept, or out of time? Returns the words for it.
export function check(state, land) {
  const p = state.plan;
  if (!p) return [];
  const to = aim(state, land, p);
  if (!to) {
    state.plan = null;
    return ["The plan cannot be kept. " + (p.kind === "flood" ? "The flood water has gone." : "The other band no longer keeps to that water.") + " Nothing is lost by it."];
  }
  if (there(state, land, p, to)) {
    // The season's own meeting (js/others.js) is with the nearest band. The plan's may stand a little farther off.
    const second = !!to.o && bands(state, land).some((b) => b.id !== p.to && apart(state, b) < apart(state, to));
    const told = [], n = state.planned || (state.planned = [1, 0]);
    state.plan = null; n[1] += 1;
    if (p.kind === "country") told.push("The plan is kept: the band has walked again the country it meant to, and more than the eldest know it now.");
    else if (p.kind === "flood") told.push("The plan is kept: the band is camped by the flood water.");
    else if (p.kind === "place") told.push("The plan is kept: the band has come to " + to.site.name + ".");
    else if (p.kind === "gift") told.push("The plan is kept: the gift that was owed has been given.");
    else if (p.kind === "find") { state.kin[p.to][3] = 1; state.did.met = 1;
      told.push(second ? "The plan is kept: the smoke the band set out for is a second band\u2019s, near here too, and the two have met." : "The plan is kept: the band has found whose smoke it was."); }
    else {
      const t = state.kin[p.to], kin = isKin(state, to.o), poor = !state.last || !state.last.good || state.last.total < 4;
      t[1] = state.turns;
      if (!poor) state.did.kin = 1;      // what it tells is of seasons with enough
      if (!kin && state.last) state.last.kin = 1;
      told.push((second ? "The plan is kept: the band that was to be met keeps near here too, and the two have met in time." : "The plan is kept: the two bands have met in the time they agreed.") + (poor ? " There is little to share, but they had meant to meet, and they stay together a while." : "")
        + (kin ? poor ? " The tie between them is made new." : "" : " A marriage is made between them, and they are kin now."));
    }
    return told;
  }
  if (state.turns >= p.by) {
    const what = deed(state, land, p);
    state.plan = null;
    return ["The time for the plan has gone by. The band had meant to " + what + ". Nothing is lost by it."];
  }
  return state.turns === p.by - 1 ? ["One season is left for the plan: to " + deed(state, land, p) + "."] : [];
}

// A plan read back from a save, or null if it makes no sense.
export function read(p, whole) {
  if (!p || typeof p !== "object" || !KINDS.includes(p.kind) || !whole(p.by, 0, 2e7) || !whole(p.at, 0, 2e7) || p.by <= p.at) return null;
  if (p.kind === "place" ? !LANDMARKS.some((s) => s.key === p.to) : !whole(p.to, 0, p.kind === "country" ? across() * Math.ceil(H / BLOCK) - 1 : W * H - 1)) return null;
  return { kind: p.kind, to: p.to, by: p.by, at: p.at };
}
