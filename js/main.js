// Sahul: ties the map, the band and the walk together.

import * as Land from "./land.js";
import * as Band from "./band.js";
import { createMap } from "./map.js";
import { siteAt, LANDMARKS, wells } from "./sites.js";
import * as Book from "./book.js";
import * as Art from "./art.js";
import { createSound } from "./sound.js";
import { PLACES, placeNear, drowned } from "./dreaming.js";
import * as Others from "./others.js";

const SEA = -65;                    // metres: see SOURCES.md
const $ = (id) => document.getElementById(id);
const game = $("game");

let land, state, map, found, lived = new Map(), walk = null, last = 0;

const seasonOf = (turn) => {
  const w = Band.whenTurn(state, turn);
  return "the " + Land.SEASONS[w.season] + " of " + w.year.toLocaleString("en") + " years ago";
};

function refresh() {
  found = Band.reach(state, land);
  map.found = found;
  lived = Band.stays(state);
  map.hands = [...lived.keys()].map((i) => ({ x: i % Land.W, y: (i / Land.W) | 0 }));
  map.tracks = Band.tracks(state).map(([a, b]) => [a % Land.W, (a / Land.W) | 0, b % Land.W, (b / Land.W) | 0]);
  map.others = Others.knownOthers(state, land).map((k) => ({ x: k.o.x, y: k.o.y, kin: k.kin }));
  map.sites = LANDMARKS.map((s) => ({ x: Land.xOf(s.lon), y: Land.yOf(s.lat), found: !!state.book[s.key + "/fire"] }));
  map.picked = -1;
  map.compose();
  $("when").textContent = Band.when(state);
  $("band").textContent = state.people + " people";
  label();
  place(-1);
}

function label() {
  const season = Land.SEASONS[Band.nextSeason(state)];
  const here = state.y * Land.W + state.x;
  const go = $("go");
  go.disabled = false;
  if (state.over) go.textContent = "Begin again";
  else if (map.picked >= 0 && map.picked !== here) go.textContent = "Camp there for the " + season;
  else go.textContent = "Stay here for the " + season;
  $("walk-in").disabled = false;
}

function place(hover) {
  const here = state.y * Land.W + state.x;
  const i = map.picked >= 0 ? map.picked : hover >= 0 ? hover : here;
  let words = (i === here ? "The camp. " : "") + map.words(i);
  const st = lived.get(i);
  if (st) {
    const n = st.seasons === 1 ? "one season" : st.seasons + " seasons";
    words += i === here ? " The band has lived here for " + n + "."
      : " The band lived here for " + n + ", last in " + seasonOf(st.last) + ", when it was " + st.people + " people.";
  }
  const x = i % Land.W, y = (i / Land.W) | 0, next = Band.nextSeason(state);
  if (!land.ocean[i] && land.kind[i] !== Land.LAKE) {
    const food = Band.knownFood(state, land, x, y, next);
    if (food) {
      const worn = i === here ? Math.min(3, Math.max(0, Band.stayed(state, here) - 1)) : 0, total = Math.max(0, food.total - worn);
      const names = food.list.map((f) => Band.FOOD_WORDS[f[0]]);
      const list = names.length < 2 ? names.join("") : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
      words += " " + (total >= 6 ? "Plenty" : total >= 4 ? "Enough" : "Little") + " to eat here in " + Land.SEASONS[next] + (list ? ": " + list : "") + "."
        + (worn ? " The band has been here a while, and food near the camp is harder to find." : "");
    }
  }
  if (i === here && state.meat) words += " What was brought in on foot will help in the coming season.";
  // Another band near this place, and what is between the two.
  const other = Others.otherNear(state, land, x, y);
  if (other) {
    const want = other.sea ? "red ochre" : "shell from the sea";
    if (Others.isKin(state, other)) {
      words += " The band\u2019s kin keep to water near here." + (Others.owes(state, other)
        ? " They took the band in when it was dry, and are owed a gift of " + want + " before they will again."
        : " If the band is caught without water within a season\u2019s walk of them, they will take it in.");
    } else if (Others.hasMet(state, other)) {
      words += " Another band keeps to water near here. In a season with enough to eat the two could become kin.";
    } else words += " Smoke: another band keeps to water near here. Camp near it and the two will meet.";
  }
  const site = siteAt(x, y);
  if (site && site.mark) {
    words += state.book[site.key + "/fire"] ? " Near " + site.name + ", which is in the field book."
      : " The ring marks " + site.name + ". Camp near it to learn what is known of it.";
  }
  $("place").textContent = words;
  const p = placeNear(i, 30), said = $("said");
  said.hidden = !p;
  if (p) { said.textContent = p.name + ": what is said of this place"; said.dataset.key = p.key; }
}

