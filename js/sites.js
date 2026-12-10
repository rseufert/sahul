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
    big: ["genyornis", "diprotodon"],
    notes: [
      { at: "fire", title: "The lake bed",
        text: "In 2019 a skull of Genyornis was dug from the dry, salty bed of this lake, joined to most of the bird. It has a tall upper jaw shaped like a goose's, a wide gape and a bony crest on the head, and it showed the bird to be kin to waterfowl.",
        src: "Flinders University 2024, reporting McInerney, Blokland and Worthy 2024" },
      { at: "shore", title: "The great lake",
        text: "This lake was once part of a far larger one. The lakes now called Frome, Blanche, Callabonna and Gregory were joined, and that great lake last ran into Lake Eyre between 50,000 and 47,000 years ago. After that its level fell, step by step, as the inland dried. How full it stood in this season nobody can say, so what the game shows here is a guess.",
        src: "Cohen and others 2011, Geology 39: 167" }
    ]
  }
];

// Things to look at wherever they turn up, not only at a named place.
export const GENERAL = [
  { at: "teller", title: "The telling",
    text: "First Nations people pass the Dreaming on by telling, often older people to children. The stories hold law and right conduct, and what a person must know of plants, animals and water to live in a place. Nobody can dig up a story, so the game puts no words in these mouths. The Dreaming, on the map, says more.",
    src: "Common Ground, \u201cThe Dreaming\u201d" },
  { at: "genyornis", title: "Genyornis",
    text: "Genyornis newtoni: a flightless bird more than two metres tall and about 230 kilograms, kin to waterfowl. Its eggshell, scorched in a way that points to people's cooking fires, is dated to between about 54,000 and 44,000 years ago, and no shell is known from after about 45,000. By those dates the bird is near its end in this season. Its colours here are a guess.",
    src: "Miller and others 2016, as reported by the University of Colorado; Flinders University 2024; Genyornis, Wikipedia" }
];

GENERAL.push(
  { at: "diprotodon", title: "Diprotodon",
    text: "Diprotodon optatum: heavily built and large-bellied, up to 3.8 metres long, 1.7 metres at the shoulder and some 2,700 kilograms. It kept to semi-arid plains, savannah and open woodland. Hundreds were trapped in the bed of Lake Callabonna as it dried. The Australian Museum says it lived alongside people for more than 20,000 years.",
    src: "Australian Museum, \u201cDiprotodon optatum\u201d" },
  { at: "procoptodon", title: "Procoptodon",
    text: "Procoptodon goliah: the most extreme of the short-faced kangaroos, up to two metres tall and 200 kilograms, with a short, flat face. It lived mainly in the semi-arid country of what are now New South Wales and South Australia. Its bones are known from Lake Menindee, from a time when that lake was full.",
    src: "Australian Museum, \u201cProcoptodon goliah\u201d" },
  { at: "thylacine", title: "Thylacine",
    text: "The thylacine: a head like a dog's, a stiff tail, and fifteen to twenty dark stripes from the shoulders to the tail. It once lived across the whole land, from New Guinea to Tasmania. One died in a cave under the Nullarbor 4,000 to 5,000 years ago. On the mainland it was gone by 2,000 years ago.",
    src: "Australian Museum, \u201cThe Thylacine\u201d" },
  { at: "thylacoleo", title: "Thylacoleo",
    text: "Thylacoleo carnifex, called the marsupial lion: a meat-eater of 100 to 130 kilograms, about the weight of a lioness. It lasted until around 40,000 years ago. The greatest finds of its bones are from the Nullarbor Plain. There is little evidence of how people and this animal met.",
    src: "Thylacoleo, Wikipedia" },
  { at: "ochre", title: "Ochre",
    text: "A lump of red ochre and a stone to grind it on. In the north of this land people were grinding ochre into crayons before this season: worn pieces lie in layers 45,000 to 60,000 years old. What they made with it is not known. No painting in Australia has been dated as old as this camp. The game puts ochre by every fire, and for most places that is a guess.",
    src: "Clarkson and others 2017, in The Conversation; Gabarnmung, Wikipedia" },
  { at: "hands", title: "Hands",
    text: (spot) => (spot.hands.people === 1 ? "One hand" : spot.hands.people + " hands") + " on the rock, one for each person in the band "
      + (spot.hands.now ? "this season" : "the last season it lived here") + ". The band has lived at this place for "
      + (spot.hands.seasons === 1 ? "one season" : spot.hands.seasons + " seasons")
      + ". Each hand was held to the rock while wet ochre was sprayed around it from the mouth. The oldest dated hands like these are in a cave on Muna, an island on a likely way to Sahul, and are at least 67,800 years old. None in Australia has been dated as old as this camp, so the rock and its hands are the game's guess.",
    src: "Oktaviana and others 2026, Nature; First Peoples - State Relations, Victoria, \u201cAboriginal rock art\u201d" },
  { at: "sky", title: "The night sky",
    text: "Some Aboriginal peoples see an emu in the dark lanes of the Milky Way. Its head is the dark patch beside the Southern Cross, and its body and legs trail along the dark rift towards Scorpius. The Wiradjuri name for it is given as Gugurmin. The game draws the Milky Way and its dark lanes as the sky has them now, and leaves the emu to the people whose it is.",
    src: "Australian Aboriginal astronomy, Wikipedia" }
);

// Which of the big animals turn up on a walk, by the country. The ranges are
// the ones the sources give, drawn loosely; how often is the game's rule.
export function beastsAt(rain, lat, lon, seed, site) {
  const named = (site && site.big) || [], out = [];
  const add = (kind, ok) => { if (named.includes(kind) || ok) out.push(kind); };
  const mainland = lat < -11 && lat > -39.3;
  add("genyornis", genyornisAt(rain, lat, seed, null));
  // Semi-arid plains and open woodland; not the far north-west, the south-west, Tasmania or New Guinea.
  add("diprotodon", mainland && lat < -17 && lon > 129 && !(lon < 138 && lat > -26) && rain > 200 && rain < 800 && seed % 4 === 1);
  // Mainly the semi-arid country of New South Wales and South Australia.
  add("procoptodon", lat < -26 && lat > -37 && lon > 129 && lon < 151 && rain > 150 && rain < 520 && seed % 4 === 2);
  // Once across the whole land, New Guinea to Tasmania.
  add("thylacine", seed % 5 === 3);
  add("thylacoleo", mainland && lat < -17 && rain < 900 && seed % 9 === 4);
  return out;
}

// Plants beyond the common run, by where each grows today.
export function plantsAt(rain, lat, lon) {
  const mainland = lat < -11 && lat > -39.3;
  return {
    spinifex: mainland && rain < 320,                                     // hummock grass of the arid country
    mulga: mainland && lat < -19 && lat > -34.5 && lon < 148 && rain > 140 && rain < 460,
    saltbush: mainland && lat < -24 && rain < 380,
    boab: lat < -13.5 && lat > -19.5 && lon > 122 && lon < 132.5 && rain > 450   // the Kimberley and east into the Territory
  };
}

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
