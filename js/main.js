// Sahul: ties the map, the band and the walk together.

import * as Land from "./land.js";
import * as Band from "./band.js";
import { createMap } from "./map.js";
import { siteAt, LANDMARKS, wells } from "./sites.js";
import * as Book from "./book.js";
import * as Art from "./art.js";
import { createSound } from "./sound.js";
import { PLACES, placeNear, drowned, todayOf, whenOf } from "./dreaming.js";
import * as Others from "./others.js";
import * as Plans from "./plans.js";
import * as Time from "./time.js";
import * as Life from "./life.js";
import { whereFrom } from "./far.js";

const $ = (id) => document.getElementById(id);
// Open a page at its top. A browser puts the focus on the first link or
// button in a page as it opens, and scrolls to it: on the About page that is
// near the bottom. So the scroll is put back, now and once the browser has
// done its own.
// `item` is a part of the page to open at instead of the top.
function openPage(d, item) {
  if (!d.open) {
    d.showModal();
    if (document.activeElement && d.contains(document.activeElement)) document.activeElement.blur();
  }
  const settle = () => { if (item) item.scrollIntoView({ block: "start" }); else d.scrollTop = 0; };
  settle();
  requestAnimationFrame(settle);
}
const game = $("game");

let land, state, map, found, lived = new Map(), walk = null, last = 0;
// `base` is the land of the year; `land` is the same, or with a flood laid over it.
let heights, world, base, wetKey = "", worldYear, tide, busy = false;

// Two doors. The band's game is one; the other is a reference view, in which
// the whole map is known, any year and season can be chosen, and nothing is
// at stake. While it is open, and while the opening screen is up, `state`
// holds a stand-in and the band's own state waits in `kept`, untouched. The
// stand-in is never saved.
let exploring = false, kept = null, door = "";
const tour = { x: -1, y: -1, year: Band.BEGINS, season: 0 };
const NOWHERE = { cost: new Map(), from: new Map() };
const save = () => { if (!exploring) Band.save(state); };

// The land as it is in a year: worked out again only when the sea, the rain
// or the old lakes have changed.
// Returns true when the year's own land has changed. A flood of the band's
// years is laid over that land and does not count as a change of it.
// `quiet` leaves the map as it was drawn, for `showWorld` to catch up later:
// painting the whole map is slow, and deep time changes the world often.
let stale = false;
function setWorld(year, quiet) {
  const w = Time.worldAt(year);
  worldYear = year;
  const changed = !world || w.key !== world.key;
  const wet = !exploring && state && Band.floodAt(state) ? state.flood[0] + "/" + Band.floodAt(state) : "";
  if (!changed && wet === wetKey) return false;
  if (changed) { world = w; base = wells(Land.build(heights, w.sea, w)); }
  wetKey = wet;
  land = wet ? Band.flooded(state, base) : base;
  stale = true;
  if (!quiet) showWorld();
  return changed;
}
function showWorld() {
  if (!stale || !map) return;
  stale = false;
  map.land = land; dreaming();
}
const years = (n) => n.toLocaleString("en") + (n === 1 ? " year" : " years");

const seasonOf = (turn) => {
  const w = Band.whenTurn(state, turn);
  return "the " + Land.SEASONS[w.season] + " of " + w.year.toLocaleString("en") + " years ago";
};

function refresh() {
  found = Band.reach(state, land);
  map.found = found;
  lived = Band.stays(state);
  map.hands = [...lived.keys()].map((i) => ({ x: i % Land.W, y: (i / Land.W) | 0, sea: !!land.ocean[i] }));
  map.tracks = Band.tracks(state).map(([a, b]) => [a % Land.W, (a / Land.W) | 0, b % Land.W, (b / Land.W) | 0]);
  map.others = Others.knownOthers(state, land).map((k) => ({ x: k.o.x, y: k.o.y, kin: k.kin, ours: k.o.left !== undefined }));
  map.plan = state.plan && !state.over ? Plans.aim(state, land, state.plan) : null;
  $("plan").textContent = Plans.words(state, land); $("plan").hidden = !$("plan").textContent;
  map.burnt = Object.keys(state.burnt || {}).map((k) => ({ x: k % Land.W, y: (k / Land.W) | 0, age: state.turns - state.burnt[k] })).filter((p) => p.age <= 4);
  map.dry = state.dry && state.turns <= state.dry[3] ? { x: state.dry[0], y: state.dry[1], r: Band.DRY, on: state.turns + 1 >= state.dry[2] } : null;
  const pan = Band.floodAt(state) || (state.flood && state.turns + 1 < state.flood[1]) ? state.flood[0] : -1;
  map.flood = pan >= 0 && Band.knowsPan(state, land, pan) === 2 ? { x: pan % Land.W, y: (pan / Land.W) | 0, r: 6 * Land.GRAIN } : null;
  map.cover = Object.keys(state.cover || {}).length ? (i) => Band.coverShade(state, land, i) : null;
  const worn = [];
  for (let k = 0; k < (state.wear || []).length; k += 3) {
    const level = Band.tired(state, state.wear[k]);
    if (level) worn.push({ x: state.wear[k] % Land.W, y: (state.wear[k] / Land.W) | 0, level });
  }
  map.worn = worn;
  map.sites = LANDMARKS.map((s) => ({ x: Land.xOf(s.lon), y: Land.yOf(s.lat), found: !!state.book[s.key + "/fire"] }));
  map.picked = -1;
  map.compose();
  $("when").textContent = Band.when(state);
  $("band").textContent = state.people + " people" + (state.me ? ". You follow one of about " + Life.age(state) : "");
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
  const there = map.picked >= 0 && map.picked !== here ? " there" : " here";
  $("gen").textContent = "A generation" + there; $("age").textContent = "A thousand years" + there;
  $("gen").disabled = $("age").disabled = state.over;
  $("burn").hidden = there === " there" || !Band.canBurn(state, land);
  $("seed").hidden = there === " there" || !Band.canGrind(state, land, here);
  $("part").hidden = there === " there" || !Band.canSplit(state) || !homes().length;
  $("walk-in").disabled = false;
}

// Where some of a big band could go, worked out once for each turn and camp.
let homesKey = "", homesNow = [];
function homes() {
  const key = [state.turns, state.x, state.y, (state.young || []).length, state.people, land.sea, worldYear].join();
  if (key !== homesKey) { homesKey = key; homesNow = Band.newHomes(state, base); }      // flood water keeps no one for good
  return homesNow;
}

// Some of the people go: who, and where.
const PART = { young: "Mostly the young", old: "Mostly the old", even: "Some of every age" };
function parting() {
  if (busy || exploring || !Band.canSplit(state) || !homes().length) return;
  const option = (box, name, value, text, first) => {
    const l = document.createElement("label"), i = document.createElement("input"), s = document.createElement("span");
    i.type = "radio"; i.name = name; i.value = value; i.checked = first; s.textContent = text;
    l.append(i, s); $(box).appendChild(l);
  };
  const who = Object.keys(PART), n = Band.leavers(state, "even").length;
  $("part-now").textContent = "The band is " + state.people + " people, and has grown big for one camp. " + n + " would go and keep a water of their own.";
  $("part-you").textContent = ""; $("part-who").textContent = ""; $("part-where").textContent = "";
  option("part-you", "you", "stay", "Stay. You lead the " + (state.people - n) + " who keep this country.", true);
  option("part-you", "you", "go", "Go with them. You lead the " + n + " at their new water, and those who stay become another band, and kin. In hard country a band so small may not last.", false);
  const mean = (a) => Math.round(a.reduce((t, v) => t + v, 0) / a.length);
  // Who goes, as it would be for the choice made above: what matters is what the player's band would still carry.
  const choose = () => {
    const going = new FormData($("part-form")).get("you") === "go", kept = new FormData($("part-form")).get("who") || who[0];
    $("part-who").textContent = "";
    who.forEach((w) => {
      const p = Band.parting(state, w, going), km2 = Math.round(p.lost * (Band.BLOCK * Land.CELL_KM) ** 2 / 1000) * 1000;
      option("part-who", "who", w, PART[w] + ". On average they are about " + mean(p.go) + " years old, and those who stay about " + mean(p.stay) + ". "
        + (going ? (p.lost ? "Only those who stay have walked some " + km2.toLocaleString("en") + " square kilometres of the country the band knows. You would have it only in song, but for what you cross on the way." : "Someone who goes has walked all the country the band knows.")
          : p.lost ? "They take with them all that anyone has walked of some " + km2.toLocaleString("en") + " square kilometres. Here it would be kept only in song." : "Someone who stays has walked all the country the band knows."), w === kept);
    });
    $("part-yes").textContent = going ? "Go with them" : "Let them go";
  };
  choose();
  $("part-you").onchange = choose;
  homes().slice(0, 6).forEach((h, k) => {
    const x = h.cell % Land.W, y = (h.cell / Land.W) | 0, name = Land.describe(land, h.cell);
    option("part-where", "where", h.cell, "About " + h.km + " kilometres to the " + Band.compass(x - state.x, y - state.y) + ": " + name + ". Water in every season, and "
      + (h.food >= 6 ? "plenty" : h.food >= 4 ? "enough" : "little") + " to eat in the leanest." + (h.kin ? " Kin keep near there." : " No smoke but theirs would stand there."), !k);
  });
  openPage($("parting"));
}
function letGo(e) {
  e.preventDefault();
  const form = new FormData($("part-form")), who = form.get("who"), cell = Number(form.get("where")), going = form.get("you") === "go";
  $("parting").close();
  if (busy || !Band.canSplit(state) || !PART[who] || !homes().some((h) => h.cell === cell)) return;
  const told = going ? Band.leave(state, base, who, cell) : Band.split(state, base, who, cell);
  settle(); unflag();
  news(told, true);
  if (going) { const out = Band.ashore(state, land); if (out) $("tell").textContent += " " + out; }      // flood water may stand there this season
  tellCard();
  save();
  refresh();
  if (going) keepInView();
}

