// The children near the camp, on foot. By day two or three go about by
// themselves: they stop at tracks, look close at the ground, and run on. They
// do not follow the walker, they teach nothing and nothing is asked of them,
// and they come back to the fire at dusk. They change no rule of the game.
// This file moves them and draws nothing: js/walk.js does that. Distances are
// in metres from the fire, at 0, 0. What is read of them is in SOURCES.md,
// "Children near the camp". How these ones move is the game's own.

export const FAR = 45;           // no farther from the fire than this
const NEAR = 10, FROM = 5, TO = 12;
// Their places at the fire: the gaps between the grown people that js/walk.js
// sets round it, so that no two figures are drawn one through the other.
export const SEATS = [3.125, 4.075, 5.025].map((a) => [Math.cos(a) * 2.9, Math.sin(a) * 2.9]);
const WALK = 1.1, RUN = 3.2;

// The ages of the children of the band who go about like this, youngest
// first and three at most. The one whose life is followed is the walker.
export function ages(state) {
  const out = [], folk = state.folk || [], me = state.me;
  let passed = !me;
  for (let k = 0; k < folk.length; k += 2) {
    if (!passed && folk[k] === me[0] && folk[k + 1] === me[1]) { passed = true; continue; }
    const age = Math.floor((state.turns - folk[k]) / 4);
    if (age >= FROM && age <= TO) out.push(age);
  }
  return out.length < 2 ? [] : out.sort((a, b) => a - b).slice(0, 3);      // a child with no other to go with stays by the fire
}

// How tall a child of that age stands, in metres. A round figure of the game's own.
export const tall = (age) => 1.05 + (age - FROM) * 0.055;

// Are they out, or at the fire? `time` is 0.25 at sunrise and 0.75 at sunset.
export const out = (time) => time > 0.29 && time < 0.735;
const late = (time) => time > 0.82 || time <= 0.29;

// Set them out, by day already away from the fire. `clear(x, z)` says if a
// place is dry and open ground.
export function gather(list, rand, clear, time) {
  const kids = list.map((age, k) => {
    const [x, z] = SEATS[k];
    return { age, home: [x, z], x, z, f: 0, t: rand() * 2, pose: "stand", to: null, pace: 0, side: k % 2 ? 1 : -1, round: 0 };
  });
  const band = { kids, clear, rand, at: null, t: 0 };
  const at = out(time) ? choose(band, []) : null;
  if (at) kids.forEach((c, k) => { const a = k * 2.1, x = at[0] + Math.cos(a) * 1.6, z = at[1] + Math.sin(a) * 1.6; [c.x, c.z] = clear(x, z) ? [x, z] : at; });
  return band;
}

// Somewhere for them to go together: a track, or a piece of open ground.
function choose(band, tracks) {
  const { rand, clear } = band, near = tracks.filter((p) => Math.hypot(p[0], p[1]) <= FAR - 4 && clear(p[0], p[1]));
  if (near.length && rand() < 0.35) return near[Math.min(near.length - 1, Math.floor(rand() * near.length))];
  for (let t = 0; t < 30; t++) {
    const a = rand() * 6.283, d = NEAR + rand() * (FAR - 4 - NEAR), x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (clear(x, z)) return [x, z];
  }
  return null;
}

// Some seconds go by.
export function play(band, dt, time, tracks = []) {
  const { kids, rand, clear } = band, going = out(time);
  if (going) {
    band.t -= dt;
    if (!band.at || (band.t <= 0 && kids.every((c) => !c.to))) {
      band.at = choose(band, tracks); band.t = 8 + rand() * 14;
      const quick = rand() < 0.4;
      if (band.at) kids.forEach((c, k) => {
        const a = k * 2.1 + rand(), x = band.at[0] + Math.cos(a) * 1.6, z = band.at[1] + Math.sin(a) * 1.6;
        c.to = clear(x, z) && Math.hypot(x, z) <= FAR ? [x, z] : band.at.slice(); c.pace = (quick ? RUN : WALK) * (0.9 + rand() * 0.2); c.t = rand() * 1.5;
      });
    }
  } else {
    band.at = null;
    for (const c of kids) {
      if (late(time)) { c.x = c.home[0]; c.z = c.home[1]; c.to = null; }        // the walker waited for night
      else if (Math.hypot(c.x - c.home[0], c.z - c.home[1]) > 0.05) { if (!c.to || c.to[0] !== c.home[0]) { c.to = c.home.slice(); c.pace = WALK * 1.8; c.t = 0; } }
    }
  }
  for (const c of kids) {
    c.t -= dt;
    if (c.to && c.t <= 0) {
      const dx = c.to[0] - c.x, dz = c.to[1] - c.z, d = Math.hypot(dx, dz), step = Math.min(d, c.pace * dt);
      if (d < 0.05) { c.to = null; c.t = 2 + rand() * 4; c.pose = rand() < 0.6 ? "sit" : "stand"; continue; }
      // Straight on, or round the edge of the water, keeping to the side first taken.
      let turn = 0, x = 0, z = 0;
      const open = (by) => { const a = Math.atan2(dz, dx) + by; x = c.x + Math.cos(a) * step; z = c.z + Math.sin(a) * step; return clear(x, z); };
      const ways = [0, 0.5, 1, 1.5, 2, 2.5].flatMap((v) => [v * c.side, -v * c.side]);
      if (!ways.some((by) => { turn = by; return open(by); })) { c.to = null; c.t = 1; c.pose = "stand"; continue; }
      if (turn) { c.side = Math.sign(turn); c.round += dt; } else c.round = Math.max(0, c.round - dt);
      if (going && c.round > 5) { c.to = null; c.round = 0; c.t = 1; c.pose = "stand"; continue; }      // not worth the walk
      c.x = x; c.z = z; c.f += c.pace * dt * 1.9; c.pose = Math.floor(c.f) & 1 ? "step" : "stand";
    } else if (!c.to && !going) c.pose = "sit";
    else if (!c.to && c.t <= 0) { c.t = 2 + rand() * 5; c.pose = c.pose === "sit" ? "stand" : "sit"; }
  }
}
