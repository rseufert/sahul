// The Dreaming, as far as the game goes. The game tells no stories. It marks
// a few places where something has been said in public, says who said it,
// and names the source. Every line here has an entry in SOURCES.md.
//
// Where a place has `sea`, that is a point which is sea today. The game
// works out for itself whether it is dry land with the sea 65 metres lower.

import { W, H, xOf, yOf, CELL_KM } from "./land.js";

export const PLACES = [
  {
    key: "mungo", name: "Lake Mungo", lon: 143.1, lat: -33.72,
    whose: "Country of the Paakantyi, Mutthi Mutthi and Ngiyampaa peoples.",
    text: "About 20,000 years ago, long after this season, people crossed wet clay near these lakes and left their footprints in it. Of those footprints Leanne Mitchell, a Paakantji woman, says: “It shows we have always been here.” She says their Dreaming began here, in this land, and that the scientists are only now catching up.",
    src: "Australian Museum, “Mungo footprint mould”, quoting the 2018 film No Distance Between Us"
  },
  {
    key: "budjbim", name: "Budj Bim", lon: 141.93, lat: -38.06,
    whose: "Country of the Gunditjmara people.",
    text: "Budj Bim is a Gunditjmara Ancestral Being, and the volcano that the lava here flowed from. Gunditjmara people say their story is bound up with its eruption. Rock from that eruption has been dated to 36,900 years ago, give or take 3,100, which is some thousands of years after this season. The people who dated it say that if the story recalls the eruption, it could be among the oldest still told. On the lava, Gunditjmara people built channels and traps for eels at least 6,600 years ago.",
    src: "Budj Bim Cultural Landscape, budjbim.com.au; Matchan and others 2020, as reported by AuScope"
  },
  {
    key: "uluru", name: "Uluṟu", lon: 131.04, lat: -25.34,
    whose: "Country of Aṉangu, who are Yankunytjatjara and Pitjantjatjara people.",
    text: "Aṉangu call their law Tjukurpa. They describe it as the foundation of their culture: law, story, and the way to care for one another and for the land. Tjukurpa is not written down. It is memorised and passed on to the right people, and its secret and sacred parts stay with senior Aṉangu. So the game tells none of it. Aṉangu share a good deal with people who visit the park.",
    src: "Parks Australia, Uluṟu-Kata Tjuṯa National Park, “Tjukurpa” and “Aṉangu culture”"
  },
  {
    key: "spencer", name: "Spencer Gulf", lon: 137.2, lat: -34.3, sea: [137.2, -34.3],
    whose: "An account from the Narungga people of Yorke Peninsula, spelt Narrangga in the source.",
    text: "Narungga people of Yorke Peninsula told of a time when this gulf was marshy country with freshwater lagoons, before the sea came in. Patrick Nunn and Nicholas Reid, who studied accounts like this one, put what it describes at about 9,550 to 12,450 years ago.",
    src: "Nunn and Reid 2015 and 2016; the ages as reported in Scientific American, 2015"
  },
  {
    key: "karta", name: "Kangaroo Island", lon: 137.6, lat: -35.8, sea: [138.1, -35.72],
    whose: "An account from the Ngarrindjeri people.",
    text: "Ngarrindjeri people tell of Ngurunderi, whose wives fled to this island and were turned into rocks that now stand in the water. Nunn and Reid put what the account describes at about 9,800 to 10,650 years ago.",
    src: "Nunn and Reid, as reported in Scientific American, 2015"
  },
  {
    key: "tiwi", name: "The Tiwi Islands", lon: 130.6, lat: -11.6, sea: [130.6, -12.1],
    whose: "Country of the Tiwi people.",
    text: "Tiwi people tell of an old woman who crawled between the two islands, Bathurst and Melville, with the water following behind her. Nunn and Reid put what the account describes at about 8,200 to 9,650 years ago.",
    src: "Nunn and Reid, as reported in Scientific American, 2015"
  },
  {
    key: "fitzroy", name: "Fitzroy Island", lon: 145.99, lat: -16.93, sea: [146.1, -16.8],
    whose: "An account from the Yidindji people of the Cairns coast.",
    text: "Yidindji people of the Cairns coast told of a time when Fitzroy Island was part of the mainland and Green Island was four times its size, and they named places that now lie under the sea. Linguists wrote the account down. Nunn and Reid put what it describes at about 10,000 to 13,000 years ago.",
    src: "Nunn and Reid 2015, The Conversation"
  }
];

// A place told of in print by a woman of a neighbouring people. One line of
// what she says is given, in her words, and the rest is left to her book.
PLACES.push(
  {
    key: "wilgiemia", name: "Wilgie Mia", lon: 117.65, lat: -26.967,
    whose: "A place of great meaning to the Wajarri Yamatji people and their neighbours. The account here is from Joan Martin (Yaarna), a Widi woman.",
    text: "A hill of red ochre in the Weld Range, near Cue: the largest and deepest old Aboriginal ochre mine in Australia. The page read says it has been worked for 27,000 to 40,000 years, and does not say how that is known, so it may not have been opened in this season. Joan Martin, who was taught the old stories by her mother, her uncle and her aunt, says of it: “The red ochre is the blood of that red kangaroo.” She says people came from Queensland for it. She tells more in her book, and some she chooses not to tell.",
    src: "Joan Martin (Yaarna): A Widi Woman, as told to Bruce Shaw, Aboriginal Studies Press 2011, chapter 6; Wilgie Mia, Wikipedia"
  }
);

// Places where the art itself can be seen today. The game draws none of it.
PLACES.push(
  {
    key: "gabarnmang", name: "Nawarla Gabarnmang", lon: 133.83, lat: -12.17, art: true,
    whose: "Jawoyn country. The name is Jawoyn for the place of the hole in the rock.",
    text: "People sheltered under this rock at least 44,000 years ago, about the time of this season. A piece of painted rock that fell from its ceiling is about 28,000 years old: the oldest firmly dated rock painting in Australia. What the painting showed is not known.",
    src: "David and others 2011 and 2013, as given in Gabarnmung, Wikipedia"
  },
  {
    key: "murujuga", name: "Murujuga", lon: 116.8, lat: -20.6, art: true, inland: true,
    whose: "Cared for by the Ngarluma, Mardudhunera, Yaburara, Yindjibarndi and Wong-Goo-Tt-Oo peoples, through the Murujuga Aboriginal Corporation.",
    text: "More than a million engravings are cut into the rocks here, the thylacine among them. The oldest are estimated at 40,000 to 50,000 years. That is an estimate and not a measured date. The place joined the World Heritage list in 2025.",
    src: "Burrup Peninsula, Wikipedia"
  }
);

export const cellOf = (p) => yOf(p.lat) * W + xOf(p.lon);

// Is the place's patch of today's sea dry land in the game?
export function drowned(land, p) {
  if (!p.sea) return null;
  const i = yOf(p.sea[1]) * W + xOf(p.sea[0]);
  return { seaToday: land.today[i] === 1, dryInGame: !land.ocean[i] };
}

// The marked place within a short walk of a cell, or null.
export function placeNear(i, km) {
  if (i < 0) return null;
  const x = i % W, y = (i / W) | 0;
  let best = null, least = (km || 30) / CELL_KM;
  for (const p of PLACES) {
    const d = Math.hypot(xOf(p.lon) - x, yOf(p.lat) - y);
    if (d <= least && y < H) { best = p; least = d; }
  }
  return best;
}
