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
    text: "About 20,000 years ago, long after the game begins, people crossed wet clay near these lakes and left their footprints in it. Of those footprints Leanne Mitchell, a Paakantji woman, says: “It shows we have always been here.” She says their Dreaming began here, in this land, and that the scientists are only now catching up.",
    src: "Australian Museum, “Mungo footprint mould”, quoting the 2018 film No Distance Between Us"
  },
  {
    key: "budjbim", name: "Budj Bim", lon: 141.93, lat: -38.06,
    today: "Today, the Country of the Gunditjmara people.",
    whose: "Country of the Gunditjmara people.",
    text: "Budj Bim is a Gunditjmara Ancestral Being, and the volcano that the lava here flowed from. Gunditjmara people say their story is bound up with its eruption. Rock from that eruption has been dated to 36,900 years ago, give or take 3,100, some thousands of years after the game begins. The people who dated it say that if the story recalls the eruption, it could be among the oldest still told. On the lava, Gunditjmara people built channels and traps for eels at least 6,600 years ago.",
    src: "Budj Bim Cultural Landscape, budjbim.com.au; Matchan and others 2020, Geology 48(4): 390-394, abstract"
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
    today: "Today, the Country of the Tiwi people.",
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
    today: "Today, a place of great meaning to the Wajarri Yamatji people and their neighbours.",
    whose: "A place of great meaning to the Wajarri Yamatji people and their neighbours. The account here is from Joan Martin (Yaarna), a Widi woman.",
    text: "A hill of red ochre in the Weld Range, near Cue: the largest and deepest old Aboriginal ochre mine in Australia. The page read says it has been worked for 27,000 to 40,000 years, and does not say how that is known, so it may not have been opened when the game begins. Joan Martin, who was taught the old stories by her mother, her uncle and her aunt, says of it: “The red ochre is the blood of that red kangaroo.” She says people came from Queensland for it. She tells more in her book, and some she chooses not to tell.",
    src: "Joan Martin (Yaarna): A Widi Woman, as told to Bruce Shaw, Aboriginal Studies Press 2011, chapter 6; Yamatji Marlpa Aboriginal Corporation, “Weld Range National Heritage Listing”; Wilgie Mia, Wikipedia"
  }
);

