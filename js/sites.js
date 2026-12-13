// Places the walk knows something about. Every line a note says has an
// entry in SOURCES.md; the letters in `src` are the keys there.

import { words as skyWords, clock as skyClock } from "./sky.js";
import { W, GRAIN, latOf, lonOf, xOf, yOf } from "./land.js";
import { about, DINGO, BEGINS } from "./time.js";

export const SITES = [
  {
    key: "mungo",
    name: "the lake now called Lake Mungo",
    title: "The shore of the lake now called Lake Mungo",
    lon: 143.1, lat: -33.72, km: 30,
    today: "Today, the Country of the Paakantyi, Mutthi Mutthi and Ngiyampaa peoples.",
    toward: [-1, 0],          // the water is to the west
    dune: true,               // and the dune is on the eastern shore
    big: ["zygomaturus"],
    notes: [
      { at: "fire", title: "The fire",
        text: "People were at this lake by 50,000 to 46,000 years ago. Fireplaces from their camps still lie along the old shoreline.",
        src: "Bowler and others 2003, Nature 421, abstract; Stern 2015, “The Archaeology of the Willandra”, in Long History, Deep Time, ANU Press; Fitzsimmons and others 2015, PLOS ONE 10" },
      { at: "shells", title: "The meal",
        text: "People here ate freshwater mussels and fish from the lake, and emus and marsupials from the land. The ear-bones of fish have been found in the old fireplaces.",
        src: "Stern 2015, “The Archaeology of the Willandra”, in Long History, Deep Time, ANU Press; Fitzsimmons and others 2015, PLOS ONE 10; Lake Mungo, Wikipedia" },
      { at: "shore", title: "The lake",
        text: "This lake was about 15 metres deep at its deepest and about 200 square kilometres across. Between 50,000 and 40,000 years ago it swung between full and drier. After that came a long drying.",
        src: "Bowler and others 2003, Nature 421, abstract; Stern 2015, “The Archaeology of the Willandra”, in Long History, Deep Time, ANU Press; Fitzsimmons and others 2015, PLOS ONE 10" },
      { at: "dune", title: "The dune",
        text: "The wind heaps a dune on the eastern shore of each of these lakes: clean sand while the water is deep, and clay as it dries. The camps lie in its layers, and the layers are how they are dated.",
        src: "Stern 2015, “The Archaeology of the Willandra”, in Long History, Deep Time, ANU Press; Willandra Lakes Region, Wikipedia; Bowler and others 2003" },
      { at: "zygomaturus", title: "Zygomaturus",
        text: "Zygomaturus trilobus: a lumbering, wombat-like marsupial as big as a very large bull. One died by these lakes about 33,000 years ago, so people and these animals shared this country for thousands of years.",
        src: "Westaway, Olley and Grün 2017" }
    ]
  },
  {
    key: "callabonna",
    name: "the lake now called Lake Callabonna",
    title: "The lake now called Lake Callabonna",
    lon: 140.1, lat: -29.7, km: 30,
    big: ["genyornis", "diprotodon"],
    notes: [
      { at: "fire", title: "The lake bed",
        text: "In 2019 a skull of Genyornis was dug from the dry, salty bed of this lake, joined to most of the bird. It has a tall upper jaw shaped like a goose's, a wide gape and a bony crest on the head, and it showed the bird to be kin to waterfowl.",
        src: "Flinders University 2024, reporting McInerney, Blokland and Worthy 2024" },
      { at: "shore", title: "The great lake",
        text: "This lake was once part of a far larger one. The lakes now called Frome, Blanche, Callabonna and Gregory were joined, and that great lake last ran into Lake Eyre between 50,000 and 47,000 years ago. After that its level fell, step by step, as the inland dried. At their fullest the joined lakes stood 15 metres above today’s sea, and one study puts them at about 6,500 square kilometres at that height. One reading has Lake Frome full about 45,000 years ago, and filling far less often after. The game shows the lake full at 15 metres until 45,000 years ago and its dry bed from then on. That one step, where the record has many, is the game’s own.",
        src: "Cohen and others 2011, Geology 39: 167, abstract; Hamm 2017, PhD thesis, La Trobe University, pages 36 to 37, reporting Cohen and others 2012 and Habeck-Fardy and Nanson 2014" }
    ]
  }
];

// Landmarks: real places with a dated record, or a piece of the old
// geography. Coming to one is told on the map, and on foot its note is by
// the fire. Each is placed by the coordinates its source gives. `when` says
// where its record stands against the game's season: "before" (people were
// there already), "after" (the record is later), or "land".
const mark = (key, name, lon, lat, km, when, text, src, more) => Object.assign({
  key, name, title: "Near " + name, lon, lat, km, mark: true, when,
  notes: [{ at: "fire", title: name.charAt(0).toUpperCase() + name.slice(1), text, src }]
}, more || {});