// Plans: the one the band has, and what it could aim for. None has to be made.
function plans() {
  if (busy || exploring || state.over) return;
  const now = Plans.words(state, land), box = $("plan-offers");
  const [made, kept] = state.planned || [0, 0];
  $("plan-now").hidden = !now; $("plan-words").textContent = now;
  $("plan-count").textContent = made ? "The band has made " + (made === 1 ? "one plan" : made.toLocaleString("en") + " plans") + " and kept " + (kept === made && made > 1 ? "all of them" : kept.toLocaleString("en")) + "." : "";
  box.textContent = "";
  const same = (o) => state.plan && o.kind === state.plan.kind && o.to === state.plan.to;
  const list = Plans.offers(state, land).filter((o) => !same(o));
  $("plan-head").textContent = !list.length ? "There is nothing " + (now ? "else " : "") + "to plan for within three seasons\u2019 walk just now." : now ? "Or instead" : "What the band could do";
  for (const o of list) {
    const b = document.createElement("button"), what = Plans.deed(state, land, o), why = document.createElement("span");
    b.type = "button";
    b.textContent = what.charAt(0).toUpperCase() + what.slice(1) + ", " + Plans.byWhen(state, o) + ".";
    why.textContent = "The walk takes " + (o.need === 1 ? "a season. " : "about " + o.need + " seasons. ") + Plans.WHY[o.kind];
    b.appendChild(why);
    b.addEventListener("click", () => {
      $("plans").close();
      if (busy) return;
      Plans.make(state, o); save(); refresh();
    });
    box.appendChild(b);
  }
  openPage($("plans"));
}

function place(hover) {
  const here = state.y * Land.W + state.x;
  const i = map.picked >= 0 ? map.picked : hover >= 0 ? hover : here;
  let words = (i === here ? "The camp. " : "") + map.words(i);
  const st = lived.get(i);
  if (st) {
    const n = st.seasons === 1 ? "one season" : st.seasons.toLocaleString("en") + " seasons" + (st.seasons >= 100 ? ", about " + years(Math.round(st.seasons / 4)) : "");
    words += i === here ? " The band has lived here for " + n + "."
      : " The band lived here for " + n + ", last in " + seasonOf(st.last) + ", when it was " + st.people + " people."
        + (land.ocean[i] ? " It is under the sea now." : "");
  }
  const x = i % Land.W, y = (i / Land.W) | 0, next = Band.nextSeason(state);
  if (!Land.closed(land, i)) {
    const food = Band.knownFood(state, land, x, y, next), gone = Band.parched(state, x, y, state.turns + 1), fails = Band.failing(state, x, y);
    if (gone) words += " The long dry has taken the water here: there will be none in the " + Land.SEASONS[next] + ".";
    else if (fails >= 0) words += " The rains have failed, and the water here will be gone by the " + Land.SEASONS[(state.season + fails - state.turns) % 4] + ".";
    if (Band.byFlood(state, land, x, y)) words += " The water here is flood water: it will be gone " + Band.floodEnds(state) + ".";
    if (food && !gone) {
      const worn = Band.tired(state, i), lee = Band.lee(land, x, y, next, Band.nextYear(state)), ash = Band.burntOut(state, land, i), total = (ash ? 0 : Math.max(0, food.total - worn - Band.shut(state, land, i))) + (lee ? 1 : 0), wants = Band.rest(state, i);
      const names = ash ? [] : food.list.map((f) => Band.FOOD_WORDS[f[0]]);
      const list = names.length < 2 ? names.join("") : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
      if (ash) words += " A great fire has been through here, and there is nothing to eat until new growth comes.";
      else words += " " + (total >= 6 ? "Plenty" : total >= 4 ? "Enough" : "Little") + " to eat here in " + Land.SEASONS[next] + (list ? ": " + list : "") + "."
        + (worn >= 2 ? " The band has eaten this country down. It wants about " + (wants >= 8 ? Math.round(wants / 4) + " years" : wants + " seasons") + " of rest."
          : worn ? " The band camped in this country not long ago, and food is a little harder to find." : "")
        + (Band.LEE_WORDS[lee] || "");
    }
  }
  words += [Band.firedOpen(state, i) ? (Band.burntOut(state, land, i) ? "" : " A great fire has left this country open.") : " The band\u2019s burning has kept this country open.", "", " Shrubs are thickening here, where no one has burnt for years.", " Shrubs have closed over this country, where no one has burnt for many years. There is less game in it, and in a long dry a great fire could take it."][Band.coverAt(state, land, i)] || "";
  if (Band.green(state, i)) words += Band.patch(state, i) ? " Burns of different ages lie close together here, and bring more game than one burn would." : " New growth on ground the band burnt brings more game here.";
  if (Band.canGrind(state, land, i)) words += " There is grass seed to gather here. If the band stays it could grind it: enough to live on through the " + Land.SEASONS[next] + " and no more, and the country would wear faster for it.";
  if (i === here && state.sign && state.sign[1] === state.turns) words += " The band has read the tracks here, and knows where the game will be in the coming season.";
  if (i === here && !state.over) {
    const camps = Band.round(state, land).length;
    if (camps > 1) words += " The band\u2019s round is " + ["two", "three", "four", "five", "six"][camps - 2] + " camps. Left for a generation, it keeps them all.";
  }
  if (i === here && Band.canSplit(state)) words += homes().length ? " The band has grown big for one camp, and some of its people would go and keep a water of their own."
    : " The band has grown big for one camp, but it knows no water within two seasons\u2019 walk where some could go. Where another band keeps, only kin would have them.";
  if (i === here && state.meat) words += " What was brought in on foot will help in the coming season.";
  // Another band near this place, and what is between the two.
  const other = Others.otherNear(state, land, x, y);
  if (other) {
    const want = other.sea ? "red ochre" : "shell from the sea";
    if (Others.isKin(state, other)) {
      words += (other.stem ? " The band this one came from keeps to water near here, and is kin." : other.left !== undefined ? " A band that came from this one keeps to water near here, and is kin." : " The band\u2019s kin keep to water near here.") + (Others.owes(state, other)
        ? " They took the band in when it was dry, and are owed a gift of " + want + " before they will again."
        : " If the band is caught without water within a season\u2019s walk of them, they will take it in.");
      const since = Math.round((state.turns - state.kin[other.id][1]) / 4);
      if (since >= 5 && !Others.recalled(state, other)) words += " It is " + since + " years since the two bands met, and a tie lasts ten.";
    } else if (Others.hasMet(state, other)) {
      words += (other.stem ? " The band this one came from keeps to water near here, and no one here now remembers the parting." : other.left !== undefined ? " A band that came from this one keeps to water near here, and no one here now remembers the parting." : " Another band keeps to water near here.") + " In a season with enough to eat the two could become kin.";
    } else words += " Smoke: another band keeps to water near here. Camp near it and the two will meet.";
  }
  const site = siteAt(x, y);
  if (site && site.mark) {
    words += state.book[site.key + "/fire"] ? " Near " + site.name + ", which is in the field book."
      : " The ring marks " + site.name + ". Camp near it to learn what is known of it.";
  }
  const p = placeNear(i, 30), said = $("said");
  const whose = todayOf(site, p);
  $("place").textContent = words;
  $("whose").textContent = whose; $("whose").hidden = !whose;
  const tideLine = tide ? Time.seaWords(Land.fate(tide, i, site || p ? 3 * Land.GRAIN : 0), state.year) : "";
  $("tide").textContent = tideLine; $("tide").hidden = !tideLine;
  said.hidden = !p;
  if (p) { said.textContent = p.name + ": what is said of this place"; said.dataset.key = p.key; }
}

// The Dreaming page: the marked places, each with who said what and where.
function dreaming() {
  for (const old of document.querySelectorAll("#told article, #told-art article")) old.remove();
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
    if (p.pic) add("p", whenOf(p, worldYear), "whose");
    const sea = drowned(land, p);
    if (sea && sea.seaToday && sea.dryInGame) add("p", "Where the sea lies here today, the game has dry land.", "whose");
    const came = p.sea && tide ? Time.seaWords(Land.fate(tide, Land.yOf(p.sea[1]) * Land.W + Land.xOf(p.sea[0])), worldYear) : "";
    if (came) add("p", came, "whose");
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
      add("p", whenOf(p.extra, worldYear), "whose");
      add("p", "Source: " + p.extra.src + ".", "src");
    }
    const show = add("button", "Show on the map");
    show.type = "button";
    show.addEventListener("click", () => {
      $("dreaming").close();
      // From the opening screen, a place is shown in the reference view.
      if (game.dataset.mode === "title") openDoor("explore");
      map.goTo(Land.xOf(p.lon), Land.yOf(p.lat), 5);
      $("view").textContent = backWords();
      if (exploring) { const said = standAt(Land.xOf(p.lon), Land.yOf(p.lat)); if (said) $("tell").textContent = said; }
    });
    list.appendChild(item);
  }
  map.marks = PLACES.map((p) => ({ x: Land.xOf(p.lon), y: Land.yOf(p.lat) }));
}

