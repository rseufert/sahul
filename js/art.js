// The pictures: every plant, animal and person in the walk is a small
// drawing made here, in code, and shown as a flat card that faces you.
// People are plain figures in the flat colours of paint (see PIGMENTS), on
// purpose. The game does not invent faces, and puts no design on anyone.

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

// A canvas with hard edges: every pixel is there or it is not.
function sheet(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d");
  draw(g, w, h);
  const d = g.getImageData(0, 0, w, h);
  for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 100 ? 255 : 0;
  g.putImageData(d, 0, 0);
  return c;
}

function blob(g, x, y, rx, ry, colour) {
  g.fillStyle = colour;
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
}

function line(g, x0, y0, x1, y1, wide, colour) {
  g.strokeStyle = colour; g.lineWidth = wide; g.lineCap = "round";
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
}

function flip(c) {
  const f = document.createElement("canvas");
  f.width = c.width; f.height = c.height;
  const g = f.getContext("2d");
  g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0);
  return f;
}

export function gum(seed) {
  const r = rng(seed);
  return sheet(48, 64, (g) => {
    const lean = (r() - 0.5) * 8;
    line(g, 24, 64, 24 + lean, 30, 3.2, "#cfc2aa");
    line(g, 24 + lean * 0.6, 44, 13 + lean, 26, 2, "#cfc2aa");
    line(g, 24 + lean * 0.7, 40, 36 + lean, 24, 2, "#bdb09a");
    line(g, 24 + lean, 31, 24 + lean, 18, 2, "#cfc2aa");
    const greens = ["#566f44", "#657f4d", "#4a633b", "#748c58"];
    for (let n = 0; n < 9; n++) {
      blob(g, 12 + r() * 26 + lean, 8 + r() * 20, 5 + r() * 6, 3.5 + r() * 4, greens[(r() * 4) | 0]);
    }
  });
}

export function mallee(seed) {
  const r = rng(seed);
  return sheet(40, 40, (g) => {
    for (let n = 0; n < 5; n++) {
      const x = 6 + n * 7 + r() * 4;
      line(g, 20, 40, x, 14 + r() * 6, 1.6, "#8f7f6a");
      blob(g, x, 10 + r() * 6, 5 + r() * 3, 4 + r() * 2, r() > 0.5 ? "#6b7d50" : "#5a6c44");
    }
  });
}

export function shrub(seed) {
  const r = rng(seed);
  return sheet(24, 16, (g) => {
    blob(g, 12, 11, 10, 6, "#84927a");
    for (let n = 0; n < 6; n++) blob(g, 4 + r() * 16, 5 + r() * 7, 3, 2.2, r() > 0.5 ? "#9aa88c" : "#727f68");
  });
}

export function grass(seed) {
  const r = rng(seed);
  return sheet(16, 12, (g) => {
    for (let n = 0; n < 9; n++) {
      line(g, 8 + (r() - 0.5) * 5, 12, 1 + r() * 14, 1 + r() * 5, 1, r() > 0.4 ? "#c9b56a" : "#a89a58");
    }
  });
}

export function reeds(seed) {
  const r = rng(seed);
  return sheet(16, 24, (g) => {
    for (let n = 0; n < 7; n++) {
      const x = 2 + r() * 12, top = 3 + r() * 6;
      line(g, x, 24, x + (r() - 0.5) * 3, top, 1, "#6f8a4e");
      if (r() > 0.5) line(g, x, top, x, top + 3, 1.8, "#6a4a30");
    }
  });
}

export function forest(seed) {
  const r = rng(seed);
  return sheet(56, 72, (g) => {
    line(g, 28, 72, 28, 26, 5, "#4a3a2c");
    const greens = ["#2f5a3a", "#3a6a44", "#27492f", "#447850"];
    for (let n = 0; n < 16; n++) {
      blob(g, 10 + r() * 36, 6 + r() * 30, 7 + r() * 7, 5 + r() * 5, greens[(r() * 4) | 0]);
    }
  });
}

// Spinifex: a round hummock of spiky grass.
export function spinifex(seed) {
  const r = rng(seed);
  return sheet(28, 14, (g) => {
    blob(g, 14, 11, 12, 6, "#b7a866");
    for (let n = 0; n < 22; n++) {
      const a = Math.PI * (0.05 + 0.9 * r());
      line(g, 14, 13, 14 + Math.cos(a) * (9 + r() * 4), 13 - Math.sin(a) * (7 + r() * 5), 1, r() > 0.5 ? "#cdbf7c" : "#9c9054");
    }
  });
}

// Mulga: a small wattle, its grey branches swept upward.
export function mulga(seed) {
  const r = rng(seed);
  return sheet(36, 40, (g) => {
    line(g, 18, 40, 18, 27, 2.2, "#5a4a3c");
    for (let n = 0; n < 6; n++) {
      const x = 5 + n * 5.2 + r() * 2, top = 5 + r() * 8;
      line(g, 18, 29, x, top + 5, 1.4, "#5a4a3c");
      blob(g, x, top + 2, 3.6 + r() * 2, 4.5 + r() * 2.5, r() > 0.5 ? "#8a9480" : "#768270");
    }
  });
}

// Saltbush: a low, spreading, blue-grey shrub.
export function saltbush(seed) {
  const r = rng(seed);
  return sheet(26, 14, (g) => {
    blob(g, 13, 10, 11, 5, "#8fa0a0");
    for (let n = 0; n < 7; n++) blob(g, 4 + r() * 18, 4 + r() * 6, 3.2, 2.2, r() > 0.5 ? "#a8b8b6" : "#7b8c8e");
  });
}

// Boab: a swollen grey trunk under a thin crown.
export function boab(seed) {
  const r = rng(seed);
  return sheet(48, 56, (g) => {
    g.fillStyle = "#9a9088";
    g.beginPath(); g.moveTo(15, 56); g.quadraticCurveTo(8, 36, 19, 20); g.lineTo(29, 20); g.quadraticCurveTo(40, 36, 33, 56); g.closePath(); g.fill();
    for (let n = 0; n < 6; n++) {
      const x = 6 + n * 7 + r() * 3, top = 4 + r() * 7;
      line(g, 24, 21, x, top + 4, 1.8, "#857b73");
      blob(g, x, top + 1, 4 + r() * 2, 2.6 + r() * 1.6, r() > 0.5 ? "#6f8a4e" : "#5c7642");
    }
  });
}

// A lump of red ochre beside a stone to grind it on.
export function ochre() {
  return sheet(32, 32, (g) => {
    blob(g, 14, 17, 10, 7, "#8d867c"); blob(g, 14, 16, 7, 4.5, "#a09a90");
    blob(g, 13, 16, 4.5, 2.6, "#a4402a");
    blob(g, 26, 22, 3.2, 2.6, "#b2452c"); blob(g, 24, 9, 2.4, 2, "#9a3a26");
  });
}