// The Dreaming page: the marked places, each with who said what and where.
function dreaming() {
  for (const p of PLACES) {
    const list = $(p.art ? "told-art" : "told");
    const item = document.createElement("article");
    item.id = "told-" + p.key;
    const add = (tag, text, cls) => {
      const e = document.createElement(tag);
      e.textContent = text; if (cls) e.className = cls;
      item.appendChild(e); return e;
    };
    add("h3", p.name);
    if (p.pic) {
      const pic = Art.rockart(p.pic);
      pic.className = "pic"; pic.setAttribute("role", "img");
      pic.setAttribute("aria-label", "A likeness of " + p.name + ", drawn for the game");
      item.appendChild(pic);
      add("p", "A likeness drawn for the game. It is not a copy, and the real one is where its people keep it.", "whose");
    }
    add("p", p.whose, "whose");
    add("p", p.text);
    const sea = drowned(land, p);
    if (sea && sea.seaToday && sea.dryInGame) add("p", "Where the sea lies here today, the game has dry land.", "whose");
    if (p.inland) {
      const km = Math.round(land.coastKm[Land.yOf(p.lat) * Land.W + Land.xOf(p.lon)] / 10) * 10;
      if (km >= 20) add("p", "Today this is on the coast. In the game the sea is about " + km + " kilometres away.", "whose");
    }
    add("p", "Source: " + p.src + ".", "src");
    if (p.extra) {
      add("h3", p.extra.name);
      const wall = Art.xraywall();
      wall.className = "pic"; wall.setAttribute("role", "img");
      wall.setAttribute("aria-label", "Likenesses of X-ray paintings at Ubirr, drawn for the game");
      item.appendChild(wall);
      add("p", "Likenesses drawn for the game. They are not copies, and the real ones are where their people keep them.", "whose");
      add("p", p.extra.text);
      add("p", "Source: " + p.extra.src + ".", "src");
    }
    const show = add("button", "Show on the map");
    show.type = "button";
    show.addEventListener("click", () => {
      $("dreaming").close();
      map.goTo(Land.xOf(p.lon), Land.yOf(p.lat), 5);
      $("view").textContent = "The band";
    });
    list.appendChild(item);
  }
  map.marks = PLACES.map((p) => ({ x: Land.xOf(p.lon), y: Land.yOf(p.lat) }));
}

