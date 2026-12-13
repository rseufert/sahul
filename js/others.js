// Other bands.
//
// The land is not empty. The game puts other bands at lasting water, at
// most one to each square of about 150 kilometres, and gives them no names:
// no one knows who camped where in this season, and the nations of today
// cannot be read back 48,000 years. A band of the game keeps to its water
// all year, which no real band did. All of this is the game's own. What it
// leans on, from records of recent times, is in SOURCES.md: that bands met
// when there was enough to eat, that groups intermarried, that people in
// drought relied on their ties with other groups, and that shell and ochre
// passed from group to group over hundreds of kilometres.

import { W, H, closed, CELL_KM, GRAIN } from "./land.js";

export const GRID = 16 * GRAIN;            // one band at most to each square of this many cells
export const NEAR = 6 * GRAIN;      // bands camped within this many cells of each other meet
export const SMOKE = 14 * GRAIN;    // how far off another band's smoke is seen
export const HELP = 13 * GRAIN;     // how far off kin can be and still take the band in: a season's walk
export const TIE = 40;      // seasons a tie of kin lasts without a meeting: ten years

// Every other band: { id, x, y, sea }. `sea` is true for a band within
// reach of the coast, which has shell to give and wants ochre; a band
// inland has ochre and wants shell.
export function others(land) {
  if (land.others) return land.others;
  const out = [];
  for (let gy = 0; gy * GRID < H; gy++) for (let gx = 0; gx * GRID < W; gx++) {
    let best = -1, low = 2, n = 0;
    for (let y = gy * GRID; y < Math.min(H, (gy + 1) * GRID); y++) for (let x = gx * GRID; x < Math.min(W, (gx + 1) * GRID); x++) {
      const i = y * W + x;
      // Lakes, rivers and creeks that last: a rock hole or a lone waterhole keeps no band of its own.
      if (closed(land, i) || (land.water[i] & 15) !== 15 || (land.hole && land.hole[i])) continue;
      n++;
      const h = ((i * 2654435761) >>> 0) / 4294967296;
      if (h < low) { low = h; best = i; }
    }
    if (n >= 3 * GRAIN) out.push({ id: gy * 64 + gx, x: best % W, y: (best / W) | 0, sea: land.coastKm[best] < 140 });
  }
  return (land.others = out);
}

// The bands that came from this one (js/band.js, `split`), as bands like the
// others. `state.young` holds four numbers to a band: its cell, the turn it
// left, how many people it was then, and the turn its smoke went out or -1.
// Their numbers begin at YOUNG, clear of the others, and never change.
// `state.stems` lists which of them this band came from, and not they from it:
// the player went with those who left. `stem` marks such a band.
export const YOUNG = 10000;
export function children(state, land) {
  const out = [], y = state.young || [];
  for (let k = 0; k < y.length; k += 4) if (y[k + 3] < 0) out.push({ id: YOUNG + k / 4, x: y[k] % W, y: (y[k] / W) | 0, sea: land.coastKm[y[k]] < 140, left: y[k + 1], stem: (state.stems || []).includes(k / 4) });
  return out;
}
// Every other band there is: those the land is given, and those that came from this one.
export const bands = (state, land) => (state.young && state.young.length ? others(land).concat(children(state, land)) : others(land));
// Is anyone at home still living who was there when this band left? While
// one is, the two are kin, whether or not they meet. The game's own.
export const recalled = (state, o) => o.left !== undefined && state.folk.length > 0 && state.folk[0] <= o.left;

const far = (o, x, y) => Math.hypot(o.x - x, o.y - y);

// What is between the band and another: [first seen, last tied or -1, owed].
const tieOf = (state, o) => (state.kin && state.kin[o.id]) || null;
export const isKin = (state, o) => { const t = tieOf(state, o); return !!t && t[1] >= 0 && (state.turns - t[1] <= TIE || recalled(state, o)); };
export const hasMet = (state, o) => { const t = tieOf(state, o); return !!t && t[3] === 1; };
export const owes = (state, o) => { const t = tieOf(state, o); return !!t && t[2] === 1; };

// Smoke: every band within sight of the camp is known from now on.
export function notice(state, land) {
  if (!state.kin) state.kin = {};
  for (const o of bands(state, land)) if (!state.kin[o.id] && far(o, state.x, state.y) <= SMOKE) state.kin[o.id] = [state.turns, -1, 0, 0];
}

// The bands the band knows of, nearest first.
export function knownOthers(state, land) {
  return bands(state, land).filter((o) => tieOf(state, o)).map((o) => ({ o, kin: isKin(state, o), met: hasMet(state, o), owed: owes(state, o),
    last: tieOf(state, o)[1], far: far(o, state.x, state.y) })).sort((a, b) => a.far - b.far);
}