// A slab of rock with hands on it: each a hand held to the rock while wet
// ochre was blown around it, so the hand is left bare in a red cloud.
// `old` is how many generations have lived at the place before, up to
// three: each leaves a layer of fainter hands under the fresh ones.
export function handrock(hands, seed, old) {
  const r = rng(seed * 7 + 3), r2 = rng(seed * 13 + 5);
  return sheet(288, 192, (g) => {
    g.scale(3, 3);                       // drawn fine, so a hand reads as a hand
    const rock = "#a39684", pale = "#d6cab6";
    g.fillStyle = rock;
    g.beginPath(); g.moveTo(3, 64); g.quadraticCurveTo(0, 20, 22, 8); g.quadraticCurveTo(50, -2, 78, 9);
    g.quadraticCurveTo(97, 22, 93, 64); g.closePath(); g.fill();
    blob(g, 30, 16, 14, 5, "#ada08e"); blob(g, 70, 50, 16, 6, "#978a79");
    for (let n = 0; n < Math.min(3, old || 0) * 12; n++) {
      const x = 12 + r2() * 72, y = 14 + r2() * 44;
      if (Math.pow((x - 48) / 40, 2) + Math.pow((y - 38) / 26, 2) > 1) continue;
      g.save(); g.globalAlpha = 0.34; g.translate(x, y + 0.5); g.rotate((r2() - 0.5) * 0.5);
      blob(g, 0, 0, 5, 5, "#9a4a32"); blob(g, 0, 1.2, 1.7, 1.9, "#b3a692");
      for (const [fx, fy] of [[-1.7, -2.7], [-0.6, -3.5], [0.5, -3.5], [1.6, -2.8]]) line(g, fx * 0.6, 0, fx, fy, 0.75, "#b3a692");
      line(g, -1.4, 1.2, -3.1, 0.1, 0.75, "#b3a692");
      g.restore();
    }
    const placed = [];
    for (let tries = 0; placed.length < Math.min(hands, 40) && tries < 4000; tries++) {
      const x = 12 + r() * 72, y = 14 + r() * 44;
      if (Math.pow((x - 48) / 40, 2) + Math.pow((y - 38) / 26, 2) > 1) continue;
      if (placed.some((p) => Math.hypot(p[0] - x, p[1] - y) < 8.2)) continue;
      placed.push([x, y, r() < 0.3 ? 0.72 : 1, (r() - 0.5) * 0.5]);
    }
    for (const [x, y] of placed) { blob(g, x, y, 5, 5, "#9a3a22"); blob(g, x + 0.6, y - 0.6, 3.8, 3.6, "#a63f26"); }
    for (const [x, y, k, lean] of placed) {
      g.save(); g.translate(x, y + 0.5); g.rotate(lean); g.scale(k, k);
      blob(g, 0, 1.2, 1.7, 1.9, pale);
      for (const [fx, fy] of [[-1.7, -2.7], [-0.6, -3.5], [0.5, -3.5], [1.6, -2.8]]) line(g, fx * 0.6, 0, fx, fy, 0.75, pale);
      line(g, -1.4, 1.2, -3.1, 0.1, 0.75, pale);
      g.restore();
    }
  });
}

// An eagle high overhead, seen from below.
export function eagle() {
  return sheet(24, 10, (g) => {
    line(g, 2, 3, 11, 6, 2.2, "#2c241e"); line(g, 22, 3, 13, 6, 2.2, "#2c241e");
    blob(g, 12, 6, 2, 2.6, "#2c241e");
    g.fillStyle = "#2c241e"; g.beginPath(); g.moveTo(12, 6); g.lineTo(10.5, 10); g.lineTo(13.5, 10); g.closePath(); g.fill();
  });
}

// Animals face right. Two frames each, and the same two turned around.
function pair(a, b) { return { right: [a, b], left: [flip(a), flip(b)] }; }

export function kangaroo() {
  const draw = (leap) => sheet(36, 32, (g) => {
    const c = "#a8703c", d = "#8a5a30";
    const y = leap ? -3 : 0;
    line(g, 4, 27 + y, 14, 21 + y, 3, d);                      // tail
    g.save(); g.translate(17, 19 + y); g.rotate(leap ? -0.35 : -0.7);
    blob(g, 0, 0, 9, 5.5, c); g.restore();                     // body
    if (leap) { line(g, 14, 22 + y, 8, 29 + y, 2.6, d); line(g, 8, 29 + y, 3, 30 + y, 2, d); }
    else { line(g, 15, 23, 17, 29, 3, d); line(g, 17, 30, 23, 30, 2.2, d); }
    line(g, 22, 15 + y, 26, 9 + y, 3, c);                      // neck
    blob(g, 28, 7 + y, 3.6, 2.4, c);                           // head
    line(g, 26, 5 + y, 25, 1 + y, 1.4, d); line(g, 28, 5 + y, 28, 1 + y, 1.4, d);
    line(g, 23, 16 + y, 27, 19 + y, 1.4, d);                   // arm
  });
  return pair(draw(false), draw(true));
}

export function emu() {
  const draw = (step) => sheet(28, 34, (g) => {
    const c = "#4a4038", d = "#6a5a4a";
    blob(g, 12, 17, 9, 6.5, c);
    line(g, 19, 14, 22, 5, 2, d);
    blob(g, 23, 4, 2.4, 1.8, c);
    line(g, 25, 4, 27, 5, 1, "#2a2420");
    line(g, 11, 22, step ? 8 : 13, 33, 1.5, d);
    line(g, 14, 22, step ? 17 : 12, 33, 1.5, d);
  });
  return pair(draw(false), draw(true));
}

// Genyornis: heavier than an emu, with a short thick neck, a deep bill and a
// crest on the head. Nobody knows its colours; these are a guess.
export function genyornis() {
  const draw = (step) => sheet(40, 48, (g) => {
    const c = "#5c4a3a", d = "#7a6450", bill = "#b89a6a";
    blob(g, 17, 24, 13, 9.5, c);                                // body
    blob(g, 8, 26, 6, 5, c);                                    // rump
    line(g, 26, 19, 30, 9, 5.5, c);                             // thick neck
    blob(g, 31, 7, 4.2, 3.6, c);                                // head
    blob(g, 30, 3.4, 2.2, 1.6, d);                              // crest
    g.fillStyle = bill;                                         // deep bill
    g.beginPath(); g.moveTo(33, 4.5); g.lineTo(39, 7.5); g.lineTo(38.5, 10); g.lineTo(33, 10.5); g.closePath(); g.fill();
    blob(g, 31.5, 6.5, 0.8, 0.8, "#1a1410");                    // eye
    const a = step ? 3 : 0;
    line(g, 15, 32, 13 - a, 46, 3.4, d); line(g, 20, 32, 22 + a, 46, 3.4, d);
    line(g, 13 - a, 46, 16 - a, 47, 2, d); line(g, 22 + a, 46, 25 + a, 47, 2, d);
  });
  return pair(draw(false), draw(true));
}

// Diprotodon: heavily built and large-bellied, on four legs.
export function diprotodon() {
  const draw = (step) => sheet(60, 36, (g) => {
    const c = "#7a6652", d = "#5f4f40";
    blob(g, 26, 17, 20, 11, c);                                // body
    blob(g, 25, 22, 16, 8, c);                                 // belly
    blob(g, 46, 13, 8.5, 7, c);                                // head
    blob(g, 54, 16, 4.5, 4.2, d);                              // deep muzzle
    blob(g, 43, 6.5, 2, 2.2, d);                               // ear
    blob(g, 49.5, 11.5, 0.9, 0.9, "#1a1410");
    const a = step ? 2 : 0;
    line(g, 12, 25, 11 - a, 35, 5, d); line(g, 19, 26, 20 + a, 35, 5, d);
    line(g, 35, 26, 34 + a, 35, 5, d); line(g, 41, 24, 42 - a, 35, 5, d);
    line(g, 6, 15, 3, 21, 2.2, d);                             // short tail
  });
  return pair(draw(false), draw(true));
}

// Procoptodon: a very tall kangaroo with a short, flat face and long arms.
export function procoptodon() {
  const draw = (leap) => sheet(34, 46, (g) => {
    const c = "#8c6a48", d = "#6f5238";
    const y = leap ? -3 : 0;
    line(g, 3, 40 + y, 13, 30 + y, 4, d);                      // heavy tail
    g.save(); g.translate(16, 25 + y); g.rotate(-1.0);
    blob(g, 0, 0, 12, 7, c); g.restore();                      // upright body
    if (leap) { line(g, 13, 33 + y, 8, 42 + y, 3.4, d); line(g, 8, 42 + y, 3, 43 + y, 2.4, d); }
    else { line(g, 14, 34, 16, 43, 3.6, d); line(g, 16, 44, 23, 44, 2.6, d); }
    line(g, 21, 14 + y, 23, 8 + y, 4, c);                      // short neck
    blob(g, 24.5, 6 + y, 3.6, 3.4, c);                         // round head, flat face
    line(g, 22.5, 3.5 + y, 22, 0.5 + y, 1.4, d); line(g, 25, 3 + y, 25.5, 0.5 + y, 1.4, d);
    line(g, 22, 17 + y, 29, 13 + y, 1.6, d); line(g, 29, 13 + y, 31, 9 + y, 1.4, d);   // an arm reaching up
  });
  return pair(draw(false), draw(true));
}