// Places where the people a place belongs to, or a park that works with
// them, have put something before the public on a page of their own. The
// game gives no more than the page does, and says whose words they are.
PLACES.push(
  {
    key: "nitmiluk", name: "Nitmiluk", lon: 132.42, lat: -14.32,
    today: "Today, the Country of the Jawoyn people.",
    whose: "Country of the Jawoyn people. The words here are from the Jawoyn Association’s own page.",
    text: "The gorge also called Katherine Gorge. Jawoyn people call the Dreaming Buwurr. Their association writes that in Buwurr they were given Law, which guides their beliefs, their traditions and how they care for Country, and that Buwurr is not only of the past: it matters as much today. It writes that Bolung, whom many know as the Rainbow Serpent, rests in the deep water of the second gorge, a giver of life who may also destroy. Bolung is not to be spoken to or disturbed, and Jawoyn people do not fish in those pools or take drinking water from them. The game puts nothing in that water.",
    src: "Jawoyn Association, “Our Culture: Dreaming”, jawoyn.org.au"
  },
  {
    key: "burrungkuy", name: "Burrungkuy", lon: 132.81, lat: -12.86,
    today: "Today, the country of Bininj/Mungguy, as Kakadu National Park names its people.",
    whose: "In Kakadu National Park. The park names the people of this country as Bininj/Mungguy. The words here are from the park’s own page.",
    text: "A rock outcrop also called Nourlangie, whose galleries the park opens to walkers. The park’s page tells of Namarrkon, a creation ancestor who makes the violent lightning storms of every tropical summer, and whose journey ran from the northern coast to the stone country of the Arnhem Land plateau, where he remains. In the build-up to the wet, it says, his children the alyurr, Leichhardt’s grasshoppers, call to him, and he answers with storms. The same page says the Rainbow Serpent is Almudj to Kundjeyhmi speakers in the north of the park and Bolung to Jawoyn speakers in the south, that she made waterholes and passages in the rock, and that she is still here, resting, and should never be disturbed. It quotes the Warradjan Aboriginal Cultural Centre: the creation ancestors taught people how to live with the land, and from then on Aboriginal people became keepers of their Country. The park shows a painting of Namarrkon here. The game draws no Ancestral Being, so it gives the words alone.",
    src: "Parks Australia, Kakadu National Park, “Stories”, kakadu.gov.au"
  },
  {
    key: "kandimalal", name: "Kandimalal", lon: 127.796, lat: -19.172,
    today: "Today, the Country of the Jaru people.",
    whose: "Country of the Jaru people. The accounts here are as the state’s parks page gives them.",
    text: "The crater also called Wolfe Creek. The parks page says Jaru Elders refer to several stories of it. One tells of two rainbow snakes whose passage across the desert formed Wolfe Creek and Sturt Creek, and of one that came out of the ground and made the round crater. Another was recorded in 1999 from the Jaru Elder Jack Jugarie: the evening star passed close to the crescent moon, grew so hot that it fell, and struck with a great flash, dust and noise, and a long time went by before people came near. The crater was here when the game begins. The game draws it as a far rim and puts nothing in it.",
    src: "Western Australia Parks and Wildlife Service, “Wolfe Creek Crater”, exploreparks.dbca.wa.gov.au"
  },
  {
    key: "ikara", name: "Ikara", lon: 138.574, lat: -31.559,
    today: "Today, the Country of the Adnyamathanha people.",
    whose: "Country of the Adnyamathanha people. The words here are those of Alan Harbour, an Adnyamathanha man and the park’s ranger in charge.",
    text: "The ring of mountains also called Wilpena Pound. Alan Harbour says that for Adnyamathanha people it is a key landmark in their stories and an important meeting place for ceremony, and that the journey of Yurlu, the old kingfisher man, to Ikara is an extremely important part of their culture. He says the places tied to stories matter as much as the painted ones, if not more: if one is damaged, a link in the story lines can be broken. The art was made to tell a story, he says, and the story is the important part. The stories are told in the park by Adnyamathanha guides and rangers. The game does not tell them.",
    src: "Department for Environment and Water, South Australia, “Discover Ikara-Flinders Ranges National Park from a new perspective”"
  },
  {
    key: "kgari", name: "K’gari", lon: 153.13, lat: -25.22,
    today: "Today, the Country of the Butchulla people.",
    whose: "Country of the Butchulla people. The words here are from the park’s pages on Butchulla culture.",
    text: "The park’s pages give three lores that Butchulla people have lived by since creation: what is good for the land comes first; do not take or touch anything that does not belong to you; if you have plenty, you must share. Children learnt the proper way to live through stories, told by the fire or drawn in coloured sands. Boorangoora, the lake also called Lake McKenzie, was a place for decisions, and people did not swim in the waters they drank. Elders, among them Aunty Olga Miller and Uncle Wilf Reeves, wrote the creation stories down so that they would not be forgotten. The stories are in their books, and the game leaves them there.",
    src: "Queensland Parks and Forests, K’gari, Great Sandy National Park, “Butchulla culture”"
  },
  {
    key: "gulaga", name: "Gulaga", lon: 150.03, lat: -36.3,
    today: "Today, the Country of the Yuin people.",
    whose: "Country of the Yuin people. The words here are those of Aboriginal people of this coast, as the National Museum of Australia gives them.",
    text: "A mountain on the south coast of New South Wales, which James Cook named Mount Dromedary in 1770. Yuin people know it as Mother Mountain, an important women’s place linked to ceremony, childbirth and storytelling. Patricia Ellis, a Yuin Elder, says that where Cook saw a camel, Aboriginal people see a woman lying down. Cheryl Davison, who is Walbunja and Ngarigo, says of Gulaga: “she’s always been here.” Cheryl Davison tells of Gulaga and her two sons: the elder went out to sea against her word and lies in the water still, and the younger she keeps beside her, within arm’s reach. The park was handed back to its Aboriginal owners in 2006.",
    src: "National Museum of Australia, “Gulaga – Mount Dromedary”; NSW National Parks and Wildlife Service, “Gulaga National Park”"
  },
  {
    key: "gariwerd", name: "Gariwerd", lon: 142.5, lat: -37.2,
    today: "Today, the Country of Traditional Owners whom three corporations speak for: Barengi Gadjin, Eastern Maar and Gunditj Mirring.",
    whose: "The words here are a joint statement of the three corporations that speak for Gariwerd’s Traditional Owners: Barengi Gadjin Land Council, Eastern Maar and Gunditj Mirring.",
    text: "The ranges also called the Grampians, in western Victoria. In 2021 the three corporations said together that Gariwerd is a member of their family, like a grandmother, a mother, a sister, a daughter, and that sharing in its care is the return of a stolen family member. They call it “a beating heart of Aboriginal spirituality” and a place of healing. They welcome everyone to learn about their culture and Country, its seasons, its stories and the spirits of the creation, and they ask visitors to care for it.",
    src: "Parks Victoria, “Greater Gariwerd Traditional Owners invite you to learn, visit and respect Country”, 21 December 2021"
  }
);

