// The sound of the country on foot, and of the opening screen. Everything
// is made here from noise and plain tones; there are no recordings. The bird
// and insect calls are generic and are not meant as any one species. The
// opening screen's drone is plain tones too: it is no instrument, and it is
// no one's music.

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const KEY = "sahul.sound";

// An iPhone keeps Web Audio silent under the ringer switch unless the page
// has also played an ordinary audio element. A third of a second of silence
// does it.
function silence() {
  const n = 2700, b = new Uint8Array(44 + n), v = new DataView(b.buffer);
  const put = (o, s) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); };
  put(0, "RIFF"); v.setUint32(4, 36 + n, true); put(8, "WAVEfmt "); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true);
  v.setUint16(32, 1, true); v.setUint16(34, 8, true); put(36, "data"); v.setUint32(40, n, true);
  b.fill(128, 44);
  return URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
}

export function createSound() {
  let ac = null, out = null, bus = null, noise = null, tag = null, meter = null;
  let muted = false;
  try { muted = localStorage.getItem(KEY) === "off"; } catch (e) { /* no storage */ }
  const phone = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
  const level = phone ? 2.2 : 1.3;
  const beds = {};                       // the steady sounds, each a gain to set
  const due = { crackle: 0, bird: 2, hush: 0 };
  let on = false, insects = null;

  const resume = () => { if (ac && ac.state !== "running") { try { const p = ac.resume(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* later */ } } };

  // Call from inside a tap or a click.
  function start() {
    if (ac) { resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try { ac = new AC(); } catch (e) { ac = null; return; }
    try {
      tag = document.createElement("audio");
      tag.setAttribute("playsinline", ""); tag.src = silence();
      const p = tag.play(); if (p && p.catch) p.catch(() => {});
    } catch (e) { /* no audio element */ }
    // No sound from a tab that is not being looked at.
    document.addEventListener("visibilitychange", () => { if (!document.hidden) resume(); else if (ac.state === "running") { try { const p = ac.suspend(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* stays on */ } } });
    for (const ev of ["touchend", "pointerup", "keydown"]) document.addEventListener(ev, resume, { passive: true });
    resume();

    const squash = ac.createDynamicsCompressor();
    squash.threshold.value = -16; squash.ratio.value = 5;
    out = ac.createGain(); out.gain.value = 0;
    bus = ac.createGain(); bus.gain.value = level;
    bus.connect(out); out.connect(squash); squash.connect(ac.destination);
    meter = ac.createAnalyser(); meter.fftSize = 2048; squash.connect(meter);       // for checking that there is sound

    const len = ac.sampleRate * 3, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    noise = buf;
    const loop = () => { const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; s.start(0, Math.random() * 2.5); return s; };
    const band = (type, hz, q, to) => {
      const f = ac.createBiquadFilter(), g = ac.createGain();
      f.type = type; f.frequency.value = hz; f.Q.value = q; g.gain.value = 0;
      loop().connect(f); f.connect(g); g.connect(to || bus);
      return { f, g };
    };
    const slow = (hz, depth, param) => {           // a slow swell on a filter or a gain
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = hz; g.gain.value = depth; o.connect(g); g.connect(param); o.start();
    };

    // Wind: a low moan, and a hiss through the leaves above it.
    beds.wind = band("bandpass", phone ? 620 : 420, 0.7);
    slow(0.13, 130, beds.wind.f.frequency);
    beds.hiss = band("bandpass", 2600, 0.6);
    slow(0.21, 500, beds.hiss.f.frequency);
    // Water lapping at an edge: a swell that comes and goes.
    const lap = ac.createGain(); lap.gain.value = 0.55; lap.connect(bus);
    slow(0.31, 0.45, lap.gain);
    beds.water = band("bandpass", 1500, 0.5, lap);
    slow(0.47, 420, beds.water.f.frequency);
    // Rain.
    beds.rain = band("highpass", 2200, 0.3);
    // The fire: a soft roar here, and crackles added as they come.
    beds.pan = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain();
    beds.fireOut = ac.createGain(); beds.fireOut.gain.value = 0;
    beds.fireOut.connect(beds.pan); beds.pan.connect(bus);
    const roar = band("bandpass", 700, 0.4, beds.fireOut); roar.g.gain.value = 0.16;
    // Insects at night: two thin tones, pulsed.
    insects = ac.createGain(); insects.gain.value = 0; insects.connect(bus);
    for (const [hz, rate, amount] of [[4300, 27, 0.05], [5150, 19, 0.035], [3600, 33, 0.03]]) {
      const o = ac.createOscillator(), g = ac.createGain(), pulse = ac.createOscillator(), pg = ac.createGain();
      o.frequency.value = hz; g.gain.value = amount; pulse.type = "square"; pulse.frequency.value = rate; pg.gain.value = amount;
      pulse.connect(pg); pg.connect(g.gain); o.connect(g); g.connect(insects); o.start(); pulse.start();
      slow(0.09 + rate * 0.004, amount * 0.6, g.gain);
    }
    // The opening screen's drone: a low note, the fifth above it and their
    // octaves. Each is two tones a hair apart, so it beats slowly, and each
    // swells at its own pace, so the whole rises and falls and never
    // repeats. A phone cannot play the lowest of it, so there the upper
    // tones are louder.
    beds.drone = ac.createGain(); beds.drone.gain.value = 0; beds.drone.connect(bus);
    const swell = ac.createGain(); swell.gain.value = 0.62; swell.connect(beds.drone);
    slow(0.043, 0.3, swell.gain);
    const soft = ac.createBiquadFilter(); soft.type = "lowpass"; soft.frequency.value = 900; soft.Q.value = 0.4; soft.connect(swell);
    slow(0.031, 260, soft.frequency);
    for (const [hz, amount, rate, apart] of [[55, 0.5, 0.05, 0.19], [82.5, 0.34, 0.071, 0.27], [110, 0.3, 0.043, 0.23], [165, 0.2, 0.09, 0.31],
      [220, 0.16, 0.061, 0.37], [330, 0.1, 0.083, 0.29], [440, 0.06, 0.11, 0.41], [660, 0.03, 0.13, 0.33]]) {
      const loud = amount * (phone && hz >= 300 ? 3 : phone && hz >= 160 ? 1.6 : 1);
      const g = ac.createGain(); g.gain.value = loud * 0.6; g.connect(soft);
      slow(rate, loud * 0.4, g.gain);
      for (const off of [-apart / 2, apart / 2]) {
        const o = ac.createOscillator(); o.type = hz < 100 ? "sine" : "triangle"; o.frequency.value = hz + off;
        o.connect(g); o.start();
      }
    }
    setOn(on);
  }

  function setOn(v) {
    on = v;
    if (!ac) return;
    out.gain.setTargetAtTime(on && !muted ? 1 : 0, ac.currentTime, 0.25);
  }

  // A short burst of noise through a filter: a crackle, a footfall, a wingbeat.
  function burst(when, hz, q, loud, length, to, type) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; f.type = type || "bandpass"; f.frequency.value = hz; f.Q.value = q;
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(loud, when + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, when + length);
    s.connect(f); f.connect(g); g.connect(to || bus);
    s.start(when, Math.random() * 2.5, length + 0.05);
  }

  // One bird call: a few notes that slide. No two quite the same.
  function call(loud) {
    const t0 = ac.currentTime + 0.02, pan = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain();
    if (pan.pan) pan.pan.value = Math.random() * 1.8 - 0.9;
    pan.connect(bus);
    const far = 0.25 + Math.random() * 0.75, kind = Math.floor(Math.random() * 4);
    const notes = kind === 0 ? 1 + Math.floor(Math.random() * 2) : kind === 1 ? 3 + Math.floor(Math.random() * 4) : kind === 2 ? 2 : 6 + Math.floor(Math.random() * 6);
    const base = [2100, 3200, 1500, 4200][kind] * (0.8 + Math.random() * 0.5);
    let t = t0;
    for (let n = 0; n < notes; n++) {
      const o = ac.createOscillator(), g = ac.createGain();
      const len = kind === 3 ? 0.035 : kind === 2 ? 0.22 : 0.07 + Math.random() * 0.08;
      const from = base * (kind === 2 ? (n ? 0.78 : 1) : 1 + (Math.random() - 0.5) * 0.25), to = from * (kind === 0 ? 0.7 : kind === 1 ? 1.25 : kind === 2 ? 0.96 : 1.1);
      o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud * far * 0.13, t + len * 0.25);
      g.gain.exponentialRampToValueAtTime(0.0005, t + len);
      o.connect(g); g.connect(pan); o.start(t); o.stop(t + len + 0.02);
      t += len + (kind === 3 ? 0.02 : 0.05 + Math.random() * 0.06);
    }
  }

  // Called every frame of the walk with how much of each sound there is, 0 to 1.
  function frame(dt, mix) {
    if (!ac || !on || muted || ac.state !== "running") return;
    const now = ac.currentTime, set = (param, v) => param.setTargetAtTime(v, now, 0.3);
    set(beds.wind.g.gain, 0.05 + mix.wind * (phone ? 0.42 : 0.34));
    set(beds.hiss.g.gain, mix.wind * mix.leaves * 0.11);
    set(beds.water.g.gain, mix.water * 0.4);
    set(beds.rain.g.gain, mix.rain * 0.06);
    set(beds.fireOut.gain, mix.fire);
    if (beds.pan.pan) set(beds.pan.pan, clamp(mix.pan, -1, 1) * 0.8);
    set(insects.gain, mix.insects);
    beds.drone.gain.setTargetAtTime((mix.drone || 0) * (phone ? 0.075 : 0.07), now, 1.2);
    due.crackle -= dt;
    if (due.crackle <= 0 && mix.fire > 0.02) {
      due.crackle = 0.03 + Math.random() * 0.35;
      burst(now + 0.01, 1400 + Math.random() * 3200, 1.5, 0.25 + Math.random() * 0.5, 0.02 + Math.random() * 0.05, beds.fireOut);
      if (Math.random() < 0.08) burst(now + 0.03, 900, 0.8, 0.8, 0.12, beds.fireOut);        // a log shifting
    }
    due.bird -= dt;
    if (due.bird <= 0) {
      due.bird = mix.birds > 0.02 ? (0.5 + Math.random() * 5) / (0.25 + mix.birds * 1.6) : 2;
      if (mix.birds > 0.02) call(0.5 + mix.birds * 0.5);
    }
  }

  // A footfall. On dry ground a soft scuff; in the shallows a splash.
  function foot(wading) {
    if (!ac || !on || muted) return;
    const t = ac.currentTime + 0.005;
    if (wading) { burst(t, 2400, 0.5, 0.22, 0.16); burst(t + 0.05, 1300, 0.7, 0.12, 0.2); }
    else burst(t, 700 + Math.random() * 300, 0.9, 0.2, 0.07);
  }

  // Animals breaking into a run.
  function thump(far) {
    if (!ac || !on || muted) return;
    const loud = clamp(1 - far / 60, 0.1, 1) * 0.5;
    for (let n = 0; n < 6; n++) burst(ac.currentTime + 0.02 + n * (0.1 + Math.random() * 0.05), 380 + Math.random() * 120, 1.2, loud * (1 - n * 0.12), 0.07, null, "lowpass");
  }

  // Small birds going up off the ground.
  function flutter() {
    if (!ac || !on || muted) return;
    for (let n = 0; n < 22; n++) burst(ac.currentTime + 0.02 + n * 0.055 + Math.random() * 0.03, 2600 + Math.random() * 2400, 1, 0.16 * (1 - n / 26), 0.035);
    for (let n = 0; n < 3; n++) setTimeout(() => { if (on && !muted) call(0.9); }, 150 + n * 260);
  }

  // A crow or a raven: three or four harsh notes, the last one drawn out and
  // falling. A rough tone through a narrow band, so it rasps.
  function caw(loud) {
    if (!ac || !on || muted) return;
    const notes = 3 + Math.floor(Math.random() * 2), pitch = 520 + Math.random() * 90;
    let t = ac.currentTime + 0.03;
    const pan = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain();
    if (pan.pan) pan.pan.value = Math.random() * 1.4 - 0.7;
    pan.connect(bus);
    for (let n = 0; n < notes; n++) {
      const last = n === notes - 1, len = last ? 0.62 : 0.24;
      const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(pitch * 1.06, t); o.frequency.exponentialRampToValueAtTime(pitch * (last ? 0.7 : 0.94), t + len);
      f.type = "bandpass"; f.frequency.value = 1500; f.Q.value = 2.2;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud * 0.2, t + 0.03);
      g.gain.setValueAtTime(loud * 0.2, t + len * 0.6); g.gain.exponentialRampToValueAtTime(0.0005, t + len);
      o.connect(f); f.connect(g); g.connect(pan); o.start(t); o.stop(t + len + 0.02);
      burst(t, 1900, 1.2, loud * 0.1, len * 0.9, pan);
      t += len + 0.11;
    }
  }

  return {
    start, frame, foot, thump, flutter, caw,
    play() { setOn(true); },
    hush() { setOn(false); },
    get muted() { return muted; },
    set muted(v) {
      muted = !!v;
      try { localStorage.setItem(KEY, muted ? "off" : "on"); } catch (e) { /* no storage */ }
      setOn(on);
    },
    get context() { return ac; },
    // How loud it is now, and how much of that is above 300 Hz, which is what a phone can play.
    level() {
      if (!meter) return null;
      const d = new Float32Array(meter.frequencyBinCount); meter.getFloatFrequencyData(d);
      const hz = ac.sampleRate / meter.fftSize;
      let low = 0, high = 0;
      for (let k = 1; k < d.length; k++) { const p = Math.pow(10, d[k] / 10); if (k * hz < 300) low += p; else high += p; }
      const wave = new Float32Array(meter.fftSize); meter.getFloatTimeDomainData(wave);
      let sum = 0, peak = 0;
      for (const v of wave) { sum += v * v; peak = Math.max(peak, Math.abs(v)); }
      return { state: ac.state, low, high, rms: Math.sqrt(sum / wave.length), peak };
    }
  };
}
