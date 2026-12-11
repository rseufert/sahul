// The night sky of a year. Worked out, not observed.
//
// Two things move the stars over the game's 48,000 years, and both are
// sums done here from figures in SOURCES.md:
//   the slow turning of the Earth's axis, which carries the sky's poles
//   round a circle and changes which stars rise, and in which season;
//   each star's own drift, which is enough over this long to pull the
//   Southern Cross out of shape and move the nearer Pointer a long way.
// The axis is turned at one steady rate with its tilt held fixed, and each
// star is moved in a straight line. Both are rough, and rougher further back.
// Nothing here says how anyone read the sky.
//
// A direction is [x, y, z]: x to the March equinox, z to the north pole of
// the sky. On the ground it is [east, up, south], as the walk has it.

const RAD = Math.PI / 180, HOUR = 15 * RAD;
export const WOBBLE = 25772;          // years for the axis to turn once (Axial precession, Wikipedia)
export const TILT = 23.44 * RAD;      // the axis's lean, held fixed (it moves between 22.1 and 24.5 degrees)
const KM_S = 1.0227e-6;               // parsecs in a year at one kilometre a second
const DRIFT = 4.74047;                // kilometres a second for one arcsecond a year at one parsec

const hms = (h, m, s) => (h + m / 60 + (s || 0) / 3600) * HOUR;
const dms = (d, m, s) => -(d + m / 60 + (s || 0) / 3600) * RAD;       // all of these are south
const unit = (ra, dec) => [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const n = Math.hypot(a[0], a[1], a[2]); return [a[0] / n, a[1] / n, a[2] / n]; };
export const apart = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) / RAD;   // degrees between two directions
export const decOf = (v) => Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD;
const raOf = (v) => Math.atan2(v[1], v[0]);

// The Southern Cross and the two Pointers, from SIMBAD (CDS, Strasbourg),
// read 10 December 2026: where it is now, its drift across the sky in thousandths of an
// arcsecond a year, its parallax, its speed away from us in kilometres a
// second, and how bright it looks. Alpha Centauri is two stars: its drift is
// the mean of the two; its parallax and its speed for the pair are from its
// page on Wikipedia, as are all six magnitudes.
export const STARS = [
  { key: "acrux", ra: hms(12, 26, 35.9), dec: dms(63, 5, 56.7), pmRa: -35.83, pmDec: -14.86, plx: 10.13, rv: 11.9, mag: 0.76 },
  { key: "mimosa", ra: hms(12, 47, 43.27), dec: dms(59, 41, 19.6), pmRa: -42.97, pmDec: -16.18, plx: 11.71, rv: 10.3, mag: 1.25 },
  { key: "gacrux", ra: hms(12, 31, 9.96), dec: dms(57, 6, 47.6), pmRa: 28.23, pmDec: -265.08, plx: 36.83, rv: 21, mag: 1.64 },
  { key: "delta", ra: hms(12, 15, 8.72), dec: dms(58, 44, 56.1), pmRa: -36.951, pmDec: -11.296, plx: 7.1681, rv: 22.2, mag: 2.8 },
  { key: "alpha", ra: hms(14, 39, 36.49), dec: dms(60, 50, 2.4), pmRa: -3646.82, pmDec: 638.33, plx: 750.81, rv: -22.4, mag: -0.27 },
  { key: "beta", ra: hms(14, 3, 49.41), dec: dms(60, 22, 22.9), pmRa: -33.27, pmDec: -23.16, plx: 8.32, rv: 2.52, mag: 0.61 }
];
const star = (key) => STARS.find((s) => s.key === key);

// Where a star stood `years` ago, against today's poles: its direction, how
// far off it was in parsecs, and how bright it looked from here.
export function starAt(s, years) {
  const far = 1000 / s.plx, u = unit(s.ra, s.dec);
  const east = [-Math.sin(s.ra), Math.cos(s.ra), 0];
  const north = [-Math.sin(s.dec) * Math.cos(s.ra), -Math.sin(s.dec) * Math.sin(s.ra), Math.cos(s.dec)];
  const side = DRIFT * far / 1000;                    // kilometres a second for each thousandth of an arcsecond a year
  const p = [0, 1, 2].map((k) => far * u[k] - (s.rv * u[k] + side * (s.pmRa * east[k] + s.pmDec * north[k])) * KM_S * years);
  const was = Math.hypot(p[0], p[1], p[2]);
  return { at: [p[0] / was, p[1] / was, p[2] / was], far: was, mag: s.mag + 5 * Math.log10(was / far) };
}