export const LANDMARKS = [
  mark("warratyi", "the rock shelter now called Warratyi", 138.959, -30.592, 25, "before",
    "A rock shelter in a gorge of the northern Flinders Ranges, on the lands of the Adnyamathanha people, in whose language the name means emu. People were using it by about 49,000 years ago, the oldest known use of the dry inland. In its floor were stone tools; red ochre in layers 49,000 to 46,000 years old, the earliest known use of ochre in Australia; white gypsum from 40,000 to 33,000 years ago; and a point ground from a wallaby-sized leg bone, 40,000 to 38,000 years old, of a kind read elsewhere as a needle or awl for skins. There was emu eggshell, a foreleg bone of a young Diprotodon, and eggshell of a great extinct bird. The people who dug it took that shell for a giant megapode’s; a study of its proteins in 2022 gave it to Genyornis. Most of the bone is of middle-sized kangaroos and wallabies. They say the use was repeated but brief: a refuge when the plains were too dry, and a passing camp in better times. The shelter was found on a survey of the gorges, after the Adnyamathanha elder Cliff Coulthard advised looking to the springs of the northern ranges. Springs and waterholes lie about 3 kilometres up the creek, and the game puts that water here.",
    "Hamm and others 2016, Nature 539: 280–283; Hamm 2017, PhD thesis, La Trobe University; Demarchi and others 2022, PNAS 119, abstract", { big: ["diprotodon", "genyornis"], well: true, shelter: true, today: "Today, the ancestral lands of the Adnyamathanha people." }),
  mark("devilslair", "the cave now called Devil’s Lair", 115.107, -34.068, 25, "before",
    "A limestone cave in the far south-west, five kilometres from today’s coast. One dating puts people here as early as 48,000 years ago; the same page also gives a start of 31,000. A review of 2004 read the dates as showing people here somewhere between 46,000 and 41,000 years ago, and called the case for anything earlier unsettled. Its floor held hearths, stone tools and bone points, and far later, beads ground from the leg bones of kangaroos or their kin between 19,000 and 12,700 years ago. It is named for the bones of Tasmanian devils found in it. The page read names no Traditional Owners, and the game adds none.",
    "Turney and others 2001, Quaternary Research 55, abstract; O’Connell and Allen 2004, Journal of Archaeological Science 31: 835–853; Devil’s Lair, Wikipedia", { shelter: true }),
  mark("karnatukul", "Karnatukul, in the Little Sandy Desert", 121.87, -25.27, 60, "after",
    "Karnatukul is a rock shelter with rock art in the Carnarvon Range, Katjarra. The Martu people are recognised as the traditional owners today. A study of 2018 dated its first use to about 47,800 years ago, and called it the oldest site in the Western Desert. The study speaks of repeated visits through the cold years, not of unbroken use. Wikipedia says wattle was gathered here all through that time, for firewood, food, medicine and tools. Martu people used to gather at Katjarra when other water had dried up, so the game puts water here, which its own rain would not. The game marks the desert and not the shelter, since the page read gives no place for the shelter itself.",
    "McDonald and others 2018, PLOS ONE 13(9); Little Sandy Desert, Wikipedia", { well: true, today: "Today, the Country of the Martu people." }),
  mark("naracoorte", "the caves at Naracoorte", 140.798, -37.036, 25, "land",
    "Limestone caves that worked as traps: animals fell into the open ones, and silt up to twenty metres deep in places kept their bones. One cave holds the largest deposit of Pleistocene animal bones known in Australia, and a skeleton of Thylacoleo stands in it. The great snake Wonambi was first described from bones found at Naracoorte, and bones of the lace monitor are known from these caves too. The Australian Museum lists Naracoorte among the places where bones of the giant goanna Megalania were found. The part of the page read names no Traditional Owners, and the game adds none.",
    "Department for Environment and Water, South Australia, Naracoorte Caves, “Why are these caves so special?”; Australian Museum, “Megalania prisca”; Naracoorte Caves National Park, Wonambi and Lace monitor, Wikipedia", { big: ["thylacoleo", "wonambi", "megalania"] }),
  mark("cuddie", "the claypan now called Cuddie Springs", 147.467, -30.783, 25, "after",
    "A claypan on the floor of an old lake that fills only now and then. It is not a spring. Bones of Diprotodon, Genyornis and other big animals came out of a well sunk here in 1876. The Australian Museum lists this among the places where bones of the giant goanna Megalania were found. Later digs found such bones in the same layers as flaked stone and grinding stones, dated to between 28,000 and 33,000 years ago, long after the game begins. Whether the tools and the bones belong together is hard fought: water or digging may have mixed them, and the dates do not get older with depth.",
    "Field and Dodson 1999, Proceedings of the Prehistoric Society 65, abstract; Australian Museum, “Megalania prisca”; Cuddie Springs, Wikipedia", { big: ["diprotodon", "genyornis", "megalania"] }),
  mark("weereewa", "Weereewa, the lake also called Lake George", 149.417, -35.167, 25, "land",
    "The lake is Weereewa or Ngungara in the Ngunnawal language. Its shore lies mainly in the traditional lands of the Gundungarra people, with Ngunnawal lands at its south-west, Ngarigo lands probably reaching its southern shore, and Walbanga lands not far to the east. No river runs out of it. Full, it is 1.5 to 4.5 metres deep, and in many years much less. Pollen in its mud has been read as a sign of people burning the country 120,000 years ago, far earlier than any accepted date for people here, and that reading is disputed.",
    "NSW Department of Climate Change, Energy, the Environment and Water, “Lake George”; Lake George (New South Wales) and Fire-stick farming, Wikipedia", { today: "Today its shore lies mainly in the traditional lands of the Gundungarra people, with Ngunnawal, Ngarigo and Walbanga lands close by." }),
  mark("brewarrina", "the rock bar at Brewarrina", 146.853, -29.958, 25, "after",
    "On this rock bar of the Barwon River stand rings of stone wall in the bed of the river, with pens to hold fish. They are called Baiame’s Ngunnhu, and their traditional custodians are the Ngemba Wayilwan people. Nobody has been able to say when they were first built, and the state government calls them one of the oldest things people have built anywhere. The game does not know whether they stood here when the game begins, and draws nothing.",
    "NSW Government, “Brewarrina Fish Traps / Baiame’s Ngunnhu”; Brewarrina Aboriginal Fish Traps, Wikipedia", { today: "Today, the Country of the Ngemba Wayilwan people." }),
  mark("huon", "the Huon Peninsula", 147.5, -6.417, 60, "after",
    "A peninsula on the north coast of New Guinea where the land is lifted about three metres at a time, it is thought by earthquakes, leaving old reefs as steps up the hills. The reefs are 33,000 to 52,000 years old. Stone tools about 40,000 years old have been found on top of the steps. A review of 1996 says they are axes flaked with a waist, worn where they were bound to a handle, and puts them at about 45,000 years. A review of 2004 concluded they are more than 44,000 years old and could not say how much more: the step they lie on is 52,000 to 61,000 years old. The page read names the Yabob and Morwap among the communities whose home this is.",
    "Groube and others 1986, Nature 324, abstract; Ota and others 1995, Journal of Geography 104, abstract; Huon Peninsula, Wikipedia; Flood 1996, “Culture in Early Aboriginal Australia”; O’Connell and Allen 2004, Journal of Archaeological Science 31: 835–853", { today: "Today, home to the Yabob and Morwap communities, among others." }),
  mark("warreen", "the cave now called Warreen", 145.913, -42.518, 30, "after",
    "A cave in the upper Maxwell River valley. It is the oldest place people are known to have lived in Tasmania, at 35,000 years ago, thirteen thousand years after the game begins. A small pit in its floor gave nearly 10,000 pieces of stone, almost all milky quartz, and about 30,000 pieces of bone, mostly Bennett’s wallaby. The page read says its name means wombat in the local Tasmanian language. A review of 1996 counted about 50 caves in Tasmania that people used in the ice age. It has wallaby hunters in these highlands from at least 35,000 years ago until the ice age ended and rainforest covered the south-west.",
    "Warreen Cave, Wikipedia; Flood 1996, “Culture in Early Aboriginal Australia”", { shelter: true }),
  mark("keilor", "the river terraces at Keilor", 144.838, -37.704, 20, "after",
    "Where Dry Creek meets the Maribyrnong River, three terraces have been made out in the river’s banks. A fireplace dug out here in 1971 gave charcoal about 31,000 years old, some 17,000 years after the game begins. The page read gives the place a name, Murrup Tamboore. The page for the suburb of Keilor says the Wurundjeri people lived in this area for about 40,000 years.",
    "Keilor archaeological site and Keilor, Victoria, Wikipedia", { today: "In later times, the country of the Wurundjeri people." }),
  mark("carpentaria", "the plain that is now the Gulf of Carpentaria", 139.5, -14, 130, "land",
    "This flat country is the floor of what is now the Gulf of Carpentaria. Wikipedia says that when the sea was low and land joined Arnhem Land to New Guinea, an enormous freshwater lake lay in the middle of it at times, and that at the height of the cold a large, shallow lake filled the centre of the gulf. A study of 2001 found that before the sea last came back the lake was near full, approaching 600 kilometres by 300 and about 15 metres deep. The game’s map holds no such lake. Its heights make the floor of the gulf almost flat, some 37 metres under today’s sea, and the only water they hold on it is a few scattered pools, the largest about 1,100 square kilometres. The game’s sea comes in over that floor about 9,700 years ago. Wikipedia has the gulf mostly 55 to 66 metres deep, so the real lake was far wider and deeper than anything the game shows, and the sea likely reached it sooner. The game’s heights, not a survey.",
    "Chivas and others 2001, Quaternary International, abstract; Cape York Peninsula and Gulf of Carpentaria, Wikipedia"),
  mark("bassian", "the plain between the mainland and Tasmania", 148, -40, 70, "land",
    "This is the Bassian Plain, dry land that joins Tasmania to the mainland while the sea is low. People are thought to have reached Tasmania across it about 40,000 years ago. At the height of the cold, about 18,000 years ago, a large shallow lake lay in its middle. The sea covered the plain about 8,000 years ago and made Bass Strait. The high ground here is Flinders Island in later times: A study of 1998 has people in these islands from at least 23,000 years ago, and on Flinders Island until about 4,500 years ago. Wikipedia says from at least 35,000.",
    "Sim 1998, PhD thesis, Australian National University, abstract; Bass Strait and Flinders Island, Wikipedia"),
  mark("arafura", "the plain between Australia and New Guinea", 139, -10.3, 110, "land",
    "While the sea is low, the floors of the Arafura Sea, the Gulf of Carpentaria and Torres Strait make one wide, flat bridge of land between Australia and New Guinea. Most of the Arafura Sea is only 50 to 80 metres deep today. Torres Strait was last flooded about 8,000 years ago.",
    "Arafura Sea and Cape York Peninsula, Wikipedia"),
  // Islands of later times, which stand as hills on the plain while the sea is low.
  mark("king", "the rise that is now King Island", 144.0, -39.85, 25, "land",
    "While the sea is low this is a rise on the plain that joins Tasmania to the mainland. Wikipedia says that bridge of land went under around 12,000 years ago and left it an island. A human skeleton found in a cave here in 1989 was dated to about 14,000 years ago, which the page takes to mean that the ancestors of Aboriginal Tasmanians passed through but did not stay for good. No one lived on the island when Europeans came to it.",
    "King Island (Tasmania), Wikipedia"),
  mark("aru", "the hills that are now the Aru Islands", 134.5, -6.2, 40, "land",
    "Low hills on the great plain between Australia and New Guinea. Wikipedia says the Aru Islands were joined to both by land when the sea was lower in the ice ages. Alfred Russel Wallace came here in 1857, and the page says he saw that a bridge of land must have joined them to New Guinea in the ice age.",
    "Aru Islands Regency and Sahul Shelf, Wikipedia"),
  mark("torres", "the hills that are now the islands of Torres Strait", 142.2, -10.58, 40, "land",
    "While the sea is low these are hills on a bridge of land that Wikipedia calls the Arafura Plain. It says many of the western islands of Torres Strait are the peaks of that bridge, left standing when the sea rose. One of its pages has the bridge going under about 12,000 years ago, and another has the strait last flooded about 8,000 years ago. The strait is very shallow today, 7 to 15 metres. People have lived on the islands for at least 2,500 years, the page says, and possibly much longer. A review of 1996 has the bridge cut between 8,500 and 8,000 radiocarbon years ago, and a chapter of 2014 has it standing until 9,000 years ago. That chapter counts about 270 islands. It says Torres Strait Islanders were, and are, gardeners, fishers and hunters, and expert sailors who steer by the stars.",
    "Torres Strait Islands, Torres Strait and Cape York Peninsula, Wikipedia; Flood 1996, “Culture in Early Aboriginal Australia”; Dudgeon and others 2014, Working Together, chapter 1"),
  mark("hinchinbrook", "the range that is now Hinchinbrook Island", 146.25, -18.37, 20, "land",
    "A rugged range on the coast. Wikipedia says it is an island only at times of high sea such as the present, and is thought to have been joined to the mainland by dry land for most of the past few million years. The channel that parts it today is a river valley, flooded after the last cold. The game’s heights are too coarse to part it from the mainland at all. The page says the island, which it also calls Pouandai, was first the home of the Biyaygiri people.",
    "Hinchinbrook Island, Wikipedia", { today: "In later times, the country of the Biyaygiri people." }),
  // More named places, added with a line on whose Country each is today.
  mark("wadjemup", "Wadjemup, the hill that is now Rottnest Island", 115.52, -32.0, 15, "land",
    "A low hill of limestone, the remnant of old dune ridges. While the sea is low it stands on a sandy plain joined to the mainland, and at the sea’s lowest, about 18,000 years ago, it was a conspicuous hill high above that plain. People were here at least 17,000 years ago: a few artefacts of chert and calcrete have come from its old soils. The page read gives two dates for when the sea cut it off, about 7,000 and about 6,500 years ago, and says there is no sign and no oral tradition of people living on the island after that. Its Noongar name, Wadjemup, means place across the water where the spirits are. From 1838 to 1931 it was a prison for Aboriginal men and boys: over 4,000 by the state government’s count, where Wikipedia has more than 3,600. Almost 400 died there, and they lie in the Wadjemup Aboriginal Burial Ground.",
    "Western Australia, Department of the Premier and Cabinet, “The Wadjemup Project”; Rottnest Island, Wikipedia", { today: "Today the island has a Noongar name, and is covered by a land use agreement with the Whadjuk people." }),
  mark("koonalda", "the cave now called Koonalda", 129.83, -31.4, 20, "after",
    "A cave under the Nullarbor Plain. A sinkhole 60 metres across and 25 deep opens into passages 1,200 metres long, with three lakes 80 metres down. People went into the dark here to mine flint. Lines drawn with fingers cover thousands of square metres of its walls, and they have been dated to 20,000 years ago. One design is a row of 74 scratched lines under a row of 37 finger lines, exactly half as many, which an archaeologist reviewing it in 1996 took to be meant. Her paper has flint mined here between about 22,000 and 15,000 years ago, and finger lines like these in some 60 caves along 3,000 kilometres of the south coast. The page read says people used the cave 22,000 years ago and left it 19,000 years ago, so all of this is far in the game’s future. The Mirning people hold the cave sacred. It has been a prohibited area since 1968, and in 2022 vandals broke in and destroyed some of the markings. The game draws nothing inside it.",
    "Koonalda Cave, Wikipedia; Flood 1996, “Culture in Early Aboriginal Australia”", { today: "Today the local people are the Mirning, who hold the cave sacred." }),
  mark("koroitj", "Koroitj, the volcano also called Tower Hill", 142.36, -38.32, 15, "after",
    "When the game begins there is no crater here. The volcano erupted about 36,800 years ago, give or take 3,800, by a dating of 2020 that dated Budj Bim as well; an older dating gave about 25,000, and the park’s page says nearly 30,000. It left a main crater 3.2 kilometres by 2.4. A stone axe was found buried under its ash in 1947, and the page read says finds like it show that people were living here when it erupted. That makes the eruption a least age for people in what is now Victoria, and the page says it fits the oral histories of the Gunditjmara people. Koroitj is the volcano’s name in the Dhauwurdwurrung language. The game’s ground does not change when it erupts.",
    "Tower Hill (volcano), Wikipedia; Parks Victoria, Tower Hill Wildlife Reserve", { today: "In later times, by Wikipedia, the country of the Koroitgundidj people, whose descendants keep special links with it. The park’s own page names no people." }),
  mark("kosciuszko", "the mountain now called Mount Kosciuszko", 148.263, -36.456, 15, "land",
    "The highest mountain of the mainland, 2,228 metres above the sea, on the Main Range of the Snowy Mountains. It was raised by uplift, not by any volcano, and worn granite stands at its top as big boulders. In the cold years the highest peaks here held the mainland’s only glaciers. One study finds the ice was greatest before about 59,000 years ago, ahead of the game’s start, and came again in smaller advances about 32,000, 19,000 and 17,000 years ago; how far it spread is disputed. Lake Cootapatamba, made by ice spilling from the mountain’s south side, is the highest lake on the mainland. Several Ngarigo names belong to the next peak, Mount Townsend, and all of them mean bogong moth, an insect that rests through summer on the mountain. A dual name has been put forward for this peak, and people quoted on the page disagree about it, so the game uses none. No glacier is drawn.",
    "Barrows and others 2001, Quaternary Research 55, abstract; Geoscience Australia, “Highest mountains”; Mount Kosciuszko and Kosciuszko National Park, Wikipedia", { form: "kosciuszko" }),
  mark("kgari", "K’gari, the sand country also called Fraser Island", 153.13, -25.22, 40, "land",
    "The largest sand island in the world: 123 kilometres long, 1,840 square kilometres, with dunes that grow as high as 244 metres. Its sand has been gathering for some 750,000 years, and some of its lakes are more than 35,000 years old. In the game’s first years it is no island. The page read says rising seas made it one between 20,000 and 10,000 years ago, so when the game begins these are sand hills on the mainland’s shore. It is part of the traditional lands of the Butchulla people, whose native title over it was recognised in 2014. K’gari is their name for it, and the page gives its meaning as paradise. Butchulla people tell how K’gari was made. The game does not retell it. The lores they live by are on the Dreaming page.",
    "Office of the Registrar of Indigenous Corporations, “Paradise regained”, 2015; K’gari, Wikipedia", { today: "Today, the Country of the Butchulla people." }),
  mark("reef", "the ground that will lie under the Great Barrier Reef", 147.7, -18.6, 60, "land",
    "Today this is sea, and the largest coral reef system on Earth lies over it: more than 2,900 reefs along 2,300 kilometres. The living reef is young. It began to grow about 9,000 years ago by one estimate and 6,000 to 8,000 by another, on top of limestone platforms left by older reefs. When the cold was at its height the sea stood 120 metres lower than today. The game takes it that those old platforms then stood as dry limestone hills on a coastal plain, which no page it read says in so many words. Aboriginal people have lived in this region for at least 40,000 years, and the authority that looks after the reef says their ties to this sea country go back over 60,000. The reef is part of the culture of some 70 clan groups.",
    "Great Barrier Reef Marine Park Authority; Great Barrier Reef, Wikipedia", { today: "Today it is sea, and part of the culture of some 70 clan groups of Aboriginal and Torres Strait Islander peoples." }),
  mark("nitmiluk", "Nitmiluk, the gorge also called Katherine Gorge", 132.42, -14.32, 20, "land",
    "Thirteen gorges, one after another, with rapids and falls between them. The page read gives no dates for the gorge or for people here. The Jawoyn people are its custodians, and it is a place of great ceremonial meaning to them. Nitmiluk is a Jawoyn name, which the page gives as place of the cicada dreaming. A walking track here follows the way generations of Jawoyn people travelled between the gorge and Leliyn. The game draws no gorge on foot.",
    "Jawoyn Association, “Our Country”; Nitmiluk National Park, Wikipedia", { today: "Today, the Country of the Jawoyn people." }),
  mark("burringurrah", "Burringurrah, the mountain also called Mount Augustus", 116.83, -24.33, 20, "land",
    "One great rise of rock, 1,106 metres above the sea and about 858 above the plain around it, with a central ridge almost eight kilometres long. It is more than twice the size of Uluṟu. Its rocks were buckled into their present shape about 900 million years ago, so it stood here through all the game’s years. Rock engravings around it are signs of how long people have been here; the page read gives them no age. The local Wajarri people call it Burringurrah, after a figure of the Dreaming, and the page says it has been a sacred site for thousands of years. The game tells nothing of that story.",
    "Department of Biodiversity, Conservation and Attractions (WA), “Mount Augustus National Park”; Mount Augustus (Western Australia), Wikipedia", { form: "burringurrah", today: "Today the park names its Traditional Owners as the Burringurrah people, and Wajarri people with them." }),
  mark("kuk", "the swamp now called Kuk", 144.33, -5.78, 25, "after",
    "A swamp in the Wahgi Valley, some 1,550 to 1,600 metres up in the highlands of New Guinea. A study of 2003 has people using the plants at its edge about 10,000 years ago, growing bananas on mounds by about 6,950 to 6,440 years ago, and digging ditches to drain it by about 4,350 to 3,980. Wikipedia puts the first ditches at about 9,000 years ago and adds sugar cane. The page read calls it one of the earliest places known for the beginning of farming. It became a World Heritage site in 2008. All of this is far in the game’s future, and the game’s band plants nothing.",
    "Denham and others 2003, Science 301, abstract; Golson and others 2017, Ten Thousand Years of Cultivation at Kuk Swamp, Terra Australis 46, ANU Press, the book’s page; Kuk Swamp, Wikipedia", { today: "Today the Kawelka people, who speak Melpa, live here." }),
  mark("watarrka", "Watarrka, the canyon also called Kings Canyon", 131.49, -24.25, 15, "land",
    "A canyon with walls of rock more than 100 metres high, in a valley formed more than 400 million years ago. The page read says Luritja people have lived here for at least 20,000 years; the source it gives for that is a tour company, so the game does not lean on it. The name Watarrka is Luritja and Arrernte, from the Luritja word for the umbrella bush that grows here. Part of the gorge is a sacred site, and one waterhole is a men’s sacred place where visitors are not allowed to swim. The game gives the range only its outward form, from public height data, with nothing drawn inside, and the walk comes no nearer than about a kilometre from its foot.",
    "Northern Territory Place Names Register; Kings Canyon (Northern Territory), Wikipedia", { form: "watarrka", today: "Today the Northern Territory’s register of place names gives Luritja people as its traditional owners." }),
  mark("madjedbebe", "the rock shelter now called Madjedbebe", 132.88, -12.52, 15, "before",
    "A sandstone rock shelter in Arnhem Land, about 50 kilometres from today’s coast. It may be the oldest place people are known to have lived in this land. Digs in 2012 and 2015 put the first people here possibly by 65,000 years ago, give or take 6,000, and at least by 50,000. Some researchers have questioned the older date, and a study of 2020 suggested termites may have disturbed the ground. Pieces of ochre came from its lowest layers. It was first dug under the name Malakunanja II, and a review of 1996 tells of more than 1,500 pieces of worked stone from its lowest layer, a grindstone among them, and of dates near 60,000 years published in the 1990s. Most of the art on its walls now was made in the last 1,500 years. It is not open to the public. The page says Mirarr people had always known of the place, and the digs were done in partnership with their corporation.",
    "Clarkson and others 2017, Nature 547, abstract; O’Connell and others 2018, PNAS 115; Madjedbebe, Wikipedia; Flood 1996, “Culture in Early Aboriginal Australia”", { today: "Today, the lands of the Mirarr people." }),
  mark("berrin", "Berrin, the volcano also called Mount Gambier", 140.77, -37.84, 20, "after",
    "A group of four maars, a kind of volcanic crater, and one of this land’s youngest volcanoes. Estimates of its age have run from more than 28,000 years to less than 4,300, and plant fibres from the Blue Lake point to an eruption a little before 6,000 years ago. By most of those dates there is no volcano here when the game begins. The Boandik people, also written Bungandidj, lived here before colonisation and called the mountain Berrin. In 2022 its lakes were given names in the Bungandidj language beside their English ones: the Blue Lake is Warwar, which means crow country. There is a Dreaming story of this place. The game does not retell it, and its ground does not change.",
    "Mount Gambier (volcano), Wikipedia", { today: "In later times, the country of the Boandik people." }),
  mark("nemangkawi", "Nemangkawi, the peak also called Puncak Jaya", 137.158, -4.078, 20, "land",
    "At 4,884 metres this is the highest peak of any island on Earth. In the coldest years the highest mountains of New Guinea carried ice caps. Ice is still here, on the slopes and not on the summit, but only just: about a sixth of a square kilometre was left in 2024, some 99 per cent less than about 1850, and it is expected to be gone around 2030. In the language of the Amungme people the peak is Nemangkawi Ninggok, which the page gives as Peak of the White Arrow. The game draws ice on it in every year.",
    "Puncak Jaya and Last Glacial Period, Wikipedia", { form: "nemangkawi", today: "Today the Amungme people know this peak as Nemangkawi Ninggok." }),
  // Great landforms. `form` names the shape that stands on foot (js/forms.js).
  mark("uluru", "Uluṟu", 131.036, -25.345, 12, "land",
    "A single great rock of arkose, a coarse sandstone, 348 metres high and 9.4 kilometres around. The park says the rock began to form about 550 million years ago, and that over the last 300 million years the softer rock around it wore away. The game takes it that the rock stood here through the game’s years much as it does now. This is the country of Aṉangu. Ownership was returned to them in 1985, and they share in the decisions of the park. The park says that under Tjukurpa, Aṉangu law, climbing the rock was not generally permitted. The climb is closed, and Wikipedia says the chain that climbers used was taken down in 2019. Parts of it are sacred sites. The park likens their details to sacred scripture, to be seen only where they are and by the right people, and asks that the north-east face be pictured only from far off. So the game gives the rock only its outward form, from public height data with a point every 53 metres, in plain colour, with nothing on its face. On foot the walk stops at its foot, and on its north and east sides it comes no nearer than about three and a half kilometres. The park says Aboriginal people have lived in the country around Uluṟu and Kata Tjuṯa for at least 30,000 years.",
    "Parks Australia, Uluṟu-Kata Tjuṯa National Park, pages on geology, photography, Uluṟu, history, joint management and the climb closure; Uluru, Wikipedia", { form: "uluru", today: "Today, the Country of Aṉangu." }),
  mark("katatjuta", "Kata Tjuṯa", 130.733, -25.3, 12, "land",
    "Thirty-six domes of conglomerate, about 30 kilometres west of Uluṟu by the game’s own measure. The highest, Mount Olga, is 1,066 metres above the sea. The name means many heads. The rock began to form with Uluṟu’s about 550 million years ago, and the softer rock around it wore away over the last 300 million years. This is the country of Aṉangu. There are sensitive sites here that they ask people not to photograph, so the game gives the domes only their outward form, from public height data with a point every 100 metres, and the walk comes no nearer than about three kilometres from their foot.",
    "Parks Australia, Uluṟu-Kata Tjuṯa National Park, pages on geology, photography and Kata Tjuṯa; Director of National Parks, Uluru-Kata Tjuta National Park Management Plan 2010-2020; Northern Territory Place Names Register; Kata Tjuta, Wikipedia", { form: "katatjuta", today: "Today, the Country of Aṉangu." }),
  mark("karlukarlu", "Karlu Karlu", 134.283, -20.55, 15, "land",
    "Round boulders of granite on a plain. The name means round boulders. Weather wore them into their shapes, and heat and cold have split some of them in two. The page read says only that the granite formed millions of years ago, so whether the boulders looked like this in the game’s years is the game’s guess. Most of the reserve is a registered sacred site. It was handed back to its traditional owners in 2008, and they run it together with park rangers. The Central Land Council names four peoples together as its traditional owners: Kaytetye, Warumungu, Warlpiri and Alyawarr. Only a few of its stories are told to visitors. The game tells none.",
    "Central Land Council, “Devils Marbles handed back to traditional owners”, 2008; Karlu Karlu / Devils Marbles Conservation Reserve, Wikipedia", { form: "karlukarlu", today: "Today, a place shared by the Kaytetye, Warumungu, Warlpiri and Alyawarr peoples." }),
  mark("purnululu", "the range now called the Bungle Bungles", 128.564, -17.463, 25, "land",
    "Domes of banded sandstone, in what is now Purnululu National Park. The range rises as high as 578 metres. It was a plateau of Devonian sandstone, worn down over some 20 million years, and how the domes came by their shape is not fully understood. The bands come from cyanobacteria and iron oxide. The colours in the game’s picture are its own. The Bungle Bungles Aboriginal Corporation holds native title for the Jaru, Gija and Malngin peoples, and Wikipedia says the park is run together with its traditional owners. The Kimberley Land Council said in 2023 that Traditional Owners were still pressing for a plan to manage it jointly.",
    "Western Australia Parks and Wildlife Service, Purnululu National Park, and DBCA, “Purnululu National Park World Heritage Area”; IUCN World Heritage Outlook, “Purnululu National Park”; Kimberley Land Council, 2 June 2023; Purnululu National Park, Wikipedia", { form: "purnululu", today: "Today, the Country of the Gija and Jaru peoples, as the park names them; Wikipedia adds the Malngin people." }),
  mark("kandimalal", "Kandimalal, the crater also called Wolfe Creek", 127.796, -19.172, 12, "land",
    "A crater about 880 metres across, made when a meteorite about 15 metres wide struck the ground. Its floor lies 60 metres below the rim. A study of 2019 gives its most likely age as 120,000 years, give or take 9,000, and the state’s parks page says around 300,000. By either, the crater was here when the game begins. Jaru people named it Kandimalal, and there are several Dreaming stories of how it was made. What Jaru Elders have said of it in public is on the Dreaming page.",
    "Barrows and others 2019, Meteoritics and Planetary Science, abstract; Western Australia Parks and Wildlife Service, Wolfe Creek Crater National Park; Wolfe Creek Crater, Wikipedia", { form: "kandimalal", today: "Today, the Country of the Jaru people." }),
  mark("ikara", "Ikara, the range also called Wilpena Pound", 138.574, -31.559, 20, "land",
    "A ring of mountains around a high basin, in the Flinders Ranges. Its walls are quartzite and sandstone laid down in the Ediacaran Period. The basin is a fold in the rock and not an old volcano, as people once thought. The highest point, St Mary Peak, is 1,171 metres. Ikara means meeting place in the language of the Adnyamathanha people, who share in running the park. The park says the Adnyamathanha people would prefer that walkers stop short of the peak.",
    "National Parks and Wildlife Service South Australia, “Ikara-Flinders Ranges National Park”; Wilpena Pound, Wikipedia", { form: "ikara", today: "Today, the Country of the Adnyamathanha people." })
];
SITES.push(...LANDMARKS);