// The band's record: its numbers over the seasons, and where it has lived.
// The life the player follows, the lives before it, and, when one has ended, whom to follow next.
function life() {
  const wait = Life.waiting(state);
  $("life-now").textContent = wait ? (state.lives.length ? "The one you followed has died. " : "") + "Choose whom to follow." : Life.words(state) || "The band\u2019s time here is over.";
  // What they keep of the band's country.
  let mine = 0, all = 0;
  if (state.me) for (let b = 0; b < state.walked.length; b++) { const s = state.walked[b]; if (s > -9e5) { all++; if (Life.keeps(state, s)) mine++; } }
  $("life-keeps").textContent = !state.me || !all || Life.age(state) < 10 ? "" : mine === all ? "They keep all of the country the band has walked."
    : "Of the country the band has walked, they keep about " + Math.round(100 * mine / all) + " parts in a hundred. The rest was walked before they were ten, or before they were born, and rests on those older than they are.";
  $("life-choose").hidden = !wait;
  const box = $("life-heirs");
  box.textContent = "";
  if (wait) for (const h of Life.heirs(state)) {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = h.words;
    b.addEventListener("click", () => { Life.follow(state, h.k); save(); refresh(); life(); });
    box.appendChild(b);
  }
  const rows = $("life-line"), lives = Life.line(state);
  rows.textContent = "";
  for (const v of lives) {
    const tr = document.createElement("tr");
    const cells = v.count > 1
      ? [v.born.toLocaleString("en") + " years ago and after", v.count + " lives, about " + v.age + " years each", "", "was left to itself"]
      : [v.born.toLocaleString("en") + " years ago", "about " + v.age + " years", v.led ? (v.km < 10 ? "no distance" : "about " + (Math.round(v.km / 10) * 10).toLocaleString("en") + " km") : "", v.led ? (v.did.join(", ") || "kept its camps") : "was left to itself"];
    for (const text of cells) { const td = document.createElement("td"); td.textContent = text; tr.appendChild(td); }
    rows.appendChild(tr);
  }
  $("life-line-table").hidden = !lives.length; $("life-line-none").hidden = !!lives.length;
  if (!$("life").open) openPage($("life"));
}

function record() {
  const c = Band.census(state), n = c.people.length;
  const count = (k, one, many) => (k === 1 ? "one " + one : k + " " + many);
  $("record-sum").textContent = "The record covers " + (c.years >= 25 ? years(c.years) : count(c.seasons, "season", "seasons")) + ". The band is " + c.now
    + " people now. The most it has been is " + c.most + " and the fewest " + c.least + ". "
    + (c.born === 1 ? "One child has been born" : c.born.toLocaleString("en") + " children have been born") + " and "
    + (c.died === 1 ? "one person has died" : c.died.toLocaleString("en") + " people have died") + ". "
    + (c.seasons < 1 ? "" : (c.years >= 25 ? "Of the seasons the band was led through one by one, " : "")
      + ((t) => (c.years >= 25 ? t : t.charAt(0).toUpperCase() + t.slice(1)))(count(c.good, "season was good", "seasons were good")) + ", " + count(c.lean, "was lean", "were lean") + " and " + count(c.dry, "was dry", "were dry") + ".");
  deepChart(c);
  $("record-chart").hidden = $("record-chart-key").hidden = n < 2;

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
    if (m === 1 || m === 3) continue;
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
    show.addEventListener("click", () => { $("record").close(); map.goTo(f.x, f.y, 7); $("view").textContent = backWords(); });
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
    cell(Others.recalled(state, o) ? (o.stem ? "This band came from it, and kin" : "Came from this band, and kin") : k.kin ? "Kin, last together " + (ago < 1 ? "this year" : ago === 1 ? "a year ago" : ago + " years ago")
      : k.last >= 0 ? "Once kin: the tie has lapsed" : k.met ? "Met, not kin" : "Smoke seen, not met");
    cell(k.owed ? "Owed a gift of " + (o.sea ? "ochre" : "shell") : k.kin ? "Will take the band in" : "");
    const show = document.createElement("button");
    show.type = "button"; show.textContent = "Show";
    show.addEventListener("click", () => { $("record").close(); map.goTo(o.x, o.y, 7); $("view").textContent = backWords(); });
    cell("").appendChild(show);
    ob.appendChild(tr);
  }
  const shellKm = state.shell >= 0 ? Math.round(Math.hypot(state.shell % Land.W - state.x, ((state.shell / Land.W) | 0) - state.y) * Land.CELL_KM / 10) * 10 : 0;
  $("record-goods").textContent = "The band carries " + (state.ochre && state.shell >= 0 ? "red ochre and shell" : state.ochre ? "red ochre" : state.shell >= 0 ? "shell" : "nothing to give")
    + (state.shell >= 0 ? (shellKm >= 40 ? ". The shell is about " + shellKm + " kilometres from the shore it came from." : ". The shell is from the shore close by.") : ".")
    + " Bands inland want shell and give ochre. Bands near the sea want ochre and give shell.";

  // The bands that came from this one, and any this one came from.
  const line = Band.lineage(state), yb = $("record-young"), came = line.filter((b) => !b.stem), gone = line.filter((b) => b.out >= 0).length;
  yb.textContent = "";
  $("record-young-all").hidden = !line.length;
  for (const b of line.slice(0, 40)) {
    const tr = document.createElement("tr"), x = b.cell % Land.W, y = (b.cell / Land.W) | 0, km = Math.round(Math.hypot(x - state.x, y - state.y) * Land.CELL_KM / 10) * 10;
    const cell = (text) => { const td = document.createElement("td"); td.textContent = text; tr.appendChild(td); return td; };
    cell(km < 40 ? "Close by" : "About " + km.toLocaleString("en") + " kilometres to the " + Band.compass(x - state.x, y - state.y));
    cell(Band.whenTurn(state, b.left).year.toLocaleString("en") + " years ago"); cell(String(b.people));
    cell((b.stem ? "This band came from it. " : "") + (b.out >= 0 ? "Their smoke has gone out" : Others.isKin(state, { id: b.id, left: b.left }) ? "Kin" : "The tie has lapsed"));
    const show = document.createElement("button");
    show.type = "button"; show.textContent = "Show";
    show.addEventListener("click", () => { $("record").close(); map.goTo(x, y, 7); $("view").textContent = backWords(); });
    cell("").appendChild(show);
    yb.appendChild(tr);
  }
  const went = came.reduce((t, b) => t + b.people, 0), stems = line.length - came.length;
  $("record-young-key").textContent = (came.length ? (came.length === 1 ? "One band has" : came.length + " bands have") + " come from this one, and " + went.toLocaleString("en") + " people left to begin " + (came.length === 1 ? "it" : "them") + ". " : "")
    + (stems ? (stems === 1 ? "Once" : stems === 2 ? "Twice" : stems + " times") + " you went with those who left, and the band they came from kept its water. The places this record gives from before then are from the years when the two were one. " : "")
    + "No one is counted among the dead for a parting." + (gone ? " The water has failed " + gone + " of them." : "") + (line.length > 40 ? " The latest 40 are shown." : "")
    + " Those still there are on the map, with a warm light at the heart of the smoke.";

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
    show.addEventListener("click", () => { $("record").close(); map.goTo(g.x, g.y, 7); $("view").textContent = backWords(); });
    cell("").appendChild(show);
    sb.appendChild(tr);
  }

  const body = $("record-places");
  body.textContent = "";
  const rows = [...lived.entries()].sort((a, b) => b[1].last - a[1].last).slice(0, 60);
  for (const [i, st] of rows) {
    const tr = document.createElement("tr"), near = placeNear(i, 30);
    let name = land.ocean[i] ? "under the sea now" : Land.describe(land, i);
    name = (near ? "Near " + near.name + ": " : "") + (near ? name : name.charAt(0).toUpperCase() + name.slice(1));
    const cell = (text) => { const td = document.createElement("td"); td.textContent = text; tr.appendChild(td); return td; };
    cell(name); cell(st.seasons.toLocaleString("en")); cell(seasonOf(st.last)); cell(String(st.people));
    const show = document.createElement("button");
    show.type = "button"; show.textContent = "Show";
    show.addEventListener("click", () => { $("record").close(); map.goTo(i % Land.W, (i / Land.W) | 0, 7); $("view").textContent = backWords(); });
    cell("").appendChild(show);
    body.appendChild(tr);
  }
  openPage($("record"));
}

