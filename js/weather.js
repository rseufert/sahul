// The weather on foot, and the moon. Both are the game's own. The weather is
// a roll weighted by the same rough rain model the map uses: wet in the
// north's summer and the south's winter, as it is today. It is not a
// reconstruction of the weather 45,000 years ago.

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

// The air at a place in a season, in degrees Celsius, as it is in later
// times: the mean of the day, and first light. It is the game's own rough
// reckoning from how far south a place is, how high, how far inland and the
// time of year. It is not a record of any place.
export function airAt(lat, high, season, coastKm) {
  const south = Math.max(0, -lat - 12), year = 28 - 0.55 * south - Math.max(0, high) * 0.0065;
  const swing = Math.min(8, 1 + 0.24 * south) * [1, 0, -1, 0][season];
  const day = year + swing;
  return { day, dawn: day - (coastKm > 150 ? 7 : 5) };
}

// How wet a season is at a place, 0 to 1. Seasons run summer, autumn,
// winter, spring. Rain is the year's, in millimetres.
export function wetness(rain, lat, season) {
  return clamp(rain / 1400, 0.03, 1) * share(lat, season);
}

// How much of a place's rain falls in a season, 0 to 1: the north's comes in
// summer, the south's in winter.
export function share(lat, season) {
  const north = clamp((lat + 30) / 12, 0, 1);            // 1 north of 18 south, 0 south of 30 south
  const summer = [1, 0.45, 0.05, 0.4][season], winter = [0.25, 0.6, 1, 0.65][season];
  return lerp(winter, summer, north);
}

// The weather for one stay: the same for the same place and season of the
// same year, so leaving and coming back does not change it.
//   kind   "clear", "cloud", "rain" or "dust"
//   cloud  how much of the sky is covered, 0 to 1
//   wind   how hard it blows, 0 to 1, and toward which way (an angle)
export function weatherAt(rain, lat, season, seed, turns) {
  const r = rng((seed ^ Math.imul(turns + 1, 2246822519)) >>> 0);
  r(); r();
  const wet = wetness(rain, lat, season), roll = r(), blow = r(), toward = r() * Math.PI * 2;
  let kind = "clear";
  if (roll < wet * 0.5) kind = "rain";
  else if (roll < wet * 0.5 + 0.18 + wet * 0.35) kind = "cloud";
  else if (rain < 300 && season !== 2 && r() < 0.22) kind = "dust";
  const cloud = kind === "rain" ? 0.92 : kind === "cloud" ? 0.5 + 0.3 * r() : kind === "dust" ? 0.1 : 0.06 + 0.2 * r();
  const wind = kind === "dust" ? 0.85 + 0.15 * blow : kind === "rain" ? 0.4 + 0.4 * blow : 0.15 + 0.55 * blow;
  return { kind, cloud, wind, toward };
}

// The moon: 0 is new, 0.5 is full. A season is about three moons, so the
// phase is simply carried on from one season to the next.
export const moonAt = (turns) => ((turns * 0.37 + 0.42) % 1 + 1) % 1;