// Two landmarks stand in country the game's rain leaves dry, and their
// sources say there was water: springs near Warratyi, and Katjarra, where
// people gathered when other water was gone. Give each its water.
export function wells(land) {
  for (const s of LANDMARKS) {
    if (!s.well) continue;
    const x = xOf(s.lon), y = yOf(s.lat);
    for (let dy = -GRAIN; dy <= GRAIN; dy++) for (let dx = -GRAIN; dx <= GRAIN; dx++) land.water[(y + dy) * W + x + dx] |= 15;
  }
  return land;
}

// Things to look at wherever they turn up, not only at a named place.
export const GENERAL = [
  { at: "teller", title: "The telling",
    text: "First Nations people pass the Dreaming on by telling, often older people to children. The stories hold law and right conduct, and what a person must know of plants, animals and water to live in a place. Nobody can dig up a story, so the game puts no words in these mouths. The Dreaming, on the map, says more.",
    src: "Common Ground, \u201cThe Dreaming\u201d" },
  { at: "genyornis", title: "Genyornis",
    text: "Genyornis newtoni: a flightless bird more than two metres tall and about 230 kilograms, kin to waterfowl. Its eggshell, scorched in a way that points to people's cooking fires, is dated to between about 53,900 and 43,400 years ago, and the people who dated it think it likely older than 47,000. They found no Genyornis shell clearly younger than about 50,000 years, give or take 5,000. By those dates the bird is near its end when the game begins. The game thins it out from then and has it gone by 40,000 years ago. Its colours here are a guess.",
    src: "Miller and others 2016, Nature Communications 7:10496; Flinders University 2024; Australian Museum, “Genyornis newtoni”" },
  { at: "ktracks", title: "Kangaroo tracks", prompt: "the tracks",
    text: "Prints in pairs, each a long toe with a small one on its outer side: kangaroos, at a slow hop. A track holds what passed, and how. A study of kangaroo tracks cut into rock in later times found them true enough to tell one kind of kangaroo from another, and from a line of them the animal’s gait, speed and weight. So the people who cut them knew tracks that closely. How the people of this season read tracks is not known. The game lets you read them: look at a trail and it tells you which way the animals went and how the wind stands, and marks the trail on toward them.",
    src: "Flood 1996, “Culture in Early Aboriginal Australia”, reporting McDonald 1983 and Clegg 1984; the reading is the game’s own" },
  { at: "etracks", title: "Emu tracks", prompt: "the tracks",
    text: "Three toes, the middle one the longest, one foot after the other: emus, walking. Engravers of later times cut such tracks into rock, and in places a line of them runs to or from a nest of eggs. The game lets you read these as it does the kangaroo’s: look at the trail and it tells you which way the birds went and how the wind stands.",
    src: "Flood 1996, “Culture in Early Aboriginal Australia”; the reading is the game’s own" },
  { at: "leavings", title: "What the camp leaves", prompt: "what lies on the ground",
    text: (spot) => { const n = spot.hands ? spot.hands.seasons : 2; return "Chips of stone lie where tools were made."
      + (n >= 4 ? " Burnt bone lies by the hearth." : "") + (n >= 8 ? " There is more of both now, and where the band eats shellfish, a heap of shell." : "")
      + (n >= 16 ? " Near the fire is the black of an older one." : "")
      + " This is what lasts when a camp is left, and what a dig finds. One small pit in the cave now called Warreen held nearly 10,000 pieces of stone and about 30,000 of bone. A review of 1996 wrote of more than 165 ice-age camps on record. The longer the band lives at a place, the more the game leaves on its ground. What it leaves, and how fast, is the game’s own."; },
    src: "Warreen Cave, Wikipedia; Flood 1996, “Culture in Early Aboriginal Australia”; the leavings are the game’s own" }
];