// The Torres Strait. Islanders are a people apart, and "the Dreaming" is
// not their word. The page lists the place because the game's country
// and its night sky take it in, and says whose words these are.
PLACES.push(
  {
    key: "torres", name: "The Torres Strait", lon: 142.6, lat: -10.2,
    today: "Today, the islands and waters of the Torres Strait Islander peoples.",
    whose: "Torres Strait Islander peoples are a people apart from Aboriginal peoples, with their own languages and beliefs. No page read calls their law the Dreaming, and the game does not. The words here are an encyclopedia’s and an astronomer’s, not Islanders’ own.",
    text: "Britannica says that Torres Strait Islander culture and spirituality are closely tied to the stars and to the stories of Tagai, a great fisherman and spirit being who, Islanders hold, created the world, and that their law, customs and practices are shaped by those stories. Tagai is a figure of stars in the southern sky. The astronomer Duane Hamacher writes that Tagai stands in a canoe in the Milky Way, and that his left hand is the Southern Cross, holding a spear. When that hand dips into the sea, the article says, Islanders know the wet season, Kuki, is about to begin, and stars rising in mid-November tell that turtle and dugong are mating and that it is time to plant gardens. When the game begins there is no strait here. The islands are hills on dry land, and the sea comes long after. The game draws the Southern Cross where the sums put it in each year. It draws no Tagai and tells none of his stories.",
    src: "Britannica, “Torres Strait Islander peoples”; Hamacher 2013, “A shark in the stars: astronomy and culture in the Torres Strait”, The Conversation"
  }
);