// Deep time: the sea over the whole of the game, and the band over the
// generations it has been left to itself.
function deepChart(c) {
  const cv = $("record-deep"), g = cv.getContext("2d"), w = cv.width, h = cv.height;
  g.clearRect(0, 0, w, h);
  const span = Band.BEGINS - Time.ENDS, px = (year) => 40 + (w - 84) * (Band.BEGINS - year) / span;
  const sy = (m) => 14 + (h - 40) * (-m) / 140, py = (p) => h - 26 - (h - 40) * p / 50;
  g.font = "12px Georgia, serif"; g.lineWidth = 1;
  g.strokeStyle = "rgba(243, 233, 214, 0.25)"; g.fillStyle = "#c9bda6"; g.textAlign = "center";
  for (const year of [Band.BEGINS, 40000, 30000, 20000, 10000]) {
    g.beginPath(); g.moveTo(px(year), 10); g.lineTo(px(year), h - 22); g.stroke();
    g.fillText(year.toLocaleString("en"), px(year), h - 6);
  }
  g.textAlign = "right"; g.fillStyle = "#7fb6cf";
  for (const m of [0, -65, -134]) g.fillText(m ? m + " m" : "today", 36, sy(m) + 4);
  g.textAlign = "left"; g.fillStyle = "#ffb347";
  for (const p of [0, 25, 50]) g.fillText(String(p), w - 40, py(p) + 4);
  // The sea.
  g.strokeStyle = "#7fb6cf"; g.lineWidth = 2; g.beginPath();
  for (let year = Band.BEGINS; year >= Time.ENDS; year -= 250) { if (year === Band.BEGINS) g.moveTo(px(year), sy(Time.seaAt(year))); else g.lineTo(px(year), sy(Time.seaAt(year))); }
  g.stroke();
  // The band: where the record begins, each generation, and now.
  // Over a long record, the mean of each 250 years, so the line can be read.
  const pts = [[Band.BEGINS, 24]], bin = c.deep.length > 400 ? 250 : 25;
  let sum = 0, num = 0, slot = -1;
  for (let k = 0; k + 1 < c.deep.length; k += 2) {
    const year = Band.BEGINS - c.deep[k] / 4, at = Math.floor(year / bin);
    if (at !== slot && num) { pts.push([(slot + 0.5) * bin, sum / num]); sum = 0; num = 0; }
    slot = at; sum += c.deep[k + 1]; num += 1;
  }
  if (num) pts.push([(slot + 0.5) * bin, sum / num]);
  pts.push([state.year, state.people]);
  g.strokeStyle = "#ffb347"; g.lineWidth = 2; g.beginPath();
  pts.forEach(([year, p], k) => { if (k) g.lineTo(px(year), py(p)); else g.moveTo(px(year), py(p)); });
  g.stroke();
  g.strokeStyle = "#f3e9d6"; g.lineWidth = 1; g.setLineDash([3, 3]);
  g.beginPath(); g.moveTo(px(state.year), 10); g.lineTo(px(state.year), h - 22); g.stroke(); g.setLineDash([]);
  const next = Time.CHRONICLE.find((e) => e.year < state.year);
  $("record-deep-key").textContent = "It is " + years(state.year) + " ago, at the dashed line. The blue line is the sea against today\u2019s, in metres: now "
    + (land.sea < 0 ? -land.sea + " metres lower." : "as it is today.") + " The orange line is the number of people in the band. "
    + (world.rain < 1 ? "The rain is about " + Math.round(world.rain * 100) + " parts in a hundred of what the game began with. " : "")
    + (world.great ? "The great lake east of the Flinders Ranges is full. " : "The great lake east of the Flinders Ranges is a dry bed. ")
    + (world.lakes ? "" : "The Willandra Lakes are dry. ")
    + "The sea\u2019s line runs through the few figures the sources give, and between them it is the game\u2019s own.";
}

// The field book: every page found so far, by group, and what is left. Its
// contents come first: each part opens to the titles in it, and a title goes
// to its page. The contents are made from the same pages as the book, so the
// two cannot differ.
function turnTo(e) { e.focus({ preventScroll: true }); e.scrollIntoView({ block: "start" }); }
function book() {
  const box = $("book-pages"), parts = $("book-parts");
  box.textContent = ""; parts.textContent = "";
  let have = 0, all = 0;
  const add = (parent, tag, text, cls) => {
    const e = document.createElement(tag);
    e.textContent = text; if (cls) e.className = cls;
    parent.appendChild(e); return e;
  };
  for (const group of Book.pages(state, exploring)) {
    const n = group.found.length, of = n + group.missing.length;
    have += n; all += of;
    const head = add(box, "h3", group.name);
    add(head, "span", n + " of " + of);
    const part = add(parts, "details", ""), sum = add(part, "summary", group.name + " ");
    add(sum, "span", n + " of " + of);
    const titles = add(part, "ul", "");
    const link = (text, to, cls) => {
      to.tabIndex = -1;
      add(add(titles, "li", ""), "button", text, cls).addEventListener("click", () => turnTo(to));
    };
    for (const p of group.found) {
      const item = add(box, "article", "");
      link(p.title, add(item, "h4", p.title));
      add(item, "p", p.text);
      add(item, "p", "Source: " + p.src + ".", "src");
    }
    if (group.missing.length) {
      const hints = new Map();
      for (const p of group.missing) hints.set(p.hint, (hints.get(p.hint) || 0) + 1);
      const left = add(box, "p", n ? "Still to find:" : "Nothing found yet. To find:", "missing");
      link("Still to find: " + group.missing.length, n ? left : head, "missing");
      const list = add(box, "ul", "");
      for (const [hint, k] of hints) add(list, "li", (k > 1 ? k + " pages. " : "") + hint);
    }
  }
  $("book-sum").textContent = exploring ? "The field book holds " + all + " pages, and all of them are open here."
    : "The band’s field book holds " + have + " of " + all + " pages.";
  openPage($("book"));
}

// What just happened, for choosing a card.
function context() {
  const i = state.y * Land.W + state.x, last = state.last || {};
  const lat = Land.latOf(state.y), lon = Land.lonOf(state.x);
  let sea = false;
  for (let dy = -Land.GRAIN; dy <= Land.GRAIN; dy++) for (let dx = -Land.GRAIN; dx <= Land.GRAIN; dx++) {
    const nx = state.x + dx, ny = state.y + dy;
    if (nx >= 0 && ny >= 0 && nx < Land.W && ny < Land.H && land.ocean[ny * Land.W + nx]) sea = true;
  }
  return { turns: state.turns, season: state.season, lat, lon, rain: land.rain[i], foods: new Set(last.foods || []),
    moved: !!last.moved, born: last.born || 0, died: last.died || 0, good: !!last.good, sea, drowned: land.heights[i] < 0,
    mainland: lat < -10.8 && lat > -39.3, camps: lived.size, people: state.people, lost: last.lost || 0,
    did: state.did || {}, year: state.year, cold: !!last.cold, ended: !!state.ended, gen: !!last.years, age: Life.age(state) };
}