// The band's record: its numbers over the seasons, and where it has lived.
function record() {
  const c = Band.census(state), n = c.people.length;
  const count = (k, one, many) => (k === 1 ? "one " + one : k + " " + many);
  $("record-sum").textContent = "The record covers " + count(c.seasons, "season", "seasons") + ". The band is " + c.now
    + " people now. The most it has been is " + c.most + " and the fewest " + c.least + ". "
    + (c.born === 1 ? "One child has been born" : c.born + " children have been born") + " and "
    + (c.died === 1 ? "one person has died" : c.died + " people have died") + ". "
    + ((t) => t.charAt(0).toUpperCase() + t.slice(1))(count(c.good, "season was good", "seasons were good")) + ", " + count(c.lean, "was lean", "were lean") + " and " + count(c.dry, "was dry", "were dry") + ".";

  const cv = $("record-chart"), g = cv.getContext("2d"), w = cv.width, h = cv.height;
  g.clearRect(0, 0, w, h);
  const top = Math.max(40, c.most), px = (k) => 34 + (w - 46) * (n > 1 ? k / (n - 1) : 0.5), py = (p) => h - 22 - (h - 36) * p / top;
  g.strokeStyle = "rgba(243, 233, 214, 0.25)"; g.lineWidth = 1; g.fillStyle = "#c9bda6"; g.font = "12px Georgia, serif";
  for (const p of [0, 20, 40]) {
    g.beginPath(); g.moveTo(34, py(p)); g.lineTo(w - 12, py(p)); g.stroke();
    g.textAlign = "right"; g.fillText(String(p), 28, py(p) + 4);
  }
  g.strokeStyle = "#ffb347"; g.lineWidth = 2; g.beginPath();
  c.people.forEach((p, k) => { if (k) g.lineTo(px(k), py(p)); else g.moveTo(px(k), py(p)); });
  g.stroke();
  for (let k = 1; k < n; k++) {
    const m = state.log[k * 3 + 2];
    if (m === 1) continue;
    g.fillStyle = m ? "#e6dcc6" : "#b2452c";
    g.beginPath(); g.arc(px(k), py(c.people[k]), 3, 0, Math.PI * 2); g.fill();
  }
  g.fillStyle = "#c9bda6";
  if (n) {
    const first = state.turns - (n - 1);
    g.textAlign = "left"; g.fillText(Band.whenTurn(state, first).year.toLocaleString("en") + " years ago", 34, h - 5);
    g.textAlign = "right"; g.fillText("now", w - 12, h - 5);
  }

  // The band by age: one mark for each person, pale for those under ten.
  const ages = Band.ages(state), av = $("record-ages"), ag = av.getContext("2d"), aw = av.width, ah = av.height;
  ag.clearRect(0, 0, aw, ah);
  const ax = (years) => 34 + (aw - 46) * Math.min(80, years) / 80, piles = new Map();
  ag.strokeStyle = "rgba(243, 233, 214, 0.25)"; ag.lineWidth = 1; ag.fillStyle = "#c9bda6"; ag.font = "12px Georgia, serif"; ag.textAlign = "center";
  ag.beginPath(); ag.moveTo(34, ah - 20); ag.lineTo(aw - 12, ah - 20); ag.stroke();
  for (let y = 0; y <= 80; y += 10) ag.fillText(String(y), ax(y), ah - 5);
  for (const a of ages) {
    const pile = piles.get(a >> 1) || 0;
    piles.set(a >> 1, pile + 1);
    ag.fillStyle = a < 10 ? "#e6dcc6" : "#ffb347";
    ag.beginPath(); ag.arc(ax((a >> 1) * 2 + 1), ah - 27 - pile * 9, 3.5, 0, Math.PI * 2); ag.fill();
  }
  const grown = ages.filter((a) => a >= 10).length;
  $("record-ages-key").textContent = ages.length ? "One mark for each person, by age in years. The eldest is about " + ages[0] + ". "
    + grown + " of the " + ages.length + " are ten or older and carry the country they walk. The pale marks are the children under ten."
    : "No one is left in the band.";

  // Far country that rests on three people or fewer.
  const few = Band.few(state), fb = $("record-few");
  fb.textContent = "";
  $("record-few-table").hidden = !few.length;
  $("record-few-none").hidden = !!few.length;
  for (const f of few) {
    const tr = document.createElement("tr"), at = f.y * Land.W + f.x;
    const dx = f.x - state.x, dy = f.y - state.y, km = Math.round(Math.hypot(dx, dy) * Land.CELL_KM / 10) * 10;
    const way = ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"][((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) % 8) + 8) % 8];
    const cell = (text) => { const td = document.createElement("td"); td.textContent = text; tr.appendChild(td); return td; };
    let name = Land.describe(land, at);
    cell(name.charAt(0).toUpperCase() + name.slice(1) + (km < 40 ? ", close by" : ", about " + km + " kilometres to the " + way));
    cell(f.n === 1 ? "The eldest alone" : "The " + (f.n === 2 ? "two" : "three") + " eldest");
    cell(f.years < 1 ? "This year" : f.years === 1 ? "A year ago" : f.years + " years ago");
    const show = document.createElement("button");
    show.type = "button"; show.textContent = "Show";
    show.addEventListener("click", () => { $("record").close(); map.goTo(f.x, f.y, 7); $("view").textContent = "The band"; });
    cell("").appendChild(show);
    fb.appendChild(tr);
  }

  // Other bands the band knows of, and what it carries.
  const known = Others.knownOthers(state, land).slice(0, 10), ob = $("record-others");
  ob.textContent = "";
  $("record-others-table").hidden = !known.length;
  $("record-others-none").hidden = !!known.length;
  for (const k of known) {
    const tr = document.createElement("tr"), o = k.o, km = Math.round(k.far * Land.CELL_KM / 10) * 10;
    const cell = (text) => { const td = document.createElement("td"); td.textContent = text; tr.appendChild(td); return td; };
    cell((o.sea ? "Near the sea, " : "Inland, ") + (km < 40 ? "close by" : "about " + km + " kilometres to the " + Band.compass(o.x - state.x, o.y - state.y)));
    const ago = Math.round((state.turns - k.last) / 4);
    cell(k.kin ? "Kin, last together " + (ago < 1 ? "this year" : ago === 1 ? "a year ago" : ago + " years ago")
      : k.last >= 0 ? "Once kin: the tie has lapsed" : k.met ? "Met, not kin" : "Smoke seen, not met");
    cell(k.owed ? "Owed a gift of " + (o.sea ? "ochre" : "shell") : k.kin ? "Will take the band in" : "");
    const show = document.createElement("button");
    show.type = "button"; show.textContent = "Show";
    show.addEventListener("click", () => { $("record").close(); map.goTo(o.x, o.y, 7); $("view").textContent = "The band"; });
    cell("").appendChild(show);
    ob.appendChild(tr);
  }
  const shellKm = state.shell >= 0 ? Math.round(Math.hypot(state.shell % Land.W - state.x, ((state.shell / Land.W) | 0) - state.y) * Land.CELL_KM / 10) * 10 : 0;
  $("record-goods").textContent = "The band carries " + (state.ochre && state.shell >= 0 ? "red ochre and shell" : state.ochre ? "red ochre" : state.shell >= 0 ? "shell" : "nothing to give")
    + (state.shell >= 0 ? (shellKm >= 40 ? ". The shell is about " + shellKm + " kilometres from the shore it came from." : ". The shell is from the shore close by.") : ".")
    + " Bands inland want shell and give ochre. Bands near the sea want ochre and give shell.";

  // Country kept only in song.
  const sung = Band.songs(state, land), sb = $("record-song");
  sb.textContent = "";
  $("record-song-table").hidden = !sung.length;
  $("record-song-none").hidden = !!sung.length;
  for (const g of sung) {
    const tr = document.createElement("tr");
    const dx = g.x - state.x, dy = g.y - state.y, km = Math.round(Math.hypot(dx, dy) * Land.CELL_KM / 10) * 10;
    const way = ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"][((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) % 8) + 8) % 8];
    const cell = (text) => { const td = document.createElement("td"); td.textContent = text; tr.appendChild(td); return td; };
    cell(km < 40 ? "Close by" : "About " + km + " kilometres to the " + way);
    cell(g.water ? "Water in " + Band.seasonWords(g.water) : "No water");
    const show = document.createElement("button");
    show.type = "button"; show.textContent = "Show";
    show.addEventListener("click", () => { $("record").close(); map.goTo(g.x, g.y, 7); $("view").textContent = "The band"; });
    cell("").appendChild(show);
    sb.appendChild(tr);
  }

  const body = $("record-places");
  body.textContent = "";
  const rows = [...lived.entries()].sort((a, b) => b[1].last - a[1].last).slice(0, 60);
  for (const [i, st] of rows) {
    const tr = document.createElement("tr"), near = placeNear(i, 30);
    let name = Land.describe(land, i);
    name = (near ? "Near " + near.name + ": " : "") + (near ? name : name.charAt(0).toUpperCase() + name.slice(1));
    const cell = (text) => { const td = document.createElement("td"); td.textContent = text; tr.appendChild(td); return td; };
    cell(name); cell(String(st.seasons)); cell(seasonOf(st.last)); cell(String(st.people));
    const show = document.createElement("button");
    show.type = "button"; show.textContent = "Show";
    show.addEventListener("click", () => { $("record").close(); map.goTo(i % Land.W, (i / Land.W) | 0, 7); $("view").textContent = "The band"; });
    cell("").appendChild(show);
    body.appendChild(tr);
  }
  $("record").showModal();
}