GENERAL.push(
  { at: "diprotodon", title: "Diprotodon",
    text: "Diprotodon optatum: heavily built and large-bellied, up to 3.8 metres long, 1.7 metres at the shoulder and some 2,700 kilograms. It kept to semi-arid plains, savannah and open woodland. Hundreds were trapped in the bed of Lake Callabonna as it dried. The Australian Museum says it lived alongside people for more than 20,000 years.",
    src: "Australian Museum, \u201cDiprotodon optatum\u201d" },
  { at: "procoptodon", title: "Procoptodon",
    text: "Procoptodon goliah: the most extreme of the short-faced kangaroos, up to two metres tall and 200 kilograms, with a short, flat face. It lived mainly in the semi-arid country of what are now New South Wales and South Australia. Its bones are known from Lake Menindee, from a time when that lake was full.",
    src: "Australian Museum, \u201cProcoptodon goliah\u201d" },
  { at: "thylacine", title: "Thylacine",
    text: "The thylacine: a head like a dog's, a stiff tail, and fifteen to twenty dark stripes from the shoulders to the tail. It once lived across the whole land, from New Guinea to Tasmania. One died in a cave under the Nullarbor 4,000 to 5,000 years ago. The Australian Museum has it gone from the mainland by 2,000 years ago, and a study of 2018 puts its end there at about 3,200.",
    src: "Australian Museum, \u201cThe Thylacine\u201d; White and others 2018, Biology Letters 14(1), abstract" },
  { at: "thylacoleo", title: "Thylacoleo",
    text: "Thylacoleo carnifex, called the marsupial lion: a meat-eater of 100 to 130 kilograms, about the weight of a lioness. It lasted until around 40,000 years ago. Whole skeletons have come from caves under the Nullarbor Plain. There is little evidence of how people and this animal met. Two researchers saw it in the oldest paintings of Arnhem Land. A review of 1996 calls that likely but unproven.",
    src: "Wroe and others 1999, Australian Journal of Zoology 47(5), abstract; Hocknull and others 2020, Nature Communications 11; Australian Museum, “Thylacoleo carnifex”; Thylacoleo, Wikipedia; Flood 1996, “Culture in Early Aboriginal Australia”" },
  { at: "ochre", title: "Ochre",
    text: "A lump of red ochre and a stone to grind it on. In the north of this land people were grinding ochre into crayons by about the time the game begins: worn pieces lie in layers 45,000 to 60,000 years old. What they made with it is not known. No painting in Australia has been dated as old as this camp. The game puts ochre by every fire, and for most places that is a guess.",
    src: "Clarkson and others 2017, in The Conversation; Gabarnmung, Wikipedia" },
  { at: "hands", title: "Hands",
    text: (spot) => (spot.hands.people === 1 ? "One hand" : spot.hands.people + " hands") + " on the rock, one for each person in the band "
      + (spot.hands.now ? "this season" : "the last season it lived here") + ". The band has lived at this place for "
      + (spot.hands.seasons === 1 ? "one season" : spot.hands.seasons.toLocaleString("en") + " seasons")
      + (spot.hands.old ? ", about " + Math.round(spot.hands.seasons / 4).toLocaleString("en") + " years in all, and the fainter hands under these are the game\u2019s mark for the people before" : "")
      + ". Each hand was held to the rock while wet ochre was sprayed around it from the mouth. The oldest dated hands like these are in a cave on Muna, an island on a likely way to Sahul, and are at least 67,800 years old. None in Australia has been dated as old as this camp, so the rock and its hands are the game's guess. In Tasmania, in a cave now named Wargata Mina, 23 hands of grown people and children were stencilled in red ochre where the last daylight reaches, and the stone that has since grown over them is about 12,000 years old. Two researchers read such hands as the mark of a person\u2019s tie to a place, like signing a visitors\u2019 book.",
    src: "Oktaviana and others 2026, Nature; First Peoples - State Relations, Victoria, \u201cAboriginal rock art\u201d; Flood 1996, \u201cCulture in Early Aboriginal Australia\u201d" },
  { at: "sky", title: "The night sky",
    text: (spot) => (spot.year === undefined ? "On foot at night, this note gives the game’s sums for the sky of the year: where the Southern Cross stands, how long its bar is, and in which season the Milky Way rides highest. They are computed, not observed. "
      : skyClock(spot.year, spot.lat, spot.season || 0) + " " + skyWords(spot.year, spot.lat) + " ") + "Some Aboriginal peoples see an emu in the dark lanes of the Milky Way. Its head is the dark patch beside the Southern Cross, and its body and legs trail along the dark rift towards Scorpius. Kamilaroi and Euahlayi people, of what is now northern New South Wales, look to those dark spaces more than to the stars. The Kamilaroi name for the Emu is Gawarrgay, and how it sits through the year tells when to gather emu eggs and when to leave them. The Wiradjuri name is given as Gugurmin. The game draws the Milky Way and its dark lanes, and leaves the emu to the people whose it is. That reading is of the sky of later times. How the sky of the game’s years was read, the game does not guess.",
    src: "Star Stories of the Dreaming, Macquarie University 2014, from stories shared by their Kamilaroi and Euahlayi owners; Norris and Hamacher 2009, “The Astronomy of Aboriginal Australia”, IAU Symposium 260; Australian Aboriginal astronomy, Wikipedia; for the sums, NASA 2020, “Milankovitch (Orbital) Cycles and Their Role in Earth’s Climate”, and SIMBAD (CDS, Strasbourg) for the stars’ places and drifts; Axial precession and the pages of the six stars, Wikipedia" }
);