// The thylacine: a dog-like head, a stiff tail, and stripes over the back.
export function thylacine() {
  const draw = (step) => sheet(44, 22, (g) => {
    const c = "#b08a56", d = "#8a6a40", stripe = "#3a2a1c";
    line(g, 2, 12, 13, 9, 2.6, c);                             // stiff tail
    blob(g, 21, 10, 10.5, 4.6, c);                             // body
    blob(g, 34, 8, 4.4, 3.4, c);                               // head
    line(g, 36, 9, 42, 10, 2.2, c);                            // long muzzle
    line(g, 33, 5, 32.5, 2.5, 1.6, d);                         // ear
    for (let n = 0; n < 7; n++) line(g, 12 + n * 2.3, 6.5 + n * 0.1, 12.6 + n * 2.3, 10 + n * 0.25, 1, stripe);
    const a = step ? 2 : 0;
    line(g, 14, 13, 13 - a, 21, 1.8, d); line(g, 17, 13, 18 + a, 21, 1.8, d);
    line(g, 27, 13, 26 + a, 21, 1.8, d); line(g, 30, 13, 31 - a, 21, 1.8, d);
  });
  return pair(draw(false), draw(true));
}

// A dingo: ginger with white feet, ears up, a bushy tail.
export function dingo() {
  const draw = (step) => sheet(40, 24, (g) => {
    const c = "#c8853e", d = "#a86a2c", pale = "#efe6d2";
    line(g, 3, 9, 11, 12, 3.4, c);                             // bushy tail
    line(g, 2.5, 8.5, 4, 9.5, 2.6, pale);                      // its pale tip
    blob(g, 19, 12, 9, 4.2, c);                                // body
    blob(g, 20, 14.5, 6, 2, pale);                             // pale underneath
    blob(g, 30.5, 8.5, 3.9, 3.3, c);                           // broad head
    line(g, 32, 9.6, 37, 10.4, 2, c);                          // tapered muzzle
    line(g, 36.5, 10.2, 37.2, 10.3, 1.2, "#2a1c12");           // nose
    line(g, 28.6, 6, 28, 2.4, 1.8, d); line(g, 31, 5.6, 31.6, 2.2, 1.8, d);   // ears up
    const a = step ? 2 : 0;
    line(g, 13, 15, 12 - a, 21, 1.8, d); line(g, 16, 15, 17 + a, 21, 1.8, d);
    line(g, 24, 15, 23 + a, 21, 1.8, d); line(g, 27, 15, 28 - a, 21, 1.8, d);
    for (const x of [12 - a, 17 + a, 23 + a, 28 - a]) line(g, x, 21, x, 22.5, 1.9, pale);   // white feet
  });
  return pair(draw(false), draw(true));
}

// Thylacoleo: a heavy meat-eater, deep in the chest and thick in the forelimb.
export function thylacoleo() {
  const draw = (step) => sheet(46, 26, (g) => {
    const c = "#9a7e58", d = "#75603f";
    line(g, 2, 13, 11, 12, 2.6, d);                            // tail
    blob(g, 20, 12, 12, 6, c);                                 // body
    blob(g, 29, 11, 7, 7, c);                                  // deep chest
    blob(g, 37, 8, 5, 4.4, c);                                 // short broad head
    blob(g, 41, 9.5, 2.4, 2.4, d);
    blob(g, 35, 4, 1.6, 1.6, d);                               // ear
    const a = step ? 2 : 0;
    line(g, 12, 15, 11 - a, 25, 3, d); line(g, 16, 16, 17 + a, 25, 3, d);
    line(g, 29, 16, 28 + a, 25, 4, d); line(g, 33, 15, 34 - a, 25, 4, d);
  });
  return pair(draw(false), draw(true));
}

export function zygomaturus() {
  const draw = (step) => sheet(52, 32, (g) => {
    const c = "#6e5a48", d = "#57463a";
    blob(g, 23, 15, 17, 9, c);                                 // body
    blob(g, 40, 14, 8, 6.5, c);                                // head
    blob(g, 47, 17, 4, 3.6, d);                                // broad snout
    blob(g, 37, 8, 2, 2, d);                                   // ear
    const a = step ? 2 : 0;
    line(g, 12, 21, 11 - a, 31, 4, d); line(g, 18, 22, 19 + a, 31, 4, d);
    line(g, 31, 22, 30 + a, 31, 4, d); line(g, 36, 21, 37 - a, 31, 4, d);
    line(g, 6, 13, 3, 17, 2, d);                               // short tail
  });
  return pair(draw(false), draw(true));
}

// The colours people are drawn in: the colours of paint, not of skin.
export const PIGMENTS = { charcoal: "#2a1d16", red: "#8f2f1c", yellow: "#c79a34", white: "#e2dccd" };

export function person(pose, seed, paint) {
  const r = rng(seed);
  const c = PIGMENTS[paint] || PIGMENTS.charcoal;
  if (pose === "sit") {
    return sheet(20, 22, (g) => {
      blob(g, 9, 4, 2.8, 3, c);
      line(g, 9, 7, 8, 16, 5, c);
      line(g, 8, 17, 17, 18, 3, c); line(g, 17, 18, 16, 21, 2.4, c);
      line(g, 10, 10, 15, 14, 1.8, c);
    });
  }
  return sheet(14, 40, (g) => {
    blob(g, 7, 4, 2.8, 3.2, c);
    line(g, 7, 8, 7, 22, 5, c);
    line(g, 5.5, 22, 5, 39, 2.6, c); line(g, 8.5, 22, 9, 39, 2.6, c);
    line(g, 4, 10, 3, 21, 1.8, c); line(g, 10, 10, 11 + r() * 2, 20, 1.8, c);
  });
}

export function fire(frame) {
  const r = rng(77 + frame * 13);
  return sheet(16, 20, (g) => {
    for (let n = 0; n < 5; n++) {
      const x = 4 + r() * 8, top = 2 + r() * 8;
      g.fillStyle = n < 3 ? "#e8641c" : "#ffb22e";
      g.beginPath(); g.moveTo(x - 3, 20); g.quadraticCurveTo(x + (r() - 0.5) * 6, top + 6, x, top);
      g.quadraticCurveTo(x + 2, top + 6, x + 3, 20); g.fill();
    }
    blob(g, 8, 17, 3, 2.5, "#fff2a8");
    line(g, 2, 19, 14, 18, 1.6, "#2a1a10"); line(g, 3, 17, 13, 20, 1.6, "#3a2414");
  });
}

export function smoke() {
  return sheet(16, 16, (g) => { blob(g, 8, 8, 6, 5, "#c8c4bc"); blob(g, 5, 7, 3, 3, "#d8d4cc"); });
}

export function ash() {
  return sheet(32, 32, (g) => { blob(g, 16, 16, 13, 12, "#3a3530"); blob(g, 16, 16, 8, 7, "#55504a"); });
}

// Footprints in soft ground, drawn as the animal leaves them and not as any
// engraving. A kangaroo at a slow hop sets its two long hind feet down side
// by side: each a long toe with a small one on its outer side.
export function ktrack() {
  return sheet(48, 48, (g) => {
    const dark = "#43342a";
    for (const s of [-1, 1]) {
      const x = 24 + s * 7;
      g.fillStyle = dark;
      g.beginPath(); g.moveTo(x - 1.7, 39); g.quadraticCurveTo(x - 2.6, 22, x, 7); g.quadraticCurveTo(x + 2.6, 22, x + 1.7, 39); g.closePath(); g.fill();
      line(g, x + s * 2.4, 31, x + s * 5, 20, 1.9, dark);
      blob(g, x, 39, 2.8, 3.6, dark);
    }
  });
}

// An emu's foot: three toes, the middle one the longest.
export function etrack() {
  return sheet(48, 48, (g) => {
    const dark = "#43342a";
    line(g, 24, 35, 24, 9, 3.2, dark); line(g, 24, 35, 12, 17, 2.8, dark); line(g, 24, 35, 36, 17, 2.8, dark);
    blob(g, 24, 36, 3.2, 3.2, dark);
  });
}