// A direction against today's poles, as it lay against the poles of
// `years` ago: turned about the pole of the Sun's path.
export function precess(v, years) {
  const c = Math.cos(TILT), s = Math.sin(TILT), t = 2 * Math.PI * years / WOBBLE, ct = Math.cos(t), st = Math.sin(t);
  const e = [v[0], v[1] * c + v[2] * s, -v[1] * s + v[2] * c];
  const r = [e[0] * ct + e[1] * st, -e[0] * st + e[1] * ct, e[2]];
  return [r[0], r[1] * c - r[2] * s, r[1] * s + r[2] * c];
}

// The Milky Way's own frame, from where its pole and its centre lie today.
const G_POLE = unit(hms(12, 51.4), 27.13 * RAD), G_HEART = (() => {
  const c = unit(hms(17, 45.6), -28.94 * RAD), k = dot(c, G_POLE);
  return norm([c[0] - k * G_POLE[0], c[1] - k * G_POLE[1], c[2] - k * G_POLE[2]]);
})(), G_SIDE = cross(G_POLE, G_HEART);
// A point of the Milky Way: `along` its band from the centre, `off` to one side, in radians.
export const galactic = (along, off) => [0, 1, 2].map((k) => Math.cos(off) * (Math.cos(along) * G_HEART[k] + Math.sin(along) * G_SIDE[k]) + Math.sin(off) * G_POLE[k]);
// The Coalsack, the dark patch by the Cross: where it lies along the band.
export const COALSACK = (() => { const v = unit(hms(12, 31, 19), dms(63, 44, 36)); return [Math.atan2(dot(v, G_SIDE), dot(v, G_HEART)), Math.asin(dot(v, G_POLE))]; })();

// Where the Sun stands among the stars in the middle of each season
// (summer, autumn, winter, spring, as the south has them), and the turn of
// the sky at a time of day: 0.5 is noon.
const sunRa = (season) => { const l = [315, 45, 135, 225][season] * RAD; return Math.atan2(Math.cos(TILT) * Math.sin(l), Math.cos(l)); };
export const turnAt = (season, time) => sunRa(season) + (time - 0.5) * 2 * Math.PI;

// From the sky of the year to the ground at a latitude: [east, up, south].
export function toGround(v, lat, turn) {
  const f = lat * RAD, cl = Math.cos(turn), sl = Math.sin(turn);
  const m = v[0] * cl + v[1] * sl, e = -v[0] * sl + v[1] * cl;
  return [e, Math.sin(f) * v[2] + Math.cos(f) * m, -(Math.cos(f) * v[2] - Math.sin(f) * m)];
}

// The nine numbers that carry today's directions to the ground of a place,
// a season, a time of day and a year. Row by row.
export function matrix(lat, season, time, years) {
  const turn = turnAt(season, time), cols = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((b) => toGround(precess(b, years), lat, turn));
  return [cols[0][0], cols[1][0], cols[2][0], cols[0][1], cols[1][1], cols[2][1], cols[0][2], cols[1][2], cols[2][2]];
}

// The figures the game's words are made from, for a year and a latitude.
export function reading(years, lat) {
  const then = (key) => precess(starAt(star(key), years).at, years);
  const top = then("gacrux"), foot = then("acrux"), dec = (decOf(top) + decOf(foot)) / 2;
  const rim = -(90 - Math.abs(lat));                       // south of this, a star never sets
  const sets = (v) => (decOf(v) < rim ? 0 : decOf(v) > -rim ? 2 : 1);
  const alpha = starAt(star("alpha"), years), heart = precess(G_HEART, years);
  let season = 0, least = 9;
  for (let s = 0; s < 4; s++) {
    const d = Math.abs(Math.atan2(Math.sin(raOf(heart) - turnAt(s, 0.875)), Math.cos(raOf(heart) - turnAt(s, 0.875))));
    if (d < least) { least = d; season = s; }
  }
  return {
    pole: 90 + dec,                                          // degrees from the Cross to the south pole of the sky
    cross: sets(top) === 0 && sets(foot) === 0 ? "never" : sets(top) === 2 && sets(foot) === 2 ? "unseen" : "sets",
    bar: apart(starAt(star("gacrux"), years).at, starAt(star("acrux"), years).at),
    high: Math.min(90, 90 - Math.abs(lat - dec)),            // how high the Cross climbs
    moved: apart(alpha.at, starAt(star("alpha"), 0).at), far: alpha.far * 3.2616, mag: alpha.mag,
    season
  };
}