// Places where ancient art is known. Where the people it belongs to, or a
// park that works with them, show it to the public, `pic` names a likeness
// drawn for the game in js/art.js. `from` is the year, in years ago, from
// which the game has the picture on its rock, and `why` says where that
// year comes from. Before it the rock stands bare. No Ancestral Being and no human
// figure is drawn.
PLACES.push(
  {
    key: "gabarnmang", name: "Nawarla Gabarnmang", lon: 133.83, lat: -12.17, art: true,
    today: "Today, Jawoyn country.",
    whose: "Jawoyn country. The name is Jawoyn for the place of the hole in the rock.",
    text: "People sheltered under this rock about 45,000 years ago, some 3,000 years after the game begins. A small slab that fell from its ceiling carries part of a design in charcoal. Those who dug it up think it likely about 28,000 years old, though the layers bound it only to between 15,600 and 45,600, and they called it the oldest confirmed rock picture in Australia. A later study says it is not clearly a painted motif. What it showed is not known.",
    src: "David and others 2011, Australian Archaeology 73, abstract; David and others 2013, Journal of Archaeological Science 40(5), abstract; David and others 2011 and 2013, as given in Gabarnmung, Wikipedia"
  },
  {
    key: "murujuga", name: "Murujuga", lon: 116.8, lat: -20.6, art: true, inland: true, pic: "murujuga",
    today: "Today, cared for by the Ngarluma, Mardudhunera, Yaburara, Yindjibarndi and Wong-Goo-Tt-Oo peoples.",
    whose: "Cared for by the Ngarluma, Mardudhunera, Yaburara, Yindjibarndi and Wong-Goo-Tt-Oo peoples, through the Murujuga Aboriginal Corporation.",
    text: "More than a million engravings are cut into the rocks here, the thylacine among them. The engravers took away the outer few millimetres of the rock’s red-brown skin. The corporation says some are estimated to be more than 50,000 years old, and the state’s parks department says the art holds at least 47,000 years of human life. These are estimates and not measured dates. The place joined the World Heritage list in 2025. A 700-metre boardwalk at Nganjarli brings visitors to some of the engravings, and rangers of the corporation, who are Traditional Custodians, lead tours. The corporation asks visitors not to photograph or share pictures of engraved faces and human-like figures, so the game draws none. The picture is a thylacine drawn for the game from the description. It copies no one engraving.",
    why: "The ages here are estimates, so the game cannot say whether any engraving was on these rocks in a given year, and it shows this one in every year.",
    src: "Department of Biodiversity, Conservation and Attractions, Western Australia, “Murujuga National Park”; Burrup Peninsula, Wikipedia; Murujuga Aboriginal Corporation, murujuga.org.au"
  },
  {
    key: "ubirr", name: "Ubirr", lon: 132.959, lat: -12.409, art: true, pic: "ubirr",
    today: "Today, the country of Bininj/Mungguy, as Kakadu National Park names its people.",
    whose: "In Kakadu National Park. The park names the people of this country as Bininj/Mungguy.",
    text: "A rock outcrop whose painted galleries the park opens to walkers, and where rangers give talks. Near the main gallery is a painting of a thylacine. The park says the animal is believed to have died out on the mainland 2,000 to 3,000 years ago, and that the painting gives an idea of the age of some of this art. A review of 1996 counted some 60 thylacines in the early art of Arnhem Land and no certain dingo. The dingo is painted only in art of the last 4,000 to 3,000 years. Much of the art at Ubirr shows fish, turtles, goanna and other animals that are food, some in the X-ray style of the last 1,500 years. The park says that some paintings in Kakadu are up to 20,000 years old, that the act of painting generally matters more than the painting, and that some could only be painted by people with the right knowledge. Ubirr also has paintings that tell of creation, the Rainbow Serpent among them. The game draws none of those. The picture is a likeness drawn for the game, after a photograph that Dave Pape gave to the public domain.",
    from: 10000,
    why: "Nothing dates this painting itself. The game puts it at 10,000 years ago, by which time a review of 1996 has the early art of this country, thylacines among it, on the rock.",
    src: "Kakadu National Park, pages on rock art, Ubirr and the Ubirr walk; Ubirr, Wikipedia; Flood 1996, “Culture in Early Aboriginal Australia”",
    // A second picture at the same place: the paintings of food animals.
    extra: {
      key: "xray", name: "The X-ray paintings at Ubirr",
      text: "A painting in the X-ray style shows an animal with what is inside it: the backbone, the ribs and the organs, and in later work the muscle, the body fat and the nerve of the eye. The painter lays down the animal’s shape, often in white, then draws the inside in red or yellow ochre. An essay from the Metropolitan Museum puts the start of the style at about 4,000 years ago and says it is painted to this day. It says that some X-ray paintings are sacred images of ancestral beings, that others show the fish and game people ate, and that through them painters express their ties to the natural world and the world beyond it. A review of 1996 says the order of the paintings in this country follows the sea. The oldest show animals of dry inland country, from when the sea was low and this rock stood about 350 kilometres from the coast. The later ones are full of fish and saltwater crocodiles. Turtles pressed onto rock in beeswax, in a simple X-ray manner, were dated to about 4,000 radiocarbon years. Ubirr was a camp for the wet season. The park says most of its X-ray paintings are from the last 1,500 years and show the foods of the country round about: fish, waterfowl, mussels, wallabies, goanna, echidnas and yams. Another page lists barramundi, catfish, mullet, two kinds of turtle and a possum in the main gallery. Painters crushed pigment on a stone, mixed it with water, and used brushes of hair, reeds, feathers and chewed sticks. The park says the art shows animals that people still hunt. One reason a page gives for painting an animal is to make it plentiful and the hunt go well. The picture holds five likenesses drawn for the game, after photographs of paintings at Ubirr: three fish and two turtles with long necks. The game does not say which fish is which. It draws no wallaby, goanna, echidna or bird, for it found no photograph clear enough to draw one from, and it will not make one up.",
      from: 4000,
      why: "The game puts the wall at 4,000 years ago, where the museum’s essay and the review of 1996 put the start of the X-ray manner. The park says most of what is at Ubirr is from the last 1,500 years.",
      src: "Wagelie 2002, “X-ray Style in Arnhem Land Rock Art”, Metropolitan Museum of Art; Kakadu National Park, pages on rock art and Ubirr; Ubirr and Kakadu National Park, Wikipedia; Flood 1996, “Culture in Early Aboriginal Australia”"
    }
  },
  {
    key: "kangaroo", name: "The Kimberley kangaroo", lon: 126.78, lat: -15.16, art: true, pic: "kangaroo",
    today: "Today, Balanggarra Country.",
    whose: "On the Unghango clan estate in Balanggarra Country, in the north-east Kimberley. The Balanggarra Aboriginal Corporation worked with the researchers who dated it.",
    text: "The oldest painting known to be still on its rock in Australia: a kangaroo, about 17,300 years old. Mud wasps built nests under the paint and over it, and the nests were dated by radiocarbon. Cissy Gore-Birch, who chaired the corporation, said it matters that Indigenous knowledge and stories are not lost and go on being shared for generations to come. The Balanggarra Traditional Owners asked that the places of the paintings not be disclosed, so the diamond stands only for the north-east Kimberley. The picture is a likeness drawn for the game, after the photograph published with the study: an animal in outline, its body filled with strokes.",
    from: 17300,
    why: "That is its measured age. The game stands it on a rock in the open, and the real one is in a rock shelter.",
    src: "Finch and others 2021, “Ages for Australia’s oldest rock paintings”, Nature Human Behaviour 5(3); University of Western Australia, 23 February 2021, a release on that paper"
  },
  {
    key: "elvina", name: "The emu at Elvina", lon: 151.264, lat: -33.644, art: true, inland: true, pic: "elvina",
    whose: "In Ku-ring-gai Chase National Park, near Sydney. The park is named for the Guringai people, long thought to be the traditional owners here. A review by the Aboriginal Heritage Office in 2015 found the word was made up in 1892 and advised against its use, so the game names no one for this place.",
    text: "An emu cut into a flat sheet of sandstone. Around Sydney an engraver made a line of holes with a pointed stone or shell, then rubbed them into one groove about two centimetres wide and as deep. Wikipedia puts the engravings of this country at around 5,000 years, and some perhaps 7,000. A council of Sydney says they are hard to date, and that many are more than 2,000 years old. An astronomer writes that this emu’s orientation on the ground mirrors that of the Emu in the sky, the dark shape in the Milky Way, when it stands above in autumn. The Aboriginal Heritage walk in the same park takes in other engravings. It asks walkers not to touch them, for they are very delicate. The picture is a likeness drawn for the game, after a tracing published by Barnaby Norris and Ray Norris.",
    from: 5000,
    why: "Wikipedia gives the engravings of this country an age of up to 5,000 years. This emu itself is not dated, and the park says it is not known how old the art on this walk is.",
    src: "Norris 2016, “Dawes Review 5: Australian Aboriginal Astronomy and Navigation”; Aboriginal Heritage Office, “Identifying Aboriginal Sites” and “Filling a Void”, 2015; Sydney rock engravings, Wikipedia; Australian Aboriginal astronomy, Wikipedia; NSW National Parks, Aboriginal Heritage walk; Norris and Norris 2006, Wikimedia Commons"
  }
);

