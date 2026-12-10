// The band and the rules of a season.
//
// A turn is a season. The band chooses where to camp for the coming season
// and walks there. If there is water at the camp, it is a good season. If
// not, it is a hard one. What the band has seen of a place in a season, it
// knows about that season from then on. That knowledge is the game.

import { W, H, LAKE, SEASONS, CELL_KM, xOf, yOf } from "./land.js";

export const SEEN = 16;          // in `known`: bits 0 to 3 are the seasons
const REACH = 13;                // how far a band walks in a season, in cells
const SIGHT = 4;                 // how far it sees from the path, in cells
const HOME = 9;                  // how much country it knows at the start
const KEY = "sahul.save.1";
export const BEGINS = 45000;          // years ago: see SOURCES.md

const START = { lon: 143.1, lat: -33.72 };   // Lake Mungo

export function newGame(land) {
  // Camp on dry ground on the east shore of the lake.
  let x = xOf(START.lon), y = yOf(START.lat);
  for (let n = 0; n < 12 && land.kind[y * W + x] === LAKE; n++) x++;
  const state = { x, y, people: 24, year: BEGINS, season: 0, turns: 0, over: false,
    known: new Uint8Array(W * H), log: [y * W + x, 24, 1] };
  // The band knows its own country: every season of the ground around the lake.
  for (let season = 0; season < 4; season++) { state.season = season; look(state, land, x, y, HOME); }
  state.season = 0;
  return state;
}

// Mark what the band can see from a cell, in the season it is now.
export function look(state, land, cx, cy, r) {
  const bit = (1 << state.season) | SEEN;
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
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    const i = ny * W + nx;
    if (land.ocean[i]) continue;
    if (!(state.known[i] & (1 << season))) { unknown = true; continue; }
    if (land.water[i] & (1 << season)) return "water";
  }
  return unknown ? "unknown" : "dry";
}

export function hasWater(land, x, y, season) {
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    if (land.water[ny * W + nx] & (1 << season)) return true;
  }
  return false;
}

// Everywhere the band could walk to in a season: cost and the way back.
export function reach(state, land) {
  const cost = new Map(), from = new Map();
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
      if (land.ocean[j] || land.kind[j] === LAKE) continue;
      const climb = Math.abs(land.heights[j] - land.heights[i]);
      let step = (dx && dy ? 1.414 : 1) * (1 + climb / 300);
      if (land.rain[j] > 1500) step *= 1.5;       // thick forest is slow going
      const total = c + step;
      if (total > REACH) continue;
      if (!cost.has(j)) open.push(j);
      if (!cost.has(j) || total < cost.get(j)) { cost.set(j, total); from.set(j, i); }
    }
  }
  return { cost, from };
}

export function pathTo(found, target) {
  const path = [];
  for (let i = target; i !== undefined; i = found.from.get(i)) path.push(i);
  return path.reverse();
}

export const nextSeason = (state) => (state.season + 1) % 4;

// Spend the coming season at a cell. Returns the words for what happened.
export function camp(state, land, target, found, random = Math.random) {
  if (state.over) return [];
  const told = [];
  const path = pathTo(found, target);
  state.season = nextSeason(state);
  if (state.season === 0) state.year -= 1;
  state.turns += 1;
  for (const i of path) look(state, land, i % W, (i / W) | 0, SIGHT);
  const moved = path.length > 1;
  state.x = target % W; state.y = (target / W) | 0;
  look(state, land, state.x, state.y, SIGHT + 2);
  const season = SEASONS[state.season];
  const km = Math.round((found.cost.get(target) || 0) * CELL_KM / 10) * 10;
  if (moved) told.push("The band walks about " + km + " kilometres and makes camp for the " + season + ".");
  else told.push("The band stays where it is for the " + season + ".");
  const good = hasWater(land, state.x, state.y, state.season);
  if (good) {
    told.push("There is water here. It is a good season.");
    if (state.people < 40 && random() < 0.35) { state.people += 1; told.push("A child is born."); }
  } else {
    const lost = Math.max(1, Math.round(state.people * 0.15));
    state.people -= lost;
    told.push("There is no water here in the " + season + ". The band digs for it and goes thirsty.");
    told.push(lost === 1 ? "One person dies." : lost + " people die.");
    if (state.people <= 6) {
      state.over = true;
      told.push("Too few are left to keep a camp. They walk to their kin in the next country, and take with them what they know of this one.");
    }
  }
  // The record: where the band lived this season, how many it was, and how the season went.
  state.log.push(target, state.people, good ? 1 : 0);
  if (state.log.length > 9000) state.log.splice(0, 3000);
  return told;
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
  for (let k = 0; k < n; k++) {
    const i = state.log[k * 3], turn = first + k;
    let s = out.get(i);
    if (!s) out.set(i, s = { seasons: 0, first: turn });
    s.seasons += 1; s.last = turn; s.people = state.log[k * 3 + 1];
  }
  return out;
}

// The band's tracks: each walk from one camp to the next, once, as a pair of
// cells. Only the two ends are on record, so a track is a straight line.
export function tracks(state) {
  const seen = new Set(), out = [];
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
  let born = 0, died = 0, good = 0, dry = 0;
  for (let k = 0; k < n; k++) {
    const p = state.log[k * 3 + 1];
    if (k) { if (p > people[k - 1]) born += p - people[k - 1]; else died += people[k - 1] - p; }
    if (k) { if (state.log[k * 3 + 2]) good += 1; else dry += 1; }
    people.push(p);
  }
  return { seasons: Math.max(0, n - 1), people, now: state.people, most: Math.max(state.people, ...people),
    least: Math.min(state.people, ...people), born, died, good, dry };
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
  const { x, y, people, year, season, turns, over } = state;
  try { localStorage.setItem(KEY, JSON.stringify({ x, y, people, year, season, turns, over, runs, start: BEGINS, log: state.log })); }
  catch (e) { /* no room, or no storage: the game goes on unsaved */ }
}

export function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (!d || !Array.isArray(d.runs)) return null;
    const known = new Uint8Array(W * H);
    let i = 0;
    for (let n = 0; n < d.runs.length; n += 2) { known.fill(d.runs[n] & 31, i, i + d.runs[n + 1]); i += d.runs[n + 1]; }
    if (i !== known.length) return null;
    const whole = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
    d.year = moved(d.year, d.start);
    if (!whole(d.x, 0, W - 1) || !whole(d.y, 0, H - 1) || !whole(d.people, 0, 99)
      || !whole(d.year, 0, BEGINS) || !whole(d.season, 0, 3)) return null;
    return { x: d.x, y: d.y, people: d.people, year: d.year, season: d.season,
      turns: whole(d.turns, 0, 1e7) ? d.turns : 0, over: d.over === true, known,
      log: Array.isArray(d.log) && d.log.length % 3 === 0 && d.log.length <= 9000
        && d.log.every((v, k) => whole(v, 0, k % 3 === 0 ? W * H - 1 : k % 3 === 1 ? 99 : 1)) ? d.log : [] };
  } catch (e) { return null; }
}

// A game saved when the game began at another date keeps its seasons played.
export function moved(year, start) {
  return year + BEGINS - (Number.isInteger(start) ? start : 42000);
}

export function forget() {
  try { localStorage.removeItem(KEY); } catch (e) { /* nothing to forget */ }
}
