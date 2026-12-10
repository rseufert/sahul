// The country on foot. A patch of ground about a kilometre across is made
// from what the map knows of the place: how rough it is, how wet, and whether
// there is a shore, a river or a pan. It is a likeness, not a survey.

import * as THREE from "../vendor/three/three.module.js";
import * as Art from "./art.js";
import { W, H, LAKE, PAN, SEASONS, latOf, lonOf, describe } from "./land.js";
import { GENERAL, beastsAt, plantsAt } from "./sites.js";

const SIZE = 1200, SEGS = 120, HALF = SIZE / 2;
const EYE = 1.62, DAY = 480;         // seconds of play to a day
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

// Smooth noise, -1 to 1, the same for the same seed.
function noise(seed) {
  const hash = (x, y) => {
    let n = (x * 374761393 + y * 668265263 + seed * 2147483647) | 0;
    n = (n ^ (n >> 13)) * 1274126177 | 0;
    return ((n ^ (n >> 16)) >>> 0) / 4294967295;
  };
  const one = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), tx = smooth(x - xi), ty = smooth(y - yi);
    return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), tx), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), tx), ty) * 2 - 1;
  };
  return (x, y) => one(x, y) * 0.6 + one(x * 2.1 + 5, y * 2.1 - 3) * 0.28 + one(x * 4.3 - 7, y * 4.3 + 2) * 0.12;
}

const colour = (r, g, b) => new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);

const textures = new Map();
function texture(key, make) {
  if (!textures.has(key)) {
    const t = new THREE.CanvasTexture(make());
    t.colorSpace = THREE.SRGBColorSpace;
    t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    textures.set(key, t);
  }
  return textures.get(key);
}

// Two upright cards crossed, standing on the ground: a plant.
function crossed() {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([
    -0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0, 0, 0, -0.5, 0, 0, 0.5, 0, 1, 0.5, 0, 1, -0.5]), 3));
  g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array([
    0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1]), 2));
  g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  return g;
}

// What the map says about the place where the band is camped.
function read(land, state, site, record) {
  const i = state.y * W + state.x, season = state.season, bit = 1 << season;
  let relief = 0, tx = 0, ty = 0, sea = false, shore = false;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = state.x + dx, ny = state.y + dy;
    if ((!dx && !dy) || nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    const j = ny * W + nx;
    if (land.ocean[j] || land.kind[j] === LAKE) {
      shore = true; if (land.ocean[j]) sea = true;
      const d = Math.hypot(dx, dy); tx += dx / d; ty += dy / d;
    } else relief = Math.max(relief, Math.abs(land.heights[j] - land.heights[i]));
  }
  const spot = { rain: land.rain[i], relief, season, shape: "plain", wet: false, sea, site,
    lat: latOf(state.y), words: describe(land, i), toward: [1, 0], big: land.stream[i] === 2,
    seed: (i * 2654435761) >>> 0 };
  spot.lon = lonOf(state.x);
  spot.hands = record || null;          // the band's own record of this place
  spot.beasts = beastsAt(spot.rain, spot.lat, spot.lon, spot.seed, site);
  spot.plants = plantsAt(spot.rain, spot.lat, spot.lon);
  if (site && site.toward) { spot.shape = "shore"; spot.toward = site.toward; spot.wet = true; spot.sea = false; }
  else if (land.kind[i] === PAN) { spot.shape = "pan"; spot.wet = !!(land.water[i] & bit); }
  else if (shore) {
    const d = Math.hypot(tx, ty) || 1;
    spot.shape = "shore"; spot.toward = [tx / d, ty / d]; spot.wet = true;
  } else if (land.stream[i]) {
    const d = land.down[i];
    let fx = 1, fy = 0;
    if (d >= 0) { fx = (d % W) - state.x; fy = ((d / W) | 0) - state.y; }
    const n = Math.hypot(fx, fy) || 1;
    spot.shape = "river"; spot.toward = [fx / n, fy / n]; spot.wet = !!(land.water[i] & bit);
  }
  return spot;
}