// The field book: every page found so far, by group, and what is left.
function book() {
  const box = $("book-pages");
  box.textContent = "";
  let have = 0, all = 0;
  const add = (parent, tag, text, cls) => {
    const e = document.createElement(tag);
    e.textContent = text; if (cls) e.className = cls;
    parent.appendChild(e); return e;
  };
  for (const group of Book.pages(state)) {
    const n = group.found.length, of = n + group.missing.length;
    have += n; all += of;
    const head = add(box, "h3", group.name);
    add(head, "span", n + " of " + of);
    for (const p of group.found) {
      const item = add(box, "article", "");
      add(item, "h4", p.title);
      add(item, "p", p.text);
      add(item, "p", "Source: " + p.src + ".", "src");
    }
    if (group.missing.length) {
      const hints = new Map();
      for (const p of group.missing) hints.set(p.hint, (hints.get(p.hint) || 0) + 1);
      add(box, "p", n ? "Still to find:" : "Nothing found yet. To find:", "missing");
      const list = add(box, "ul", "");
      for (const [hint, k] of hints) add(list, "li", (k > 1 ? k + " pages. " : "") + hint);
    }
  }
  $("book-sum").textContent = "The band’s field book holds " + have + " of " + all + " pages.";
  const d = $("book");
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}

// What just happened, for choosing a card.
function context() {
  const i = state.y * Land.W + state.x, last = state.last || {};
  const lat = Land.latOf(state.y), lon = Land.lonOf(state.x);
  let sea = false;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = state.x + dx, ny = state.y + dy;
    if (nx >= 0 && ny >= 0 && nx < Land.W && ny < Land.H && land.ocean[ny * Land.W + nx]) sea = true;
  }
  return { turns: state.turns, season: state.season, lat, lon, rain: land.rain[i], foods: new Set(last.foods || []),
    moved: !!last.moved, born: last.born || 0, died: last.died || 0, good: !!last.good, sea, drowned: land.heights[i] < 0,
    mainland: lat < -10.8 && lat > -39.3, camps: lived.size, people: state.people, lost: last.lost || 0,
    did: state.did || {} };
}