const TODAY = " Nothing the game has read gives it a fossil record, so this is today's animal in today's range.";
const CROWS = {
  raven: ["Ravens", "Australian ravens. Today this bird lives across the east, the south and the centre, in every kind of country but the driest of the west. It is mainly a meat-eater and is usually seen in pairs. Its call is slow and rather high, and the last note is drawn out.", "Australian Museum, “Australian Raven”"],
  torresian: ["Crows", "Torresian crows. Today this crow lives across the north and west, in almost any country with lasting water. It is 48 to 53 centimetres long. The Australian Museum says it eats more grain than any other crow or raven of this land, and also fruit, insects, eggs and carrion.", "Australian Museum, “Torresian Crow”, for the range and the food; Torresian crow, Wikipedia"],
  little: ["Crows", "Little crows, the small crow of the dry west and centre, 44 to 48 centimetres long by BirdLife Australia’s measure. It feeds mostly on the ground, on insects and seeds, and scavenges less than the crow of the north. Gamilaraay and Yuwaalaraay people are recorded as calling it waagaan and waagiyan.", "Giacon and Nathan, Gaman guladha Gamilaraay, Yuwaalaraay, Yuwaalayaay online dictionary, for the names; BirdLife Australia, “Little Crow”, for the size; Little crow, Wikipedia"]
};