// What a camp leaves on its ground: chips of stone, bits of bone, and the
// black of a fire long cold.
export function flakes() {
  const r = rng(23), tones = ["#e9e4da", "#d2ccc0", "#bab3a5", "#8f8a80"];
  return sheet(32, 32, (g) => {
    for (let n = 0; n < 30; n++) {
      const a = r() * 6.28, d = r() * 13, x = 16 + Math.cos(a) * d, y = 16 + Math.sin(a) * d, s = 0.9 + r() * 1.5, t = r() * 6.28;
      g.fillStyle = tones[(r() * 4) | 0];
      g.beginPath(); g.moveTo(x + Math.cos(t) * s, y + Math.sin(t) * s); g.lineTo(x + Math.cos(t + 2.2) * s, y + Math.sin(t + 2.2) * s);
      g.lineTo(x + Math.cos(t + 4.1) * s * 0.8, y + Math.sin(t + 4.1) * s * 0.8); g.closePath(); g.fill();
    }
  });
}

export function bones() {
  const r = rng(29);
  return sheet(32, 32, (g) => {
    for (let n = 0; n < 15; n++) {
      const a = r() * 6.28, d = r() * 12, x = 16 + Math.cos(a) * d, y = 16 + Math.sin(a) * d, t = r() * 6.28, l = 1.5 + r() * 3;
      line(g, x, y, x + Math.cos(t) * l, y + Math.sin(t) * l, 1.3, r() > 0.35 ? "#e3dccb" : "#3b332c");
    }
  });
}

export function coldash() {
  const r = rng(31);
  return sheet(32, 32, (g) => {
    blob(g, 16, 16, 13, 11, "#2b2724"); blob(g, 18, 15, 7, 5, "#3a3531");
    for (let n = 0; n < 9; n++) blob(g, 8 + r() * 16, 8 + r() * 16, 0.9, 0.9, "#15120f");
  });
}

export function shells() {
  const r = rng(5);
  return sheet(32, 32, (g) => {
    for (let n = 0; n < 34; n++) {
      const a = r() * 6.28, d = r() * 12;
      g.save(); g.translate(16 + Math.cos(a) * d, 16 + Math.sin(a) * d); g.rotate(r() * 3);
      blob(g, 0, 0, 2.2, 1.3, r() > 0.4 ? "#e8e0d0" : "#bfb6a6"); g.restore();
    }
  });
}

export function sun() {
  return sheet(32, 32, (g) => { blob(g, 16, 16, 13, 13, "#fff4d0"); });
}

// A small bird: wings up, wings down, and standing on the ground.
export function bird() {
  const c = "#2a2420";
  const fly = (up) => sheet(12, 8, (g) => {
    blob(g, 6, 4.5, 1.6, 1.1, c);
    line(g, 6, 4.5, 1.5, up ? 1.2 : 6.6, 1.3, c); line(g, 6, 4.5, 10.5, up ? 1.2 : 6.6, 1.3, c);
  });
  const stand = sheet(12, 8, (g) => { blob(g, 6, 5, 2.4, 1.7, c); blob(g, 8.4, 3.4, 1.2, 1.1, c); line(g, 5.6, 6, 5.6, 8, 0.8, c); });
  return [fly(true), fly(false), stand];
}

// The moon at a phase: 0 new, 0.5 full. The lit side is drawn to the right
// and turned toward the sun where it is shown.
export function moon(phase) {
  const c = document.createElement("canvas"); c.width = c.height = 32;
  const g = c.getContext("2d"), d = g.createImageData(32, 32), edge = Math.cos(phase * Math.PI * 2);
  for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
    const u = (x - 15.5) / 14, v = (y - 15.5) / 14, o = (y * 32 + x) * 4;
    if (u * u + v * v > 1 || u < edge * Math.sqrt(1 - v * v)) continue;
    const mare = Math.sin(u * 7 + 1) * Math.sin(v * 6 - 2) > 0.45 ? 0.86 : 1;
    d.data[o] = 236 * mare; d.data[o + 1] = 232 * mare; d.data[o + 2] = 214 * mare; d.data[o + 3] = 255;
  }
  g.putImageData(d, 0, 0);
  return c;
}

// Light on water: short bright and dark strokes, made to repeat.
export function ripple() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"), r = rng(77);
  g.fillStyle = "#d9e2e6"; g.fillRect(0, 0, 64, 64);
  for (let n = 0; n < 150; n++) {
    const x = Math.floor(r() * 64), y = Math.floor(r() * 64), w = 2 + Math.floor(r() * 7);
    g.fillStyle = r() < 0.45 ? "#ffffff" : r() < 0.5 ? "#b9c8cf" : "#eef4f6";
    g.fillRect(x, y, w, 1); if (x + w > 64) g.fillRect(0, y, x + w - 64, 1);
  }
  return c;
}

// Cloud: soft noise in grey, made to repeat. How much of it counts as cloud
// is decided where it is shown.
export function cloud() {
  const N = 128, c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d"), d = g.createImageData(N, N), r = rng(4242);
  const grids = [4, 8, 16, 32].map((n) => ({ n, v: Float32Array.from({ length: n * n }, () => r()) }));
  const ease = (t) => t * t * (3 - 2 * t);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let sum = 0, amp = 0.5;
    for (const { n, v } of grids) {
      const fx = x / N * n, fy = y / N * n, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = ease(fx - x0), ty = ease(fy - y0);
      const at = (i, j) => v[((j + n) % n) * n + ((i + n) % n)];
      sum += amp * ((at(x0, y0) * (1 - tx) + at(x0 + 1, y0) * tx) * (1 - ty) + (at(x0, y0 + 1) * (1 - tx) + at(x0 + 1, y0 + 1) * tx) * ty);
      amp *= 0.5;
    }
    const o = (y * N + x) * 4, k = Math.round(Math.min(1, sum / 0.9375) * 255);
    d.data[o] = d.data[o + 1] = d.data[o + 2] = k; d.data[o + 3] = 255;
  }
  g.putImageData(d, 0, 0);
  return c;
}

