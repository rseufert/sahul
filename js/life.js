// One life. The game is told at three scales, the season, the generation
// and the thousand years, and this is a fourth: one person of the band,
// followed from childhood to old age. They are given no name, no words and
// no thoughts. All that is kept is how old they are, where the band walked
// while they lived, and what the band did in those years.
//
// It is gentler than the rest of the game. The one who is followed is never
// taken by thirst or a lean season, and always lives to be old. When they
// die the player chooses a child of the band to follow next.
//
// The device, its ages and its numbers are the game's own.

import { W, CELL_KM, GRAIN } from "./land.js";

export const KEEPS = 40;        // seasons: country is kept from a person's tenth year, as in band.js
const SAID = { keeps: 1, hunts: 2, grown: 4, old: 8, eldest: 16, far: 32, farther: 64, alone: 128 };
// What a life did most, as flags, in the order they are said.
const DID = [
  [1, "walked far", (l) => l.km >= 900 || l.far >= 32 * GRAIN],
  [128, "walked country back out of song", (l) => l.sung >= 1],
  [64, "came through a long dry", (l) => l.dries >= 1],
  [2, "hunted", (l) => l.meat >= 6],
  [4, "read tracks", (l) => l.tracks >= 4],
  [8, "burnt country", (l) => l.burns >= 3],
  [16, "kept the ties with other bands", (l) => l.kin >= 3],
  [32, "looked closely at the country", (l) => l.seen >= 30]
];
const fresh = (state, from) => ({ from, at: state.y * W + state.x, seasons: 0, led: 0, km: 0, far: 0, meat: 0, tracks: 0, seen: 0, burns: 0, kin: 0, dries: 0, sung: 0, said: 0 });

// Which of the band is followed: the place of the pair in `folk`, or -1.
export function index(state) {
  const me = state.me;
  if (!me) return -1;
  for (let k = 0; k < state.folk.length; k += 2) if (state.folk[k] === me[0] && state.folk[k + 1] === me[1]) return k / 2;
  return -1;
}
export const age = (state) => (state.me ? Math.floor((state.turns - state.me[0]) / 4) : -1);
export const waiting = (state) => !state.over && !state.me && state.folk.length > 0;
// Does the one who is followed keep the country the band walked at `stamp`?
export const keeps = (state, stamp) => !!state.me && state.me[0] + KEEPS <= stamp;

export function stage(state) {
  const a = age(state);
  if (a < 0) return "";
  if (index(state) === 0 && a >= 40) return "the eldest of the band";
  return a < 12 ? "a child" : a < 16 ? "nearly grown" : a < 45 ? "grown" : "one of the old";
}

// Follow the person at place `k` in `folk`.
export function follow(state, k) {
  if (k < 0 || k * 2 >= state.folk.length) return false;
  state.me = [state.folk[k * 2], state.folk[k * 2 + 1]];
  state.life = fresh(state, state.turns);
  const a = age(state);
  // What their age has already brought is not told again.
  state.life.said = (a >= 10 ? SAID.keeps : 0) | (a >= 12 ? SAID.hunts : 0) | (a >= 16 ? SAID.grown : 0) | (a >= 45 ? SAID.old : 0);
  return true;
}

// At the start the player follows the child of ten: old enough to keep country from the first season.
export function start(state) {
  let best = 0, gap = 1e9;
  for (let k = 0; k < state.folk.length; k += 2) {
    const d = Math.abs((state.turns - state.folk[k]) / 4 - 10);
    if (d < gap) { gap = d; best = k / 2; }
  }
  state.lives = [];
  follow(state, best);
}

// Whom to follow next: up to three of the young, eldest first. A child too
// young to keep country has the longest life ahead; one nearly grown
// already keeps the last years' walking.
export function heirs(state) {
  const all = [];
  for (let k = 0; k < state.folk.length; k += 2) all.push({ k: k / 2, age: Math.floor((state.turns - state.folk[k]) / 4) });
  let young = all.filter((p) => p.age >= 5 && p.age <= 17);
  if (!young.length) young = all.slice(-3);
  const pick = young.length <= 3 ? young : [young[0], young[young.length >> 1], young[young.length - 1]];
  return pick.map((p) => ({ k: p.k, age: p.age,
    words: p.age < 10 ? "A child of about " + p.age + ". Too young yet to keep the country the band walks, and with the longest life ahead."
      : p.age < 18 ? "One of about " + p.age + ", who keeps the country the band has walked in the last " + (p.age - 10 === 1 ? "year" : Math.max(1, p.age - 10) + " years") + "."
        : "One of about " + p.age + "." }));
}

// A weight for hardship: the one who is followed is passed over.
export const spared = (state, k) => !!state.me && state.folk[k] === state.me[0] && state.folk[k + 1] === state.me[1];

// Add to the tally of the life being followed.
export function tally(state, what, n = 1) {
  if (state.me && state.life && what in state.life) state.life[what] += n;
}

const flags = (life) => DID.reduce((m, d) => m | (d[2](life) ? d[0] : 0), 0);
export const didWords = (mask) => DID.filter((d) => mask & d[0]).map((d) => d[1]);
const list = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);

// The life being followed, in words.
export function words(state) {
  if (!state.me) return "";
  const a = age(state), l = state.life, did = didWords(flags(l)).slice(0, 3);
  const followed = Math.floor(l.seasons / 4), led = l.led;
  return "The one you follow is about " + a + ", " + stage(state) + "."
    + (l.seasons ? " You have followed them for " + (followed < 1 ? (led === 1 ? "one season" : led + " seasons") : followed === 1 ? "a year" : followed + " years")
      + ", and in that time the band has walked about " + (Math.round(l.km / 10) * 10).toLocaleString("en") + " kilometres"
      + (l.far >= 4 * GRAIN ? ", as far as " + Math.round(l.far * CELL_KM / 10) * 10 + " kilometres from where you began" : "") + "." : "")
    + (did.length ? " In these years the band has " + list(did) + "." : "")
    + (a < 10 ? " They are too young yet to keep the country the band walks: that begins at about ten." : "");
}

