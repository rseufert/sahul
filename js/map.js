// The country from above: draws the map and takes the pointer.

import { W, H, LAKE, PAN, inFlood, onBed, SEASONS, CELL_KM, GRAIN, describe, latOf } from "./land.js";
import { share } from "./weather.js";
import { SEEN, BLOCK, NEARBY, knownWater, pathTo, nextSeason, carried, resting, blockOf, songMap, sungOf, seasonWords } from "./band.js";

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Ground colours, driest to wettest.
const GROUND = [
  [140, [201, 137, 88]],     // desert
  [260, [205, 160, 104]],    // dry scrub
  [380, [190, 172, 110]],    // grass and scrub
  [600, [150, 160, 98]],     // open woodland
  [950, [98, 136, 84]],      // forest
  [1600, [58, 110, 76]],     // rainforest
  [3200, [38, 92, 66]]
];

function groundColour(rain) {
  for (let n = 1; n < GROUND.length; n++) {
    if (rain <= GROUND[n][0]) {
      const t = clamp((rain - GROUND[n - 1][0]) / (GROUND[n][0] - GROUND[n - 1][0]), 0, 1);
      return mix(GROUND[n - 1][1], GROUND[n][1], t);
    }
  }
  return GROUND[GROUND.length - 1][1];
}