// After a season: the landmark the band has come to, or one thing that is
// known and fits. It goes into the field book as it is shown.
function tellCard(event) {
  const site = siteAt(state.x, state.y);
  let card = null;
  if (event) card = { id: "time/" + event.id, title: years(event.year) + " ago: " + event.title, text: event.text, src: event.src };
  else if (state.ended && !state.book["card/after"]) {
    const c = Book.CARDS.find((k) => k.id === "after");
    card = { id: "card/after", title: c.title, text: c.text, src: c.src };
  } else if (site && site.mark && !state.book[site.key + "/fire"]) {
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
  openPage($("dreaming"), (key && $("told-" + key)) || null);
}

function onPick(kind, i) {
  if (exploring) {
    if (door !== "explore") return;
    // Tap any dry ground to stand there.
    if (kind === "pick" && i >= 0 && !Land.closed(land, i)) {
      state.x = i % Land.W; state.y = (i / Land.W) | 0; tour.x = state.x; tour.y = state.y;
      placeFree(-1);
    } else placeFree(i);
    return;
  }
  if (kind === "pick") { settle(); unflag(); label(); $("card").hidden = true; }
  place(i);
}

// The panel folds down to a line or two and its main buttons, so that the
// map can be seen on a phone. The choice is remembered.
const FOLD = "sahul.panel";
let sprung = false;               // the panel opened itself for news, and will fold again
function fold(min, keep = true) {
  $("panel").classList.toggle("min", min);
  $("fold").classList.remove("new", "nudge");
  $("fold").textContent = min ? "Show" : "Hide";
  $("fold").setAttribute("aria-expanded", String(!min));
  $("panel").scrollTop = 0;
  if (keep) { sprung = false; try { localStorage.setItem(FOLD, min ? "min" : "open"); } catch (e) { /* no storage */ } }
}
// The band's news. Folded, the panel opens itself for news that should not
// be missed (Band.grave), and for all that a generation or more brings. A
// warning told every season the band stays opens it the first time only. It
// folds again when the player moves on, since folded is what they chose.
let stood = false;                // the standing warning was told last season too
function news(told, always) {
  $("tell").textContent = told.join(" ");
  $("tell").scrollTop = 0; $("panel").scrollTop = 0;
  const grave = told.some((l) => Band.grave(l) && !(stood && Band.standing(l)));
  stood = told.some(Band.standing);
  if ($("panel").classList.contains("min") && (always || grave)) { fold(false, false); sprung = true; }
}
function settle() { if (sprung) { sprung = false; fold(true, false); } }
// Folded and left folded, the Show button is marked when something waits
// behind it: a card, or news worth a look that is not grave. For the news
// the button also moves a little, twice; cards come most seasons, so for a
// card alone it keeps still. The mark goes when the panel is opened or the
// player moves on.
function flag(told, card) {
  const stir = told.some(Band.notable);
  if (!$("panel").classList.contains("min") || (!card && !stir)) return;
  const b = $("fold");
  b.textContent = stir ? "Show news" : "Show card";
  b.classList.remove("nudge"); void b.offsetWidth;      // so the nudge plays again each time
  b.classList.add("new"); b.classList.toggle("nudge", stir);
}
function unflag() {
  $("fold").classList.remove("new", "nudge");
  $("fold").textContent = $("panel").classList.contains("min") ? "Show" : "Hide";
}

// ---- The reference view ----

const backWords = () => (exploring ? "Where you stand" : "The band");
const swap = (next) => { for (const k of Object.keys(state)) delete state[k]; Object.assign(state, next); };
const BIG = { genyornis: "Genyornis", diprotodon: "Diprotodon", procoptodon: "Procoptodon", thylacoleo: "Thylacoleo", wonambi: "Wonambi",
  quinkana: "Quinkana", megalania: "Megalania", paludirex: "Paludirex", zygomaturus: "Zygomaturus", thylacine: "the thylacine, but for Tasmania" };

// The stand-in for a band: all of the country known in every season, and no one to lose.
function tourState() {
  const s = Band.newGame(land);
  if (tour.x >= 0) { s.x = tour.x; s.y = tour.y; }
  s.year = tour.year; s.season = tour.season;
  s.known.fill(15 | Band.SEEN); s.walked.fill(0);
  s.explore = true; s.me = null; s.life = null; s.well = 8; s.did = { sky: 1 };
  return s;
}

// Water may lie over the place stood on in this year: stand on the nearest dry ground.
function dryLand() {
  const bed = Land.onBed(land, state.y * Land.W + state.x), moved = Band.ashore(state, land);
  if (state.over) { state.over = false; const home = Band.newGame(land); state.x = home.x; state.y = home.y; }
  tour.x = state.x; tour.y = state.y;
  return moved && bed ? "The game stands no one on the bed of Kati Thanda, so you stand beside it." : moved ? "Water lies over that place in this year, so you stand on the nearest dry ground." : "";
}

function tourIn() {
  if (exploring) return;
  kept = Object.assign({}, state);
  exploring = true;
  setWorld(tour.year);
  swap(tourState());
  dryLand();
  lived = new Map();
  map.free = true;
}

function tourOut() {
  if (!exploring) return;
  tour.year = state.year; tour.season = state.season;
  swap(kept); kept = null; exploring = false;
  map.free = false;
  setWorld(state.year);
}

// The world of the year chosen, in a few words.
function worldWords() {
  let s = "It is " + years(state.year) + " ago, in " + Land.SEASONS[state.season] + ". The sea stands " + seaWords() + ".";
  if (world.rain < 1) s += " The rain is about " + Math.round(world.rain * 100) + " parts in a hundred of what the game begins with.";
  s += world.lakes ? " The Willandra Lakes hold water." : " The Willandra Lakes are dry.";
  s += world.great ? " The great lake east of the Flinders Ranges is full." : " The great lake east of the Flinders Ranges is a dry bed.";
  const gone = Object.keys(BIG).filter((k) => state.year <= Time.LAST[k]).map((k) => BIG[k]);
  s += gone.length ? " Gone by now, as the game has it: " + (gone.length < 2 ? gone[0] : gone.slice(0, -1).join(", ") + " and " + gone[gone.length - 1]) + "."
    : " All of the big animals the game draws are still about.";
  if (state.year <= Time.ENDS) s += " The game goes no further than this, when ships came from Britain.";
  return s + " Tap any land to stand there, then walk it.";
}

function freeRefresh() {
  map.found = NOWHERE; map.hands = []; map.tracks = []; map.others = []; map.plan = null; map.burnt = []; map.dry = null; map.flood = null; map.cover = null; map.worn = [];
  map.sites = LANDMARKS.map((site) => ({ x: Land.xOf(site.lon), y: Land.yOf(site.lat), found: true }));
  map.picked = -1;
  map.compose();
  $("when").textContent = "Exploring: " + Band.when(state);
  $("band").textContent = "The reference view. Nothing is saved.";
  $("x-year").value = String(Band.BEGINS - state.year);
  $("x-year-out").textContent = years(state.year) + " ago";
  for (const b of $("x-seasons").children) b.setAttribute("aria-pressed", String(Number(b.dataset.season) === state.season));
  $("burn").hidden = $("seed").hidden = $("part").hidden = true; $("card").hidden = true;
  $("walk-in").disabled = false;
  $("tell").textContent = worldWords();
  $("tell").scrollTop = 0;
  placeFree(-1);
}

// A place in the reference view: what the game's model has there, in every season.
function placeFree(hover) {
  const here = state.y * Land.W + state.x, i = hover >= 0 ? hover : here;
  const x = i % Land.W, y = (i / Land.W) | 0;
  const what = Land.describe(land, i);
  let words = (i === here ? "You stand here. " : "") + what.charAt(0).toUpperCase() + what.slice(1) + ".";
  if (Land.onBed(land, i)) words += " The park there today asks people to keep off it, so the game stands no one there.";
  if (!Land.closed(land, i)) {
    let mask = 0;
    for (let q = 0; q < 4; q++) if (Band.hasWater(land, x, y, q)) mask |= 1 << q;
    words += mask ? " Water here in " + Band.seasonWords(mask) + "." : " No water here in any season.";
    const food = Band.foodAt(land, x, y, state.season), names = food.list.map((f) => Band.FOOD_WORDS[f[0]]);
    const list = names.length < 2 ? names.join("") : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
    words += " " + (food.total >= 6 ? "Plenty" : food.total >= 4 ? "Enough" : "Little") + " to eat in " + Land.SEASONS[state.season] + (list ? ": " + list : "") + ".";
    if (mask) words += Band.LEE_WORDS[Band.lee(land, x, y, state.season, state.year)] || "";
  }
  const site = siteAt(x, y);
  if (site && site.mark) words += " The ring marks " + site.name + ". What is known of it is in the field book, and on the ground on foot.";
  const p = placeNear(i, 30), said = $("said"), whose = todayOf(site, p);
  $("place").textContent = words;
  $("whose").textContent = whose; $("whose").hidden = !whose;
  const tideLine = tide ? Time.seaWords(Land.fate(tide, i, site || p ? 3 * Land.GRAIN : 0), state.year) : "";
  $("tide").textContent = tideLine; $("tide").hidden = !tideLine;
  said.hidden = !p;
  if (p) { said.textContent = p.name + ": what is said of this place"; said.dataset.key = p.key; }
}

// Stand at a cell, or on the nearest dry ground to it.
function standAt(x, y) {
  state.x = Math.max(0, Math.min(Land.W - 1, x)); state.y = Math.max(0, Math.min(Land.H - 1, y));
  const said = dryLand();
  placeFree(-1);
  return said;
}

function setTourYear(year) {
  if (!exploring || door !== "explore") return;
  state.year = Math.max(Time.ENDS, Math.min(Band.BEGINS, Math.round(year)));
  tour.year = state.year;
  setWorld(state.year);
  const said = dryLand();
  freeRefresh();
  if (said) $("tell").textContent += " " + said;
}

function setTourSeason(season) {
  if (!exploring || door !== "explore") return;
  state.season = tour.season = season;
  freeRefresh();
}

// The lists of the reference view: every named place, and the dated turns of the chronicle.
function fillLists() {
  const places = $("x-places"), times = $("x-times");
  const tidy = (name) => { const t = name.replace(/^the lake now called /, ""); return t.charAt(0).toUpperCase() + t.slice(1); };
  const group = (label, list) => {
    const g = document.createElement("optgroup"); g.label = label;
    for (const [name, lon, lat] of list.sort((a, b) => a[0].localeCompare(b[0]))) {
      const o = document.createElement("option"); o.textContent = name; o.value = lon + "," + lat; g.appendChild(o);
    }
    places.appendChild(g);
  };
  group("Places with a dated record", LANDMARKS.map((site) => [tidy(site.name), site.lon, site.lat]));
  group("Places where something is said in public", PLACES.filter((p) => !p.art).map((p) => [tidy(p.name), p.lon, p.lat]));
  group("Ancient pictures", PLACES.filter((p) => p.art).map((p) => [tidy(p.name), p.lon, p.lat]));
  const when = (year, title) => { const o = document.createElement("option"); o.value = String(year); o.textContent = year.toLocaleString("en") + " years ago: " + title; times.appendChild(o); };
  when(Band.BEGINS, "the game begins");
  for (const e of Time.CHRONICLE) when(e.year, e.title);
  when(Time.ENDS, "ships come from Britain");
}

// ---- The opening screen ----

const TITLE_MIX = { wind: 0.3, leaves: 0.6, water: 0.22, rain: 0, fire: 0, pan: 0, insects: 0, birds: 0.5, drone: 1 };

function showTitle() {
  if (busy || (walk && walk.active)) return;
  tourIn();
  door = ""; delete game.dataset.door; game.dataset.mode = "title";
  freeRefresh();
  map.whole();
  const going = kept.turns > 0 || kept.year !== Band.BEGINS;
  $("start-at").value = Band.startOf(kept.from).key;
  $("start-label").textContent = going ? "Or a new band begins at" : "The band begins at";
  $("start-go").hidden = !going;
  startWords();
  $("door-band").textContent = going ? "Go on with your band" : "Lead a band";
  $("door-band-key").textContent = going
    ? "The game. Your band is where you left it, " + Band.when(kept) + ": " + (kept.people === 1 ? "one person." : kept.people + " people.")
    : "The game. Guide one band season by season from 48,000 years ago. Water, food and what the old remember decide how it fares.";
  $("title").hidden = false;
  $("title").scrollTop = 0;
  if (sound.context) sound.play();
  soundWords();
}

// Where a new band begins. With a band already going, a second tap is asked
// for before the new one takes its place.
let sure = false;
function startWords() {
  sure = false;
  $("start-go").textContent = "Begin a new band here";
  const at = Band.startOf($("start-at").value);
  $("start-grade").textContent = at.grade + ": " + at.why;
  $("start-words").textContent = at.words
    + ($("start-go").hidden ? "" : " A new band takes the place of the one you have.");
}
function lead(from) {
  openDoor("band");
  if (door === "band") begin(true, from);
}

function openDoor(which) {
  if (game.dataset.mode !== "title") return;
  sound.start(); sound.hush();
  $("title").hidden = true;
  door = which; game.dataset.door = which; game.dataset.mode = "map";
  $("again").hidden = which !== "band";
  $("book-open-key").hidden = which !== "explore"; $("book-key").hidden = which === "explore";
  if (which === "band") { tourOut(); begin(false); return; }
  tally("sahul-explore", "sahul: the country explored");
  freeRefresh();
  map.goTo(state.x, state.y, 5);
  $("view").textContent = "All of Sahul";
}

// The first tap or key on the opening screen starts the sound: a browser allows it no sooner.
function wake() {
  if (game.dataset.mode !== "title") return;
  sound.start(); sound.play();
  soundWords();
}

// What the game tells the site's counter (js/counter.js): a name for what
// happened and nothing about the band, the place or the year. Quiet when the
// counter is not there, or the browser asked not to be counted.
function tally(name, title) { try { if (window.siteTally) window.siteTally(name, title); } catch (e) { /* uncounted */ } }
// A band that has just come to its end: to the ships, or gone to its kin.
function tallyEnd(was) {
  if (was || !state.over) return;
  if (state.ended) tally("sahul-ships", "sahul: a band lasted to the ships");
  else tally("sahul-gone", "sahul: a band went to its kin");
}

function begin(fresh, from) {
  if (fresh) {
    tally("sahul-band", "sahul: a band begun");
    const at = Band.startOf(from || state.from).key;      // begin again where this band began
    state.flood = null;
    setWorld(Band.BEGINS);
    Band.forget();
    for (const k of Object.keys(state)) delete state[k];
    Object.assign(state, Band.newGame(land, Math.random, at)); state.last = null;
  }
  $("card").hidden = true;
  refresh();
  map.toBand(9);
  $("view").textContent = "All of Sahul";
  if (state.turns === 0) {
    // A new band's first words are how the game is played: a folded panel opens for them.
    if ($("panel").classList.contains("min")) { fold(false, false); sprung = true; }
    $("tell").textContent = Band.startOf(state.from).camp + " Choose where it will spend the "
      + Land.SEASONS[Band.nextSeason(state)] + ": tap a place on the lighter ground, then go. "
      + "Bright water is water the band has seen in that season. Water lets the band stay, and what there is to eat decides how it fares. "
      + "The oldest of the band walked far water when they were young: zoom out to see it. When they are gone it will be kept only in song, and the band will know that there is water there but not where, unless it walks that country again. "
      + "A camp eats down the country around it, which then wants rest, so a round of three or more camps through the year keeps a band better than one. "
      + "A wisp of smoke on the map is another band. Rings mark places with a record of their own. "
      + "You follow one life in the band, a child of about ten: what the band walks from now on, they keep. "
      + "Or leave the band at a place for a generation, or for a thousand years, and the world changes around it.";
  } else $("tell").textContent = "The band is where you left it.";
  $("panel").scrollTop = 0;
}

// `grind` is true only from the seed button: the main button hands its click event here, which is not true.
function go(grind) {
  if (busy) return;
  if (state.over) { begin(true); return; }
  const here = state.y * Land.W + state.x;
  const target = map.picked >= 0 ? map.picked : here;
  const from = state.year, was = state.over;
  const told = Band.camp(state, land, target, found, Math.random, grind === true);
  const events = Time.passed(from, state.year);
  if (setWorld(state.year)) told.push("The country is not quite as it was: the sea stands " + seaWords() + ".", ...Band.resettle(state, land));
  const out = Band.ashore(state, land);
  if (out) told.push(out);
  settle();
  unflag();
  news(told);
  lived = Band.stays(state);
  for (const e of events.slice(1)) Book.keep(state, "time/" + e.id);
  flag(told, tellCard(events[0]));
  save();
  tallyEnd(was);
  refresh();
  keepInView();
  if (Life.waiting(state)) life();
}

const seaWords = () => (land.sea < 0 ? -land.sea + " metres below today\u2019s" : "where it is today");

// Leave the band where it is, or at the place chosen, for a number of
// generations. Time stops early when something happens that should be seen.
async function pass(gens) {
  if (busy || state.over) return;
  busy = true;
  for (const id of ["go", "gen", "age", "walk-in"]) $(id).disabled = true;
  $("burn").hidden = $("seed").hidden = $("part").hidden = true;
  $("card").hidden = true;
  const told = [], here = state.y * Land.W + state.x, target = map.picked >= 0 ? map.picked : here;
  // The walk to another place is a season, as always.
  if (target !== here) { told.push(...Band.camp(state, land, target, found)); setWorld(state.year); }
  // A flood is over long before a generation is.
  if (state.flood) { state.flood = null; setWorld(state.year, true); }
  if (Plans.drop(state)) told.push("What the band had planned is left undone as the years go by.");
  const cover0 = Band.coverAt(state, land, state.y * Land.W + state.x), camp0 = state.y * Land.W + state.x;
  const year0 = state.year, sea0 = land.sea, coast0 = land.coastKm[state.y * Land.W + state.x];
  let born = 0, died = 0, left = 0, parted = 0, done = 0, event = null, lastTold = [], shown = performance.now();
  while (done < gens && !state.over) {
    const from = state.year, was = { seasons: Band.outlook(state, land).seasons };
    // A thousand years at a time, the land is worked out again only when the
    // sea has moved three metres, or the rain or the old lakes have changed,
    // and for the last generation. One generation at a time, it is exact.
    const next = Math.max(Time.ENDS, from - Band.GEN / 4), w = Time.worldAt(next);
    const due = gens === 1 || done === gens - 1 || !world || Math.abs(w.sea - world.sea) >= 3 || w.rain !== world.rain || w.lakes !== world.lakes || w.great !== world.great;
    const changed = due ? setWorld(next, true) : false;
    worldYear = next;
    const r = Band.generation(state, land, Math.random, was, gens > 1);
    born += r.born; died += r.died; if (r.left) { left += r.left; parted += 1; } done += 1; lastTold = r.told;
    const events = Time.passed(from, state.year);
    for (const e of events.slice(1)) Book.keep(state, "time/" + e.id);
    event = events[0] || null;
    if (changed && gens > 1 && performance.now() - shown > 350) {
      // Show the world as it changes, a few times a second at most.
      showWorld();
      $("when").textContent = Band.when(state);
      map.found = Band.reach(state, land); map.compose(); map.draw(performance.now());
      await new Promise((ok) => setTimeout(ok, 0));
      shown = performance.now();
    }
    if (r.stop || event) break;
  }
  // Stopped early on a land a little out of date: make it exact, and if the
  // sea of the true year stands over the camp, the band is on dry ground.
  if (done && setWorld(state.year, true)) { const said = Band.ashore(state, land); if (said) lastTold = [...lastTold, said]; lastTold = [...lastTold, ...Band.resettle(state, land)]; }
  showWorld();
  if (done === 1) told.push(...lastTold);
  else if (done > 1) {
    told.push(years(year0 - state.year).replace(/^./, (c) => c.toUpperCase()) + " pass.");
    // What the last of those generations had to say, less its own count.
    const closing = /^The game stops here|^Too few are left/;
    told.push(...lastTold.filter((line) => !/^Twenty-five years pass|^In that time |^The band had grown big/.test(line) && !closing.test(line)));
    told.push("In that time " + born.toLocaleString("en") + " children have been born and " + died.toLocaleString("en") + " people have died."
      + (parted ? " The band grew big " + (parted === 1 ? "once" : parted === 2 ? "twice" : parted + " times") + ", and " + left + " people left to begin " + (parted === 1 ? "a band" : "bands") + " of their own." : "") + " The band is " + state.people + " people.");
    told.push(...lastTold.filter((line) => closing.test(line)));
  }
  const cover1 = Band.coverAt(state, land, state.y * Land.W + state.x);
  if (done > 1 && camp0 === state.y * Land.W + state.x && cover1 !== cover0 && cover1 >= 0 && !lastTold.some((l) => /country of the camp/.test(l))) {
    if (cover1 === 3) told.push("In those years no one burnt the country of the camp. Shrubs have closed over it, and it keeps fewer people.");
    else if (cover1 === 0) told.push("The band went on burning the country of the camp, a little at a time, and it is open.");
  }
  if (done && land.sea !== sea0) {
    const now = state.y * Land.W + state.x, d = Math.round((land.coastKm[now] - coast0) / 10) * 10;
    const by = Math.abs(land.sea - sea0);
    told.push("The sea stands " + (by === 1 ? "a metre " : by + " metres ") + (land.sea > sea0 ? "higher" : "lower") + " than it did, " + seaWords()
      + (Math.abs(d) >= 20 && !lastTold.some((l) => /walked about|moved to dry ground/.test(l)) ? ", and its shore is about " + Math.abs(d) + " kilometres " + (d < 0 ? "nearer the camp." : "farther from the camp.") : "."));
  }
  settle();
  news(told, true);
  lived = Band.stays(state);
  tellCard(event);
  save();
  tallyEnd(false);
  busy = false;
  refresh();
  keepInView();
}

function keepInView() {
  // Keep the band on the screen.
  const v = map.view, c = $("map");
  const cw = c.width / v.scale, ch = c.height / v.scale;
  if (state.x < v.x + cw * 0.15 || state.x > v.x + cw * 0.85 || state.y < v.y + ch * 0.2 || state.y > v.y + ch * 0.7) {
    v.x = state.x - cw / 2; v.y = state.y - ch / 2;
  }
}

const sound = createSound();
const soundWords = () => {
  for (const id of ["walk-sound", "title-sound"]) { $(id).textContent = sound.muted ? "Sound is off" : "Sound is on"; $(id).setAttribute("aria-pressed", String(!sound.muted)); }
  $("title-hint").textContent = sound.muted ? "The sound is off."
    : sound.context ? "Wind, water and birds, and a low drone of plain tones, all made in code. The drone is no instrument and no one\u2019s song."
    : "Tap, or press a key, for the sound of the country.";
};

async function walkIn() {
  $("walk-in").disabled = true;
  sound.start();                        // inside the tap, as a phone needs
  if (!walk) {
    const [{ createWalk }, { loadShapes }] = await Promise.all([import("./walk.js"), import("./forms.js")]);
    const shapes = await loadShapes("data/forms.png").catch(() => null);     // the true shapes of the great landforms
    $("walk").hidden = false;
    walk = createWalk($("walk"), {
      where: $("walk-where"), prompt: $("walk-prompt"), look: $("walk-look"),
      note: $("walk-note"), noteTitle: $("walk-note-title"), noteText: $("walk-note-text"),
      noteSrc: $("walk-note-src"), noteShut: $("walk-note-shut"),
      hunt: $("walk-hunt"), told: $("walk-told"), throw: $("walk-throw"), creep: $("walk-creep"), stride: $("walk-stride"), pace: $("walk-pace"), bearing: $("walk-bearing"), wait: $("walk-wait")
    }, sound, {
      // A note looked at goes into the field book; food brought in helps next season.
      seen(id, page) { if (Book.keep(state, id, page)) { Life.tally(state, "seen"); save(); } },
      take(n) { state.meat = Math.min(3, (state.meat || 0) + n); Life.tally(state, "meat", n); save(); },
      // Tracks read on foot tell where the game will be next season.
      read() { Band.sign(state); state.did.signs = 1; Life.tally(state, "tracks"); save(); },
      // The night sky, once looked at, gives the band its bearings by night.
      sky() { state.did.sky = 1; save(); }
    }, shapes);
  }
  $("walk").hidden = false; $("map").hidden = true; $("hud").hidden = false;
  game.dataset.mode = "walk";
  // In the Explore view the pace on foot can be chosen; a band walks, runs or strides.
  const pick = $("walk-pace");
  if (!pick.options.length) for (const [v, words] of walk.paces) pick.add(new Option(words, String(v)));
  pick.hidden = !exploring; $("walk-stride").hidden = exploring;
  nowView = false; $("walk-now").textContent = "This ground today";
  walk.enter(land, state, siteAt(state.x, state.y), campRecord());
}

// The band's own record of the place where it is camped, for the walk.
function campRecord() {
  // In the reference view a camp is drawn as the game draws one after four years at a place.
  if (exploring) return { people: 24, seasons: 16, now: true, old: 0 };
  const st = lived.get(state.y * Land.W + state.x);
  return st ? { people: st.people, seasons: st.seasons, now: st.last === state.turns, old: Math.min(3, Math.floor(st.seasons / Band.GEN)) } : null;
}

// Then and now. The land as it is today, built once; what has changed at a
// camp between the band's year and today, by the game's own sums; and the
// walk shown on today's ground, with no camp and no people.
let todayLand = null, nowView = false;
function groundToday() {
  if (!todayLand) { const w = Time.worldAt(Time.ENDS); todayLand = wells(Land.build(heights, w.sea, w)); }
  return todayLand;
}
function nowWords(x, y) {
  const i = y * Land.W + x, now = groundToday(), W = Land.W, H = Land.H;
  const on = state.year >= 1000 ? "about " + years(Math.round(state.year / 100) * 100) : years(state.year);
  if (now.ocean[i] || now.kind[i] === Land.LAKE) {
    let near = 0;
    for (let r = 1; r < 80 * Land.GRAIN && !near; r++) for (let dy = -r; dy <= r && !near; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < W && ny < H && !now.ocean[ny * W + nx]) { near = Math.hypot(dx, dy); break; }
    }
    const deep = Math.round(now.sea - now.heights[i]);
    return { under: now.ocean[i] ? "Today, " + on + " on, this ground lies under the sea" + (deep >= 2 ? ", about " + deep + " metres down" : "")
      + (near ? " and about " + Math.max(10, Math.round(near * Land.CELL_KM / 10) * 10) + " kilometres from the shore" : "") + ". It cannot be walked."
      : "Today this ground lies under the water of a lake. It cannot be walked." };
  }
  let s = "This is the same ground as it is today, " + on + " on. No camp and no people are drawn: the game shows the ground, not the people whose Country it is. ";
  const k1 = Math.round(land.coastKm[i] / 10) * 10, k2 = Math.round(now.coastKm[i] / 10) * 10;
  if (land.sea < now.sea) {
    s += "In the band\u2019s year the sea stood " + (now.sea - land.sea) + " metres lower than today"
      + (k1 !== k2 && k1 < 2000 ? ", and its shore was about " + k1 + " kilometres from here. Today the shore is about " + k2 + " kilometres away. " : ". ");
  }
  let was = 0, is = 0, lake = false, dry = true;
  for (let q = 0; q < 4; q++) { if (Band.hasWater(land, x, y, q)) was |= 1 << q; if (Band.hasWater(now, x, y, q)) is |= 1 << q; }
  for (let dy = -2 * Land.GRAIN; dy <= 2 * Land.GRAIN; dy++) for (let dx = -2 * Land.GRAIN; dx <= 2 * Land.GRAIN; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    if (land.kind[ny * W + nx] === Land.LAKE) lake = true;
    if (now.kind[ny * W + nx] === Land.LAKE) dry = false;
  }
  if (lake && dry) s += "The lake that stood beside this camp is dry ground today. ";
  if (was !== is) s += (was ? "Then there was water here in " + Band.seasonWords(was) : "Then there was no water here") + ". "
    + (is ? "In the game\u2019s model of today there is water in " + Band.seasonWords(is) + ". " : "In the game\u2019s model of today there is none. ");
  const st = lived.get(i);
  if (st && st.seasons >= 2) s += "Your band lived here for " + (st.seasons >= 100 ? "about " + years(Math.round(st.seasons / 4)) : st.seasons + " seasons")
    + ". The chips of stone, the burnt bone and the old hearths on the ground are what it left. They are the game\u2019s picture of the kind of thing a dig finds. The game does not claim that any one camp lasts so long. ";
  if (siteAt(x, y)) s += "What has been found and dated at this place is set out on the ground around you. ";
  return { title: "This ground today", text: s.trim(), src: "the game\u2019s own sums: its heights, its sea level and its model of water, as the About page describes" };
}
function walkNow() {
  if (!walk || !walk.active) return;
  if (nowView) {
    nowView = false; $("walk-now").textContent = "This ground today";
    walk.enter(land, state, siteAt(state.x, state.y), campRecord());
    return;
  }
  const words = nowWords(state.x, state.y);
  if (words.under) { walk.say(words.under); return; }
  nowView = true; $("walk-now").textContent = "Back to the band\u2019s time";
  const ghost = Object.assign({}, state, { year: Time.ENDS, today: true, burnt: {}, cover: {} });
  walk.enter(groundToday(), ghost, siteAt(state.x, state.y), campRecord(), { now: words });
}