// A snake on the ground, in two bends. The colours come from the caller.
export function snake(back, belly, mark) {
  const draw = (step) => sheet(48, 10, (g) => {
    g.lineCap = "round"; g.lineJoin = "round";
    const wave = (colour, wide, dy) => {
      g.strokeStyle = colour; g.lineWidth = wide; g.beginPath();
      for (let x = 3; x <= 41; x++) {
        const y = 6 + dy + Math.sin(x * 0.4 + (step ? Math.PI : 0)) * 1.8 * Math.min(1, (42 - x) / 6);
        if (x === 3) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
    };
    wave(belly, 3.4, 0.6); wave(back, 2.6, 0);
    if (mark) for (let x = 7; x < 38; x += 5) {
      g.fillStyle = mark; g.fillRect(x, 4.6 + Math.sin(x * 0.4 + (step ? Math.PI : 0)) * 1.8, 2, 2);
    }
    blob(g, 43.5, 6, 2.8, 1.7, back);                           // head
    g.fillStyle = "#1a1410"; g.fillRect(44, 5, 1, 1);
  });
  return pair(draw(false), draw(true));
}

// A goanna: long tail, long neck, low on its legs.
export function goanna(body, mark) {
  const draw = (step) => sheet(56, 14, (g) => {
    line(g, 2, 10.5, 12, 9.6, 1.3, body); line(g, 10, 9.8, 24, 8.4, 2.6, body);     // tail
    blob(g, 30, 8, 9, 2.9, body);                                                  // body
    line(g, 37, 7.6, 44, 5.8, 2.6, body);                                          // neck
    blob(g, 47, 5.2, 3.4, 1.7, body); line(g, 48, 5.4, 53, 5.9, 1.6, body);        // head and snout
    g.fillStyle = mark;
    for (let n = 0; n < 16; n++) g.fillRect(8 + n * 2.6, 6.4 + (n % 2) * 1.6 + (n < 5 ? 2.2 : 0), 1, 1);
    const a = step ? 2 : 0, d = "#3a3024";
    line(g, 25, 9.5, 23 - a, 13.4, 1.7, d); line(g, 26, 9.5, 28 + a, 13.4, 1.7, d);
    line(g, 35, 9.5, 34 + a, 13.4, 1.7, d); line(g, 36, 9.5, 38 - a, 13.4, 1.7, d);
    g.fillStyle = "#1a1410"; g.fillRect(48, 4.4, 1, 1);
  });
  return pair(draw(false), draw(true));
}

// A crocodile. "salt" is broad in the snout, "fresh" is drawn narrower,
// "land" stands higher on its legs and "wide" has the broadest snout of all.
// The shapes of the land one and the wide one are guesses.
export function crocodile(kind) {
  const body = kind === "fresh" ? "#6e6a4a" : kind === "land" ? "#6a5a40" : kind === "wide" ? "#5e5a46" : "#4e553e";
  const dark = kind === "fresh" ? "#4a4832" : kind === "land" ? "#46392a" : kind === "wide" ? "#3e3b2e" : "#33382a";
  const draw = (step) => sheet(68, 16, (g) => {
    const up = kind === "land" ? -3 : 0;
    line(g, 2, 10 + up, 14, 9.4 + up, 1.6, body); line(g, 12, 9.5 + up, 28, 8.6 + up, 3.4, body);    // tail
    blob(g, 36, 8.6 + up, 11, 3.2, body);                                                           // body
    blob(g, 49, 8 + up, 4.6, 2.4, body);                                                            // head
    line(g, 51, 8.4 + up, 64, 8.9 + up, kind === "fresh" ? 1.5 : kind === "land" ? 3 : kind === "wide" ? 3.8 : 2.5, body);    // snout
    g.fillStyle = dark;
    for (let x = 8; x < 46; x += 3) g.fillRect(x, 5.2 + up + (x < 26 ? (26 - x) * 0.14 : 0), 2, 1.4);   // the ridged back
    g.fillStyle = "#e8e0c0"; for (let x = 54; x < 64; x += 2) g.fillRect(x, 9.6 + up, 1, 1);          // teeth
    g.fillStyle = "#1a1410"; g.fillRect(49, 6.2 + up, 1.4, 1);
    const a = step ? 2 : 0, low = kind === "land" ? 15.5 : 13.5;
    line(g, 29, 10 + up, 27 - a, low, 2, dark); line(g, 31, 10 + up, 33 + a, low, 2, dark);
    line(g, 42, 10 + up, 41 + a, low, 2, dark); line(g, 44, 10 + up, 46 - a, low, 2, dark);
  });
  return pair(draw(false), draw(true));
}

// A crow or a raven: wings up, wings down, and standing. Plain black.
export function crow() {
  const c = "#14110f";
  const fly = (up) => sheet(18, 12, (g) => {
    blob(g, 9, 6.5, 2.8, 1.6, c); line(g, 11, 6.3, 14, 6.6, 1.4, c);
    line(g, 9, 6.5, 2, up ? 1.5 : 10, 2, c); line(g, 9, 6.5, 16, up ? 1.5 : 10, 2, c);
    line(g, 6.5, 6.8, 4, 7.4, 1.6, c);
  });
  const stand = sheet(18, 12, (g) => {
    blob(g, 8, 7, 4.2, 2.6, c); line(g, 5, 7.6, 1.5, 9, 2, c);          // body and tail
    blob(g, 12.2, 4.2, 2, 1.8, c); line(g, 13.5, 4.4, 16.6, 5, 1.5, c); // head and heavy bill
    line(g, 8, 9, 8, 12, 0.9, c); line(g, 9.6, 9, 9.6, 12, 0.9, c);
  });
  return [fly(true), fly(false), stand];
}

// A kite from below: long wings, held a little bent, and a notched tail.
export function kite() {
  const c = "#4a3626";
  return sheet(26, 12, (g) => {
    line(g, 2, 2.5, 8, 5.5, 2.2, c); line(g, 8, 5.5, 13, 6, 2.6, c);
    line(g, 24, 2.5, 18, 5.5, 2.2, c); line(g, 18, 5.5, 13, 6, 2.6, c);
    blob(g, 13, 6.2, 1.8, 2.6, c);
    g.fillStyle = c; g.beginPath(); g.moveTo(13, 7); g.lineTo(10.6, 12); g.lineTo(13, 10.6); g.lineTo(15.4, 12); g.closePath(); g.fill();
  });
}

// A golden orb web between two stems, with the spider at its middle.
export function web() {
  return sheet(64, 64, (g) => {
    line(g, 1.5, 0, 2.5, 64, 2, "#4a3a2a"); line(g, 62.5, 0, 61.5, 64, 2, "#4a3a2a");     // the two stems it hangs between
    line(g, 2, 14, 9, 8, 1.4, "#55623a"); line(g, 62, 22, 56, 15, 1.4, "#55623a");
    const silk = "#d9b84e", n = 14;
    for (let k = 0; k < n; k++) {
      const a = k / n * 6.283 + 0.2;
      line(g, 32, 32, 32 + Math.cos(a) * 30, 32 + Math.sin(a) * 30, 1, silk);
    }
    for (let ring = 6; ring <= 30; ring += 4) {
      g.strokeStyle = silk; g.lineWidth = 1; g.beginPath();
      for (let k = 0; k <= n; k++) {
        const a = k / n * 6.283 + 0.2, sag = ring - (k % 2 ? 0.8 : 0);
        const x = 32 + Math.cos(a) * sag, y = 32 + Math.sin(a) * sag;
        if (k) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.stroke();
    }
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {          // legs, banded
      const a = (k - 1.5) * 0.5;
      line(g, 32, 32, 32 + s * Math.cos(a) * 5, 32 + Math.sin(a) * 5, 1, "#2a2218");
      line(g, 32 + s * Math.cos(a) * 5, 32 + Math.sin(a) * 5, 32 + s * Math.cos(a) * 7.5, 32 + Math.sin(a) * 7.5 + 1, 1, "#c8a030");
    }
    blob(g, 32, 33.5, 1.8, 3.2, "#9a94a2"); blob(g, 32, 30, 1.4, 1.4, "#55505a");
  });
}

// A shark at the surface: the back fin, and the tip of the tail behind it.
export function fin() {
  const one = sheet(36, 12, (g) => {
    g.fillStyle = "#4c555c";
    g.beginPath(); g.moveTo(17, 12); g.quadraticCurveTo(22, 5, 26.5, 0.5); g.quadraticCurveTo(26, 7, 29, 12); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(3, 12); g.quadraticCurveTo(4, 8, 4.5, 5.5); g.quadraticCurveTo(6.5, 9, 9, 12); g.closePath(); g.fill();
    g.fillStyle = "#3a4248"; g.fillRect(26, 4, 1, 8);
  });
  return pair(one, one);
}

// Ground a fire has passed over.
export function burnt() {
  const r = rng(211);
  return sheet(48, 48, (g) => {
    blob(g, 24, 24, 22, 20, "#221d1a");
    for (let n = 0; n < 40; n++) blob(g, 4 + r() * 40, 5 + r() * 38, 1 + r() * 2, 1 + r() * 2, r() < 0.5 ? "#34302c" : "#15110f");
  });
}

// Three wooden spears stood together in the ground, points up.
export function spears() {
  return sheet(24, 56, (g) => {
    line(g, 5, 55, 11, 2, 1.6, "#6b4a2b");
    line(g, 12, 55, 12, 1, 1.6, "#7a5632");
    line(g, 19, 55, 14, 3, 1.6, "#5e4126");
    line(g, 11, 2, 11.3, 0.5, 1, "#3a2a1a"); line(g, 12, 1, 12, 0, 1, "#3a2a1a"); line(g, 14, 3, 13.8, 1.2, 1, "#3a2a1a");
  });
}

// A scrape in the ground with a clutch of large dark eggs.
export function nest() {
  return sheet(32, 16, (g) => {
    blob(g, 16, 12, 14, 4, "#7a6a48");
    for (const [x, y] of [[9, 10], [14, 8.5], [19.5, 9], [24, 10.5], [12, 12], [17.5, 12.5], [22, 13]]) {
      blob(g, x, y, 2.8, 2.1, "#27382f"); blob(g, x - 0.7, y - 0.7, 1, 0.7, "#3f5547");
    }
    line(g, 2, 13, 6, 9, 1, "#9a8a5a"); line(g, 30, 13, 27, 9, 1, "#9a8a5a");
  });
}

// Freshwater mussels in the mud at the water's edge: dark shells, some open.
export function mussels() {
  const r = rng(11);
  return sheet(32, 32, (g) => {
    for (let n = 0; n < 16; n++) {
      const a = r() * 6.28, d = r() * 12;
      g.save(); g.translate(16 + Math.cos(a) * d, 16 + Math.sin(a) * d); g.rotate(r() * 3);
      blob(g, 0, 0, 2.8, 1.5, r() > 0.3 ? "#2c2a26" : "#4a443a");
      if (r() > 0.7) blob(g, 0.4, -0.2, 1.6, 0.7, "#cfc8ba");
      g.restore();
    }
  });
}

// Likenesses of ancient pictures that are shown to the public where they
// stand. Each is drawn here for the game. None is a copy of a photograph,
// and none shows an Ancestral Being or a human figure. `js/dreaming.js`
// says whose each one is and where the real one can be seen.

// A thylacine in side view, head to the left.
function tiger() {
  const p = new Path2D();
  const at = [[16, 33], [24, 28.2], [26.6, 25.4], [28.6, 28], [33, 28.4], [48, 27], [63, 29], [84, 33.6], [84, 34.6], [65, 34.4],
    [64.6, 38], [66.6, 43], [64.6, 48], [61.4, 48], [62, 43.2], [58, 38.6], [40, 39.2], [38.6, 48], [35.4, 48], [35.2, 39.4],
    [31, 37.4], [22, 36.6], [25.6, 34.4]];
  p.moveTo(at[0][0], at[0][1]);
  for (const [x, y] of at.slice(1)) p.lineTo(x, y);
  p.closePath();
  return p;
}

function face(g, rock, light, dark) {
  g.fillStyle = rock;
  g.beginPath(); g.moveTo(3, 64); g.quadraticCurveTo(0, 20, 22, 8); g.quadraticCurveTo(50, -2, 78, 9);
  g.quadraticCurveTo(97, 22, 93, 64); g.closePath(); g.fill();
  blob(g, 30, 15, 15, 5, light); blob(g, 68, 52, 17, 6, dark); blob(g, 20, 50, 9, 5, dark);
}

export function rockart(kind, bare) {
  const r = rng(kind.length * 131 + 7);
  // Ubirr: a thylacine in red ochre on a wall of pale sandstone.
  if (kind === "ubirr") return sheet(288, 192, (g) => {
    g.scale(3, 3);
    face(g, "#c9925c", "#d6a672", "#bb8350");
    blob(g, 50, 36, 34, 15, "#cf9a64");
    if (bare) return;                     // the rock before the painter came
    const p = tiger(), red = "#8a2f1c";
    g.fillStyle = "#b76a44"; g.fill(p);
    g.save(); g.clip(p);
    for (let x = 40; x <= 66; x += 3.2) line(g, x, 24, x + 0.8, 42, 1, red);
    g.restore();
    g.strokeStyle = red; g.lineWidth = 1.1; g.lineJoin = "round"; g.stroke(p);
  });
  // Murujuga: a thylacine pecked through the dark skin of the rock.
  if (kind === "murujuga") return sheet(288, 192, (g) => {
    g.scale(3, 3);
    face(g, "#6b3a2a", "#7a4532", "#5d3124");
    const p = tiger();
    g.fillStyle = "#a9805f"; g.fill(p);
    for (let n = 0; n < 900; n++) {
      const x = 14 + r() * 72, y = 23 + r() * 27;
      if (g.isPointInPath(p, x * 3, y * 3)) blob(g, x, y, 0.55, 0.55, r() < 0.5 ? "#d2b392" : "#bf9a78");
    }
    for (let x = 42; x <= 64; x += 3.6) line(g, x, 29.5, x + 0.5, 34, 0.9, "#6b3a2a");
  });
  // The Kimberley: a kangaroo in outline, its body filled with strokes.
  if (kind === "kangaroo") return sheet(288, 192, (g) => {
    g.scale(3, 3);
    face(g, "#d3b39b", "#dfc3ad", "#c5a48d");
    if (bare) return;
    const ink = "#6a2b38", p = new Path2D();
    const at = [[84, 19], [79, 22.5], [73, 26], [69, 34], [59, 41], [58.5, 47], [51, 52.5], [63, 55], [63, 56.6], [45, 56.6], [42, 52],
      [38, 46], [30, 48.5], [8, 57], [8, 55], [29, 42], [39, 32], [53, 24], [64, 20], [70, 15], [69.6, 6.5], [72.8, 11.6], [75, 6], [77, 12.6], [81, 15.4]];
    p.moveTo(at[0][0], at[0][1]);
    for (const [x, y] of at.slice(1)) p.lineTo(x, y);
    p.closePath();
    g.fillStyle = "#d9bca6"; g.fill(p);
    g.save(); g.clip(p);
    for (let n = 0; n < 150; n++) {
      const x = 8 + r() * 74, y = 8 + r() * 50, a = -0.5 + (r() - 0.5) * 1.1, l = 3 + r() * 5;
      line(g, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 0.55, ink);
    }
    g.restore();
    g.strokeStyle = ink; g.lineWidth = 1; g.lineJoin = "round"; g.stroke(p);
    line(g, 68.5, 31, 74, 37.5, 0.9, ink); line(g, 74, 37.5, 76.4, 36.4, 0.9, ink);   // the small arm
    g.beginPath(); g.moveTo(58.5, 47); g.quadraticCurveTo(50, 38, 41, 36); g.stroke();   // the line of the thigh
  });
  // Elvina, near Sydney: an emu cut as a groove into a flat sheet of sandstone.
  return sheet(192, 192, (g) => {
    g.scale(2, 2);
    g.fillStyle = "#b3a388";
    g.beginPath(); g.moveTo(6, 30); g.quadraticCurveTo(30, 4, 70, 10); g.quadraticCurveTo(94, 20, 90, 58);
    g.quadraticCurveTo(92, 88, 54, 90); g.quadraticCurveTo(10, 94, 5, 62); g.closePath(); g.fill();
    blob(g, 34, 26, 18, 8, "#bdae94"); blob(g, 64, 72, 16, 8, "#a69679"); blob(g, 20, 66, 8, 6, "#a69679");
    line(g, 8, 44, 40, 40, 0.5, "#93846a"); line(g, 40, 40, 60, 22, 0.5, "#93846a"); line(g, 52, 88, 66, 62, 0.5, "#93846a");
    if (bare) return;
    const p = new Path2D();
    p.moveTo(16, 60); p.quadraticCurveTo(22, 44, 44, 44); p.quadraticCurveTo(54, 44, 60, 40);   // the back
    p.quadraticCurveTo(70, 34, 78, 26); p.lineTo(86, 25);                                         // the neck and beak
    p.lineTo(80, 29); p.quadraticCurveTo(72, 40, 62, 48); p.quadraticCurveTo(46, 60, 16, 60);   // the breast and belly
    for (const [wide, colour] of [[2.6, "#8c7d63"], [1.3, "#6f614b"]]) {
      g.strokeStyle = colour; g.lineWidth = wide; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(p);
      line(g, 30, 60, 18, 74, wide, colour);                                   // the leg, trailing
      for (const [x, y] of [[12, 76], [15, 80], [20, 80]]) line(g, 18, 74, x, y, wide, colour);
      g.beginPath(); g.arc(26, 54, 1.6, 0, Math.PI * 2); g.stroke();
    }
  });
}

// A fish in the X-ray manner: the shape laid down first, then what is
// inside it drawn in ochre. Nose to the left. `kind` 0 is banded, 1 has
// its gut drawn, 2 is deep in the body.
function xfish(g, cx, cy, len, tilt, body, ink, kind) {
  const h = len * (kind === 2 ? 0.3 : 0.2);
  g.save(); g.translate(cx, cy); g.rotate(tilt);
  const p = new Path2D();
  p.moveTo(-len / 2, 0);
  p.quadraticCurveTo(-len * 0.2, -h * 1.5, len * 0.3, -h * 0.35);
  p.lineTo(len / 2, -h * 0.9); p.lineTo(len * 0.44, 0); p.lineTo(len / 2, h * 0.9); p.lineTo(len * 0.3, h * 0.35);
  p.quadraticCurveTo(-len * 0.2, h * 1.5, -len / 2, 0);
  g.fillStyle = body; g.fill(p);
  line(g, -len * 0.05, -h * 0.95, len * 0.03, -h * 1.5, 0.5, body); line(g, -len * 0.1, h * 0.95, -len * 0.03, h * 1.45, 0.5, body);   // fins
  g.save(); g.clip(p);
  line(g, -len * 0.3, 0, len * 0.42, 0, 0.5, ink);                                   // the backbone
  for (let x = -len * 0.26; x < len * 0.3; x += len * 0.05) {                         // the ribs
    line(g, x, 0, x + len * 0.03, -h * 0.8, 0.3, ink); line(g, x, 0, x + len * 0.03, h * 0.8, 0.3, ink);
  }
  g.strokeStyle = ink;
  if (kind === 1) { g.lineWidth = 0.45; g.beginPath(); g.ellipse(-len * 0.05, h * 0.42, len * 0.15, h * 0.3, 0, 0, 6.3); g.stroke(); }   // the gut
  if (kind === 0) for (const x of [-0.12, 0.08, 0.25]) { line(g, x * len, -h * 1.3, x * len, h * 1.3, 0.5, ink); line(g, x * len + 1.2, -h * 1.3, x * len + 1.2, h * 1.3, 0.5, ink); }
  g.lineWidth = 0.5; g.beginPath(); g.arc(-len * 0.5, 0, len * 0.2, -1.2, 1.2); g.stroke();    // the gill
  g.restore();
  g.strokeStyle = ink; g.lineWidth = 0.6; g.lineJoin = "round"; g.stroke(p);
  blob(g, -len * 0.41, -h * 0.25, 0.6, 0.6, ink);
  g.restore();
}

// A long-necked turtle seen from above, in the same manner.
function xturtle(g, cx, cy, size, tilt, body, ink) {
  g.save(); g.translate(cx, cy); g.rotate(tilt);
  g.strokeStyle = body; g.lineCap = "round";
  g.lineWidth = size * 0.14; g.beginPath(); g.moveTo(size * 0.4, 0); g.quadraticCurveTo(size * 0.8, -size * 0.16, size * 1.05, -size * 0.05); g.stroke();
  blob(g, size * 1.12, -size * 0.05, size * 0.11, size * 0.085, body);
  for (const [x, y] of [[0.3, -0.42], [0.3, 0.42], [-0.32, -0.4], [-0.32, 0.4]]) {
    g.lineWidth = size * 0.12; g.beginPath(); g.moveTo(x * size * 0.7, y * size * 0.7); g.lineTo(x * size * 1.2, y * size * 1.3); g.stroke();
  }
  g.lineWidth = size * 0.06; g.beginPath(); g.moveTo(-size * 0.5, 0); g.lineTo(-size * 0.74, 0); g.stroke();
  const shell = new Path2D(); shell.ellipse(0, 0, size * 0.52, size * 0.4, 0, 0, 6.3);
  g.fillStyle = body; g.fill(shell);
  g.save(); g.clip(shell);
  line(g, -size * 0.5, 0, size * 0.5, 0, 0.45, ink);
  for (let x = -0.4; x <= 0.41; x += 0.2) line(g, x * size, -size * 0.4, x * size, size * 0.4, 0.4, ink);
  g.strokeStyle = ink; g.lineWidth = 0.4; g.beginPath(); g.ellipse(0, 0, size * 0.4, size * 0.28, 0, 0, 6.3); g.stroke();
  g.restore();
  g.strokeStyle = ink; g.lineWidth = 0.6; g.stroke(shell);
  g.restore();
}

// The wall of X-ray paintings at Ubirr: three fish and two turtles, each
// a likeness of a painting that is shown to the public there.
export function xraywall(bare) {
  return sheet(480, 192, (g) => {
    g.scale(3, 3);
    g.fillStyle = "#7a4a3c";
    g.beginPath(); g.moveTo(2, 64); g.quadraticCurveTo(0, 22, 20, 9); g.quadraticCurveTo(80, -3, 140, 8);
    g.quadraticCurveTo(160, 20, 158, 64); g.closePath(); g.fill();
    blob(g, 40, 14, 22, 5, "#875646"); blob(g, 112, 54, 30, 7, "#6c4034"); blob(g, 22, 52, 12, 6, "#6c4034"); blob(g, 132, 20, 14, 6, "#845343");
    if (bare) return;
    xfish(g, 46, 25, 56, -0.1, "#e6ddd0", "#7b2c2c", 0);
    xfish(g, 40, 49, 36, 0.1, "#d9a84a", "#8a2f1c", 1);
    xfish(g, 96, 44, 38, -0.05, "#dccbb4", "#9a3324", 2);
    xturtle(g, 108, 19, 15, -0.45, "#d9a23c", "#8a2f1c");
    xturtle(g, 138, 44, 12, -1.25, "#e4dccf", "#7b2c2c");
  });
}

// Great landforms, seen far off. Each is a plain shape against the sky and
// nothing more: no face of the rock is drawn in detail.
export function landform(kind, white) {
  const r = rng(kind.length * 977 + 13);
  const shape = (g, pts, colour) => { g.fillStyle = colour; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const [x, y] of pts.slice(1)) g.lineTo(x, y); g.closePath(); g.fill(); };
  if (kind === "uluru") return sheet(440, 50, (g) => {
    const top = [[4, 50], [10, 34], [22, 20], [40, 12], [70, 8], [120, 6], [170, 8], [220, 5], [280, 7], [330, 6], [380, 10], [408, 18], [424, 30], [436, 50]];
    shape(g, top, "#a9502c");
    shape(g, top.map(([x, y]) => [x, Math.min(50, y + 0)]).slice(2, 12).concat([[380, 24], [280, 20], [170, 22], [70, 22], [40, 26]]), "#b96136");
  });
  if (kind === "katatjuta") return sheet(440, 80, (g) => {
    const dome = (cx, w, h, colour) => { g.fillStyle = colour; g.beginPath(); g.moveTo(cx - w, 80); g.bezierCurveTo(cx - w, 80 - h * 1.25, cx + w, 80 - h * 1.25, cx + w, 80); g.fill(); };
    for (const [cx, w, h] of [[60, 50, 40], [150, 60, 58], [330, 70, 46], [400, 36, 30]]) dome(cx, w, h, "#96472a");
    for (const [cx, w, h] of [[105, 46, 52], [215, 62, 76], [282, 44, 60], [366, 40, 40], [28, 26, 24]]) dome(cx, w, h, "#ab5530");
    for (const [cx, w, h] of [[215, 40, 60], [105, 28, 40], [282, 26, 46]]) dome(cx - 6, w, h, "#b96236");
  });
  if (kind === "karlukarlu") return sheet(400, 86, (g) => {
    for (const [x, y, rx, ry] of [[50, 62, 40, 26], [120, 66, 30, 20], [190, 56, 46, 30], [270, 66, 34, 20], [340, 60, 42, 26], [186, 20, 22, 17], [346, 26, 16, 13]]) {
      blob(g, x, y, rx, ry, "#a85c36"); blob(g, x - rx * 0.15, y - ry * 0.2, rx * 0.75, ry * 0.7, "#bd7146");
    }
    g.clearRect(118, 40, 3, 50);                                   // one boulder split through
  });
  if (kind === "purnululu") return sheet(440, 66, (g) => {
    const domes = [[40, 34, 40], [100, 40, 52], [165, 36, 44], [228, 44, 60], [296, 38, 50], [356, 36, 42], [410, 30, 32]];
    for (const [cx, w, h] of domes) {
      const p = new Path2D(); p.moveTo(cx - w, 66); p.bezierCurveTo(cx - w, 66 - h * 1.3, cx + w, 66 - h * 1.3, cx + w, 66);
      g.save(); g.clip(p);
      g.fillStyle = "#c27338"; g.fillRect(cx - w, 0, w * 2, 66);
      g.fillStyle = "#5c4a40"; for (let y = 66 - h + 5; y < 66; y += 9) g.fillRect(cx - w, y, w * 2, 3.4);
      g.restore();
    }
  });
  if (kind === "kandimalal") return sheet(440, 20, (g) => {
    const pts = [[0, 20]];
    for (let x = 0; x <= 440; x += 20) pts.push([x, 20 - (4 + 10 * Math.sin(Math.PI * x / 440) * (0.85 + 0.15 * r()))]);
    pts.push([440, 20]);
    shape(g, pts, "#94623f");
    shape(g, pts.map(([x, y]) => [x, Math.min(20, y + 6)]), "#a67449");
  });
  if (kind === "burringurrah") return sheet(440, 50, (g) => {   // one long rise, steeper at one end
    const top = [[0, 50], [14, 42], [40, 33], [80, 25], [130, 17], [190, 10], [240, 6], [285, 5], [330, 9], [370, 17], [400, 28], [424, 40], [440, 50]];
    shape(g, top, "#7d4f3a");
    shape(g, top.map(([x, y]) => [x, Math.min(50, y + 12 + (x % 3))]), "#96623f");
    for (const x of [96, 168, 252, 318, 372]) shape(g, [[x, 50], [x + 5, 26 + (x % 7)], [x + 9, 50]], "#6f4532");   // gullies down its side
  });
  if (kind === "kosciuszko") return sheet(440, 48, (g) => {     // a high, rounded range
    const ridge = (base, tall, colour, shift) => {
      const pts = [[0, 48]];
      for (let x = 0; x <= 440; x += 20) pts.push([x, 48 - (base + tall * (0.5 + 0.5 * Math.sin(x / 61 + shift)) * Math.sin(Math.PI * x / 440))]);
      pts.push([440, 48]); shape(g, pts, colour); return pts;
    };
    const far = ridge(10, 30, white ? "#3f4d5a" : "#6d7a78", 0.4);                      // the crest, dark against a pale sky
    if (white) shape(g, far.map(([x, y]) => [x, Math.min(48, y + 2.2)]), "#dfe6ec");   // the far haze pales everything, so the shading is strong
    shape(g, far.map(([x, y]) => [x, Math.min(48, y + 9)]), white ? "#7d90a2" : "#78866f");
    if (white) for (const x of [70, 150, 236, 300, 372]) shape(g, [[x, 48 - 22], [x + 9, 48 - 30 + (x % 5)], [x + 16, 48 - 21]], "#2f3a43");   // bare rock through the snow
    ridge(4, 20, white ? "#a9b9c6" : "#667560", 2.1);
    ridge(2, 10, "#58664f", 4.0);                               // the wooded foot of the range, clear of snow
  });
  if (kind === "watarrka") return sheet(440, 42, (g) => {       // a wall of cliff, cut by the canyon's mouth
    const wall = [[0, 42], [0, 16], [30, 12], [70, 13], [120, 9], [176, 10], [196, 12], [200, 42]];
    const other = [[226, 42], [230, 13], [262, 9], [320, 11], [372, 8], [410, 13], [440, 17], [440, 42]];
    shape(g, wall, "#a4532e"); shape(g, other, "#a4532e");
    shape(g, [[0, 42], [0, 27], [200, 26], [200, 42]], "#8a4326"); shape(g, [[226, 42], [229, 26], [440, 28], [440, 42]], "#8a4326");   // scree under the face
    for (const x of [44, 92, 150, 250, 300, 356, 404]) blob(g, x, 11 - (x % 4), 14, 5, "#b8663a");            // domes along the rim
    shape(g, [[200, 42], [198, 14], [213, 30], [229, 14], [226, 42]], "#5e2f1e");                              // the cleft, in shadow
  });
  if (kind === "nemangkawi") return sheet(440, 90, (g) => {     // a wall of bare limestone, with ice on its shoulders
    const top = [[0, 90], [20, 70], [50, 58], [82, 62], [112, 40], [140, 46], [168, 24], [196, 30], [222, 6], [246, 22], [270, 18], [300, 38], [328, 34], [360, 54], [392, 60], [420, 74], [440, 90]];
    shape(g, top, "#5d6166");
    shape(g, top.map(([x, y]) => [x, Math.min(90, y + 26)]), "#6e7378");
    shape(g, top.map(([x, y]) => [x, Math.min(90, y + 56)]), "#4c5a4a");                                       // forest far below
    for (const [x, y, w] of [[150, 40, 34], [262, 32, 40], [318, 48, 30], [100, 56, 24]]) shape(g, [[x - w / 2, y + 6], [x - w / 4, y - 3], [x + w / 4, y - 1], [x + w / 2, y + 7], [x, y + 11]], "#eef2f5");
  });
  return sheet(440, 70, (g) => {                                // Ikara: a wall of tilted rock
    const pts = [[0, 70]];
    for (let x = 0; x <= 440; x += 22) pts.push([x, 70 - (24 + 30 * Math.sin(Math.PI * x / 440) + (x % 44 ? 9 : -3) + r() * 6)]);
    pts.push([440, 70]);
    shape(g, pts, "#77675f");
    shape(g, pts.map(([x, y]) => [x, Math.min(70, y + 20)]), "#857469");
  });
}

// Made things, each drawn plain. No carving, paint or pattern is put on any
// of them: the game makes up no design.
export function fish() {                 // seen from above, head to the top
  return sheet(16, 40, (g) => {
    const dark = "#16242b";
    blob(g, 8, 17, 3.4, 12, dark);
    g.fillStyle = dark; g.beginPath(); g.moveTo(8, 26); g.lineTo(3, 39); g.lineTo(13, 39); g.closePath(); g.fill();
  });
}

export function boomerang() {
  return sheet(40, 40, (g) => {
    g.lineCap = "round";
    g.strokeStyle = "#7a5632"; g.lineWidth = 3.4; g.beginPath(); g.arc(18, 40, 22, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
    g.strokeStyle = "#5e4126"; g.lineWidth = 3; g.beginPath(); g.arc(24, 46, 22, Math.PI * 1.22, Math.PI * 1.78); g.stroke();
  });
}

export function thrower() {
  return sheet(12, 44, (g) => { line(g, 6, 43, 6, 5, 2.6, "#6b4a2b"); line(g, 6, 6, 9, 2, 1.6, "#3a2a1a"); });
}

export function grindstone() {
  const r = rng(41);
  return sheet(40, 40, (g) => {
    blob(g, 20, 22, 15, 10, "#9c958a"); blob(g, 19, 21, 10, 6, "#b6afa3");
    blob(g, 27, 18, 4.6, 3.6, "#6f6a62");
    for (let n = 0; n < 12; n++) blob(g, 12 + r() * 12, 18 + r() * 7, 0.7, 0.7, "#e9dfc2");
  });
}

export function axe() {
  return sheet(40, 40, (g) => {
    line(g, 7, 33, 29, 13, 2.4, "#6b4a2b");
    blob(g, 30, 12, 5.4, 3.8, "#59605d"); line(g, 34, 9, 35.5, 14, 1.2, "#cfd5d2");
  });
}

export function didj() {
  return sheet(64, 64, (g) => { line(g, 8, 55, 55, 12, 4.6, "#7a5632"); blob(g, 56, 11, 3, 3, "#2e2118"); blob(g, 8, 55, 2, 2, "#2e2118"); });
}

export function dugout() {
  return sheet(120, 22, (g) => {
    g.fillStyle = "#5b4330"; g.beginPath(); g.moveTo(2, 6); g.quadraticCurveTo(10, 20, 26, 20); g.lineTo(96, 20); g.quadraticCurveTo(112, 20, 118, 5);
    g.lineTo(110, 8); g.lineTo(10, 8); g.closePath(); g.fill();
    line(g, 12, 9.5, 108, 9.5, 1.4, "#33251a");
  });
}