// The known band nearest a cell, if it is within meeting distance.
export function otherNear(state, land, x, y) {
  let best = null;
  for (const o of bands(state, land)) {
    if (!tieOf(state, o)) continue;
    const d = far(o, x, y);
    if (d <= NEAR && (!best || d < far(best, x, y))) best = o;
  }
  return best;
}

// Kin who would take the band in from a dry camp: the nearest within a
// season's walk who are not already owed.
export function refuge(state, land, x, y, ok) {
  let best = null;
  for (const o of bands(state, land)) {
    if (!isKin(state, o) || owes(state, o) || (ok && !ok(o))) continue;
    const d = far(o, x, y);
    if (d <= HELP && (!best || d < far(best, x, y))) best = o;
  }
  return best;
}

// The band is camped at (state.x, state.y). If another band is near, they
// meet. `enough` is whether there is enough to eat for both to stay a
// while, and `guest` whether the band has just been taken in by this band.
// Returns the words for what happened, and marks `state.last`.
export function meet(state, land, enough, guest) {
  const told = [];
  notice(state, land);
  if (!state.did) state.did = {};
  let o = null;
  for (const c of bands(state, land)) { const d = far(c, state.x, state.y); if (d <= NEAR && (!o || d < far(o, state.x, state.y))) o = c; }
  if (!o) return told;
  const t = state.kin[o.id], kinBefore = isKin(state, o);
  if (!t[3]) { t[3] = 1; told.push("Another band keeps to water near here. The two bands meet."); if (state.last) state.last.met = 1; state.did.met = 1; }
  if (guest) return told;
  // Things pass between them: shell goes inland and ochre goes to the sea.
  let gave = false;
  if (!o.sea && state.shell >= 0) {
    const km = Math.round(Math.hypot(state.shell % W - state.x, ((state.shell / W) | 0) - state.y) * CELL_KM / 10) * 10;
    told.push("The band gives them shell from the sea" + (km >= 40 ? ", now about " + km + " kilometres from the shore it came from." : "."));
    state.shell = -1; gave = true; state.did.shell = 1; if (state.last) state.last.gave = "shell";
  } else if (o.sea && state.ochre) {
    told.push("The band gives them red ochre from inland.");
    state.ochre = 0; gave = true; state.did.ochre = 1; if (state.last) state.last.gave = "ochre";
  }
  if (!o.sea && !state.ochre) {
    told.push("They give red ochre that has come to them from band to band.");
    state.ochre = 1; state.did.ochre = 1; if (state.last) state.last.got = "ochre";
  } else if (o.sea && state.shell < 0) {
    told.push("They give shell from the sea.");
    state.shell = o.y * W + o.x; state.did.shell = 1; if (state.last) state.last.got = "shell";
  }
  if (gave && t[2]) { t[2] = 0; told.push("What the band owed them is made good."); }
  if (enough) {
    if (!kinBefore) {
      told.push("There is enough here for both bands to stay a while. A marriage is made between them, and they are kin now.");
      if (state.last) state.last.kin = 1; state.did.kin = 1;
    }
    t[1] = state.turns;
  }
  return told;
}

// A gathering. In a season of plenty the band's kin within a season's walk
// come in to share it, and every tie between them is made new. Not more
// than once in two years. The rule is the game's own.
export function gather(state, land, plenty) {
  if (!plenty || (Number.isInteger(state.gathered) && state.turns - state.gathered < 8)) return [];
  const come = bands(state, land).filter((o) => isKin(state, o) && far(o, state.x, state.y) <= HELP && far(o, state.x, state.y) > NEAR);
  if (!come.length) return [];
  for (const o of come) state.kin[o.id][1] = state.turns;
  state.gathered = state.turns;
  if (!state.did) state.did = {};
  state.did.gathered = 1;
  if (state.last) state.last.gathered = come.length;
  return ["There is plenty here, and " + (come.length === 1 ? "the band\u2019s kin from a neighbouring water come" : "kin from " + come.length + " neighbouring waters come")
    + " in to share it. The ties between them are made new."];
}

// A tie that is wearing thin: two years before it lapses, the band is told.
export function thinning(state, land) {
  const told = [];
  for (const o of bands(state, land)) {
    const t = tieOf(state, o);
    if (!t || t[1] < 0 || recalled(state, o) || state.turns - t[1] !== TIE - 8) continue;
    const km = Math.round(far(o, state.x, state.y) * CELL_KM / 10) * 10;
    told.push("It is " + Math.round((TIE - 8) / 4) + " years since the band met its kin at the water about " + km
      + " kilometres off. In two years more the tie will be forgotten, unless the bands meet again.");
  }
  return told;
}
