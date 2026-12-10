// Places the walk knows something about. Every line a note says has an
// entry in SOURCES.md; the letters in `src` are the keys there.

import { lonOf, latOf } from "./land.js";

export const SITES = [
  {
    key: "mungo",
    name: "the lake now called Lake Mungo",
    title: "The shore of the lake now called Lake Mungo",
    lon: 143.1, lat: -33.72, km: 30,
    toward: [-1, 0],          // the water is to the west
    dune: true,               // and the dune is on the eastern shore
    big: ["zygomaturus"],
    notes: [
      { at: "fire", title: "The fire",
        text: "People were at this lake by 50,000 to 46,000 years ago. Fireplaces from their camps still lie along the old shoreline.",
        src: "Bowler and others 2003; Lake Mungo, Wikipedia" },
      { at: "shells", title: "The meal",
        text: "People here ate freshwater mussels and fish from the lake, and emus and marsupials from the land. The ear-bones of fish have been found in the old fireplaces.",
        src: "Lake Mungo, Wikipedia" },
      { at: "shore", title: "The lake",
        text: "This lake was about 15 metres deep at its deepest and about 200 square kilometres across. Between 50,000 and 40,000 years ago it swung between full and drier. After that came a long drying.",
        src: "Bowler and others 2003; Lake Mungo, Wikipedia" },
      { at: "dune", title: "The dune",
        text: "The wind heaps a dune on the eastern shore of each of these lakes: clean sand while the water is deep, and clay as it dries. The camps lie in its layers, and the layers are how they are dated.",
        src: "Willandra Lakes Region, Wikipedia; Bowler and others 2003" },
      { at: "zygomaturus", title: "Zygomaturus",
        text: "Zygomaturus trilobus: a lumbering, wombat-like marsupial as big as a very large bull. One died by these lakes about 33,000 years ago, so people and these animals shared this country for thousands of years.",
        src: "Westaway, Olley and Grün 2017" }
    ]
  },
  {
    key: "callabonna",
    name: "the lake now called Lake Callabonna",
    title: "The bed of the lake now called Lake Callabonna",
    lon: 140.1, lat: -29.7, km: 30,
    big: ["genyornis"],
    notes: [
      { at: "fire", title: "The lake bed",
        text: "In 2019 a skull of Genyornis was dug from the dry, salty bed of this lake, joined to most of the bird. It has a tall upper jaw shaped like a goose's, a wide gape and a bony crest on the head, and it showed the bird to be kin to waterfowl.",
        src: "Flinders University 2024, reporting McInerney, Blokland and Worthy 2024" }
    ]
  }
];

// Things to look at wherever they turn up, not only at a named place.
export const GENERAL = [
  { at: "teller", title: "The telling",
    text: "First Nations people pass the Dreaming on by telling, often older people to children. The stories hold law and right conduct, and what a person must know of plants, animals and water to live in a place. Nobody can dig up a story, so the game puts no words in these mouths. The Dreaming, on the map, says more.",
    src: "Common Ground, \u201cThe Dreaming\u201d" },
  { at: "genyornis", title: "Genyornis",
    text: "Genyornis newtoni: a flightless bird more than two metres tall and about 230 kilograms, kin to waterfowl. Its eggshell, scorched in a way that points to people's cooking fires, is dated to between about 54,000 and 44,000 years ago, and no shell is known from after about 45,000. By those dates the bird is at its very end in this season, or already gone. The game draws a last few, in colours that are a guess.",
    src: "Miller and others 2016, as reported by the University of Colorado; Flinders University 2024; Genyornis, Wikipedia" }
];

// Does the big bird turn up on a walk here? Always at a place that names it.
// Otherwise in about one place in three of the dry country of the mainland,
// where its eggshell is found in the dunes.
export function genyornisAt(rain, lat, seed, site) {
  if (site && (site.big || []).includes("genyornis")) return true;
  return lat < -11 && rain < 450 && seed % 3 === 0;
}

export function siteAt(x, y) {
  const lon = lonOf(x), lat = latOf(y);
  for (const s of SITES) {
    const dx = (lon - s.lon) * 111 * Math.cos(s.lat * Math.PI / 180), dy = (lat - s.lat) * 111;
    if (Math.hypot(dx, dy) <= s.km) return s;
  }
  return null;
}
