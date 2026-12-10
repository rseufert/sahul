// Sahul: ties the map, the band and the walk together.

import * as Land from "./land.js";
import * as Band from "./band.js";
import { createMap } from "./map.js";
import { siteAt } from "./sites.js";
import { PLACES, placeNear, drowned } from "./dreaming.js";

const SEA = -65;                    // metres: see SOURCES.md
const $ = (id) => document.getElementById(id);
const game = $("game");

let land, state, map, found, walk = null, last = 0;

function refresh() {
  found = Band.reach(state, land);
  map.found = found;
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
  $("place").textContent = (i === here ? "The camp. " : "") + map.words(i);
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
    add("p", p.whose, "whose");
    add("p", p.text);
    const sea = drowned(land, p);
    if (sea && sea.seaToday && sea.dryInGame) add("p", "Where the sea lies here today, the game has dry land.", "whose");
    if (p.inland) {
      const km = Math.round(land.coastKm[Land.yOf(p.lat) * Land.W + Land.xOf(p.lon)] / 10) * 10;
      if (km >= 20) add("p", "Today this is on the coast. In the game the sea is about " + km + " kilometres away.", "whose");
    }
    add("p", "Source: " + p.src + ".", "src");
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

function openDreaming(key) {
  const d = $("dreaming");
  if (!d.open) d.showModal();
  const item = key && $("told-" + key);
  if (item) item.scrollIntoView({ block: "start" }); else d.scrollTop = 0;
}

function onPick(kind, i) {
  if (kind === "pick") label();
  place(i);
}

function begin(fresh) {
  if (fresh) { Band.forget(); Object.assign(state, Band.newGame(land)); }
  refresh();
  map.toBand(9);
  $("view").textContent = "All of Sahul";
  if (state.turns === 0) {
    $("tell").textContent = "Your band is camped on the shore of a lake. Choose where it will spend the "
      + Land.SEASONS[Band.nextSeason(state)] + ": tap a place on the lighter ground, then go. "
      + "Bright water is water the band has seen in that season.";
  } else $("tell").textContent = "The band is where you left it.";
}

function go() {
  if (state.over) { begin(true); return; }
  const here = state.y * Land.W + state.x;
  const target = map.picked >= 0 ? map.picked : here;
  const told = Band.camp(state, land, target, found);
  $("tell").textContent = told.join(" ");
  Band.save(state);
  refresh();
  // Keep the band on the screen.
  const v = map.view, c = $("map");
  const cw = c.width / v.scale, ch = c.height / v.scale;
  if (state.x < v.x + cw * 0.15 || state.x > v.x + cw * 0.85 || state.y < v.y + ch * 0.2 || state.y > v.y + ch * 0.7) {
    v.x = state.x - cw / 2; v.y = state.y - ch / 2;
  }
}

async function walkIn() {
  $("walk-in").disabled = true;
  if (!walk) {
    const { createWalk } = await import("./walk.js");
    $("walk").hidden = false;
    walk = createWalk($("walk"), {
      where: $("walk-where"), prompt: $("walk-prompt"), look: $("walk-look"),
      note: $("walk-note"), noteTitle: $("walk-note-title"), noteText: $("walk-note-text"),
      noteSrc: $("walk-note-src"), noteShut: $("walk-note-shut")
    });
  }
  $("walk").hidden = false; $("map").hidden = true; $("hud").hidden = false;
  game.dataset.mode = "walk";
  walk.enter(land, state, siteAt(state.x, state.y));
}

function walkOut() {
  if (walk) walk.leave();
  $("walk").hidden = true; $("hud").hidden = true; $("map").hidden = false;
  game.dataset.mode = "map";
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
  land = Land.build(heights, SEA);
  state = Band.load() || Band.newGame(land);
  map = createMap($("map"), land, state, onPick);
  game.dataset.mode = "map";
  dreaming();
  begin(false);

  $("go").addEventListener("click", go);
  $("walk-in").addEventListener("click", walkIn);
  $("walk-out").addEventListener("click", walkOut);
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
  $("said").addEventListener("click", () => openDreaming($("said").dataset.key));
  $("again").addEventListener("click", () => { $("about").close(); begin(true); });
  window.addEventListener("keydown", (e) => {
    if (e.code === "KeyM" && walk && walk.active) walkOut();
  });

  // For tests: the parts, and a way to run time by hand.
  window.Sahul = {
    land, state, map, Band, Land,
    get walk() { return walk; },
    go, walkIn, walkOut, begin, openDreaming, PLACES,
    step(ms) { frame(last + ms, true); }
  };
  requestAnimationFrame(frame);
}

start().catch((err) => {
  $("when").textContent = "The country could not be read: " + err.message;
});