GENERAL.push(
  { at: "crow", title: (spot) => CROWS[spot.living.crow][0],
    text: (spot) => CROWS[spot.living.crow][1] + " Nothing the game has read says how long these birds have lived here, so they are today's birds in today's range. The call is the game's own.",
    src: (spot) => CROWS[spot.living.crow][2] },
  { at: "inlandtaipan", title: "Inland taipan",
    text: "An inland taipan, about two metres long. Today it lives on the cracking clay floodplains of the Channel Country, shelters in deep cracks in the soil, and comes up to bask and hunt in the early morning. The Australian Museum says it is often named the most venomous snake in the world and is far from the most dangerous: it is shy, placid and rarely met." + TODAY,
    src: "Australian Museum, “Inland Taipan”" },
  { at: "coastaltaipan", title: "Coastal taipan",
    text: "A coastal taipan, about two metres long. Today it lives in the warm, wetter country of the north and east coasts and in southern New Guinea, in forest and woodland. It hunts in the morning and is nervous and alert. The Australian Museum says it is often regarded as the most dangerous snake in Australia, and that it will always choose to vanish if it can." + TODAY,
    src: "Australian Museum, “Coastal Taipan”" },
  { at: "wonambi", title: "Wonambi",
    text: "Wonambi naracoortensis: a snake with no venom, five to six metres long by one reckoning from bones found at Naracoorte in South Australia, where it was first described. Wikipedia says it killed by squeezing and lay in wait at waterholes in cool, dry country. The study that measured it thought its stiff back and weak jaws fitted it for small prey, and that it climbed and may have lived in the caves. Wikipedia says the last of its kind died out some time in the last 50,000 years and gives no closer date. Whether one was alive when the game begins is not known. Its colours are a guess.",
    src: "Barrie 1990, Memoirs of the Queensland Museum 28; Wonambi, Wikipedia" },
  { at: "perentie", title: "Perentie",
    text: "A perentie, among the largest lizards alive: up to two and a half metres. Today it lives in the arid country, among rock outcrops and gorges. It digs fast, climbs, and stands up on its hind legs and tail to look around. It keeps away from people and is seldom seen." + TODAY,
    src: "Government of South Australia, “Perentie Varanus giganteus” fact sheet; Parks Australia, “Perentie”; Perentie, Wikipedia" },
  { at: "lacemonitor", title: "Lace monitor",
    text: "A lace monitor, a goanna of the eastern forests, up to two metres long. It hunts on the ground and goes up a tree when disturbed, and a grown one may keep to the same tree for years. Its bones are known from the middle Pleistocene at Naracoorte Caves, so its kind was here long before the game begins.",
    src: "NSW National Parks and Wildlife Service, “Lace monitor”; Donato, Palci, Hutchinson and Reed 2024, Journal of Herpetology 58(3): 221–237; Lace monitor, Wikipedia" },
  { at: "saltie", title: "Saltwater crocodile",
    text: "Saltwater crocodiles. Today they live in the rivers, estuaries, swamps and billabongs of the north, in water from fresh to saltier than the sea, and not above about 250 metres. Grown ones are three to five metres, and one measured at least 6.15. In the cooler months the big ones bask on open mud banks. In the hot months they keep out of the sun. Bones from northern Queensland put to this crocodile are millions of years old, though a review of 2026 calls its fossil record ambiguous. Crocodiles of its kind were here long before people.",
    src: "Australian Museum, “Estuarine Crocodile”; Molnar 1979, Memoirs of the Queensland Museum 19(3): 357–365; Ristevski and others 2026, Zoological Journal of the Linnean Society 207(1)" },
  { at: "freshie", title: "Freshwater crocodile",
    text: "Freshwater crocodiles, up to three metres long. Today they live in the rivers, creeks and billabongs of the north, far more inland than on the coast. They are shy and go to the water when startled. Goannas eat most of their eggs and young. Its oldest known bone may be a jaw from Riversleigh in Queensland, perhaps 28,000 years old, by dates that a review of 2026 marks as uncertain.",
    src: "Australian Museum, “Freshwater Crocodile”; Ristevski and others 2026, Zoological Journal of the Linnean Society 207(1); Freshwater crocodile, Wikipedia" },
  { at: "quinkana", title: "Quinkana",
    text: "Quinkana: a crocodile known only from broken bones, so its size is a guess. Wikipedia has about three metres and the Australian Museum seven. Most of its bones are from Queensland, in ground Wikipedia gives as woodland beside ponds and streams. Whether it lived on land or partly in water is argued. The youngest bones given to it are about 40,000 years old. A tooth some 20,000 years old was once put to it, and a review of 2026 gives that tooth to no one kind of crocodile. Its shape and its long legs here are a guess.",
    src: "Australian Museum, “Quinkana”; Hocknull and others 2020, Nature Communications 11; Ristevski and others 2026, Zoological Journal of the Linnean Society 207(1); Quinkana, Wikipedia" },
  { at: "megalania", title: "Megalania",
    text: "Megalania, Varanus priscus: a giant goanna. The Australian Museum gives it 3.5 to 5 metres from head to tail. Wikipedia has it perhaps as long as 7 and calls every estimate highly uncertain. It was kin to the Komodo dragon, and may be closer to the perentie. The Museum says it lived in open forest, woodland and perhaps grassland, and may have eaten large mammals, snakes, other reptiles and birds. Its bones come from old stream beds and caves in Queensland, New South Wales, Victoria and South Australia, and none are known from the west, Tasmania or New Guinea. At South Walker Creek in Queensland, where Barada Barna Traditional Owners first found fossil bones, it is among animals that lasted until about 40,000 years ago. Some think it had venom, and that is not settled. The game thins it out and has it gone by 40,000 years ago. Its colours here are a guess.",
    src: "Australian Museum, “Megalania prisca”; Hocknull and others 2020, Nature Communications 11; Megalania, Wikipedia" },
  { at: "paludirex", title: "Paludirex",
    text: "Paludirex: a big crocodile of fresh water, long known as Pallimnarchus. Wikipedia gives the larger kind up to five metres, with a skull very wide for its length, and calls it a hunter that lay in wait in lakes, swamps and rivers. Its bones come from Queensland, from the Darling Downs north to the country near Nebo. At South Walker Creek near Nebo, where Barada Barna Traditional Owners first found fossil bones, it is among animals that lasted until about 40,000 years ago. The people who dug there think it failed as the inland waters dried, while the saltwater crocodile held on at the coast. A review of 2026 is less sure which kind of crocodile the latest bones are. The game thins it out and has it gone by 40,000 years ago. Its colours here are a guess.",
    src: "Hocknull and others 2020, Nature Communications 11; Ristevski and others 2026, Zoological Journal of the Linnean Society 207(1); Paludirex, Wikipedia" },
  { at: "web", title: "The web",
    text: "A golden orb weaver in her web. The silk has a golden sheen, and the web is large and kept for a long time, hung in a gap between trees or shrubs where insects fly. The female is two to four centimetres in the body and the male about five millimetres. She is reluctant to bite. Huntsman spiders, with legs spanning up to 15 centimetres, live under loose bark and make no web. Nothing the game has read says how long either has lived here.",
    src: "Australian Museum, “Golden Orb Weaving Spiders” and “Huntsman Spiders”" },
  { at: "shark", title: "White shark",
    text: "A white shark. Today it is recorded round the south of the land, from southern Queensland to the north-west, in cool coastal water over the shelf. It grows to at least six metres and 3,000 kilograms. Grown ones eat seals, dolphins and dead whales. The Australian Museum calls it one of the few sharks dangerous to people, and says the fear of it may not be wholly earned. Nothing the game has read says how old the species is. The shore it swims off here is not today's: for most of the game's years the sea stands lower.",
    src: "Australian Museum, “White Shark”" },
  { at: "grassfire", title: "Kites at the fire",
    text: "A grass fire, and kites working its edge. In the northern savanna, kites gather at a fire front in hundreds and take what runs from the flames. Aboriginal people of the north say that some of these birds also spread fire. A black kite, a whistling kite or a brown falcon takes up a burning stick in its talons or beak and drops it in unburnt grass, at times across a creek or a firebreak, and the fire flushes more prey. A paper of 2017 gathered knowledge of this from twelve Aboriginal groups, beside what firefighters and others have seen. Waipuldanya, an Alawa man, told of it in a book of 1963, and thought his forefathers might have learnt to hunt with grass fire from the birds. The paper does not say he was right. Only a few birds at a fire do it. Nobody has an unmistakable photograph or film, and scientists have often put it down to accident. Knowledge of these birds is tied to ceremony, so the authors left out what Aboriginal people told them that was not already in print. The game tells no more than they do. It does not say who or what lit this fire, and nothing dates the habit to the time the game begins.",
    src: "Bonta, Gosford, Eussen, Ferguson, Loveless and Witwer 2017, Journal of Ethnobiology 37(4): 700–718" }
);

// Made things, each from the year of its oldest dated find and no earlier
// (the axe and the northern grinding stone from the game's first year, since
// dated finds stand on either side of it or before it),
// and only in the country the find or the record speaks for. Years ago.
export const KIT = { axe: BEGINS, grindstone: 30000, boomerang: 10000, thrower: 5000, didj: 1000, dugout: 300 };
export function kitAt(year, lat, lon, place) {
  const at = place || {}, has = new Set(), y = year === undefined ? BEGINS : year;
  const mainland = lat < -10.8 && lat > -39.3;       // Tasmania is cut off by the sea before any of these
  if (y <= KIT.axe && lat > -20 && lat < -10.8) has.add("axe");
  const arnhem = lat > -15 && lat < -11 && lon > 131.8 && lon < 137;       // Arnhem Land and Kakadu
  // Grinding stones lie at Madjedbebe from before the game begins; in the dry inland, from 30,000 years ago.
  if (arnhem || (y <= KIT.grindstone && mainland && lat < -20 && at.rain < 450)) has.add("grindstone");
  if (y <= KIT.boomerang && mainland) has.add("boomerang");
  if (y <= KIT.thrower && mainland) has.add("thrower");
  if (y <= KIT.didj && arnhem) has.add("didj");
  if (y <= KIT.dugout && at.sea && lat > -18 && lat < -10.8 && lon > 122 && lon < 146) has.add("dugout");
  return has;
}

// The colours the band's figures are drawn in. Charcoal and red ochre from
// the first season; yellow ochre and white clay as good seasons follow one
// another. The link to how the band fares is the game's own.
export const paintsOf = (well) => ["charcoal", "red"].concat(well >= 4 ? ["yellow"] : [], well >= 8 ? ["white"] : []);
const PAINT_WORDS = { charcoal: "charcoal", red: "red ochre", yellow: "yellow ochre", white: "white clay" };

