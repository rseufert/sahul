// Deep time: how the world changes over the 48,000 years of the game.
//
// The sea, the rain and the old lakes each follow a line through the few
// figures the sources give, and between those figures the line is the
// game's own. SOURCES.md has each figure and says which are which. The
// chronicle is the list of dated things told as the years reach them.

export const BEGINS = 48000;      // years ago: see SOURCES.md, "When the game is set"
export const ENDS = 250;          // years ago: the game stops when ships come from Britain

// The sea, in metres against today's. [years ago, metres].
//   48,000 to 45,000: the game's reading, held level.
//   31,000 to 29,000: a fall of about 40 metres in under 2,000 years (Lambeck 2014).
//   21,000: 134 metres below (Lambeck 2014).
//   16,500 to 8,200: the main rise, at about 12 metres in a thousand years,
//   and fastest from 14,500 to 14,000 at 40 millimetres a year or more (Lambeck 2014).
//   5,000: about 3 metres below (Past sea level, Wikipedia).
//   2,500 on: as today (Lambeck 2014).
const SEA = [[48000, -65], [45000, -65], [31000, -82], [29000, -122], [21000, -134], [16500, -120], [14500, -104],
  [14000, -84], [8200, -20], [6700, -4], [4200, -1], [2500, 0], [0, 0]];

// How much rain falls, against the game's own pattern at the start. The
// sources say the land grew drier into the coldest years and wetter after;
// they give no figure for the whole of it, so these are the game's.
const RAIN = [[48000, 1], [45000, 1], [30000, 0.86], [21000, 0.62], [16500, 0.7], [10000, 1], [0, 1]];

function along(line, year) {
  if (year >= line[0][0]) return line[0][1];
  for (let n = 1; n < line.length; n++) {
    if (year >= line[n][0]) {
      const [y0, v0] = line[n - 1], [y1, v1] = line[n];
      return v0 + (v1 - v0) * (y0 - year) / (y0 - y1);
    }
  }
  return line[line.length - 1][1];
}

export const seaAt = (year) => Math.round(along(SEA, year));
export const rainAt = (year) => Math.round(along(RAIN, year) * 50) / 50;
// How many degrees colder the air is than in later times: at least 9 from
// 45,000 to 16,000 years ago (Miller, Magee and Jull 1997, for the dry
// interior). The same cold for the 3,000 years before that, and the easing
// to nothing by 10,000, are the game's own.
export const coolAt = (year) => (year >= 16000 ? 9 : year <= 10000 ? 0 : Math.round(9 * (year - 10000) / 6000));
export const DINGO = 4000;        // years ago: the dingo is on the mainland from now

// The year the rising sea first stands above a height, after its lowest.
// Nothing for ground the sea never passes, or that is already under it when
// the game begins.
export function seaComes(level) {
  if (!(level < 0) || seaAt(BEGINS) > level) return undefined;
  for (let year = 21000; year >= 0; year -= 50) if (seaAt(year) > level) return year;
  return undefined;
}

// A line for the map: what the game's sea does to a place, and when. `fate`
// is from js/land.js. The year is the game's own, from its sea and its
// heights, and the line says so.
export function seaWords(fate, year) {
  const when = fate && seaComes(fate.level);
  if (when === undefined || when === false || fate === null) return "";
  const said = "about " + (Math.round(when / 100) * 100).toLocaleString("en") + " years ago", past = year !== undefined && year <= when;
  const what = fate.what === "under" ? (past ? "covered this ground " : "covers this ground ")
    : fate.what === "island" ? (past ? "cut this ground off from the mainland " : "cuts this ground off from the mainland ")
    : (past ? "came" : "comes") + " within about " + fate.km + " kilometres of here ";
  return "In the game the sea " + what + said + ": the game\u2019s sea on the game\u2019s heights, not a survey.";
}

// The Willandra Lakes: full of deep fresh water until 19,000 years ago.
export const lakesAt = (year) => year > 19000;

// The great inland lake, the lakes now called Frome, Callabonna and Blanche
// joined: full until 45,000 years ago, and after that a dry bed. The sources
// have it falling step by step from about then; one step is the game's own.
export const GREAT_FALLS = 45000;
export const greatAt = (year) => year > GREAT_FALLS;

