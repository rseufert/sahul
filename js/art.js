// The pictures: every plant, animal and person in the walk is a small
// drawing made here, in code, and shown as a flat card that faces you.
// People are plain dark figures on purpose. The game does not invent faces.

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

export function person(pose, seed) {
  const r = rng(seed);
  const c = ["#2e1c12", "#35211a", "#281810"][(r() * 3) | 0];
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