GENERAL.push(
  { at: "children", title: "Children by themselves", prompt: "the children",
    text: "Children of the band, off on their own near the camp. The walk gives them no lesson and no teacher, because of one study of Martu children in the Western Desert in recent times. It calls them active and independent hunters, who go out without adults to direct them, and says their skills and decisions are \u201cmore directly influenced by other children\u201d. That is one people, and our own time. How children spent their days in the years of the game is not known. What these ones do, and that they come back to the fire at dusk, is the game\u2019s own.",
    src: "Bird and Bliege Bird 2005, \u201cMartu children\u2019s hunting strategies in the Western Desert, Australia\u201d, in Hunter-Gatherer Childhoods, abstract" },
  { at: "people", title: "How the people are drawn", prompt: "the people",
    text: (spot) => { const now = paintsOf(spot.well || 0).map((p) => PAINT_WORDS[p]);
      return "The game draws the people as plain figures in the flat colours of paint: charcoal, red ochre, yellow ochre and white clay. The colours are not skin, and they are not body paint. They are the pigments this land’s people have painted with for as long as there is any record. Pieces of red and yellow ochre, and ground haematite, lay with the stone tools in the lowest layers of two of the oldest shelters known. White came from clay: in Arnhem Land in recent times, men daubed themselves with white clay before a hunt to mask their scent. The game makes up no faces and no designs. It shows more of the colours when good seasons follow one another. Here, now: " + now.slice(0, -1).join(", ") + " and " + now[now.length - 1] + ". That link is the game’s own device, and says nothing of what any colour meant."; },
    src: "Flood 1996, “Culture in Early Aboriginal Australia”, quoting Chaloupka 1993; the colours of the figures are the game’s own" },
  { at: "boomerang", title: "A hunting stick", prompt: "the curved sticks",
    text: "Curved sticks of hard wood, for throwing. The oldest boomerang found in this land came out of a peat bog at Wyrie Swamp in South Australia in 1973. It is about 10,000 years old, and the two pages read word its age differently. So the game puts hunting sticks at the camp from 10,000 years ago. Most of this land’s hunting sticks did not come back to the hand. They were thrown at game from kangaroos to parrots. One writer says the kind that returns was unknown in most of the Northern Territory, all of Tasmania and half of South Australia. In the game they lie by the spears and are not thrown.",
    src: "Boomerang and Australian Aboriginal artefacts, Wikipedia; where they lie is the game’s own" },
  { at: "axe", title: "An axe with a ground edge", prompt: "the axe",
    text: "A stone axe, its edge ground sharp. At Carpenter’s Gap in the Kimberley a chip of basalt no bigger than a thumbnail, struck from the ground edge of an axe when it was sharpened again, lay beside charcoal 48,900 to 43,900 years old. At Madjedbebe in Arnhem Land a study of 2022 reports axes with ground edges, and flakes struck from them, in a layer it dates to 68,700 to 50,400 years ago; some researchers question the older end. On Cape York the oldest known, from a rock shelter near Laura, is about 32,000. In the ice age such axes are known only from the north. So the game puts one at camps of the tropical north from its first year. That every camp there has one, and that Cape York has them so early, are the game’s own. Its handle is the game’s guess, since wood does not last.",
    src: "Hiscock, O’Connor, Balme and Maloney 2016, Australian Archaeology 82(1): 2–11; University of Sydney, 11 May 2016; Hayes and others 2022, Scientific Reports 12: 11747; Flood 1996, “Culture in Early Aboriginal Australia”; the handle is the game’s own" },
  { at: "grindstone", title: "A grinding stone", prompt: "the grinding stone",
    text: "A flat stone worn smooth, and a smaller one to rub on it. The oldest grinding stones known in this land are at Madjedbebe in Arnhem Land, in the lowest layer where people’s things lie thick, which those who dug it date to between 68,700 and 50,400 years ago; some researchers question the older end. A study of 2022 found that stones there were used on plants, ochre and the edges of axes, and that two from that layer carry wear and traces of the kind grinding seed leaves, though no starch. In the dry inland the oldest known are about 30,000 years old, at Cuddie Springs, and those at Lake Mungo are 25,000 to 14,000. In later times the seed of the inland’s native millet was gathered and ground to flour. The game puts a stone at camps in Arnhem Land and Kakadu from its first year, and at camps of the dry inland from 30,000 years ago. That every camp there has one is the game’s own.",
    src: "Hayes and others 2022, Scientific Reports 12: 11747; Australian Museum, “Grindstones”; Australian Aboriginal artefacts, Lake Mungo and Panicum decompositum, Wikipedia; where it lies is the game’s own" },
  { at: "didj", title: "A didgeridoo", prompt: "the hollow branch",
    text: "A length of eucalypt hollowed in the living tree by termites, then cut down, cleaned out and trimmed. Aboriginal peoples of northern Australia developed it, possibly in Arnhem Land. Its age is not agreed: the page read says at least 1,000 years in one place and less than 1,000 in another, from the dating of rock paintings. In north-east Arnhem Land it is yiḏaki, and in the Bininj Kunwok language of west Arnhem Land it is mako. By tradition men play it at ceremonies. The game shows one at camps in Arnhem Land and Kakadu in its last 1,000 years, plain and unpainted, and gives it no sound. The game plays no music. The low drone on its opening screen is plain tones made in code: it is not this instrument or any other, and it is no one\u2019s song.",
    src: "Didgeridoo, Wikipedia; see Song, in SOURCES.md" },
  { at: "dugout", title: "A dugout canoe", prompt: "the canoe",
    text: "A canoe cut from a single log. People of the northern coasts took them up from fishers of sea cucumber who came from Makassar. Wikipedia says from around 1640. The book it cites, in the chapter read, has that fishery from at least the 1700s, so the game shows the canoe from about 300 years ago. They may have been stronger and faster than the bark canoes before them, and people hunted dugong and sea turtle from them. Bark canoes were shaped over fire, and their ends tied with string of plant fibre. The pages read give bark canoes no age, so the game draws none before this one. What the first people crossed to this land in is not known.",
    src: "Clark and May 2013, Macassan History and Heritage, ANU Press, chapter 1; Australian Museum, “Bark canoe from New South Wales”; Aboriginal dugout canoe and Australian Aboriginal artefacts, Wikipedia" },
  { at: "fishing", title: "Fish in the shallows", prompt: "the fish",
    text: "Fish lie in the shallows here. With a spear in hand, come quietly to the edge and throw at one. They dart from a heavy step. How the people of these years took fish is not known. The ear-bones of fish lie in old fireplaces at Lake Mungo, and one reading is that fish trapped in the shrinking lake were easy to take. On Timor, on a likely way to this land, people were catching fish of the open sea 42,000 years ago, and a hook of shell found there is 23,000 to 16,000 years old. No page the game read dates a hook, a net or a fish spear in this land. In New South Wales in later times, men speared fish from bark canoes and women fished with hook and line. So the spear here is the game’s choice.",
    src: "O’Connor, Ono and Clarkson 2011, Science 334, abstract; O’Connor and others 2017, Antiquity 91; Australian Museum, “Bark canoe from New South Wales”; Lake Mungo, Jerimalai, Fish hook and Australian Aboriginal artefacts, Wikipedia; the spearing is the game’s own" },
  { at: "spears", title: "Spears",
    text: (spot) => "Wood rots, and no spear of the game’s first years has been found in this land. Wooden spears from elsewhere in the world are at least 400,000 years old, so the game gives the band plain wooden spears. "
      + (spot.kit && spot.kit.has("thrower") ? "A spear-thrower stands with them. It is a wooden device that works as a longer arm, so that a spear flies with more speed and force. One account has it in use in Australia from about 5,000 years ago, and an estimate from the rock paintings of Arnhem Land has about 6,000. The game gives it to the band from 5,000, and a spear thrown here now flies faster and further. How much further is the game’s guess."
        : "They are thrown by hand. The spear-thrower came into use in Australia only about 5,000 or 6,000 years ago, and the game gives it to the band from 5,000. How far a thrown spear carries is the game’s guess."),
    src: "Spear-thrower, Woomera (spear-thrower), Boomerang, Australian Aboriginal artefacts and Dingo, Wikipedia" },
  { at: "kangaroo", title: "Kangaroos",
    text: "The red kangaroo of the open inland: a grown male is up to 1.4 metres in the body and 92 kilograms, a female up to 1.1 metres and 39 kilograms. It eats mostly grass, so it goes where rain has fallen. In the Warratyi shelter, first used about 49,000 years ago, most of the bone is of middle-sized kangaroos and wallabies, most likely the yellow-footed rock-wallaby. The ones here are drawn as no one kind.",
    src: "Hamm and others 2016, Nature 539: 280–283; Hamm 2017, PhD thesis, La Trobe University; Red kangaroo, Wikipedia" },
  { at: "emu", title: "Emus",
    text: "Up to 1.9 metres tall and 18 to 60 kilograms, and able to sprint at 48 kilometres an hour. Emus breed from April to June, and the male sits on the eggs for about eight weeks, hardly eating or drinking. Emus are among what people are thought to have eaten at Lake Mungo, and emu eggshell lay all through the floor of the Warratyi shelter.",
    src: "Emu and Lake Mungo, Wikipedia; Hamm and others 2016, Nature 539: 280–283" },
  { at: "nest", title: "An emu’s nest",
    text: "Eggs on the ground, in the cold of the year. Emus breed from April to June and the eggs hatch after about eight weeks, so winter is the season for them. Emu eggshell was among the things found in the Warratyi shelter, first used about 49,000 years ago. How people found and took them is not recorded, and here you simply pick some up.",
    src: "Hamm and others 2016, Nature 539: 280–283; Emu, Wikipedia" },
  { at: "mussels", title: "Mussels",
    text: "Freshwater mussels in the shallows. The floodplain mussel lives in still water across the east and south, and can live more than twenty years. It is food, though the flesh is tough. Freshwater mussels are among what people are thought to have eaten at Lake Mungo, and tools made of shell there are 30,000 to 40,000 years old. Here you gather some by hand.",
    src: "Floodplain mussel and Lake Mungo, Wikipedia" }
);