export const cellOf = (p) => yOf(p.lat) * W + xOf(p.lon);

// Is the place's patch of today's sea dry land in the game?
export function drowned(land, p) {
  if (!p.sea) return null;
  const i = yOf(p.sea[1]) * W + xOf(p.sea[0]);
  return { seaToday: land.today[i] === 1, dryInGame: !land.ocean[i] };
}

// Whose Country a named place is today, where a page read for the game
// says so. It is said of today, never of the game's years: no one knows
// what the people of those years called themselves.
export const todayOf = (site, place) => (site && site.today) || (place && place.today) || "";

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

// The note for a picture when it is met on foot, and its page in the field book.
// Is the picture on its rock in this year? One with no `from` is shown in
// every year, and so is every picture when no year is asked about.
export const made = (p, year) => !p.from || year === undefined || year <= p.from;

// A line on when the picture is made, as the game has it.
export function whenOf(p, year) {
  const n = (v) => v.toLocaleString("en");
  if (!p.from) return p.why;
  if (year === undefined) return "In the game it is on its rock from " + n(p.from) + " years ago. " + p.why;
  if (year > p.from) return "In the game’s year the rock is bare: this will be made " + n(year - p.from) + " years from now, " + n(p.from) + " years ago. " + p.why + " A likeness is on the Dreaming page.";
  return "In the game’s year it is on its rock, made " + n(p.from) + " years ago as the game has it. " + p.why;
}

export function artNote(p, year) {
  const painted = p.pic === "ubirr" || p.pic === "kangaroo";
  return { at: "rockart", title: p.name, prompt: !made(p, year) ? "the bare rock" : painted ? "the painted rock" : "the engraved rock", text: p.text + " " + whenOf(p, year), src: p.src };
}

// The same for a place's second picture.
export function extraNote(p, year) {
  const e = p.extra;
  return { at: "rockart2", title: e.name, prompt: made(e, year) ? "the painted wall" : "the bare wall", text: e.text + " " + whenOf(e, year), src: e.src };
}