// A season lived. Returns what there is to say of it.
export function season(state, info) {
  const told = [];
  if (!state.me || !state.life) return told;
  const l = state.life, a = age(state), x = state.x, y = state.y;
  l.seasons += 1; l.led += 1; l.km += info.km || 0;
  l.far = Math.max(l.far, Math.hypot(x - l.at % W, y - ((l.at / W) | 0)));
  if (info.sung) l.sung += 1;
  if (info.kin) l.kin += 1;
  if (info.dry) l.dries += 1;
  const say = (bit, text) => { if (!(l.said & bit)) { l.said |= bit; told.push(text); } };
  if (a >= 10) say(SAID.keeps, "The one you follow is about ten now, and keeps the country the band walks from here on.");
  if (a >= 12) say(SAID.hunts, "The one you follow is about twelve, and throws a spear as far as the grown.");
  if (a >= 16) say(SAID.grown, "The one you follow is grown.");
  if (a >= 45) say(SAID.old, "The one you follow is one of the old of the band now. What they have walked, the young keep only if they walk it too.");
  if (index(state) === 0 && a >= 40) say(SAID.eldest, "The one you follow is the eldest of the band now.");
  if (l.far >= 11 * GRAIN) say(SAID.far, "The band is farther from where you began to follow this life than it has yet been: about " + Math.round(l.far * CELL_KM / 10) * 10 + " kilometres.");
  if (l.far >= 32 * GRAIN) say(SAID.farther, "The one you follow has now walked country some 300 kilometres from where you began.");
  return told;
}

// The followed life has ended. Keep it, and say so. `deep` is true when it
// ended in years the band was not led through season by season.
export function close(state, deep) {
  const me = state.me, l = state.life;
  if (!me || !l) return "";
  const lived = Math.max(0, Math.round((Math.min(me[1], state.turns) - me[0]) / 4));
  const yearBorn = Math.round(state.year + (state.turns - me[0]) / 4), mask = flags(l);
  const lives = state.lives || (state.lives = []), last = lives[lives.length - 1];
  // [year born, age, where it was followed from, kilometres, how far, what it did, seasons led, how many lives]
  if (deep && last && last[6] === 0 && l.led === 0 && !mask) { last[7] += 1; last[1] = Math.round((last[1] * (last[7] - 1) + lived) / last[7]); }
  else lives.push([yearBorn, lived, l.at, Math.round(l.km), Math.round(l.far * CELL_KM), mask, l.led, 1]);
  if (lives.length > 80) lives.splice(0, lives.length - 80);
  state.me = null; state.life = null;
  const did = didWords(mask).slice(0, 3);
  return "The one you followed has died, aged about " + lived + "." + (did.length ? " In their years the band " + list(did) + "." : "");
}

// Years in which the band was left to itself: the life goes on through
// them, or ends in them and passes to a child.
export function generation(state, told) {
  if (!state.me) { if (state.folk.length) { follow(state, youngest(state)); } return; }
  if (index(state) >= 0) { state.life.seasons += 100; return; }
  const line = close(state, true);
  if (!state.folk.length) return;
  follow(state, youngest(state));
  told.push(line + " You follow a child of about " + age(state) + " now.");
}
function youngest(state) {
  let best = state.folk.length / 2 - 1;
  for (let k = state.folk.length - 2; k >= 0; k -= 2) {
    const a = (state.turns - state.folk[k]) / 4;
    if (a >= 6 && a <= 12) { best = k / 2; break; }
  }
  return best;
}

// The lives that came before, newest first, for the page.
export function line(state) {
  return (state.lives || []).map((v) => ({ born: v[0], age: v[1], at: v[2], km: v[3], far: v[4], did: didWords(v[5]), led: v[6], count: v[7] })).reverse();
}

// Reading a saved game.
export function load(state, d, whole, cellOk) {
  state.me = null; state.life = null; state.lives = [];
  const turn = (v) => whole(v, -1e6, 2e7);
  if (Array.isArray(d.lives) && d.lives.length <= 80) {
    for (const v of d.lives) {
      if (Array.isArray(v) && v.length === 8 && whole(v[0], 0, 1e5) && whole(v[1], 0, 120) && cellOk(v[2]) && whole(v[3], 0, 1e7) && whole(v[4], 0, 1e5)
        && whole(v[5], 0, 255) && whole(v[6], 0, 1e7) && whole(v[7], 1, 1e5)) state.lives.push(v);
    }
  }
  const l = d.life;
  if (Array.isArray(d.me) && d.me.length === 2 && turn(d.me[0]) && turn(d.me[1]) && l && typeof l === "object") {
    state.me = [d.me[0], d.me[1]];
    if (index(state) < 0) state.me = null;
    else {
      const made = fresh(state, state.turns);
      for (const k of Object.keys(made)) if (k === "at" ? cellOk(l[k]) : k === "far" ? typeof l[k] === "number" && l[k] >= 0 && l[k] < 1e4 : k === "from" ? turn(l[k]) : whole(l[k], 0, 1e7)) made[k] = l[k];
      state.life = made;
    }
  }
  // A game saved before lives were followed, or one whose life was lost: a child of about ten.
  if (!state.me && state.folk.length) {
    const lives = state.lives;
    start(state); state.lives = lives;
  }
}