// Is this Sahul? The map's north-west corner holds other islands, across
// deep water, and the game claims no animal for them.
export const inSahul = (lat, lon) => lat < -10.8 || lon > 131;

// Which of the big animals turn up on a walk, by the country. The ranges are
// the ones the sources give, drawn loosely; how often is the game's rule.
// `year` is how many years ago it is: each of them thins out and is gone by
// its own year (js/time.js). Left out, it is the game's first season.
export function beastsAt(rain, lat, lon, seed, site, year) {
  const named = (site && site.big) || [], out = [];
  const add = (kind, ok) => { const here = named.includes(kind); if ((here || ok) && about(kind, year, seed, here)) out.push(kind); };
  const mainland = lat < -11 && lat > -39.3;
  add("genyornis", genyornisAt(rain, lat, seed, null));
  // Semi-arid plains and open woodland; not the far north-west, the south-west, Tasmania or New Guinea.
  add("diprotodon", mainland && lat < -17 && lon > 129 && !(lon < 138 && lat > -26) && rain > 200 && rain < 800 && seed % 4 === 1);
  // Mainly the semi-arid country of New South Wales and South Australia.
  add("procoptodon", lat < -26 && lat > -37 && lon > 129 && lon < 151 && rain > 150 && rain < 520 && seed % 4 === 2);
  // Once across the whole land, New Guinea to Tasmania.
  // And in Tasmania long after it was gone from the rest.
  if (inSahul(lat, lon) && seed % 5 === 3 && (lat <= -39.3 || about("thylacine", year, seed, true))) out.push("thylacine");
  add("thylacoleo", mainland && lat < -17 && rain < 900 && seed % 9 === 4);
  return out;
}

// The smaller and the living animals, and two more that are gone. Every range
// here is where the animal lives today or where its bones were found, drawn
// loosely; how often each turns up is the game's rule. "place" says what the
// camp is beside: { wet, sea, big (a main river), high (metres above the sea),
// season, raining }.
export function livingAt(rain, lat, lon, seed, place) {
  const at = place || {}, beasts = [];
  const mainland = lat < -11 && lat > -39.3, fresh = at.wet && !at.sea;
  // Channel Country: south-west Queensland and north-east South Australia.
  if (lat < -23.5 && lat > -29.5 && lon > 137.5 && lon < 143.5 && rain < 330 && seed % 2 === 0) beasts.push("inlandtaipan");
  // The warm, wetter north and east coasts, and southern New Guinea.
  if (rain > 700 && rain < 2600 && seed % 3 === 1 && ((lat > -19 && lat <= -10.8 && lon > 121) || (lat > -10.8 && lat < -6.5 && lon > 136 && lon < 150)
    || (lon > 144.5 && lat <= -19 && lat > -29.7))) beasts.push("coastaltaipan");
  // First found at Naracoorte; cool, dry country.
  if (mainland && lat < -30 && rain > 220 && rain < 800 && seed % 7 === 5 && about("wonambi", at.year, seed)) beasts.push("wonambi");
  // The arid country of the west and centre.
  if (mainland && rain < 350 && lat < -18 && lat > -31.5 && lon < 143 && seed % 3 === 1) beasts.push("perentie");
  // The eastern forests, Cape York to the south-east of South Australia.
  if (rain > 480 && lat < -15 && lat > -39 && (lon > 142 || (lon > 139.5 && lat < -34)) && seed % 3 === 2) beasts.push("lacemonitor");
  // Crocodiles of the north. Salt water and the main rivers have the big
  // one, not above 250 metres; smaller inland water has the freshwater one.
  const north = lat > (lon > 142 ? -24.5 : -19) && inSahul(lat, lon);
  if (at.wet && north && (at.sea || at.big) && (at.high || 0) < 250) beasts.push("saltie");
  else if (fresh && lat > -20.5 && lat < -11 && lon > 122.5 && lon < 146) beasts.push("freshie");
  // Mostly Queensland, in woodland beside fresh water.
  if (fresh && lon > 138 && lat > -29.5 && lat < -15 && rain > 400 && rain < 1600 && seed % 3 === 2 && about("quinkana", at.year, seed)) beasts.push("quinkana");
  // The wide-snouted crocodile of fresh water: Queensland, from the Darling Downs north.
  if (fresh && lon > 138 && lat > -29 && lat < -17.5 && seed % 5 === 1 && about("paludirex", at.year, seed)) beasts.push("paludirex");
  // The giant goanna: the east and the Lake Eyre country. Not the west, Tasmania or New Guinea.
  if (mainland && lon > 136.5 && lat < -18 && rain > 140 && rain < 1300 && seed % 11 === 7 && about("megalania", at.year, seed)) beasts.push("megalania");

  // The dingo: most of the mainland, in woodland and grass up to the edge of forest. Never Tasmania.
  if (mainland && at.year !== undefined && at.year <= DINGO && rain < 1500 && seed % 2 === 0) beasts.push("dingo");

  let crow = null;
  if (mainland) {
    crow = rain < 300 && lon < 141 ? "little"                       // the dry west and centre
      : lat > -21 || (lon > 150 && lat > -32) ? "torresian"         // the north, and down the east coast
      : "raven";                                                    // the east, the south and the centre
  }
  return {
    beasts, crow,
    web: mainland && rain > 280,                                    // open forest, woodland and coastal scrub
    // Cool coastal water, round the south from southern Queensland to the north-west.
    shark: !!at.sea && lat < (lon < 125 ? -21 : -25) && seed % 2 === 0,
    // The northern grass country in its dry months.
    fire: mainland && lat > -20.5 && rain > 450 && rain < 1600 && (at.season === 2 || at.season === 3) && !at.raining && seed % 3 === 0
  };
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

GENERAL.push(
  { at: "dingo", title: "Dingo",
    text: "A dingo: ginger with white feet, ears up, a bushy tail, up to 62 centimetres at the shoulder. The Australian Museum says dingoes were brought here about 4,000 years ago, probably by seafarers from Asia, and never reached Tasmania; the oldest find nobody disputes is 3,250 years old. They rarely bark. They howl, mostly at night. A dingo hunts alone and joins a pack for bigger game. An officer wrote in 1789 that the dog was the only domestic animal of the people at Sydney, and gave their word for it: dingo, from the Dharug language. Wikipedia, citing a book of 2017, says dingoes and people hunt and sleep together. Its colours here follow the museum; the one by the fire is the game\u2019s guess at that.",
    src: "Australian Museum, “Dingo”; Tench, A Narrative of the Expedition to Botany Bay, chapter XI; Australian National Dictionary Centre, “Borrowings from Australian Aboriginal Languages”; Dingo, Wikipedia" },
  { at: "othersmoke", title: "Smoke of another band",
    text: (spot) => "Smoke from another band\u2019s fire" + (spot.other ? ", about " + spot.other.km + " kilometres off" : "") + ". The game puts other bands at lasting water and gives them no names, because no one knows who camped where in these years. It draws no one there. The band is near enough that the two will meet this season.",
    src: "The placing of the bands is the game\u2019s own; Band society, Wikipedia" },
  { at: "burnt", title: "Burnt country",
    text: (spot) => (spot.burnt === 1 ? "The band has burnt this country, and the ground is black." : "The country the band burnt has come up in new growth.")
      + " Burning of this kind has been called fire-stick farming since an archaeologist coined the term in 1969, and cool burning and cultural burning since. Wikipedia gives its purposes as to help hunting, to change which plants and animals live in a place, to keep down weeds and to lessen the danger of big fires. Over a long time it turned dry forest into savanna and raised the numbers of grass-eaters such as kangaroos. How old the practice is, nobody agrees, so that the band can burn from the game\u2019s first season is the game\u2019s choice. So is what a burn does in the game.",
    src: "Fire-stick farming, Wikipedia" },
  { at: "cold", title: "The cold",
    text: (spot) => "Emu eggshell from the dry interior shows the air there was at least 9 degrees cooler, on average, between 45,000 and 16,000 years ago than it has been since. "
      + (spot.snow ? "The snow here is the game\u2019s own rough reckoning of that. " : spot.frost ? "Frost at first light here is the game\u2019s own rough reckoning of that. " : "")
      + (spot.dunes ? "Wikipedia says shifting sand dunes covered half the continent in the coldest years, and the bare ridges here are the game\u2019s mark for them. " : "")
      + "On the mainland only a very small area near Mount Kosciuszko held glaciers. One study finds the ice there was greatest before about 59,000 years ago, with smaller advances after, the last two about 19,000 and 17,000 years ago. In Tasmania the ice was more widespread, and the highest mountains of New Guinea had ice caps. The game draws no glacier.",
    src: "Miller, Magee and Jull 1997; Barrows and others 2001, Quaternary Research 55, abstract; Last Glacial Period, Last Glacial Maximum and Kosciuszko National Park, Wikipedia" }
);