export function createMap(canvas, land, state, onPick) {
  const g = canvas.getContext("2d");
  const N = W * H;

  // The whole map in full colour, made once for each state of the world.
  const full = new Uint8ClampedArray(N * 4);
  const dull = new Uint8ClampedArray(N);       // the bare shape of the land, for country not yet seen
  const lit = new Float32Array(N);             // how the hills catch the light
  const turf = new Uint8Array(N);              // how much the ground's colour follows the season
  function paint() {
  dull.fill(0); lit.fill(0); turf.fill(0);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, h = land.heights[i];
    let c;
    if (land.ocean[i]) {
      c = mix([52, 118, 150], [16, 44, 74], clamp((land.sea - h) / 900, 0, 1));
      if (land.sea - h < 25) c = mix(c, [86, 150, 170], 0.5);
    } else {
      // The hills, lit from the north-west: the near slopes, and the broad
      // rise of a range behind them.
      const at = (px, py) => Math.max(land.sea, land.heights[clamp(py, 0, H - 1) * W + clamp(px, 0, W - 1)]);
      const n1 = GRAIN, n3 = 3 * GRAIN;
      const near = at(x + n1, y) - at(x - n1, y) + at(x, y + n1) - at(x, y - n1);
      const wide = at(x + n3, y) - at(x - n3, y) + at(x, y + n3) - at(x, y - n3);
      const shade = clamp(1 + near / 520 + wide / 2600, 0.6, 1.32);
      dull[i] = 82 * clamp(shade, 0.72, 1.22);
      lit[i] = shade;
    }
    if (land.ocean[i]) { /* done above */ }
    else if (land.kind[i] === LAKE) c = [70, 146, 182];
    else if (land.kind[i] === PAN) c = [226, 216, 194];
    else {
      c = groundColour(land.rain[i]);
      if (h > 900) c = mix(c, [154, 146, 136], clamp((h - 900) / 1400, 0, 0.8));
      const shade = lit[i];
      c = [c[0] * shade, c[1] * (0.985 + shade * 0.015) * shade, c[2] * (shade < 1 ? shade * (1.06 - 0.06 * shade) : shade)];   // shadow runs a little blue
      if (land.stream[i] !== 2) turf[i] = Math.round(255 * clamp((land.rain[i] - 150) / 300, 0, 1) * clamp((2000 - land.rain[i]) / 800, 0, 1));
      if (land.stream[i] === 2) c = mix(c, [52, 124, 168], 0.85);
      else if (land.stream[i] === 1) c = mix(c, [90, 140, 160], 0.22);
    }
    full[i * 4] = c[0]; full[i * 4 + 1] = c[1]; full[i * 4 + 2] = c[2]; full[i * 4 + 3] = 255;
  }
  }
  paint();

  const sheet = document.createElement("canvas");
  sheet.width = W; sheet.height = H;
  const sg = sheet.getContext("2d");
  const shown = sg.createImageData(W, H);

  const view = { scale: 1, x: 0, y: 0 };     // x, y: the cell at the top left
  let found = null;                          // where the band can reach
  let rim = [];                              // the edge of that, as line ends
  let picked = -1;                           // the cell chosen, or -1
  let coast = false;                         // draw today's coast
  let marks = [];                            // marked places, as cells
  let hands = [];                            // where the band has lived, as cells
  let others = [];                           // other bands the band knows of, as cells: { x, y, kin }
  let plan = null;                           // where the band's plan leads: { x, y }
  let dry = null;                            // a long dry: { x, y, r, on }
  let cover = null;                          // open country and closed: a function from a cell to 0, open, to 3, closed
  let flood = null;                          // a pan that floods or will: { x, y, r }
  let worn = [];                             // country eaten down: { x, y, level }
  let burnt = [];                            // country the band has burnt, as cells: { x, y, age } in seasons
  let sites = [];                            // landmarks, as cells: { x, y, found }
  let tracks = [];                           // its walks from camp to camp, as line ends
  let pulse = 0;
  let free = false;                          // the reference view: water is shown for the season it is, not the one to come
  const ahead = () => (free ? state.season : nextSeason(state));

  // What is shown: full colour where the band has been, a plain shape where
  // it has not, and bright water where it knows of water next season.
  function compose() {
    const px = shown.data, next = 1 << ahead();
    // The country greens in its wet season and yellows in its dry.
    const fresh = new Float32Array(H);
    for (let y = 0; y < H; y++) fresh[y] = share(latOf(y), state.season) - 0.5;
    // How many living people carry each square of country.
    const rest = resting(state), song = songMap(state, land);
    for (let i = 0; i < N; i++) {
      const o = i * 4, seen = state.known[i] & SEEN;
      let r, gg, b;
      if (seen && song[blockOf(i)] && !land.ocean[i] && (land.kind[i] !== LAKE || inFlood(land, i))) {
        // Kept in song and not walked by anyone living: the plain shape of
        // the land, a little warmer, with a soft wash over the whole square
        // where the song tells of water next season. Not where: only that.
        r = dull[i] * 1.2 + 10; gg = dull[i] * 1.02 + 6; b = dull[i] * 0.84;
        if (song[blockOf(i)] & next) {
          const far = Math.hypot((i % W) % BLOCK - (BLOCK - 1) / 2, ((i / W) | 0) % BLOCK - (BLOCK - 1) / 2) / GRAIN, t = 0.5 * Math.max(0.25, 1 - far / 5.5);
          r += (120 - r) * t; gg += (214 - gg) * t; b += (240 - b) * t;
        }
      } else if (seen) {
        r = full[o]; gg = full[o + 1]; b = full[o + 2];
        if (turf[i]) {
          const t = fresh[(i / W) | 0] * turf[i] / 255 * (land.water[i] & (1 << state.season) ? 1.25 : 1);
          r *= 1 - 0.3 * t; gg *= 1 + 0.07 * t; b *= 1 - 0.16 * Math.abs(t);
        }
        // Country the band's burning has kept open, and country closed over for want of it.
        const k = cover && !land.ocean[i] && land.kind[i] !== LAKE ? cover(i) : 1;
        if (k < 1) { const t = 1 - k; r *= 1 + 0.1 * t; gg *= 1 + 0.07 * t; b *= 1 - 0.12 * t; }
        else if (k > 1) { const t = (k - 1) / 2; r *= 1 - 0.34 * t; gg *= 1 - 0.18 * t; b *= 1 - 0.34 * t; }
        // Country that rests on one person is drawn lighter.
        if (!land.ocean[i] && land.kind[i] !== LAKE && rest[blockOf(i)] === 1) { r += (255 - r) * 0.34; gg += (232 - gg) * 0.34; b += (176 - b) * 0.34; }
        if (!land.ocean[i] && (state.known[i] & next) && (land.water[i] & next)) {
          // Bright where the water is a river, a creek, a pan or a small
          // water that lasts; a faint wash where it is only that the rain
          // is falling.
          const t = land.stream[i] || land.kind[i] === PAN || (land.hole && land.hole[i]) ? 0.78 : land.kind[i] === LAKE ? 0.45 : 0.1;
          r += (120 - r) * t; gg += (226 - gg) * t; b += (255 - b) * t;
        }
      } else if (land.ocean[i]) { r = 20; gg = 40; b = 58; }
      else if (land.kind[i] === LAKE && !inFlood(land, i)) { r = 58; gg = 78; b = 92; }
      else { r = dull[i] * 1.12; gg = dull[i]; b = dull[i] * 0.86; }
      if (found && (found.cost.has(i) || (found.water && found.water.has(i)))) { r += 14; gg += 14; b += 12; }
      if (coast) {
        const x = i % W, t = land.today[i];
        if (((x + ((i / W) | 0)) & 1) === 0
          && ((x > 0 && land.today[i - 1] !== t) || (i >= W && land.today[i - W] !== t))) { r = 255; gg = 250; b = 235; }
      }
      px[o] = r; px[o + 1] = gg; px[o + 2] = b; px[o + 3] = 255;
    }
    sg.putImageData(shown, 0, 0);
  }

  function size() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  function bound() {
    const least = Math.min(canvas.width / W, canvas.height / H) * 0.9;
    view.scale = clamp(view.scale, least, 40 * (window.devicePixelRatio || 1));
    const cw = canvas.width / view.scale, ch = canvas.height / view.scale;
    view.x = cw >= W ? (W - cw) / 2 : clamp(view.x, 0, W - cw);
    view.y = ch >= H ? (H - ch) / 2 : clamp(view.y, 0, H - ch);
  }

  function whole() {
    size();
    view.scale = Math.min(canvas.width / W, canvas.height / H);
    bound();
  }

  function goTo(x, y, scale) {
    size();
    view.scale = (scale || 9) / GRAIN * Math.min(2, window.devicePixelRatio || 1);
    view.x = x + 0.5 - canvas.width / view.scale / 2;
    view.y = y + 0.5 - canvas.height / view.scale / 2;
    bound();
  }

  function toBand(scale) {
    size();
    view.scale = (scale || 9) / GRAIN * Math.min(2, window.devicePixelRatio || 1);
    view.x = state.x + 0.5 - canvas.width / view.scale / 2;
    view.y = state.y + 0.5 - canvas.height / view.scale / 2;
    bound();
  }

  const sx = (cx) => (cx - view.x) * view.scale;
  const sy = (cy) => (cy - view.y) * view.scale;

  function draw(now) {
    size(); bound();
    pulse = (now || 0) / 1000;
    g.fillStyle = "#14283a";
    g.fillRect(0, 0, canvas.width, canvas.height);
    g.imageSmoothingEnabled = false;
    g.drawImage(sheet, sx(0), sy(0), W * view.scale, H * view.scale);
    const u = Math.max(1, canvas.width / canvas.clientWidth);     // one CSS pixel

    // The edge of a season's walking.
    g.strokeStyle = "rgba(255, 244, 214, 0.6)";
    g.lineWidth = 1.5 * u;
    g.beginPath();
    for (let n = 0; n < rim.length; n += 4) {
      g.moveTo(sx(rim[n]), sy(rim[n + 1])); g.lineTo(sx(rim[n + 2]), sy(rim[n + 3]));
    }
    g.stroke();

    if (picked >= 0 && found && found.cost.has(picked)) {
      const path = pathTo(found, picked);
      g.strokeStyle = "rgba(255, 244, 214, 0.9)";
      g.lineWidth = 2 * u;
      g.setLineDash([5 * u, 4 * u]);
      g.beginPath();
      path.forEach((i, n) => {
        const px = sx((i % W) + 0.5), py = sy(((i / W) | 0) + 0.5);
        if (n) g.lineTo(px, py); else g.moveTo(px, py);
      });
      g.stroke();
      g.setLineDash([]);
      const px = sx((picked % W) + 0.5), py = sy(((picked / W) | 0) + 0.5);
      g.beginPath();
      g.arc(px, py, Math.max(6 * u, view.scale * 0.9 * GRAIN), 0, Math.PI * 2);
      g.stroke();
    }

    // Light on the water: short bright strokes that come and go.
    const x0 = Math.max(0, Math.floor(view.x)), x1 = Math.min(W, Math.ceil(view.x + canvas.width / view.scale));
    const y0 = Math.max(0, Math.floor(view.y)), y1 = Math.min(H, Math.ceil(view.y + canvas.height / view.scale));
    const skip = Math.max(1, Math.ceil(Math.sqrt((x1 - x0) * (y1 - y0) / 14000))), next = 1 << ahead();
    const long = Math.max(2 * u, view.scale * Math.max(skip, GRAIN) * 0.45), thick = Math.max(u, view.scale * 0.07 * GRAIN);
    g.fillStyle = "#ffffff";
    for (let y = y0 - (y0 % skip); y < y1; y += skip) for (let x = x0 - (x0 % skip); x < x1; x += skip) {
      if (x < 0 || y < 0) continue;
      const i = y * W + x, k = state.known[i];
      if (!(k & SEEN)) continue;
      const wet = land.ocean[i] ? land.sea - land.heights[i] < 70
        : land.kind[i] === LAKE || land.stream[i] === 2 || ((k & next) && (land.water[i] & next) && (land.stream[i] || land.kind[i] === PAN));
      if (!wet) continue;
      const h = ((i * 2654435761) >>> 0) / 4294967296, ph = (h * 7 + pulse * (0.3 + h * 0.3)) % 1;
      if (ph > 0.18) continue;
      g.globalAlpha = Math.sin(ph / 0.18 * Math.PI) * (land.ocean[i] ? 0.4 : 0.65);
      g.fillRect(sx(x + ((h * 13) % 1)) - long / 2, sy(y + ((h * 29) % 1)), long, thick);
    }
    g.globalAlpha = 1;

    // Country the band has eaten down: a faint dark patch, darker the more it is worn.
    for (const p of worn) {
      g.fillStyle = "rgba(46, 32, 22, " + (0.1 + 0.07 * p.level) + ")";
      g.fillRect(sx(p.x - NEARBY), sy(p.y - NEARBY), sx(p.x + NEARBY + 1) - sx(p.x - NEARBY), sy(p.y + NEARBY + 1) - sy(p.y - NEARBY));
    }
    // A long dry: a dusty ring, filled once the water has gone.
    if (dry) {
      const cx = sx(dry.x + 0.5), cy = sy(dry.y + 0.5), rr = sx(dry.x + dry.r) - sx(dry.x);
      g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2);
      if (dry.on) { g.fillStyle = "rgba(214, 168, 92, 0.16)"; g.fill(); }
      g.setLineDash([6 * u, 5 * u]); g.strokeStyle = "rgba(236, 196, 120, 0.85)"; g.lineWidth = 1.5 * u; g.stroke(); g.setLineDash([]);
    }

    // A pan that water is coming to, or stands on: a ring in the blue of water.
    if (flood) {
      const cx = sx(flood.x + 0.5), cy = sy(flood.y + 0.5), rr = sx(flood.x + flood.r) - sx(flood.x);
      g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2);
      g.setLineDash([2 * u, 5 * u]); g.strokeStyle = "rgba(150, 224, 250, 0.9)"; g.lineWidth = 1.8 * u; g.stroke(); g.setLineDash([]);
    }

    // Burnt country: black at first, then green with new growth.
    for (const p of burnt) {
      g.fillStyle = p.age < 1 ? "rgba(30, 22, 18, 0.72)" : "rgba(126, 182, 84, 0.6)";
      g.fillRect(sx(p.x - GRAIN), sy(p.y - GRAIN), sx(p.x + GRAIN + 1) - sx(p.x - GRAIN), sy(p.y + GRAIN + 1) - sy(p.y - GRAIN));
    }

    // The band's tracks, camp to camp: faint, in the red of the hands.
    if (tracks.length) {
      g.strokeStyle = "rgba(178, 69, 44, 0.55)"; g.lineWidth = 1.5 * u; g.lineCap = "round";
      g.setLineDash([1.5 * u, 4.5 * u]);
      g.beginPath();
      for (const t of tracks) { g.moveTo(sx(t[0] + 0.5), sy(t[1] + 0.5)); g.lineTo(sx(t[2] + 0.5), sy(t[3] + 0.5)); }
      g.stroke(); g.setLineDash([]);
    }

    // Where the band has lived: a hand in red ochre. From far off, a red dot.
    const hs = Math.max(2.5 * u, Math.min(11 * u, view.scale * 0.8 * GRAIN));
    for (const p of hands) {
      const px = sx(p.x + 0.5), py = sy(p.y + 0.5);
      // A hand where the sea has since come in is drawn pale.
      g.fillStyle = g.strokeStyle = p.sea ? "#9fb4bd" : "#b2452c";
      if (hs < 4.5 * u) { g.beginPath(); g.arc(px, py, hs, 0, Math.PI * 2); g.fill(); continue; }
      g.lineCap = "round"; g.lineWidth = hs * 0.26;
      g.beginPath(); g.ellipse(px, py + hs * 0.35, hs * 0.5, hs * 0.55, 0, 0, Math.PI * 2); g.fill();
      g.beginPath();
      for (const [fx, fy] of [[-0.5, -0.75], [-0.18, -1], [0.16, -1], [0.48, -0.8], [-0.95, 0.05]]) {
        g.moveTo(px + fx * hs * 0.5, py + hs * 0.2); g.lineTo(px + fx * hs, py + fy * hs);
      }
      g.stroke();
    }

    // Other bands: a pale wisp of smoke over a small fire. Kin have a warm ring.
    const os = Math.max(3.2 * u, Math.min(7 * u, view.scale * 0.6 * GRAIN));
    for (const p of others) {
      const px = sx(p.x + 0.5), py = sy(p.y + 0.5), sway = Math.sin(pulse * 0.9 + p.x) * os * 0.5;
      g.strokeStyle = "rgba(226, 232, 234, 0.85)"; g.lineWidth = Math.max(1.2 * u, os * 0.5); g.lineCap = "round";
      g.beginPath(); g.moveTo(px, py - os * 0.6); g.quadraticCurveTo(px + os * 0.9, py - os * 2, px + sway, py - os * 3.4); g.stroke();
      g.fillStyle = "#2a160c"; g.beginPath(); g.arc(px, py, os * 0.95, 0, Math.PI * 2); g.fill();
      g.fillStyle = p.ours ? "#ffb347" : "#e2e8ea"; g.beginPath(); g.arc(px, py, os * 0.55, 0, Math.PI * 2); g.fill();
      if (p.kin) { g.strokeStyle = "#ffb347"; g.lineWidth = 1.5 * u; g.beginPath(); g.arc(px, py, os * 1.9, 0, Math.PI * 2); g.stroke(); }
    }

    // Landmarks, places with a dated record: a ring, filled once the band has been.
    const r = Math.max(3.5 * u, Math.min(7 * u, view.scale * 0.6 * GRAIN));
    g.lineWidth = 1.5 * u;
    for (const p of sites) {
      const px = sx(p.x + 0.5), py = sy(p.y + 0.5);
      g.beginPath(); g.arc(px, py, r, 0, Math.PI * 2);
      g.fillStyle = p.found ? "#ffb347" : "rgba(26, 20, 16, 0.55)"; g.fill();
      g.strokeStyle = "#ffb347"; g.stroke();
    }

    // Places where something has been said in public: a plain diamond.
    const m = Math.max(4.5 * u, Math.min(9 * u, view.scale * 0.8 * GRAIN));
    g.lineWidth = 1.5 * u;
    for (const p of marks) {
      const px = sx(p.x + 0.5), py = sy(p.y + 0.5);
      g.beginPath(); g.moveTo(px, py - m); g.lineTo(px + m, py); g.lineTo(px, py + m); g.lineTo(px - m, py); g.closePath();
      g.fillStyle = "rgba(26, 20, 16, 0.55)"; g.fill();
      g.strokeStyle = "#f3e9d6"; g.stroke();
    }

    // Where the band's plan leads: a broken ring, wider than any mark it may stand round.
    if (plan) {
      g.beginPath(); g.arc(sx(plan.x + 0.5), sy(plan.y + 0.5), Math.max(19 * u, Math.min(34 * u, view.scale * 3 * GRAIN)), 0, Math.PI * 2);
      g.strokeStyle = "rgba(20, 12, 8, 0.8)"; g.lineWidth = 6 * u; g.stroke();
      g.strokeStyle = "#ffb347"; g.lineWidth = 3 * u; g.setLineDash([8 * u, 5 * u]); g.stroke();
      g.setLineDash([]);
    }

    // The band: a fire, and a ring so it can be found from far off.
    const bx = sx(state.x + 0.5), by = sy(state.y + 0.5);
    const ring = (10 + 5 * Math.sin(pulse * 2.4)) * u;
    g.strokeStyle = "rgba(255, 236, 190, 0.85)";
    g.lineWidth = 1.5 * u;
    g.beginPath(); g.arc(bx, by, ring, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "#2a160c";
    g.beginPath(); g.arc(bx, by, 4.5 * u, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffb347";
    g.beginPath(); g.arc(bx, by, 3 * u, 0, Math.PI * 2); g.fill();
  }

  // The cell under a point of the canvas, or -1.
  function cellAt(clientX, clientY) {
    const box = canvas.getBoundingClientRect();
    const k = canvas.width / box.width;
    const cx = Math.floor(view.x + (clientX - box.left) * k / view.scale);
    const cy = Math.floor(view.y + (clientY - box.top) * k / view.scale);
    return cx < 0 || cy < 0 || cx >= W || cy >= H ? -1 : cy * W + cx;
  }

  // A sentence or two about a cell, as the band knows it.
  // How far a place in reach is, and whether part of the way is by water.
  function way(i) {
    let long = 0, wet = false;
    for (let j = i, n = 0; n < 80 * GRAIN; n++) {
      const back = found.from.get(j);
      if (back === undefined) break;
      long += Math.hypot(j % W - back % W, ((j / W) | 0) - ((back / W) | 0));
      if (land.ocean[j] || land.ocean[back]) wet = true;
      j = back;
    }
    return wet ? " About " + Math.max(10, Math.round(long * CELL_KM / 10) * 10) + " kilometres away, part of the way by water."
      : " About " + Math.round(found.cost.get(i) * CELL_KM / 10) * 10 + " kilometres of walking.";
  }

  function words(i) {
    if (i < 0) return "";
    if (!(state.known[i] & SEEN)) {
      if (land.ocean[i]) return "The sea.";
      return "Country the band has not seen." + (found && found.cost.has(i) ? way(i) : "");
    }
    let s = describe(land, i);
    s = s.charAt(0).toUpperCase() + s.slice(1) + ".";
    if (onBed(land, i)) return s + " The park there today asks people to keep off it. The band of the game keeps off it too.";
    if (land.ocean[i] || (land.kind[i] === LAKE && !(inFlood(land, i) && carried(state, i).sung))) return s;
    const x = i % W, y = (i / W) | 0, season = nextSeason(state);
    if (carried(state, i).sung) {
      const mask = sungOf(state, land, blockOf(i));
      return "Country kept in song. No one now living has walked it. " + (mask ? "The song tells of water somewhere here in " + seasonWords(mask)
        + ", but not where. Walk it to find the water again." : "The song tells of no water here.")
        + (found && found.cost.has(i) ? way(i) : " Too far to reach in a season.");
    }
    const k = knownWater(state, land, x, y, season);
    s += k === "water" ? " The band has seen water here in " + SEASONS[season] + "."
      : k === "dry" ? " The band has seen it dry in " + SEASONS[season] + "."
      : " The band has not seen it in " + SEASONS[season] + ".";
    if (found && found.cost.has(i) && (x !== state.x || y !== state.y)) {
      s += way(i);
    } else if (x !== state.x || y !== state.y) s += " Too far to reach in a season.";
    const c = carried(state, i);
    if (c.n >= 1 && c.n <= 3 && c.n * 2 < state.folk.length) {
      const ago = c.years < 1 ? "this year" : c.years === 1 ? "about a year ago" : "about " + c.years + " years ago";
      s += (c.n === 1 ? " Only the eldest has walked this country, " : " Only the " + (c.n === 2 ? "two" : "three") + " eldest have walked this country, ")
        + ago + ". Unless the band walks it again, it will be kept only in song when they are gone: that there is water here, but not where.";
    }
    // The life the player follows: country walked before they were ten is not theirs to keep yet.
    if (c.n >= 1 && !c.mine && state.me && state.turns - state.me[0] >= 40 && (x !== state.x || y !== state.y)) {
      s += " The one you follow had not yet begun to keep country when the band last walked here.";
    }
    return s;
  }

  // Pointers: drag to move the map, pinch or wheel to zoom, tap to choose.
  const down = new Map();
  let moved = 0, pinch = 0;
  canvas.addEventListener("pointerdown", (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* a made-up pointer */ }
    down.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (down.size === 1) moved = 0;
    if (down.size === 2) {
      const [a, b] = [...down.values()];
      pinch = Math.hypot(a.x - b.x, a.y - b.y);
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = down.get(e.pointerId);
    if (!p) { onPick("hover", cellAt(e.clientX, e.clientY)); return; }
    const k = canvas.width / canvas.getBoundingClientRect().width;
    if (down.size === 1) {
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      moved += Math.abs(dx) + Math.abs(dy);
      view.x -= dx * k / view.scale; view.y -= dy * k / view.scale;
    }
    p.x = e.clientX; p.y = e.clientY;
    if (down.size === 2) {
      const [a, b] = [...down.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch > 0) zoom(d / pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
      pinch = d; moved = 99;
    }
    bound();
  });
  const up = (e) => {
    if (!down.has(e.pointerId)) return;
    down.delete(e.pointerId);
    if (e.type === "pointerup" && moved < 8 && down.size === 0) {
      const i = cellAt(e.clientX, e.clientY);
      picked = i >= 0 && found && found.cost.has(i) ? i : -1;
      onPick("pick", i);
    }
  };
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoom(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY);
  }, { passive: false });

  function zoom(by, clientX, clientY) {
    const box = canvas.getBoundingClientRect();
    const k = canvas.width / box.width;
    const px = (clientX - box.left) * k, py = (clientY - box.top) * k;
    const cx = view.x + px / view.scale, cy = view.y + py / view.scale;
    view.scale *= by; bound();
    view.x = cx - px / view.scale; view.y = cy - py / view.scale;
    bound();
  }

  return {
    view, draw, compose, whole, toBand, goTo, words, zoom,
    set marks(list) { marks = list; },
    set hands(list) { hands = list; },
    set sites(list) { sites = list; },
    set tracks(list) { tracks = list; },
    get picked() { return picked; },
    set picked(i) { picked = i; },
    set found(f) {
      found = f; rim = [];
      for (const i of f.cost.keys()) {
        const x = i % W, y = (i / W) | 0;
        if (!f.cost.has(i - 1)) rim.push(x, y, x, y + 1);
        if (!f.cost.has(i + 1)) rim.push(x + 1, y, x + 1, y + 1);
        if (!f.cost.has(i - W)) rim.push(x, y, x + 1, y);
        if (!f.cost.has(i + W)) rim.push(x, y + 1, x + 1, y + 1);
      }
    },
    set others(list) { others = list; },
    set burnt(list) { burnt = list; },
    set plan(p) { plan = p; },
    set dry(d) { dry = d; },
    set cover(f) { cover = f; },
    set flood(d) { flood = d; },
    set worn(list) { worn = list; },
    get free() { return free; },
    set free(v) { free = !!v; },
    // The world has changed: a new land, painted afresh.
    set land(next) { land = next; paint(); },
    get coast() { return coast; },
    set coast(v) { coast = v; compose(); }
  };
}