function walkOut() {
  if (exploring) {
    // The reference view: a place walked to is where you stand now.
    const at = walk && walk.active && walk.world && !nowView ? walk.where() : null;
    nowView = false;
    if (walk) walk.leave();
    $("walk").hidden = true; $("hud").hidden = true; $("map").hidden = false;
    game.dataset.mode = "map";
    let said = "";
    if (at && at.d > 1500 && at.cell >= 0 && !Land.closed(land, at.cell)) {
      state.x = at.cell % Land.W; state.y = (at.cell / Land.W) | 0; tour.x = state.x; tour.y = state.y;
      said = "On foot you went " + whereFrom(at.dx, at.dz).words + " of where you began. You stand there now.";
    }
    freeRefresh();
    if (said) $("tell").textContent = said;
    return;
  }
  // What was looked at on foot is what the band has read of this country.
  const live = walk && walk.active && walk.world && !nowView;
  const notes = live && !walk.world.spot.away ? walk.world.notes : [];
  const at = live ? walk.where() : null, crossed = live ? walk.walked() : [];
  nowView = false;
  const line = Band.scout(state, land, notes.filter((n) => n.seen).length, notes.length);
  if (line) { $("tell").textContent = line; $("card").hidden = true; state.did.read = 1; save(); }
  // Country crossed on foot is country seen, and a place walked to can be where the band goes next.
  const camp = state.y * Land.W + state.x;
  let reached = -1;
  if (at && at.d > 1500) {
    for (const c of crossed) if (c !== camp) Band.look(state, land, c % Land.W, (c / Land.W) | 0, Land.GRAIN);
    $("tell").textContent = "On foot you went " + whereFrom(at.dx, at.dz).words + " of the fire. The band has seen the country you crossed.";
    $("card").hidden = true;
    state.did.far = 1;
    save();
    reached = at.cell;
  }
  if (walk) walk.leave();
  $("walk").hidden = true; $("hud").hidden = true; $("map").hidden = false;
  game.dataset.mode = "map";
  refresh();
  if (reached >= 0 && reached !== camp && found.cost.has(reached)) {
    map.picked = reached; label(); place(reached);
    $("tell").textContent += " The place you reached is marked: the band can go there.";
  }
  $("walk-in").disabled = false;
}

