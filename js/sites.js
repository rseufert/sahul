// Places the walk knows something about. Every line a note says has an
// entry in SOURCES.md; the letters in `src` are the keys there.

import { lonOf, latOf } from "./land.js";

export const SITES = [
  {
    key: "mungo",
    name: "the lake now called Lake Mungo",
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
  }
];

export function siteAt(x, y) {
  const lon = lonOf(x), lat = latOf(y);
  for (const s of SITES) {
    const dx = (lon - s.lon) * 111 * Math.cos(s.lat * Math.PI / 180), dy = (lat - s.lat) * 111;
    if (Math.hypot(dx, dy) <= s.km) return s;
  }
  return null;
}