// After a season: the landmark the band has come to, or one thing that is
// known and fits. It goes into the field book as it is shown.
function tellCard() {
  const site = siteAt(state.x, state.y);
  let card = null;
  if (site && site.mark && !state.book[site.key + "/fire"]) {
    const n = site.notes[0];
    card = { id: site.key + "/fire", title: n.title, text: n.text, src: n.src };
  } else if (!state.over) {
    const c = Book.nextCard(state, context());
    if (c) card = { id: "card/" + c.id, title: c.title, text: c.text, src: c.src };
  }
  $("card").hidden = !card;
  if (!card) return null;
  Book.keep(state, card.id);
  $("card-title").textContent = card.title;
  $("card-text").textContent = card.text;
  $("card-src").textContent = "Source: " + card.src + ".";
  $("card").scrollTop = 0;
  return card;
}

function openDreaming(key) {
  const d = $("dreaming");
  if (!d.open) d.showModal();
  const item = key && $("told-" + key);
  if (item) item.scrollIntoView({ block: "start" }); else d.scrollTop = 0;
}

function onPick(kind, i) {
  if (kind === "pick") { label(); $("card").hidden = true; }
  place(i);
}

function begin(fresh) {
  if (fresh) { Band.forget(); Object.assign(state, Band.newGame(land)); state.last = null; }
  $("card").hidden = true;
  refresh();
  map.toBand(9);
  $("view").textContent = "All of Sahul";
  if (state.turns === 0) {
    $("tell").textContent = "Your band is camped on the shore of a lake. Choose where it will spend the "
      + Land.SEASONS[Band.nextSeason(state)] + ": tap a place on the lighter ground, then go. "
      + "Bright water is water the band has seen in that season. Water lets the band stay, and what there is to eat decides how it fares. "
      + "The oldest of the band walked far water when they were young: zoom out to see it. When they are gone it will be kept only in song, and the band will know that there is water there but not where, unless it walks that country again. "
      + "A wisp of smoke on the map is another band. Rings mark places with a record of their own.";
  } else $("tell").textContent = "The band is where you left it.";
}

function go() {
  if (state.over) { begin(true); return; }
  const here = state.y * Land.W + state.x;
  const target = map.picked >= 0 ? map.picked : here;
  const told = Band.camp(state, land, target, found);
  $("tell").textContent = told.join(" ");
  lived = Band.stays(state);
  tellCard();
  Band.save(state);
  refresh();
  // Keep the band on the screen.
  const v = map.view, c = $("map");
  const cw = c.width / v.scale, ch = c.height / v.scale;
  if (state.x < v.x + cw * 0.15 || state.x > v.x + cw * 0.85 || state.y < v.y + ch * 0.2 || state.y > v.y + ch * 0.7) {
    v.x = state.x - cw / 2; v.y = state.y - ch / 2;
  }
}