function frame(now, manual) {
  const dt = Math.max(0, (now - last) / 1000);
  last = now;
  if (walk && walk.active) walk.step(dt);
  else if (map) {
    map.draw(now);
    if (game.dataset.mode === "title") sound.frame(dt, TITLE_MIX);      // the opening screen: the country, and a low drone
  }
  if (!manual) requestAnimationFrame(frame);
}

async function start() {
  heights = await Land.loadHeights("data/elevation.png");
  tide = Land.tides(heights);
  const saved = Band.load();
  state = saved || undefined;
  setWorld(saved ? saved.year : Band.BEGINS);
  if (saved) { Band.settle(saved, land); Band.ashore(saved, land); }
  state = saved || Band.newGame(land);
  map = createMap($("map"), land, state, onPick);
  dreaming();
  fillLists();

  $("go").addEventListener("click", go);
  $("seed").addEventListener("click", () => { if (!state.over) go(true); });
  $("gen").addEventListener("click", () => pass(1));
  $("burn").addEventListener("click", () => {
    if (busy) return;
    const told = Band.burn(state, land);
    if (!told.length) return;
    $("tell").textContent = told.join(" ");
    tellCard();
    save();
    refresh();
  });
  $("part").addEventListener("click", parting);
  $("part-no").addEventListener("click", () => $("parting").close());
  $("part-form").addEventListener("submit", letGo);
  $("age").addEventListener("click", () => pass(40));
  $("walk-in").addEventListener("click", walkIn);
  $("walk-out").addEventListener("click", walkOut);
  $("walk-now").addEventListener("click", walkNow);
  for (const id of ["walk-sound", "title-sound"]) $(id).addEventListener("click", () => { sound.start(); sound.muted = !sound.muted; if (game.dataset.mode === "title") sound.play(); soundWords(); });
  $("view").addEventListener("click", () => {
    const all = $("view").textContent === "All of Sahul";
    if (all) map.whole(); else map.toBand(exploring ? 5 : 9);
    $("view").textContent = all ? backWords() : "All of Sahul";
  });
  let folded = false;
  try { folded = localStorage.getItem(FOLD) === "min"; } catch (e) { /* no storage */ }
  fold(folded, false);
  $("fold").addEventListener("click", () => fold(!$("panel").classList.contains("min")));
  // Folded, the words are cut to two lines: a tap on them opens the panel again.
  for (const id of ["tell", "place"]) $(id).addEventListener("click", () => { if ($("panel").classList.contains("min")) fold(false); });
  // The two doors, and the way back to them.
  for (const s of Band.STARTS) {
    const o = document.createElement("option"); o.value = s.key; o.textContent = s.name + " (" + s.grade.toLowerCase() + ")"; $("start-at").append(o);
  }
  $("start-at").addEventListener("change", startWords);
  // With no band going, the first door begins one at the place chosen.
  $("door-band").addEventListener("click", () => ($("start-go").hidden ? lead($("start-at").value) : openDoor("band")));
  $("start-go").addEventListener("click", () => {
    if (!sure) { sure = true; $("start-go").textContent = "Tap again: this replaces your band"; return; }
    lead($("start-at").value);
  });
  $("door-explore").addEventListener("click", () => openDoor("explore"));
  $("title-open").addEventListener("click", showTitle);
  $("title-about").addEventListener("click", () => { $("again").hidden = true; openPage($("about")); });
  $("title-dreaming").addEventListener("click", () => openDreaming(""));
  for (const ev of ["pointerup", "touchend", "click"]) $("title").addEventListener(ev, wake, { passive: true });
  window.addEventListener("keydown", wake);
  // The reference view: the year, the season, a place, a time.
  $("x-year").addEventListener("input", () => { $("x-year-out").textContent = years(Band.BEGINS - Number($("x-year").value)) + " ago"; });
  $("x-year").addEventListener("change", () => setTourYear(Band.BEGINS - Number($("x-year").value)));
  for (const b of $("x-seasons").children) b.addEventListener("click", () => setTourSeason(Number(b.dataset.season)));
  $("x-places").addEventListener("change", () => {
    const v = $("x-places").value; $("x-places").value = "";
    if (!v || !exploring) return;
    const [lon, lat] = v.split(",").map(Number), said = standAt(Land.xOf(lon), Land.yOf(lat));
    map.goTo(state.x, state.y, 5); $("view").textContent = "All of Sahul";
    if (said) $("tell").textContent = said;
  });
  $("x-times").addEventListener("change", () => {
    const v = $("x-times").value; $("x-times").value = "";
    if (v) setTourYear(Number(v));
  });
  $("coast").addEventListener("click", () => {
    map.coast = !map.coast;
    $("coast").setAttribute("aria-pressed", String(map.coast));
  });
  $("about-open").addEventListener("click", () => openPage($("about")));
  $("dreaming-open").addEventListener("click", () => openDreaming(""));
  $("record-open").addEventListener("click", record);
  $("life-open").addEventListener("click", life);
  $("plan-open").addEventListener("click", plans);
  $("plan-drop").addEventListener("click", () => { Plans.drop(state); save(); refresh(); $("plans").close(); });
  $("plan-show").addEventListener("click", () => {
    const to = state.plan && Plans.aim(state, land, state.plan);
    $("plans").close();
    if (to) { map.goTo(to.x, to.y, 5); $("view").textContent = backWords(); }
  });
  // Closed without a choice: the first of the children offered is followed.
  $("life").addEventListener("close", () => {
    if (!Life.waiting(state)) return;
    const h = Life.heirs(state)[0];
    if (h) { Life.follow(state, h.k); save(); refresh(); }
  });
  $("book-open").addEventListener("click", book);
  $("book-top").addEventListener("click", () => turnTo($("book-toc-head")));
  $("card-shut").addEventListener("click", () => { $("card").hidden = true; });
  $("said").addEventListener("click", () => openDreaming($("said").dataset.key));
  $("again").addEventListener("click", () => { $("about").close(); begin(true); });
  window.addEventListener("keydown", (e) => {
    if (e.code === "KeyM" && walk && walk.active) walkOut();
  });

  // For tests: the parts, and a way to run time by hand.
  window.Sahul = {
    state, map, Band, Land, Time, pass, setWorld,
    get land() { return land; },
    get world() { return world; },
    get busy() { return busy; },
    get walk() { return walk; },
    go, walkIn, walkOut, walkNow, nowWords, openDreaming, record, book, life, plans, Plans, Life, Book, PLACES, sound, place,
    // The band's game from anywhere, for tests written before there were two doors.
    begin(fresh) { if (door !== "band") { if (game.dataset.mode !== "title") showTitle(); openDoor("band"); } begin(fresh); },
    showTitle, openDoor, lead, setTourYear, setTourSeason, standAt, tour,
    get exploring() { return exploring; },
    get door() { return door; },
    get lived() { return lived; },
    step(ms) { frame(last + ms, true); }
  };
  showTitle();
  requestAnimationFrame(frame);
}

start().catch((err) => {
  $("when").textContent = "The country could not be read: " + err.message;
});