// The world of a year, and a word that is the same for every year that has
// the same world, so the land is only worked out again when it changes.
export function worldAt(year) {
  const w = { sea: seaAt(year), rain: rainAt(year), lakes: lakesAt(year), great: greatAt(year) };
  w.key = w.sea + "/" + w.rain + "/" + (w.lakes ? 1 : 0) + (w.great ? "/g" : "");
  return w;
}

// The big animals that are gone: the year each is last seen in the game.
// From its start the game thins each out, so that it turns up in fewer and
// fewer places, and after its year in none. The thylacine is gone from the
// mainland and New Guinea at its year, and stays in Tasmania.
export const LAST = { genyornis: 40000, diprotodon: 40000, procoptodon: 40000, thylacoleo: 40000,
  wonambi: 40000, quinkana: 40000, megalania: 40000, paludirex: 40000, zygomaturus: 33000, thylacine: 3200 };

// Is this kind of animal still about, in this year, at a place with this seed?
// `named` is for a place whose own record names the animal: no thinning there.
export function about(kind, year, seed, named) {
  const last = LAST[kind];
  if (last === undefined || year === undefined) return true;
  if (year <= last) return false;
  if (named || kind === "thylacine") return true;
  return (((seed >>> 9) % 97) / 97) < (year - last) / (BEGINS - last);
}