const sound = createSound();
const soundWords = () => { $("walk-sound").textContent = sound.muted ? "Sound is off" : "Sound is on"; $("walk-sound").setAttribute("aria-pressed", String(!sound.muted)); };

async function walkIn() {
  $("walk-in").disabled = true;
  sound.start();                        // inside the tap, as a phone needs
  if (!walk) {
    const { createWalk } = await import("./walk.js");
    $("walk").hidden = false;
    walk = createWalk($("walk"), {
      where: $("walk-where"), prompt: $("walk-prompt"), look: $("walk-look"),
      note: $("walk-note"), noteTitle: $("walk-note-title"), noteText: $("walk-note-text"),
      noteSrc: $("walk-note-src"), noteShut: $("walk-note-shut"),
      hunt: $("walk-hunt"), told: $("walk-told"), throw: $("walk-throw"), creep: $("walk-creep")
    }, sound, {
      // A note looked at goes into the field book; food brought in helps next season.
      seen(id, page) { if (Book.keep(state, id, page)) Band.save(state); },
      take(n) { state.meat = Math.min(3, (state.meat || 0) + n); Band.save(state); }
    });
  }
  $("walk").hidden = false; $("map").hidden = true; $("hud").hidden = false;
  game.dataset.mode = "walk";
  const st = lived.get(state.y * Land.W + state.x);
  walk.enter(land, state, siteAt(state.x, state.y),
    st ? { people: st.people, seasons: st.seasons, now: st.last === state.turns } : null);
}

function walkOut() {
  if (walk) walk.leave();
  $("walk").hidden = true; $("hud").hidden = true; $("map").hidden = false;
  game.dataset.mode = "map";
  refresh();
  $("walk-in").disabled = false;
}

function frame(now, manual) {
  const dt = Math.max(0, (now - last) / 1000);
  last = now;
  if (walk && walk.active) walk.step(dt);
  else if (map) map.draw(now);
  if (!manual) requestAnimationFrame(frame);
}

async function start() {
  const heights = await Land.loadHeights("data/elevation.png");
  land = wells(Land.build(heights, SEA));
  state = Band.load() || Band.newGame(land);
  map = createMap($("map"), land, state, onPick);
  game.dataset.mode = "map";
  dreaming();
  begin(false);

  $("go").addEventListener("click", go);
  $("walk-in").addEventListener("click", walkIn);
  $("walk-out").addEventListener("click", walkOut);
  $("walk-sound").addEventListener("click", () => { sound.start(); sound.muted = !sound.muted; soundWords(); });
  soundWords();
  $("view").addEventListener("click", () => {
    const all = $("view").textContent === "All of Sahul";
    if (all) map.whole(); else map.toBand(9);
    $("view").textContent = all ? "The band" : "All of Sahul";
  });
  $("coast").addEventListener("click", () => {
    map.coast = !map.coast;
    $("coast").setAttribute("aria-pressed", String(map.coast));
  });
  $("about-open").addEventListener("click", () => $("about").showModal());
  $("dreaming-open").addEventListener("click", () => openDreaming(""));
  $("record-open").addEventListener("click", record);
  $("book-open").addEventListener("click", book);
  $("card-shut").addEventListener("click", () => { $("card").hidden = true; });
  $("said").addEventListener("click", () => openDreaming($("said").dataset.key));
  $("again").addEventListener("click", () => { $("about").close(); begin(true); });
  window.addEventListener("keydown", (e) => {
    if (e.code === "KeyM" && walk && walk.active) walkOut();
  });

  // For tests: the parts, and a way to run time by hand.
  window.Sahul = {
    land, state, map, Band, Land,
    get walk() { return walk; },
    go, walkIn, walkOut, begin, openDreaming, record, book, Book, PLACES, sound,
    get lived() { return lived; },
    step(ms) { frame(last + ms, true); }
  };
  requestAnimationFrame(frame);
}

start().catch((err) => {
  $("when").textContent = "The country could not be read: " + err.message;
});