// The words for the note on foot.
export function words(years, lat) {
  const SEASON = ["summer", "autumn", "winter", "spring"];
  const now = reading(0, lat);
  if (!(years >= 1000)) return "In these years the game’s sky is close to today’s.";
  const r = reading(years, lat), n = (v) => String(Math.round(v));
  let s = "The game turns the sky back to its year. About " + (Math.round(years / 100) * 100).toLocaleString("en") + " years ago, by its sums, the Southern Cross stands "
    + n(r.pole) + " degrees from the south pole of the sky, against " + n(now.pole) + " today. ";
  s += r.cross === "never" ? "From this camp it never sets."
    : r.cross === "unseen" ? "From this camp it never rises."
    : "From this camp it rises and sets, and climbs " + n(r.high) + " degrees up the sky at its highest.";
  s += " Its long bar is about " + n(r.bar) + " degrees from end to end, against " + n(now.bar) + " today, because the star at its head drifts faster than the others.";
  if (r.moved >= 3) {
    s += " The nearer of the two Pointers stands about " + n(r.moved) + " degrees from where it is today and is " + (r.mag > now.mag + 0.2 ? "fainter" : r.mag < now.mag - 0.2 ? "brighter" : "as bright")
      + ", being about " + r.far.toFixed(1) + " light-years off against 4.3 today.";
  }
  s += " The heart of the Milky Way and its dark lanes ride highest on " + SEASON[r.season] + " evenings" + (r.season === now.season ? ", as they do today." : ", against " + SEASON[now.season] + " today.");
  return s + " This is computed, not observed: the Earth’s axis is turned at a steady rate, about 25,772 years to a turn, and each star is moved in a straight line by its measured drift. It grows rougher the further back it goes. Only the Cross, the Pointers and the Milky Way are placed; the other stars are scattered for show.";
}

// The sky as a clock and a calendar. Facing south, the stars turn about one
// point, the south pole of the sky, which stands as many degrees above the
// horizon as the place is south of the equator. Where the Southern Cross
// stands about that point at nightfall tells the season: 0 above it, 1 to
// the right (west), 2 below, 3 to the left (east). `up` is how high the
// Cross is, in degrees. Geometry only.
export function crossAt(years, lat, season, time = 0.875) {
  const then = (key) => precess(starAt(star(key), years).at, years);
  const top = then("gacrux"), foot = then("acrux");
  const sum = [0, 1, 2].map((k) => top[k] + foot[k]), len = Math.hypot(sum[0], sum[1], sum[2]), mid = sum.map((v) => v / len);
  const turn = turnAt(season, time), whole = 2 * Math.PI;
  const h = (((turn - raOf(mid)) % whole) + whole) % whole;
  return { side: Math.round(h / (Math.PI / 2)) % 4, up: Math.asin(Math.max(-1, Math.min(1, toGround(mid, lat, turn)[1]))) / RAD };
}
const STANDS = ["stands upright above it", "lies on its side to the right of it, toward the west", "hangs upside down below it", "lies on its side to the left of it, toward the east"];
export function clock(years, lat, season) {
  const SEASON = ["summer", "autumn", "winter", "spring"], high = Math.round(Math.abs(lat));
  const say = (s) => { const c = crossAt(years, lat, s); return c.up < 2 ? "is below the horizon" : STANDS[c.side]; };
  let s = "The sky is a compass and a clock. Face south, and the stars turn about one point, " + (high < 3 ? "which from this camp lies on the horizon"
    : "which from this camp stands about " + high + " degrees above the horizon") + ". No star marks it in the game\u2019s years, and none does today. Once you have looked, the game draws a faint ring there. ";
  s += "At nightfall in this season, " + SEASON[season] + ", the Southern Cross " + say(season) + ". ";
  s += "In " + [1, 2, 3].map((k) => SEASON[(season + k) % 4] + " it " + say((season + k) % 4)).join("; in ") + ". ";
  return s + "Through one night it turns the same way, a quarter of the way round in six hours. All of this is worked out from the turning of the Earth, not observed.";
}