// The chronicle. Each is told once, when the years pass it.
export const CHRONICLE = [
  { year: 45000, id: "greatlake", title: "The great inland lake falls",
    text: "East of the Flinders Ranges the lakes now called Frome, Callabonna and Blanche had stood joined: at their fullest 15 metres above today\u2019s sea, and by one study about 6,500 square kilometres of water. That great lake last ran into Lake Eyre between 50,000 and 47,000 years ago. One reading has Lake Frome full about 45,000 years ago, and filling far less often after. From here on the game shows its bed dry. The record has the water falling step by step. The game takes it away in one, and that step is the game\u2019s own.",
    src: "Cohen and others 2011, Geology 39: 167, abstract; Hamm 2017, PhD thesis, La Trobe University, pages 36 to 37, reporting Cohen and others 2012 and Habeck-Fardy and Nanson 2014" },
  { year: 44000, id: "highvalleys", title: "People in the high valleys of New Guinea",
    text: "In the Ivane Valley of New Guinea, about 2,000 metres up, people camped between 45,000 and 39,000 years ago. They left charred pandanus, starch from a yam, and axes large and small, flaked with a waist for binding to a handle. The people who dug there think the axes, with fire, opened the forest and kept it open so that useful plants would grow. An archaeologist wrote in 1971 that the animals of Sahul would have been strange to the first people, and plants such as pandanus and yams familiar.",
    src: "O’Connor and Hiscock 2014, “The Peopling of Sahul and Near Oceania”, The Oxford Handbook of Prehistoric Oceania, reporting Summerhayes and others 2010 and Golson 1971" },
  { year: 43100, id: "southwest", title: "The big plant-eaters fail in the south-west",
    text: "Mud from the sea floor off the south-west keeps a record of the land beside it. In it, the spores of a fungus that grows on the dung of large plant-eating animals fall away between 45,000 and 43,100 years ago. The people who read it say that rules out a change of climate and points to people. It is one record from one region, and others call the cause contentious.",
    src: "van der Kaars and others 2017, Nature Communications 8, abstract; Cohen and others 2011, abstract" },
  { year: 42000, id: "islands", title: "Island crossings",
    text: "North-east of New Guinea lies open water that no low sea ever closed. Two caves on New Ireland, beyond it, were first used between 45,000 and 40,000 years ago. Their first people gathered large shellfish from the rock platforms, took few fish, and hunted the fruit bats that roost in the caves. North-west of Sahul, on Timor, the people of one shelter were eating sea turtle, shellfish and fish by 42,000 years ago, and more than half the fish in its lowest layers are kinds of the open sea, such as tuna. Whether the first island people had good boats and sailed both ways, or drifted and paddled on the current, is argued.",
    src: "O’Connor and Hiscock 2014, “The Peopling of Sahul and Near Oceania”, The Oxford Handbook of Prehistoric Oceania, reporting Allen 2000 and O\u2019Connor, Ono and Clarkson 2011" },
  { year: 40000, id: "gone", title: "The big animals are gone",
    text: "A study of 2010 says this land had lost more than nine in ten of its larger animals by about 40,000 years ago. Another put it at about 46,000 years ago for all of them at once, and that was disputed. The study of its eggshell puts the end of Genyornis near 47,000. In the game they have thinned out since its start and are gone from now on, but for two: Zygomaturus, which a bone by the Willandra Lakes puts as late as 33,000 years ago, and the thylacine.",
    src: "Prideaux and others 2010, PNAS 107(51), abstract; Roberts and others 2001, Science 292, abstract; Wroe and others 2013, PNAS 110(22); Thylacine and Australian megafauna, Wikipedia; Westaway, Olley and Grün 2017" },
  { year: 36900, id: "budjbim", title: "Budj Bim erupts",
    text: "In the south-east a volcano pours out lava. Rock from the eruption is dated to 36,900 years ago, give or take 3,100. Budj Bim is a Gunditjmara Ancestral Being, and Gunditjmara people say their story is bound up with the eruption. The Dreaming, on the map, has what they and the people who dated it have said.",
    src: "Budj Bim Cultural Landscape, budjbim.com.au; Matchan and others 2020, Geology 48(4): 390-394, abstract" },
  { year: 35000, id: "south", title: "People in the far south, and beads of shell",
    text: "The oldest place people are known to have lived in Tasmania is a cave now called Warreen, at 35,000 years ago. A handbook chapter of 2014 puts the first people there at about 40,000, when the falling sea first joined the island to the mainland. People are thought to have walked there across the plain that joins it to the mainland while the sea is low. Shell beads were made in this land from about this time, too.",
    src: "Warreen Cave and Bass Strait, Wikipedia; Balme and O’Connor 2017, abstract; O’Connor and Hiscock 2014, “The Peopling of Sahul and Near Oceania”, The Oxford Handbook of Prehistoric Oceania" },
  { year: 30000, id: "cold", title: "The cold deepens",
    text: "About 30,000 years ago the sea falls fast, some 40 metres in under 2,000 years, as the ice of the world grows towards its greatest. Wikipedia says the south-east of this land cooled by as much as 9 degrees and the inland grew more arid. In the game the shore moves out, the rain thins and water that could be relied on begins to fail.",
    src: "Lambeck and others 2014, PNAS 111, abstract; Prehistory of Australia, Wikipedia" },
  { year: 21000, id: "lowest", title: "The sea at its lowest",
    text: "From 29,000 to 21,000 years ago the sea falls slowly to its lowest, 134 metres under today’s by one reckoning for the whole world. In the Bonaparte Gulf of the north-west it stood about 125 metres lower. These are the coldest and driest years. Wikipedia says shifting sand dunes covered half the continent, lakes fell, and forest gave way to open woodland in the east and was lost in the south-west, though some places stayed humid.",
    src: "Lambeck and others 2014, PNAS 111, abstract; Last Glacial Maximum, Wikipedia" },
  { year: 20000, id: "footprints", title: "Footprints by the lakes",
    text: "About 20,000 years ago people crossed wet clay near Lake Mungo and left their footprints in it. The Dreaming, on the map, has what has been said of them.",
    src: "Australian Museum, “Mungo footprint mould”" },
  { year: 19000, id: "lakesdry", title: "The Willandra Lakes dry",
    text: "Wikipedia has the Willandra Lakes holding deep, fairly fresh water between 50,000 and 19,000 years ago. A study of 2015 has them rising and falling long before that, and they dried. A study of 2015 found Lake Mungo still filling and drying by turns about 21,800 years ago, and dry since about 14,000, when the creek that fed the lakes stopped running. In the game the lakes are dry from now on, which is early by that study. About now, too, the world begins to warm and the sea to rise.",
    src: "Fitzsimmons and others 2015, PLOS ONE 10(6); Willandra Lakes Region, Lake Mungo and Prehistory of Australia, Wikipedia" },
  { year: 14500, id: "pulse", title: "The sea comes in",
    text: "From about 16,500 to 8,200 years ago the sea rises about 12 metres in every thousand years. It is fastest from 14,500 to 14,000 years ago, at 40 millimetres a year or more: four metres in a hundred years. On flat country the shore moves a long way in one lifetime. The Dreaming, on the map, has what two researchers say people may remember of it.",
    src: "Lambeck and others 2014, PNAS 111, abstract; Nunn and Reid 2015" },
  { year: 10000, id: "boomerang", title: "The oldest boomerang",
    text: "The oldest boomerang found in this land, from a peat bog at Wyrie Swamp in South Australia, is about 10,000 years old. From now the game puts hunting sticks at camps on the mainland. Most such sticks did not come back to the hand: they were thrown at game.",
    src: "Boomerang and Australian Aboriginal artefacts, Wikipedia" },
  { year: 9000, id: "gardens", title: "Gardens in the highlands",
    text: "In the highlands of New Guinea people are tending plants at the edge of a swamp, at the place now called Kuk. A study of 2003 has that from about 10,000 years ago, bananas grown on mounds by about 6,950 to 6,440, and ditches dug to drain the swamp by about 4,350 to 3,980. Wikipedia puts the first ditches at about 9,000 years ago. It calls Kuk one of the earliest places known for the beginning of farming. The game\u2019s band plants nothing.",
    src: "Denham and others 2003, Science 301, abstract; Kuk Swamp, Wikipedia" },
  { year: 8000, id: "cut", title: "Tasmania and New Guinea are cut off",
    text: "The dates given for the plain to Tasmania going under differ. A study of 2023 estimates that the land bridge was finally under water about 11,960 years ago. Wikipedia says about 8,000 years ago on one page, after the sea reached in from the west from about 11,800, and some 14,000 on another. It says Torres Strait was last flooded about 8,000 years ago, and that the people of Tasmania were isolated from the mainland from then. In the game each plain goes under when the game’s sea reaches the game’s heights, which may be earlier or later than this.",
    src: "Hamacher and others 2023, Journal of Archaeological Science 159, abstract; Bass Strait, Cape York Peninsula and Prehistory of Australia, Wikipedia" },
  { year: 6500, id: "settles", title: "The sea settles",
    text: "Wikipedia says the sea settled near where it is today about 6,500 years ago, and that between 8,000 and 6,000 years ago thousands of islands were made around the coast. New ways of living grew up on the new coasts. In western Victoria, traps for fish and eels with channels up to three kilometres long were in use from about 6,500 years ago.",
    src: "Prehistory of Australia, Wikipedia" },
  { year: 5000, id: "thrower", title: "The spear-thrower",
    text: "The spear-thrower is put at about 5,000 years ago by one account, and at about 6,000 by an estimate from the rock paintings of Arnhem Land. Neither is a dated find, and the game takes the later. It works as a longer arm, and a spear leaves it with more speed and force. From now the band on the mainland throws with one, and its spears fly further. How much further is the game’s guess.",
    src: "Hayward 2017, in Terra Australis 47, ANU Press, reporting Lewis 1988; Woomera (spear-thrower) and Spear-thrower, Wikipedia" },
  { year: 4000, id: "dingo", title: "The dingo, and the last thylacines of the mainland",
    text: "The dingo is said to have reached this land about 4,000 years ago; the oldest dated dingo bones are about 3,300 years old. A study of 2018 estimates that the thylacine and the Tasmanian devil both died out on the mainland about 3,200 years ago. The dingo may be part of why; a growing number of people, new tools and a sharp change of climate are named as larger causes. In Tasmania the thylacine lived on into the 1930s.",
    src: "Australian Museum, “Dingo”; White and others 2018, Biology Letters 14(1), abstract; Prowse and others 2014, Ecology 95(3), abstract; Department of Natural Resources and Environment Tasmania, “Tasmanian Tiger”; Thylacine and Dingo, Wikipedia" },
  { year: 1000, id: "didj", title: "The didgeridoo",
    text: "In the far north a branch hollowed by termites is cut and cleaned and played. Its age is not agreed: the page read says at least 1,000 years in one place and less than 1,000 in another, from the dating of rock paintings. The game shows one at camps in Arnhem Land and Kakadu from now, and gives it no sound.",
    src: "Didgeridoo, Wikipedia" },
  { year: 300, id: "dugout", title: "Dugout canoes on the northern coasts",
    text: "People of the northern coasts began to use canoes cut from a single log, brought by fishers of sea cucumber from Makassar. Wikipedia says from around 1640. The book it cites, in the chapter read, has the fishery from at least the 1700s, and one historian put its start between 1650 and 1750. The game takes the 1700s. People hunted dugong and sea turtle from the canoes.",
    src: "Clark and May 2013, Macassan History and Heritage, ANU Press, chapter 1; Aboriginal dugout canoe and Australian Aboriginal artefacts, Wikipedia" }
];

// The entries passed in going from one year to a later one.
export const passed = (from, to) => CHRONICLE.filter((e) => e.year < from && e.year >= to);