export function createWalk(canvas, hud) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "low-power" });
  renderer.setPixelRatio(1);
  const camera = new THREE.PerspectiveCamera(70, 1.6, 0.3, 1500);
  camera.rotation.order = "YXZ";

  let scene = null, world = null, active = false;
  const me = { x: 0, z: 8, yaw: 0, pitch: 0, bob: 0 };
  const keys = new Set();
  const stick = { x: 0, y: 0 };
  let open = null;                  // the note being read

  function resize() {
    const cw = canvas.clientWidth || 640, ch = canvas.clientHeight || 400;
    const h = 300, w = Math.max(160, Math.round(h * cw / ch));
    renderer.setSize(w, h, false);
    camera.aspect = cw / ch; camera.updateProjectionMatrix();
  }

  function build(spot) {
    const sc = new THREE.Scene();
    const rand = rng(spot.seed), fb = noise(spot.seed % 9973), dune = spot.site && spot.site.dune;
    const [dx, dz] = spot.toward;
    const amp = clamp(spot.relief / 25, 2.5, 60);
    const south = spot.lat < -11;                  // the animals drawn are the mainland's

    // The height of the ground at a point. Water lies at zero.
    const raw = (x, z) => {
      let h = Math.max(0.7, 1.2 + amp * (0.5 + 0.5 * fb(x / 260, z / 260)) + amp * 0.18 * fb(x / 55 + 9, z / 55 - 4));
      if (spot.shape === "shore") {
        const s = x * dx + z * dz - 70 + 20 * fb(x / 140 + 3, z / 140 + 7);
        const beach = s < 0 ? -s * 0.02 : -Math.min(7, s * 0.045);
        h = lerp(h, beach, smooth((s + 260) / 220));
        if (dune) h += 28 * Math.exp(-Math.pow((-s - 250) / 55, 2)) * (0.8 + 0.2 * fb(x / 180, z / 180));
      } else if (spot.shape === "river") {
        const c = Math.abs((x - 60 * -dz) * -dz + (z - 60 * dx) * dx) + 8 * fb(x / 90, z / 90);
        const wide = spot.big ? 30 : 11;
        h = lerp(h, spot.big ? -3.5 : -1.6, Math.exp(-Math.pow(c / wide, 2)));
      } else if (spot.shape === "pan") {
        h = 0.5 + 0.25 * fb(x / 120, z / 120);
        h = lerp(h, -0.3, smooth(1 - Math.hypot(x - 150, z + 60) / 240));
      }
      return h;
    };
    const base = raw(0, 0);
    const ground = (x, z) => lerp(raw(x, z), base, smooth(1 - Math.hypot(x, z) / 18));   // a flat place for the camp

    // The ground.
    const n = SEGS + 1, pos = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), idx = [];
    const BIOME = [[140, [196, 120, 72]], [260, [190, 150, 98]], [380, [172, 160, 100]], [600, [128, 140, 84]],
      [950, [80, 112, 66]], [1600, [50, 92, 58]], [3300, [40, 80, 52]]];
    let earth = BIOME[BIOME.length - 1][1];
    for (let k = 1; k < BIOME.length; k++) if (spot.rain <= BIOME[k][0]) {
      const t = clamp((spot.rain - BIOME[k - 1][0]) / (BIOME[k][0] - BIOME[k - 1][0]), 0, 1);
      earth = BIOME[k - 1][1].map((v, q) => lerp(v, BIOME[k][1][q], t)); break;
    }
    if (spot.rain <= BIOME[0][0]) earth = BIOME[0][1];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = -HALF + i * SIZE / SEGS, z = -HALF + j * SIZE / SEGS, h = ground(x, z), o = (j * n + i) * 3;
      pos[o] = x; pos[o + 1] = h; pos[o + 2] = z;
      let c = earth;
      if (spot.shape === "pan") c = [232, 224, 206];
      else if (h < 0.9) c = h < 0 ? [150, 150, 124] : [214, 198, 160];           // bed and beach
      else if (dune && h > base + 4) c = [228, 214, 182];
      const v = 1 + 0.1 * fb(x / 14, z / 14) + 0.1 * fb(x / 70 + 4, z / 70 - 9);
      const q = colour(c[0] * v, c[1] * v, c[2] * v);
      col[o] = q.r; col[o + 1] = q.g; col[o + 2] = q.b;
      if (i < SEGS && j < SEGS) { const a = j * n + i; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    geo.setIndex(idx); geo.computeVertexNormals();
    sc.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })));

    // The water, where there is any this season.
    let water = null;
    if (spot.wet) {
      water = new THREE.Mesh(new THREE.PlaneGeometry(SIZE * 4, SIZE * 4).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: spot.sea ? colour(52, 110, 140) : colour(72, 128, 150), transparent: true, opacity: 0.86 }));
      sc.add(water);
    }

    // Light, sky and stars.
    const sun = new THREE.DirectionalLight(0xffffff, 2.4), air = new THREE.HemisphereLight(0xffffff, 0x8a7a66, 1.1);
    sc.add(sun, sun.target, air);
    sc.fog = new THREE.Fog(0x9fc4e8, 70, 560);
    sc.background = new THREE.Color();
    const tinted = [];                 // unlit things, dimmed by hand as the day goes
    const wash = spot.sea ? [52, 110, 140] : [72, 128, 150];      // the colour of the water by day
    const card = (key, make, opts) => {
      const m = new THREE.SpriteMaterial(Object.assign({ map: texture(key, make), alphaTest: 0.5 }, opts));
      tinted.push(m); return m;
    };
    const disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture("sun", Art.sun), alphaTest: 0.5, fog: false }));
    disc.scale.set(90, 90, 1); sc.add(disc);
    const starAt = new Float32Array(600 * 3);
    for (let s = 0; s < 600; s++) {
      const a = rand() * 6.283, e = Math.asin(rand() * 0.98 + 0.02);
      starAt[s * 3] = Math.cos(a) * Math.cos(e) * 1300; starAt[s * 3 + 1] = Math.sin(e) * 1300; starAt[s * 3 + 2] = Math.sin(a) * Math.cos(e) * 1300;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starAt, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.5, sizeAttenuation: false, fog: false, transparent: true, opacity: 0 }));
    stars.frustumCulled = false; sc.add(stars);

    // The Milky Way: a band of faint stars with its dark lanes left out, the
    // dark patch by the Southern Cross at one end. Drawn as the sky is now.
    const zen = new THREE.Vector3(0, 1, 0), pole = new THREE.Vector3(0.9, 0.3, 0.3).normalize();
    const ga = new THREE.Vector3().crossVectors(pole, zen).normalize(), gb = new THREE.Vector3().crossVectors(ga, pole).normalize();
    if (gb.y < 0) gb.negate();
    const galaxy = (t, d) => new THREE.Vector3().addScaledVector(ga, Math.cos(t) * Math.cos(d))
      .addScaledVector(gb, Math.sin(t) * Math.cos(d)).addScaledVector(pole, Math.sin(d));
    const heart = 1.75, sack = heart - 1.31, sackD = -0.035, faint = [];
    for (let tries = 0; tries < 9000; tries++) {
      const t = 0.03 + rand() * 3.08, near = Math.exp(-Math.pow((t - heart) / 0.7, 2));
      if (rand() > 0.3 + 0.7 * near) continue;
      const d = (rand() + rand() + rand() - 1.5) * 1.15 * (0.09 + 0.07 * Math.exp(-Math.pow((t - heart) / 0.5, 2)));
      if (Math.hypot(t - sack, d - sackD) < 0.062) continue;                       // the dark patch
      if (t > sack + 0.08 && t < heart + 0.35
        && Math.abs(d - 0.03 * Math.sin((t - sack) * 5)) < 0.02 + 0.022 * smooth((t - sack) / 1.2)) continue;   // the dark rift
      const v = galaxy(t, d);
      if (v.y > 0.02) faint.push(v.x * 1290, v.y * 1290, v.z * 1290);
    }
    const milkyGeo = new THREE.BufferGeometry();
    milkyGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(faint), 3));
    const milky = new THREE.Points(milkyGeo, new THREE.PointsMaterial({ color: 0xcfd6ee, size: 1, sizeAttenuation: false, fog: false, transparent: true, opacity: 0 }));
    milky.frustumCulled = false; sc.add(milky);
    const brightAt = [[-0.15, 0], [-0.05, 0.01], [-0.105, 0.05], [-0.095, -0.035], [0.13, 0], [0.2, -0.01]]
      .flatMap(([t, d]) => galaxy(sack + t, sackD + d).multiplyScalar(1280).toArray());
    const brightGeo = new THREE.BufferGeometry();
    brightGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(brightAt), 3));
    const bright = new THREE.Points(brightGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.5, sizeAttenuation: false, fog: false, transparent: true, opacity: 0 }));
    bright.frustumCulled = false; sc.add(bright);
    const eye = { up: false };           // looking up at a dark sky

    // Plants: how many of each, by how wet the country is.
    const r = spot.rain;
    const want = r < 250 ? { shrub: 260, mallee: 24, grass: 500 }
      : r < 560 ? { shrub: 420, mallee: 220, gum: 36, grass: 1500 }
      : r < 900 ? { gum: 520, shrub: 300, grass: 1800 }
      : r < 1500 ? { gum: 900, forest: 320, grass: 1400 }
      : { forest: 1500, grass: 500 };
    const more = spot.plants;
    if (more.spinifex) { want.spinifex = r < 250 ? 5000 : 2000; want.grass = Math.round(want.grass * 0.5); }
    if (more.mulga) { want.mulga = 260; want.mallee = Math.round((want.mallee || 0) * 0.5); }
    if (more.saltbush) { want.saltbush = 1500; want.shrub = Math.round(want.shrub * 0.5); }
    if (more.boab) want.boab = 45;
    if (spot.shape === "pan") { want.shrub = 60; want.mallee = 0; want.gum = 0; want.grass = 120; want.spinifex = 0; want.mulga = 0; if (more.saltbush) want.saltbush = 90; }
    if (spot.wet && !spot.sea && spot.shape !== "pan") want.reeds = 420;
    const KINDS = { gum: [Art.gum, 9, 15, 0.75], mallee: [Art.mallee, 3.5, 6, 1], shrub: [Art.shrub, 0.9, 1.7, 1.5],
      grass: [Art.grass, 0.45, 0.9, 1.33], reeds: [Art.reeds, 1.5, 2.4, 0.67], forest: [Art.forest, 16, 27, 0.78],
      spinifex: [Art.spinifex, 0.45, 0.85, 2], mulga: [Art.mulga, 3, 5.5, 0.9], saltbush: [Art.saltbush, 0.7, 1.3, 1.85], boab: [Art.boab, 7, 11, 0.86] };
    const cross = crossed(), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
    for (const kind of Object.keys(want)) {
      const [make, lo, hi, wide] = KINDS[kind], total = want[kind];
      for (let v = 0; v < 3; v++) {
        const count = Math.floor(total / 3);
        if (!count) continue;
        const mat = new THREE.MeshBasicMaterial({ map: texture(kind + v, () => make(v * 31 + 7)), alphaTest: 0.5, side: THREE.DoubleSide });
        tinted.push(mat);
        const mesh = new THREE.InstancedMesh(cross, mat, count);
        let placed = 0;
        for (let tries = 0; placed < count && tries < count * 30; tries++) {
          const x = (rand() - 0.5) * (SIZE - 20), z = (rand() - 0.5) * (SIZE - 20), h = ground(x, z);
          if (kind === "reeds" ? (h > 0.35 || h < -0.5) : h < 0.6) continue;
          if (Math.hypot(x, z) < 14) continue;
          if (dune && kind !== "grass" && kind !== "shrub" && h > base + 8) continue;
          const tall = lerp(lo, hi, rand());
          q4.setFromAxisAngle(up, rand() * 3.1416);
          m4.compose(new THREE.Vector3(x, h - 0.05, z), q4, new THREE.Vector3(tall * wide, tall, tall * wide));
          mesh.setMatrixAt(placed++, m4);
        }
        mesh.count = placed; mesh.instanceMatrix.needsUpdate = true; mesh.frustumCulled = false;
        sc.add(mesh);
      }
    }

    // The camp: a fire, its smoke, and the band around it.
    const flames = [0, 1, 2].map((f) => new THREE.SpriteMaterial({ map: texture("fire" + f, () => Art.fire(f)), alphaTest: 0.5, fog: false }));
    const fire = new THREE.Sprite(flames[0]);
    fire.center.set(0.5, 0); fire.scale.set(1.1, 1.4, 1); fire.position.set(0, base, 0); sc.add(fire);
    const glow = new THREE.PointLight(0xff8a3a, 30, 45, 2);
    glow.position.set(0, base + 1, 0); sc.add(glow);
    const flat = (key, make, x, z, s) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ map: texture(key, make), alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      tinted.push(m.material);
      m.position.set(x, ground(x, z) + 0.04, z); sc.add(m); return m;
    };
    flat("ash", Art.ash, 0, 0, 2.2);
    const puffs = [];
    for (let p = 0; p < 6; p++) {
      const s = new THREE.Sprite(card("smoke", Art.smoke, { alphaTest: 0.3, transparent: true, opacity: 0.5 }));
      s.userData.t = p / 6; sc.add(s); puffs.push(s);
    }
    let teller = [2.5, 1.5];              // someone sitting by the fire
    for (let p = 0; p < 6; p++) {
      const a = 0.6 + p * 0.95 + rand() * 0.3, d = 2.4 + rand() * 1.8, sit = p % 3 === 0;
      if (p === 3) teller = [Math.cos(a) * d, Math.sin(a) * d];      // across the fire from the shells
      const s = new THREE.Sprite(card("person" + (sit ? "s" : "u") + p, () => Art.person(sit ? "sit" : "stand", p + 3)));
      const tall = sit ? 0.95 : 1.55 + rand() * 0.2;
      s.center.set(0.5, 0); s.scale.set(tall * (sit ? 0.9 : 0.35), tall, 1);
      s.position.set(Math.cos(a) * d, ground(Math.cos(a) * d, Math.sin(a) * d), Math.sin(a) * d);
      sc.add(s);
    }

    // Animals.
    const beasts = [];
    const herd = (kind, make, count, size, home, opts) => {
      const frames = make();
      const mats = {};
      for (const side of ["right", "left"]) mats[side] = frames[side].map((c, f) => card(kind + side + f, () => c));
      for (let k = 0; k < count; k++) {
        const s = new THREE.Sprite(mats.right[0]);
        s.center.set(0.5, 0); s.scale.set(size[0], size[1], 1); sc.add(s);
        beasts.push(Object.assign({ kind, sprite: s, mats, home, x: home[0] + (rand() - 0.5) * 40, z: home[1] + (rand() - 0.5) * 40,
          heading: rand() * 6.283, speed: 0, t: rand() * 4, f: 0, shy: 28, walk: 1.4, run: 9, wade: 0.3, hop: 0 }, opts));
      }
    };
    const dry = (tries) => {                    // a spot on dry ground, away from camp
      for (let t = 0; t < tries; t++) {
        const a = rand() * 6.283, d = 110 + rand() * 260, x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (ground(x, z) > 0.8) return [x, z];
      }
      return [120, 120];
    };
    if (south && spot.rain < 1500) {
      herd("kangaroo", Art.kangaroo, spot.rain < 250 ? 3 : 6, [1.9, 1.7], dry(30), { hop: 0.55 });
      herd("emu", Art.emu, 3, [1.4, 1.75], dry(30), { run: 11 });
    }
    const BIG = {
      genyornis: [Art.genyornis, 2, [1.95, 2.35], { shy: 16, walk: 1.1, run: 7.5 }],
      diprotodon: [Art.diprotodon, 2, [3.9, 2.35], { shy: 0, walk: 0.6, run: 0.6, wade: -0.3 }],
      procoptodon: [Art.procoptodon, 2, [1.6, 2.2], { shy: 20, walk: 1.2, run: 8, hop: 0.5 }],
      thylacine: [Art.thylacine, 1, [1.7, 0.85], { shy: 30, walk: 1.6, run: 9 }],
      thylacoleo: [Art.thylacoleo, 1, [1.9, 1.08], { shy: 0, walk: 0.9, run: 0.9 }]
    };
    for (const kind of spot.beasts) {
      const [make, count, size, opts] = BIG[kind];
      herd(kind, make, count, size, dry(30), opts);
    }
    // An eagle turning high overhead, by day.
    let eagle = null;
    if (south) {
      eagle = new THREE.Sprite(card("eagle", Art.eagle));
      eagle.scale.set(6, 2.5, 1); sc.add(eagle);
    }
    flat("ochre", Art.ochre, 1.5, -4.5, 1.5);
    // The band's hands, on a slab of rock by the camp.
    if (spot.hands) {
      const slab = new THREE.Sprite(card("hands" + spot.hands.people + "-" + (spot.seed % 97), () => Art.handrock(spot.hands.people, spot.seed % 97)));
      slab.center.set(0.5, 0); slab.scale.set(3.6, 2.4, 1);
      slab.position.set(-7.5, ground(-7.5, 6) - 0.1, 6); sc.add(slab);
    }
    const notes = [], site = spot.site, told = (site ? site.notes : []).concat(GENERAL);
    if (site && (site.big || []).includes("zygomaturus")) {
      herd("zygomaturus", Art.zygomaturus, 2, [3.1, 1.9], [70 * dx - 150 * dz, 70 * dz + 150 * dx], { shy: 0, walk: 0.55, run: 0.55, wade: -0.5 });
    }
    if (told.some((note) => note.at === "shells")) flat("shells", Art.shells, 5, 3, 2.4);
    for (const note of told) {
      const made = Object.assign({ seen: false }, note);
      if (note.at === "hands" && !spot.hands) continue;
      if (typeof note.text === "function") made.text = note.text(spot);
      if (note.at === "fire") made.where = () => [0, 0, 7];
      else if (note.at === "teller") made.where = () => [teller[0], teller[1], 2.6];
      else if (note.at === "shells") made.where = () => [5, 3, 3.5];
      else if (note.at === "ochre") made.where = () => [1.5, -4.5, 2.2];
      else if (note.at === "hands") made.where = () => [-7.5, 6, 5.5];
      else if (note.at === "sky") made.near = () => eye.up;
      else if (note.at === "shore") made.near = (x, z) => { const h = ground(x, z); return h < 0.25 && Math.hypot(x, z) < 200; };
      else if (note.at === "dune") made.near = (x, z) => ground(x, z) > base + 15;
      else {
        const b = beasts.find((c) => c.kind === note.at);
        if (!b) continue;
        made.where = () => [b.x, b.z, 30];
      }
      notes.push(made);
    }

    return { scene: sc, spot, ground, base, water, wash, sun, air, disc, stars, milky, bright, eye, eagle, tinted, fire, flames, glow, puffs, beasts, notes,
      time: 0.68, clock: 0 };
  }

  // The sky at a time of day: 0.25 is sunrise, 0.5 noon, 0.75 sunset.
  function sky(w) {
    const a = (w.time - 0.25) * Math.PI * 2;
    const dir = new THREE.Vector3(Math.cos(a), Math.sin(a) * 0.85, -Math.sin(a) * 0.5).normalize();
    const y = dir.y;
    const day = [150, 196, 232], dusk = [238, 160, 104], night = [10, 14, 34];
    const blend = (p, q, t) => p.map((v, k) => lerp(v, q[k], clamp(t, 0, 1)));
    const c = y > 0 ? blend(dusk, day, y / 0.28) : blend(night, dusk, (y + 0.22) / 0.22);
    const light = y > 0 ? blend([1, 0.76, 0.58], [1, 1, 1], y / 0.28) : blend([0.2, 0.25, 0.42], [1, 0.76, 0.58], (y + 0.22) / 0.22);
    const sk = colour(c[0], c[1], c[2]);
    w.scene.background.copy(sk); w.scene.fog.color.copy(sk);
    w.sun.position.copy(dir).multiplyScalar(100);
    w.sun.intensity = 1.35 / Math.max(y, 0.3) * smooth(y / 0.12);     // flat ground stays evenly lit while the sun is up
    w.sun.color.setRGB(light[0], light[1], light[2]);
    w.air.intensity = 0.5 + 1.4 * clamp(y * 3 + 0.4, 0, 1);
    const dim = 0.3 + 0.7 * clamp(y * 3 + 0.4, 0, 1);
    for (const m of w.tinted) m.color.setRGB(light[0] * dim, light[1] * dim, light[2] * dim);
    if (w.water) {
      const base = colour(w.wash[0], w.wash[1], w.wash[2]);
      w.water.material.color.setRGB(base.r * light[0] * dim, base.g * light[1] * dim, base.b * light[2] * dim);
    }
    w.disc.position.copy(camera.position).addScaledVector(dir, 1200);
    w.stars.position.copy(camera.position);
    const dark = clamp(-y * 5, 0, 1);
    w.stars.material.opacity = dark;
    w.milky.position.copy(camera.position); w.milky.material.opacity = dark * 0.7;
    w.bright.position.copy(camera.position); w.bright.material.opacity = dark;
    w.eye.up = dark > 0.6 && me.pitch > 0.35;
    if (w.eagle) {
      w.eagle.visible = y > 0.05;
      w.eagle.position.set(60 + Math.cos(w.clock * 0.11) * 130, w.base + 95 + Math.sin(w.clock * 0.05) * 12, Math.sin(w.clock * 0.11) * 130);
    }
    w.glow.intensity = (18 + 60 * clamp(0.5 - y * 2, 0, 1)) * (0.85 + 0.15 * Math.sin(w.clock * 17) * Math.sin(w.clock * 5.3));
  }

  function animals(w, dt) {
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    for (const b of w.beasts) {
      const away = Math.hypot(b.x - me.x, b.z - me.z);
      b.t -= dt;
      if (b.shy && away < b.shy) { b.heading = Math.atan2(b.z - me.z, b.x - me.x) + (Math.sin(b.x) * 0.4); b.speed = b.run; b.t = 2.5; }
      else if (b.t <= 0) {
        b.t = 2 + Math.random() * 5;
        if (Math.random() < 0.45) b.speed = 0;
        else {
          b.speed = b.walk;
          const far = Math.hypot(b.x - b.home[0], b.z - b.home[1]) > 70;
          b.heading = far ? Math.atan2(b.home[1] - b.z, b.home[0] - b.x) : Math.random() * 6.283;
        }
      }
      if (b.speed) {
        const nx = b.x + Math.cos(b.heading) * b.speed * dt, nz = b.z + Math.sin(b.heading) * b.speed * dt;
        if (w.ground(nx, nz) < b.wade || Math.abs(nx) > HALF - 20 || Math.abs(nz) > HALF - 20) { b.heading += Math.PI * (0.7 + Math.random() * 0.6); b.t = Math.max(b.t, 1); }
        else { b.x = nx; b.z = nz; }
        b.f += dt * (b.speed > b.walk ? 7 : 3.5);
      }
      const frame = b.speed ? (Math.floor(b.f) & 1) : 0;
      const side = Math.cos(b.heading) * right.x + Math.sin(b.heading) * right.z >= 0 ? "right" : "left";
      b.sprite.material = b.mats[side][frame];
      const lift = b.hop && b.speed ? Math.abs(Math.sin(b.f * 1.57)) * b.hop * (b.speed > b.walk ? 1.6 : 0.6) : 0;
      b.sprite.position.set(b.x, Math.max(w.ground(b.x, b.z), -0.4) + lift, b.z);
    }
  }

  function nearest(w) {
    const sky = w.eye.up && w.notes.find((n) => n.at === "sky");
    if (sky) return sky;                 // looking up at night, the sky comes first
    let best = null, least = 1e9;
    for (const note of w.notes) {
      if (note.near) { if (note.near(me.x, me.z) && least > 50) { best = note; least = 50; } continue; }
      const [x, z, r] = note.where(), d = Math.hypot(x - me.x, z - me.z);
      if (d <= r && d < least) { best = note; least = d; }
    }
    return best;
  }

  function step(dt) {
    if (!active || !world) return;
    const w = world;
    dt = clamp(dt, 0, 0.1);
    w.clock += dt; w.time = (w.time + dt / DAY) % 1;

    // Walking.
    let fwd = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) - stick.y;
    let side = (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0) + stick.x;
    if (keys.has("ArrowLeft")) me.yaw += dt * 1.8;
    if (keys.has("ArrowRight")) me.yaw -= dt * 1.8;
    const len = Math.hypot(fwd, side);
    if (len > 1) { fwd /= len; side /= len; }
    if (len > 0.01 && !open) {
      const speed = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 9 : 4.6;
      const sin = Math.sin(me.yaw), cos = Math.cos(me.yaw);
      const vx = (-sin * fwd + cos * side) * speed * dt, vz = (-cos * fwd - sin * side) * speed * dt;
      const ok = (x, z) => w.ground(x, z) > -1.15 && Math.abs(x) < HALF - 25 && Math.abs(z) < HALF - 25;
      if (ok(me.x + vx, me.z + vz)) { me.x += vx; me.z += vz; }
      else if (ok(me.x + vx, me.z)) me.x += vx;
      else if (ok(me.x, me.z + vz)) me.z += vz;
      me.bob += dt * speed * 1.5;
    }
    camera.position.set(me.x, w.ground(me.x, me.z) + EYE + Math.sin(me.bob) * 0.035, me.z);
    camera.rotation.set(me.pitch, me.yaw, 0);

    // The fire and its smoke.
    w.fire.material = w.flames[Math.floor(w.clock * 9) % 3];
    for (const p of w.puffs) {
      p.userData.t = (p.userData.t + dt / 7) % 1;
      const t = p.userData.t;
      p.position.set(t * t * 5, w.base + 1.2 + t * 11, t * 1.5);
      p.scale.setScalar(0.6 + t * 2.6); p.material.opacity = 0.5 * (1 - t);
    }
    if (w.water) w.water.position.y = Math.sin(w.clock * 0.7) * 0.03;
    animals(w, dt);
    sky(w);

    // Things to look at.
    const note = nearest(w);
    if (open && open !== note) close();
    hud.prompt.hidden = !note || !!open;
    hud.look.hidden = !note || !!open;
    if (note && !open) hud.prompt.textContent = "Look: " + note.title.toLowerCase();
    w.near = note;
    renderer.render(w.scene, camera);
  }

  function look() {
    if (open) { close(); return; }
    const note = world && world.near;
    if (!note) return;
    open = note; note.seen = true;
    hud.noteTitle.textContent = note.title;
    hud.noteText.textContent = note.text;
    hud.noteSrc.textContent = "Source: " + note.src + ".";
    hud.note.hidden = false;
    count();
  }

  function close() { open = null; hud.note.hidden = true; }

  function count() {
    const w = world;
    let s = w.spot.words.charAt(0).toUpperCase() + w.spot.words.slice(1) + ", " + SEASONS[w.spot.season] + ".";
    if (w.spot.site) s = w.spot.site.title + ", " + SEASONS[w.spot.season] + ".";
    if (w.notes.length) s += " " + w.notes.filter((n) => n.seen).length + " of " + w.notes.length + " things looked at.";
    hud.where.textContent = s;
  }

  function enter(land, state, site, record) {
    leave();
    const spot = read(land, state, site, record);
    world = build(spot); scene = world.scene;
    // Stand back from the fire and face it, with the water beyond if there is a shore.
    const face = spot.shape === "shore" ? spot.toward : [0, -1];
    me.x = -face[0] * 11; me.z = -face[1] * 11; me.pitch = 0; me.bob = 0;
    me.yaw = Math.atan2(-face[0], -face[1]);
    active = true; open = null; hud.note.hidden = true;
    resize(); count(); step(0);
  }

  function leave() {
    active = false; keys.clear(); stick.x = stick.y = 0;
    if (document.pointerLockElement === canvas) document.exitPointerLock();
    if (!scene) return;
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const m of mats) m.dispose();
    });
    scene = null; world = null;
  }

  // Keys, mouse and thumbs.
  window.addEventListener("keydown", (e) => {
    if (!active) return;
    if (e.code === "KeyE" || e.code === "Enter" || e.code === "Space") { e.preventDefault(); if (!e.repeat) look(); return; }
    if (e.code.startsWith("Arrow")) e.preventDefault();
    keys.add(e.code);
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("resize", () => { if (active) resize(); });
  const turn = (dx, dy, k) => {
    me.yaw -= dx * k; me.pitch = clamp(me.pitch - dy * k, -1.2, 1.2);
  };
  document.addEventListener("mousemove", (e) => {
    if (active && document.pointerLockElement === canvas) turn(e.movementX, e.movementY, 0.0024);
  });
  const touches = new Map();
  canvas.addEventListener("pointerdown", (e) => {
    if (!active) return;
    if (e.pointerType === "mouse") {
      if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
        try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (err) { /* drag to look instead */ }
      }
    }
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* a made-up pointer */ }
    const box = canvas.getBoundingClientRect();
    const walk = e.pointerType !== "mouse" && e.clientX - box.left < box.width * 0.45;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, walk });
  });
  canvas.addEventListener("pointermove", (e) => {
    const t = touches.get(e.pointerId);
    if (!t || !active) return;
    if (t.walk) {
      stick.x = clamp((e.clientX - t.sx) / 50, -1, 1); stick.y = clamp((e.clientY - t.sy) / 50, -1, 1);
    } else if (document.pointerLockElement !== canvas) turn(e.clientX - t.x, e.clientY - t.y, 0.005);
    t.x = e.clientX; t.y = e.clientY;
  });
  const lift = (e) => {
    const t = touches.get(e.pointerId);
    if (t && t.walk) { stick.x = 0; stick.y = 0; }
    touches.delete(e.pointerId);
  };
  canvas.addEventListener("pointerup", lift);
  canvas.addEventListener("pointercancel", lift);
  hud.look.addEventListener("click", look);
  hud.noteShut.addEventListener("click", close);

  return { enter, leave, step, look, me, keys, get active() { return active; }, get world() { return world; } };
}
