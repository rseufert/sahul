// The field book: everything the game has told you, kept with its source.
//
// Three kinds of page go in it. Notes looked at on foot. Landmarks the band
// has come to. And cards: one short piece of what is known, shown after a
// season when it fits what the band just did. Every page has an entry in
// SOURCES.md.

import { SITES, GENERAL } from "./sites.js";
import { PLACES, artNote, extraNote } from "./dreaming.js";
import { CHRONICLE } from "./time.js";

export const GROUPS = [
  ["time", "Deep time"],
  ["places", "Places"],
  ["gone", "Animals now gone"],
  ["living", "Animals living today"],
  ["camp", "The camp and its tools"],
  ["food", "Food"],
  ["country", "Country, sky and weather"],
  ["people", "People and time"],
  ["dreaming", "The Dreaming, as one listener wrote of it"]
];

// Where a note belongs, and a word on where to find it.
export const WHERE = {
  teller: ["camp", "By any fire."], people: ["camp", "By any fire."], ochre: ["camp", "By any fire."], hands: ["camp", "At a camp the band has lived in."],
  spears: ["camp", "By any fire."], boomerang: ["camp", "By the fire on the mainland, in the last 10,000 years."],
  axe: ["camp", "By the fire in the tropical north."], grindstone: ["camp", "By the fire in Arnhem Land and Kakadu, and in the dry inland in the last 30,000 years."],
  didj: ["camp", "By the fire in Arnhem Land and Kakadu, in the last 1,000 years."], dugout: ["camp", "On a sea shore of the north, in the last 300 years."],
  fishing: ["food", "On foot, at the edge of fresh water that holds fish."], leavings: ["camp", "At a camp the band has lived in for two seasons or more."],
  ktracks: ["food", "On foot where kangaroos live, some 30 paces from the fire."], etracks: ["food", "On foot where emus live, some 30 paces from the fire."], sky: ["country", "Look up on a clear night."],
  genyornis: ["gone", "Dry country of the mainland."], diprotodon: ["gone", "Plains and open woodland, away from the far north."],
  procoptodon: ["gone", "Dry country of the south-east."], thylacine: ["gone", "Anywhere in Sahul, now and then."],
  thylacoleo: ["gone", "The mainland, seldom."], zygomaturus: ["gone", "The shore of Lake Mungo."],
  wonambi: ["gone", "Cool, dry country of the south."], quinkana: ["gone", "Fresh water in the north-east."],
  megalania: ["gone", "Open country of the east, seldom."], paludirex: ["gone", "Fresh water in Queensland."],
  inlandtaipan: ["living", "The clay plains of the Channel Country."], coastaltaipan: ["living", "Wet country of the north and east coasts."],
  perentie: ["living", "The arid west and centre."], lacemonitor: ["living", "The eastern forests."],
  saltie: ["living", "Sea shores and main rivers of the north."], freshie: ["living", "Smaller fresh water of the north."],
  web: ["living", "Wooded country, near the camp."], shark: ["living", "A sea beach in the south."],
  grassfire: ["living", "The northern grass country, in the dry months."],
  dingo: ["living", "By the fire on the mainland, in the last 4,000 years."], othersmoke: ["people", "On foot, camped near another band."],
  burnt: ["country", "On foot, where the band has burnt the country."], cold: ["country", "On foot, away from the camp, before 10,000 years ago."],
  kangaroo: ["food", "Most of the mainland."], emu: ["food", "Most of the mainland."],
  nest: ["food", "The mainland, in winter."], mussels: ["food", "The shallows of fresh water in the east and south."]
};
const CROW = { raven: "The east, the south and the centre.", torresian: "The north.", little: "The dry west and centre." };

// The cards. `when` is given what just happened:
//   { turns, season, lat, lon, rain, foods (a Set), moved, born, died, good,
//     lean, dry, sea, mainland, camps (how many places lived in), people }
export const CARDS = [
  // First, so that it is told when the band parts and not after a season of other cards.
  { id: "split", group: "people", title: "When a band parts", when: (c) => !!(c.did && c.did.split),
    text: "How people first spread over this land is not recorded. A study of 2021 modelled it. Its groups parted when they neared what their country could carry, at between 30 and 70 parts in a hundred, a range it took from the anthropologist Joseph Birdsell. About a third left, from what is told of Aboriginal groups of the coast: that they tend to part into a larger and a smaller group, and that the smaller goes. In its runs people reached the whole of the land in 156 to 208 generations. A model is not a record, and the size of real groups is argued over. A study of Martu camps in the Western Desert, published in 2019, found that most people in a camp are not close kin, and that who lives in one changes often. So the game says only that some of the people go. It does not say that they are a family.",
    src: "Bradshaw and others 2021, Nature Communications 12: 2440; Bird and others 2019, Journal of Human Evolution 131: 96–108 (abstract); when a band parts, who goes and where are the game\u2019s own" },
  { id: "everywhen", group: "dreaming", title: "Everywhen", when: (c) => c.turns >= 4,
    text: "The anthropologist W. E. H. Stanner wrote, in an essay dated 1953, that the Dreaming cannot be fixed in time: it was, and is, “everywhen”. He called it many things in one: a kind of account of things that once happened, a kind of charter for things that still happen, and a principle of order over everything that matters. He warned against reading it as a golden age. People did not look back on it with longing, he wrote, yet it held a sacred authority for them. He took the name from Aboriginal people, many of whom called it the Dreaming when they spoke English. This is one outsider’s reading, made in the north in the 1930s to the 1950s. It is no record of what anyone held in the years of this game.",
    src: "Stanner 1979, White Man Got No Dreaming: Essays 1938–1973, ANU Press, “The Dreaming” (1953), pages 23–24" },
  { id: "followup", group: "dreaming", title: "Following up", when: (c) => !!(c.did && c.did.signs) || c.turns >= 10,
    text: "People told Stanner that they “follow up the Dreaming”. He heard in the words the picture of following a track. A person might give the Dreaming as the reason for a custom or a law of life. He found it hard to say what kind of rule that is: not quite a duty, he wrote, and not quite a choice, since people seemed to see no other way as possible. In this game you read the tracks of animals. The game draws no track of that other kind. This is one outsider’s reading, made in the north in the 1930s to the 1950s. It is no record of what anyone held in the years of this game.",
    src: "Stanner 1979, White Man Got No Dreaming: Essays 1938–1973, ANU Press, “The Dreaming” (1953), page 23, and “Religion, Totemism and Symbolism” (1962), page 140" },
  { id: "signs", group: "dreaming", title: "Not a landscape", when: (c) => !!(c.did && c.did.far) || c.turns >= 14,
    text: "Stanner wrote that anyone who has moved through the bush with Aboriginal companions comes to see that they move not in a landscape but in a country full of meanings: here something happened, there something is foretold. A hill, a rocky outcrop or a deep pool, he wrote, may be taken as a sign left by a marvel that happened there, and such places are approached with respect. On foot this game draws its rises, pans and water by rule. It says nothing of what any place meant to the people who walked it. This is one outsider’s reading, made in the north in the 1930s to the 1950s. It is no record of what anyone held in the years of this game.",
    src: "Stanner 1979, White Man Got No Dreaming: Essays 1938–1973, ANU Press, “Religion, Totemism and Symbolism” (1962), pages 131 and 134" },
  { id: "shown", group: "dreaming", title: "Shown, not only told", when: (c) => c.gen || c.turns >= 8,
    text: "Stanner gives the kind of thing he was told at such a place: my father showed me this place when I was a little boy, and his father showed him. The father’s charge was to look after the place and not let it go. Stanner called this tradition kept going by overlapping lifetimes, from the old to the young. In this game the young keep a country exactly only if they have walked it while the old still live. That rule is the game’s own, and it is far cruder than what he describes. This is one outsider’s reading, made in the north in the 1930s to the 1950s. It is no record of what anyone held in the years of this game.",
    src: "Stanner 1979, White Man Got No Dreaming: Essays 1938–1973, ANU Press, “Religion, Totemism and Symbolism” (1962), page 135; the rule is the game’s own" },
  { id: "homeland", group: "dreaming", title: "No English word", when: (c) => c.camps >= 4,
    text: "In lectures written for the ABC in 1968, Stanner said that no English words are good enough for the tie between an Aboriginal group and its homeland. He set “home” beside an Aboriginal word that may mean camp, hearth, country, everlasting home, totem place and life source at once. He wrote elsewhere that the tie is not of Aboriginal people with land in general. It is of these particular people with this particular tract. The band in this game belongs to no people and has a word for nothing. Where the game says whose Country a place is today, it follows the people themselves or a park that works with them.",
    src: "Stanner 1979, White Man Got No Dreaming: Essays 1938–1973, ANU Press, “After the Dreaming” (1968), page 230, and “Fictions, Nettles and Freedoms” (1972), page 306" },
  { id: "listener", group: "dreaming", title: "One listener", when: (c) => c.turns >= 12,
    text: "What Stanner wrote of Aboriginal religion rests mainly on one region and one people: the Murrinh-Patha of Port Keats, now Wadeye, in the Northern Territory, whom he spelt Murinbata. He said himself that he put his findings forward for one region only. He also found that the tradition he recorded was constantly adapted to a changing life. Two scholars who introduce the 2014 printing add cautions. L. R. Hiatt writes that the core of what Stanner saw comes from a short time in 1935, and that the men themselves call the rites work, whose purpose is to make men. Francesca Merlan writes that some would find the tone of the book more Stanner’s than recognisably Aboriginal. The game leaves out the rites and the stories he recorded. They are not the game’s to tell.",
    src: "Stanner 2014, On Aboriginal Religion, Sydney University Press (first printed in Oceania, 1959–63), pages 169 and 187, with the introductions by Francesca Merlan (page xxvi) and L. R. Hiatt (pages xxxi and xlix); Murrinh-Patha and Wadeye, Wikipedia" },
  { id: "forgetting", group: "dreaming", title: "A cult of forgetfulness", when: (c) => !!c.ended || c.turns >= 18,
    text: "In the same lectures of 1968 Stanner said that Australia’s histories had left Aboriginal people out, and that this was no absent-mindedness. He likened it to a window placed so as to shut a whole quarter of the country out of view, and called what followed “a cult of forgetfulness” practised on a national scale. He asked for a history that would bring Aboriginal people into the main story. This game is one small try at looking through the part of the window that was blocked. It was made from published sources, with no First Nations adviser.",
    src: "Stanner 1979, White Man Got No Dreaming: Essays 1938–1973, ANU Press, “After the Dreaming” (1968), page 214" },
  // Told when the thing has happened: these come before the rest.
  { id: "burning", group: "country", title: "Burning country", when: (c) => !!(c.did && c.did.burnt),
    text: "Peoples have their own words for burning country. The Dja Dja Wurrung people call theirs Djandak Wi, which their corporation gives as Country Fire. Wikipedia says cultural burning was slowly brought to an end after colonists came from 1788, that an early result was the Black Thursday bushfires of February 1851, and that some Aboriginal groups have since brought it back. In the game a burn blackens the ground, and for a year new growth brings more game to that camp. That rule is the game\u2019s own.",
    src: "DJAARA (Dja Dja Wurrung Clans Aboriginal Corporation), “Dja Dja Wurrung re-establish Cultural burning to care for Country”, 2023; Fire-stick farming, Wikipedia" },
  { id: "generations", group: "time", title: "A generation at a time", when: (c) => !!c.gen,
    text: "The game runs from 48,000 years ago to about 250 years ago. At twenty-five years to a generation, which is the game\u2019s own round figure, that is some 1,900 generations. When the band is left for a generation the old die, children are born, and the country around the camp decides how many it can be. What no one living has walked goes into song. Every number in that is the game\u2019s own.",
    src: "The game\u2019s own reckoning; SOURCES.md says what each part leans on" },
  { id: "seacame", group: "time", title: "Land lost to the sea", when: (c) => !!(c.did && c.did.sea),
    text: "The sea has come over a place where the band lived. From about 16,500 to 8,200 years ago the sea rose about 12 metres in every thousand years. Wikipedia says the flooding and the loss of land, as coastlines drew back, might have led people to put more weight on the bounds of their country. The band\u2019s hand stays on the map where the camp was.",
    src: "Lambeck and others 2014, PNAS 111, abstract; Prehistory of Australia, Wikipedia" },
  { id: "waterfailed", group: "time", title: "When the water failed", when: (c) => !!(c.did && c.did.failed),
    text: "Towards the coldest years the inland dried. Wikipedia says the interior saw widespread aridity, with dunes on the move and lake levels falling. In the game, a band left where the water fails walks to the nearest water that lasts, and a third of its people do not live to see it. That rule is the game\u2019s own: nothing read for the game says where people went, or at what cost.",
    src: "Last Glacial Maximum, Wikipedia" },
  { id: "others", group: "people", title: "Other bands", when: (c) => !!(c.did && c.did.met),
    text: "The land is not empty. The game puts other bands at lasting water, here and there, and gives them no names. No one knows who camped where in these years, and the nations of today cannot be read back 48,000 years. A band in the game keeps to its water all year, which no real band did. What is known of bands comes from later times: as a rule they are of 30 to 50 people at most, families move between them, and they split and regroup with the seasons.",
    src: "Band society, Wikipedia; the placing of the bands is the game\u2019s own" },
  { id: "enough", group: "people", title: "When there is enough", when: (c) => !!(c.did && c.did.kin),
    text: "In the Western Desert in recent times, people lived most of the year in small groups and came together in larger ones only when the country allowed it. After heavy rain they could meet visitors and neighbouring groups, and stay together longer while food was plentiful. Groups intermarried, which made the ties between them stronger. In the east, the bunya pines of the Bunya Mountains bore heavily about every three years, and those harvests drew great gatherings, where marriages were arranged and disputes settled. Wikipedia calls them the largest in Australia. The last known was in 1902. A chapter of 2014 on Aboriginal history says family groups came together at certain times for social, ceremonial and trade purposes, and gives an estimate of up to 500 people at one gathering. These are records of the last two centuries. The game takes it that bands of this time also met when there was enough, and it makes a tie of kin that way.",
    src: "Dousset, Australian Aboriginal Kinship, part one; Queensland Museum, \u201cGiant pine nut\u201d, 2019; Office of the Registrar of Indigenous Corporations, \u201cBunya governance\u201d, 2022; Bunya Mountains, Wikipedia; Dudgeon and others 2014, Working Together, chapter 1; the rule is the game\u2019s own" },
  { id: "takenin", group: "people", title: "Taken in", when: (c) => !!(c.did && c.did.guest),
    text: "In the Western Desert, an anthropologist writes, people in drought rely on their ties with other groups and families to keep access to country where some rain has fallen. Families and groups across that desert hold rights of mutual access and reciprocity, and marriage plays a part in who may use which places. That is a record of recent times, from one part of the land. In the game, kin take the band in once and are then owed a gift before they will again. The counting is the game\u2019s own.",
    src: "Dousset, Australian Aboriginal Kinship, part one; the rule is the game\u2019s own" },
  { id: "shellfar", group: "people", title: "Shell far from the sea", when: (c) => !!(c.did && c.did.shell),
    text: "Shell has been carried far from the sea in this land for a very long time. Beads of tusk shell about 30,000 years old were found at Riwi in the Kimberley, which was then 500 kilometres from the coast. From Mandu Mandu Creek in the west comes a whole necklace, 22 pierced cone shells about 32,000 years old. Two archaeologists write that beads found so far inland were either traded or exchanged down the line, from one group to the next. Shell beads were made here from about 35,000 years ago. That is some 13,000 years after the game begins, so at first the game has shell passing between bands ahead of the oldest finds.",
    src: "Western Australian Museum, \u201cGuwan\u201d; Balme and O\u2019Connor 2017, abstract; Flood 1996, \u201cCulture in Early Aboriginal Australia\u201d" },
  { id: "ochrefar", group: "people", title: "Ochre from far off", when: (c) => !!(c.did && c.did.ochre),
    text: "About 8,000 years after the game begins, ochre was used at a burial beside Lake Mungo. A ranger of the park says ochre cannot be had in that country, so it came from somewhere else. Wikipedia says several hundred kilometres away, and no page read confirms the distance. Whether it was fetched or passed from hand to hand is not known. In later times red ochre and other goods moved along routes that joined group to group, and changed hands between one person and another or at meeting places by waterholes and rivers. The game has ochre pass from band to band.",
    src: "Bowler and others 2003, Nature 421, abstract; Lake Mungo remains, Wikipedia; Queensland Museum, \u201cAustralia had ancient trade routes too\u201d" },
  { id: "crossing", group: "people", title: "Across the sea", when: (c) => c.turns >= 1,
    text: "To reach this land at all, people had to cross the sea. The islands between Asia and Sahul stand in deep-water straits that never dried. It is believed people came by land through New Guinea, or island to island by way of Timor to the north-west. With the sea at its lowest, the strait they faced on that second way was about 90 kilometres wide. What they crossed in is not known, and a book of 1938 said the same. An archaeologist writing in 1996 suggested rafts of bamboo, and told of a trial. A bamboo raft with two woven mats for a sail, built in Indonesia, was easy to steer and made four or five knots. A computer was then set to send rafts without sails adrift from Timor in the monsoon that blows toward Australia. Almost every one reached this coast, most within seven to ten days. Her paper has the water between Asia and Sahul never less than 70 kilometres wide.",
    src: "History of Indigenous Australians and Wallacea, Wikipedia; Elkin 1938, The Australian Aborigines, chapter 1; Flood 1996, \u201cCulture in Early Aboriginal Australia\u201d" },
  { id: "skyclock", group: "country", title: "The sky as a compass and a clock", when: (c) => !!(c.did && c.did.sky),
    text: "Seen from the south of the world, the stars turn about one point in the southern sky. It stands as many degrees above the horizon as the place is south of the equator, and due south lies under it. The Southern Cross circles that point once a day and, at the same hour of night, once a year, so where it stands at nightfall tells the season. The game works this out for each year and each camp: over 26,000 years the Earth\u2019s axis turns once, and the season in which the Cross stands high at nightfall moves with it. Once the night sky has been looked at on foot, the game draws a faint ring at the turning point and says which way you face. This is geometry. How the people of the game\u2019s years read the sky is not known, and the game does not guess. Of later times it is recorded that Kamilaroi and Euahlayi people read the Emu in the Milky Way through the year to know when to gather emu eggs.",
    src: "NASA 2020, \u201cMilankovitch (Orbital) Cycles and Their Role in Earth\u2019s Climate\u201d; Axial precession, Wikipedia; Star Stories of the Dreaming, Macquarie University 2014, from stories shared by their Kamilaroi and Euahlayi owners" },
  { id: "winds", group: "people", title: "Which way, and on what wind", when: (c) => c.turns >= 9,
    text: "Which way people came is still argued. A way through the southern islands, by Flores and Timor to the wide north-west shelf, has usually been preferred, because its crossings are shorter and its islands larger. Another runs by Buru and Ceram to the shelf near the Aru Islands. Two researchers favour a northern way, from Borneo to Sulawesi and through northern Maluku into Papua. A handbook chapter of 2014 says the evidence does not decide between them. It also says the wind mattered more than the craft. In the wet season the wind over the sea blows south-east from Timor toward Australia, and a raft adrift off Timor could have been blown onto this coast. By one study that held from about 90,000 to 58,000 years ago and weakened after. Large bamboo rafts like those of South-east Asian rivers, the chapter says, would probably have been enough in good weather.",
    src: "O’Connor and Hiscock 2014, “The Peopling of Sahul and Near Oceania”, The Oxford Handbook of Prehistoric Oceania" },
  { id: "regions", group: "people", title: "Not one way of living", when: (c) => c.camps >= 5,
    text: "From early on, people in different parts of Sahul did things differently, and it shows in what lasts. Axes: ground edges and handles in the north, flaked and waisted in New Guinea, none in the south. Bone points: almost only in the south, and commonest in the Tasmanian uplands, made from the leg bones of wallabies. One reading makes them awls for piercing skins into clothing, and the wallaby teeth at Warreen Cave show it was used in autumn and early spring, the coldest part of the year. Beads of pierced shell or bone, 50,000 to 40,000 years ago: only in the north-west. In the south-east there are well-kept bones and no beads. Ochre ground on palettes is typical of the north, yet ochre was used in the south-east too. The archaeologists who set this out read it as different ways of doing the same things, not as some people having symbols and others none.",
    src: "O’Connor and Hiscock 2014, “The Peopling of Sahul and Near Oceania”, The Oxford Handbook of Prehistoric Oceania" },
  { id: "walkers", group: "people", title: "Along the rivers and the coasts", when: (c) => c.camps >= 8,
    text: "Nobody knows how quickly people spread across Sahul, or by what ways. A study of 2024 set walkers loose on a model of the old land, taking many short steps and now and then a long one, as foragers searching new country are thought to do. They spread as a wave along rivers and coasts: down both sides of Lake Carpentaria from the north, or south and east along the rivers of the west. No one highway came out of it. Set against the dated sites, that gave speeds from a quarter of a kilometre a year to about ten, a span that takes in the study of 2021 and its 0.71 to 0.92. The study starts its walkers 75,000 years ago, earlier than any dated site, and says its speeds are the slowest the distances allow. It also gathers how often people moved camp in recent times: the Anbarra of Arnhem Land a few times a year, about 3 kilometres each time, and some foragers of the western desert, whom it calls Ngadadjara, more than 30 times a year, up to 40 kilometres. The game\u2019s band moves at most four times a year, and that is the game\u2019s own.",
    src: "Salles and others 2024, Nature Communications 15: 3430" },
  { id: "water", group: "people", title: "By water", when: (c) => !!(c.did && c.did.raft),
    text: "The band has gone by water. That the first people had craft of some kind is certain: to reach this land they crossed straits that one paper puts at never less than 70 kilometres wide. What the craft were is not known. One archaeologist has suggested rafts of bamboo. In this game a band can follow a shore, or cross water of up to about 37 kilometres from one land to the next, and it goes faster along a shore than on foot. The limit and the speed are the game\u2019s own. Nothing the game has read tells of journeys along the coast in these years. The shore of those years is under the sea now, and whatever was left on it is there too.",
    src: "Flood 1996, \u201cCulture in Early Aboriginal Australia\u201d; Elkin 1938, The Australian Aborigines, chapter 1; the limit and speeds are the game\u2019s own" },
  { id: "life", group: "people", title: "One life", when: (c) => c.turns >= 3 && c.age >= 0,
    text: "The game follows one person of the band from childhood to old age, and then a child after them. They have no name, no words and no thoughts here, because nothing of that kind is known of anyone who lived in these years. What the game keeps is an age, the country the band walked while they lived, and what the band did. A person keeps country from about their tenth year, the same rule the game uses for everyone. The one who is followed is never taken by thirst or by a lean season, and always lives to be old. That mercy, the ages and every number in it are the game\u2019s own. The oldest people known from this land by their own bones, at Lake Mungo, lived about 42,000 years ago. The game mentions their burials and does not show them.",
    src: "Bowler and others 2003, Nature 421, abstract; the device is the game\u2019s own" },
  { id: "carry", group: "people", title: "What the old carry", when: (c) => c.turns >= 2,
    text: "In this game a person carries the country they have walked since they were ten. While one of them lives, the band knows that country exactly. When the last of them dies it is kept in song. The band still knows that there is water somewhere in it, and in which seasons, but not where, until it walks that country again. The rule is the game\u2019s own. It leans on what is told of songlines: they are often passed down in families, and a person who knows the song can find the way across the land by its words, which tell where the landmarks and waterholes are. Two researchers argue that accounts of the sea coming in have been kept for more than 7,000 years. No song survives from the time of the game. The game makes up no song and gives none any words. It says \u201cthe eldest\u201d and not \u201cElder\u201d. An Elder is a person recognised as a custodian of knowledge and lore, and may be of any age.",
    src: "Norris 2016, \u201cDawes Review 5: Australian Aboriginal Astronomy and Navigation\u201d; Deadly Story, \u201cDo we reference Elders, older family members as Aunty, Uncle?\u201d; Songline and Australian Aboriginal elder, Wikipedia; Nunn and Reid 2016; the rule is the game\u2019s own" },
  { id: "willandra", group: "country", title: "The chain of lakes", when: (c) => c.turns >= 1 && Math.hypot(c.lon - 143.1, c.lat + 33.7) < 1.6,
    text: "The lake the game begins on is one of a chain: Mulurulu, Garnpung, Leaghur, Mungo, Arumpo and the Chibnalwood lakes. Wikipedia has them full of deep, fairly fresh water from about 50,000 to 19,000 years ago, fed by Willandra Creek, an old arm of the Lachlan River. A study of 2015 found it less steady: full about 50,000 years ago, rising, falling and drying between 43,000 and 31,000, and one last high filling of Lake Mungo about 24,000. The game keeps its lake full until 19,000. The creek stopped running about 14,000 years ago and the lakes have been dry since.",
    src: "Fitzsimmons and others 2015, PLOS ONE 10(6); Willandra Lakes Region, Wikipedia" },
  { id: "fish", group: "food", title: "Fish", when: (c) => c.foods.has("fish"),
    text: "The ear-bones of fish lie in old fireplaces at Lake Mungo. Those that have been dated are about 19,000 years old. One reading is that fish came into the lake with floods and were trapped as it shrank, sluggish for want of air and easy to take, and that people came for them then. How they caught them is not known.",
    src: "Long and others 2014, Quaternary Science Reviews 88, abstract; Lake Mungo, Wikipedia" },
  { id: "nothrower", group: "camp", title: "What the band does not carry", when: (c) => c.turns >= 2 && c.year > 10000,
    text: "Some things known across this land in later times are not with the band at first, because their record is too young. The oldest boomerang found is about 10,000 years old. The spear-thrower came into use about 5,000 or 6,000 years ago. The oldest dingo bones are about 3,300. So the band begins with spears thrown by hand. In deep time each comes to the camp in its own year, and no earlier. A dingo is at the camp only in the game\u2019s last 4,000 years, and the game gives it no part in the hunt.",
    src: "Woomera (spear-thrower), Spear-thrower, Boomerang and Dingo, Wikipedia" },
  { id: "eggs", group: "food", title: "Emu eggs", when: (c) => c.foods.has("eggs"),
    text: "Emus breed from April to June. The male then sits on the eggs for about eight weeks, hardly eating or drinking, and loses a good deal of his weight. That makes eggs a winter food. Emu eggs were among what people left in the Warratyi shelter in the Flinders Ranges, which was first used about 49,000 years ago.",
    src: "Hamm and others 2016, Nature 539, abstract; Emu and Warratyi, Wikipedia" },
  { id: "emusky", group: "country", title: "The Emu in the sky", when: (c) => c.mainland && c.turns >= 3 && (c.season === 1 || c.season === 2),
    text: "Kamilaroi and Euahlayi people, of what is now northern New South Wales, read a season in the sky. An Emu lies in the dark lanes of the Milky Way. When it first shows in the evening, in April and May, it seems to run. That is when emus are breeding, and the time to begin gathering their eggs. In June and July it sits as the male bird sits on the nest, and eggs are still gathered. By August it can look like eggs: a sign that they are hatching and should be left. The owners of this knowledge shared it in a guide for schools. Nothing says how old it is, and the game does not claim it for the time the game begins.",
    src: "Star Stories of the Dreaming, Macquarie University 2014, with stories by Robert Fuller made available by their Kamilaroi and Euahlayi owners" },
  { id: "mussels", group: "food", title: "Mussels", when: (c) => c.foods.has("mussels"),
    text: "The floodplain mussel lives in still fresh water across the east and south, and can live more than twenty years. It is food, though the flesh is tough. Freshwater mussels are among what people at Lake Mungo are thought to have eaten, and they made tools of the shells: three shell tools there are 30,000 to 40,000 years old, and a fourth may be older.",
    src: "Floodplain mussel and Lake Mungo, Wikipedia" },
  { id: "yabbies", group: "food", title: "Yabbies", when: (c) => c.foods.has("yabbies"),
    text: "The word yabby comes from yabidj, the name for freshwater crayfish in the Wemba Wemba and Woiwurrung-Taungurung languages. A yabby is 10 to 20 centimetres long and lives in the inland water of the south-east. It is active in the warm months and goes half asleep when the water falls below 16 degrees, which is why the game has none in winter.",
    src: "Common yabby, Wikipedia" },
  { id: "game", group: "food", title: "Kangaroo", when: (c) => c.foods.has("game") && c.mainland,
    text: "At Warratyi, first used about 49,000 years ago, most of the bone people left is of middle-sized kangaroos and wallabies, most likely the yellow-footed rock-wallaby. In Warreen Cave in Tasmania, used from 35,000 years ago, it is mostly Bennett\u2019s wallaby. The red kangaroo of the inland eats green grass above all, so it gathers where rain has fallen. The game puts more game in a place in its wet season for that reason.",
    src: "Hamm and others 2016, Nature 539: 280–283; Hamm 2017, PhD thesis, La Trobe University; Warreen Cave and Red kangaroo, Wikipedia" },
  { id: "band", group: "people", title: "A band", when: (c) => c.born > 0 || c.turns >= 5,
    text: "A band is a small group of kin, and the largest are usually put at no more than 30 to 50 people. Families can leave to join other bands, and a band may split up for part of the year and come together again. Power in a band is mostly shared. The best hunters are known for it, but that does not put them in charge. Wikipedia names the Pitjantjatjara and the Aboriginal Tasmanians among its examples.",
    src: "Band society, Wikipedia" },
  { id: "roots", group: "food", title: "Murnong", when: (c) => c.foods.has("roots"),
    text: "Murnong, the yam daisy, grows across the south. Its sweet root is replaced each year. In the south-east, women dug it with a digging stick, carried it in a dillybag, and roasted it in an earth oven, and leaving part of the root in the ground made more plants grow. This is recorded from recent centuries, and nothing the game has read dates it to the time the game begins. Cattle, sheep and goats brought it close to dying out.",
    src: "Microseris walteri, Wikipedia" },
  { id: "shore", group: "food", title: "The lost shore", when: (c) => c.foods.has("shore"),
    text: "Whatever people ate along the coast while the sea was low, the proof of it is under the sea. When the game begins the shore lies about 65 metres below today’s, and the heaps of shell that mark old coastal camps elsewhere cannot have lasted here. The page the game read on shell middens gives no date for any in Australia. So the food of the sea shore in the game is a guess.",
    src: "Midden, Wikipedia; see the land, in SOURCES.md" },
  { id: "hook", group: "food", title: "Hook and line", when: (c) => c.sea && c.turns >= 5,
    text: "The oldest fish hooks known are of sea-snail shell, from a cave on Okinawa, in a layer between about 23,000 and 20,000 years old. One from Jerimalai on Timor is put between 23,000 and 16,000. Timor is on a likely way to this land, and at Jerimalai people were fishing in the deep sea 42,000 years ago. The page the game read on hooks says nothing of this land\u2019s hooks or their age. So the band in the game has no hook, and takes fish with a spear.",
    src: "O’Connor, Ono and Clarkson 2011, Science 334, abstract; O’Connor and others 2017, Antiquity 91; Fujita and others 2016, PNAS 113, abstract; Fish hook and Jerimalai, Wikipedia" },
  { id: "eels", group: "food", title: "Eels, and channels of stone", when: (c) => c.year <= 6600 && Math.abs(c.lat + 38.06) < 1.5 && Math.abs(c.lon - 141.93) < 2,
    text: "In this country Gunditjmara people led the water of a creek into low ground to trap short-finned eels. They took the eels in woven traps and smoked them in hollows of the manna gum. One trap at Lake Condah has been carbon dated to 6,600 years old. The researcher who dated it thinks, from the old levels of the lake, that some traps could have worked 8,000 years ago. The game does not draw them.",
    src: "Australian National Maritime Museum, “An Australian Stonehenge?”; ANSTO 2019; Budj Bim heritage areas, Wikipedia" },
  { id: "oven", group: "camp", title: "The earth oven", when: (c) => c.turns >= 4 && c.foods.has("game"),
    text: "Much food in this land was cooked under the ground. A pit was dug to fit the food. Stones, lumps of clay or pieces of termite mound were heated in it with a strong fire. The fire was taken off, grass or leaves were laid on the hot stones, and the food went in whole or wrapped in bark, with more hot stones on top, and was covered with earth and left. Water and herbs were added for steam and for taste. That is how it was set down by the Murray River in the 1840s and on Cape York from about 1900, and people cook this way today. How old it is, is less sure. Pits of ash, charcoal and plant remains lie in the lowest layers at Madjedbebe, which their diggers do not call ovens, and four pits at Riwi in the Kimberley, younger than 34,000 years, have been read as ovens. A paper of 2022 thinks the practice may have come with the first people. The band\u2019s fire in the game is an open one.",
    src: "Morrison, Roberts, McNaughton, Westell, Jones, Napranum Aboriginal Shire Council and River Murray and Mallee Aboriginal Corporation 2022, Australian Archaeology 88(3): 245\u2013267" },
  { id: "staple", group: "food", title: "Roots, not seed", when: (c) => c.foods.has("roots") && c.camps >= 2,
    text: "In the country now called Victoria, roots and not seeds were the food people leaned on, as other peoples lean on bread. So a review of 1993 reports, from the accounts of the first Europeans there and from a study of the plants. There were many kinds: murnong, lilies, orchids, bracken, and the cumbungi of the swamps. Unlike fruit or seed they could be dug in every season, and when game ran short it was roots that fed people. They are low in fat and very high in fibre. The same review lists ducks, swans, malleefowl and fish as not eaten in their breeding seasons. All of this is from the last two centuries, and none of it is dated to the game\u2019s years. The game\u2019s roots are in the ground all year, and it has no rule about breeding seasons.",
    src: "Hodgson and Wahlqvist 1993, \u201cNutrition and health of Victorian Aborigines (Kooris)\u201d, Asia Pacific Journal of Clinical Nutrition 2: 43\u201357, reporting Gott" },
  { id: "carried", group: "people", title: "Eaten on the way, and carried back", when: (c) => c.turns >= 7 && c.people >= 12,
    text: "Kerin O\u2019Dea, who wrote on what Aboriginal people ate when living from their own country, was asked at a meeting in 1991 how much was eaten where it was found. Food that took long work went back to camp and was shared there: seed to be winnowed and ground, cycad nuts, big animals to be cooked. Fish, small animals and shellfish were often cooked on a small fire and eaten on the spot, even the liver of a kangaroo. But some food was always carried back to share. She also said that most animals have a time of year when they are fat, and that the moves a group made within its country followed the fatness of its game closely. In the game the band\u2019s food is counted for the whole camp, and no animal is fatter in one season than another.",
    src: "O\u2019Dea 1991, the discussion printed after \u201cTraditional diet and food preferences of Australian Aboriginal hunter-gatherers\u201d, pages 240\u2013241" },
  { id: "madesafe", group: "food", title: "Made safe to eat", when: (c) => c.mainland && c.lon < 120 && c.lat < -28 && c.turns >= 2,
    text: "Some of the best food in this land is poison until it is worked. In the south-west, a teaching resource called Sharing Noongar Knowledge tells of the by-yu, the nut of the zamia palm. It was soaked in water for at least a week, then ground to flour and cooked as a kind of flat cake on a hot rock. It tells also of the quandong, eaten fresh or dried, with a kernel that was roasted or ground; of bush potatoes dug from a metre and a half down, with the small ones put back for another year; and of women walking drying swamps, feeling with their toes for the breathing holes of turtles. In one part of the north, more than half the plant foods have been reckoned to need cooking or other work first. None of this is dated to the game\u2019s years, and the band in the game eats no zamia.",
    src: "Northern Agricultural Catchments Council, \u201cSharing Noongar Knowledge\u201d, part 4, \u201cBush Food\u201d, an education resource; O\u2019Dea 1991, the discussion printed after \u201cTraditional diet and food preferences of Australian Aboriginal hunter-gatherers\u201d, pages 240\u2013241" },
  { id: "grinding", group: "food", title: "Seed and stone", when: (c) => c.foods.has("seed") || (c.mainland && c.rain < 450 && c.lat < -20 && (c.season === 0 || c.season === 1)),
    text: "In summer and autumn the native millet of the inland sets seed. In later times it was a staple, gathered and ground to flour. How early seed was ground is not settled. At Madjedbebe in Arnhem Land two stones from a layer 68,700 to 50,400 years old carry wear and traces of the kind seed leaves, though no starch was found on them, by a study of 2022. In the dry inland the oldest grinding stones known are about 30,000 years old, at Cuddie Springs, and most of those studied at Lake Mungo are 25,000 to 14,000. A study of 2015 read 14 of 17 there as likely used on seed. Another archaeologist answered that the ten of that age are pieces of only three stones, and that this was probably no economy built on seed. The first authors thought it too soon to say how much was ground. So in the game a band of the dry inland can grind seed from 25,000 years ago, if it stays at its camp for the season, to get through one that would be lean, and never as its staple. That is the game’s own.",
    src: "Hayes and others 2022, Scientific Reports 12: 11747; Fullagar and others 2015, Smith 2015, and Fullagar and others’ reply, Archaeology in Oceania 50, abstracts; Australian Museum, “Grindstones”; Panicum decompositum, Australian Aboriginal artefacts and Lake Mungo, Wikipedia" },
  { id: "tracks", group: "people", title: "The dotted lines", when: (c) => c.camps >= 3,
    text: "The dotted lines on the map are the band\u2019s own record of its walks from camp to camp. They are not songlines. A songline, or dreaming track, is the path of an Ancestral creator-being across the land or the sky. It is held in song cycles, stories, dance and art, and a single one can cross the lands of several language groups. The game draws none.",
    src: "Norris 2016, \u201cDawes Review 5: Australian Aboriginal Astronomy and Navigation\u201d; Songline, Wikipedia" },
  { id: "seasons", group: "country", title: "Four seasons are the game’s", when: (c) => c.turns >= 4 && c.season === 0,
    text: "The game counts four seasons to keep its rules plain. People who know this land count otherwise. The Traditional Owners of Kakadu recognise six: Kudjewk, the monsoon; Bangkerreng, the \u201cknock \u2019em down\u201d storms; Yekke, cooler but still humid; Wurrkeng, the cold weather; Kurrung, hot and dry; and Kunumeleng, the storms before the monsoon. The Yolngu of Arnhem Land and the Noongar of the south-west also count six.",
    src: "Parks Australia, Kakadu National Park, “Seasons”; Indigenous Australian seasons, Wikipedia" },
  { id: "cold", group: "country", title: "The cold", when: (c) => c.season === 2 && c.lat < -25,
    text: "The air is colder than it will be in your time. Emu eggshell from the dry inland shows it was at least 9 degrees cooler there, on average, between 45,000 and 16,000 years ago. The cold is still deepening, and will be at its worst about 21,000 years ago.",
    src: "Miller, Magee and Jull 1997, Nature 385: 241; Last Glacial Maximum, Wikipedia" },
  { id: "shelter", group: "country", title: "Out of the wind", when: (c) => !!c.cold,
    text: "People had reached Tasmania by about 35,000 years ago, and were living there at the height of the cold. The camps known from the coldest years are mostly in the highest and most southerly places, and the colder it became, the more of them were used. The author of a study of 2007 takes it that people sought out the rock shelters of the highlands to be out of the wind. So in the game a winter camp at a rock shelter or among hills does better in the bitter cold than one in the open. How much better, and that it holds across the rest of the land, is the game’s own.",
    src: "Gilligan 2007, Antiquity 81: 555–568, abstract" },
  { id: "dryheart", group: "country", title: "The dry heart", when: (c) => !c.good && c.lon > 130 && c.lon < 142 && c.lat < -22 && c.lat > -33,
    text: "The lowest ground in the land lies out here: the bed of Kati Thanda, as the lake also called Lake Eyre is named in the Arabana language, about 15 metres below the sea. It is mostly in the traditional lands of the Arabana people, with the Dieri to its east and the Kuyani at its southern end. In your time it is most often empty, and filled right up only three times between 1860 and 2025. The inland is beginning to dry when the game begins. The game\u2019s map shows no water near it at all, so no ring marks it.",
    src: "Department for Environment and Water, South Australia, \u201cKati Thanda-Lake Eyre National Park\u201d; Kati Thanda\u2013Lake Eyre, Wikipedia; Cohen and others 2011" },
  { id: "smallwaters", group: "people", title: "Water that is not a river", when: (c) => c.rain < 320 && c.turns >= 3,
    text: "Away from the rivers and lakes, water in this land is small and scattered: rock holes, soaks, wells and springs. Bradley Moggridge, a water scientist of the Kamilaroi nation, sets out what is recorded of them. A soak is a place where water under the ground comes near the surface, in a dry river bed, in sand hills or beside a salt lake, and a well is a soak dug out. Wells recorded in the last two centuries averaged a metre and a half deep and went down as far as seven, often wider at the bottom than the mouth, and were filled with sticks and sand or capped, to keep off the sun and the animals. Rock holes were deepened with harder stone, or by lighting a fire on the rock and dousing it, and covered with branches or slabs. One rock well that was measured held about 110 litres. None of this has been dated to the game\u2019s years. The game puts small waters that last in rocky country and in creek beds, and shows no one digging.",
    src: "Moggridge 2020, \u201cAboriginal People and Groundwater\u201d, Proceedings of The Royal Society of Queensland 126; Bandler 2007, \u201cWater Retention in Prehistory on a Dry Continent \u2013 Australia\u201d, Schriften der DWhG 11; \u201cHow did Aboriginal peoples manage their water resources\u201d, a fact sheet, reporting Bayly 1999, Journal of the Royal Society of Western Australia 82" },
  { id: "findwater", group: "people", title: "Finding water", when: (c) => c.rain < 500 && c.turns >= 5,
    text: "How people found water in dry country is told in accounts of recent times, not dug from the ground. Adults learned the waters of their country in order, as a chain, and taught them to their children while walking from one to the next. Birds were a sign: the zebra finch and two kinds of pardalote are named as good guides to water in the desert, and some animals on the move lead to it. Trees were scarred and rock was marked to point the way to water that was hard to find, and to show whose it was. Water was also taken from the roots of mallee trees, dug up and cut, from dew caught overnight in leaves shaped into cups, and from claypans after rain. The game\u2019s band knows the water it has seen and the water its old people walked. How it reads the signs is not shown.",
    src: "\u201cHow did Aboriginal peoples manage their water resources\u201d, a fact sheet, reporting Bayly 1999, Journal of the Royal Society of Western Australia 82" },
  { id: "daywalk", group: "people", title: "A day\u2019s walk from water", when: (c) => c.turns >= 6 && c.camps >= 2,
    text: "A study of 2016 mapped the water that lasts in Australia today, down to springs, rock holes and wells, and set the oldest camps against it. Leaving aside four beside lakes now dry, 46 of 55 places people used more than 30,000 years ago are within 20 kilometres of lasting water, about a day\u2019s walk, and all are within 40. Later camps lie farther out, which the authors read as people learning, in time, to travel farther from water. About a ninth of the mainland, mostly in the centre and west, is more than 50 kilometres from any. Before this study was read, almost half the game\u2019s mainland was that far from lasting water. The game now scatters small waters by a rule until its own count matches: 11.2 parts in a hundred beyond 50 kilometres, as the land is today. The study measures along the easiest ground and the game in a straight line. Where each one lies is the game\u2019s own.",
    src: "Bird, O\u2019Grady and Ulm 2016, Proceedings of the National Academy of Sciences, doi:10.1073/pnas.1608470113" },
  { id: "moundsprings", group: "people", title: "Mound springs", when: (c) => c.rain < 400 && c.lon > 135 && c.lon < 148 && c.lat < -20 && c.lat > -31,
    text: "In parts of the dry inland, water from deep under the ground rises through cracks in the rock and leaves a mound of the minerals it carries. These mound springs are fed by the Great Artesian Basin. Bradley Moggridge, a water scientist of the Kamilaroi nation, calls them oases in the desert that have given people water for thousands of years. He writes that every spring is known to matter to Aboriginal people, and that many stories of ancestral beings are tied to the springs and to where they lie along routes of travel. The game tells none of those stories. Its land does not show the springs one by one: they are among its small waters.",
    src: "Moggridge 2020, \u201cAboriginal People and Groundwater\u201d, Proceedings of The Royal Society of Queensland 126" },
  { id: "noone", group: "people", title: "No one yet", when: (c) => c.lat < -40.6,
    text: "By the dates so far, nobody has lived here yet. People are thought to have first crossed the plain to Tasmania about 40,000 years ago, and the oldest place they are known to have lived on the island, Warreen Cave, is 35,000 years old. A handbook chapter of 2014 puts the first people at Warreen at about 40,000 years ago, when the falling sea first joined the island to the mainland. The game lets your band come sooner than either.",
    src: "Bass Strait and Warreen Cave, Wikipedia; O’Connor and Hiscock 2014, “The Peopling of Sahul and Near Oceania”, The Oxford Handbook of Prehistoric Oceania" },
  { id: "spread", group: "people", title: "Under a kilometre a year", when: (c) => c.turns >= 7 && c.moved,
    text: "A study of 2021 modelled people spreading across this land at 0.71 to 0.92 kilometres a year, and settling all of Sahul within about 4,400 to 5,600 years. Your band can walk further than that in a single season. The figure is for a whole people filling a continent, generation by generation, and not for one band on the move.",
    src: "Bradshaw and others 2021, Nature Communications 12; History of Indigenous Australians, Wikipedia" },
  { id: "bigones", group: "gone", title: "People and the big animals", when: (c) => c.turns >= 6 && c.mainland,
    text: "Why the big animals died out is not settled. One study had them all gone from the mainland in the same short time about 46,000 years ago, and that was disputed. Another found that 50 of the 88 kinds have no dates at all from after the ice age before the last, and that only 8 to 14 are firmly known to have lived alongside people. Bones of Diprotodon lie in the Warratyi shelter, and the page read says it was probably killed and cooked. In the game a spear will not bring down an animal that size.",
    src: "Roberts and others 2001, Science 292, abstract; Wroe and others 2013, PNAS 110(22); Warratyi, Wikipedia" },
  { id: "eggshell", group: "gone", title: "Whose eggs?", when: (c) => c.turns >= 9 && c.mainland && c.rain < 500,
    text: "Burnt eggshell from more than 200 places has been read as the eggs of Genyornis, cooked on people\u2019s fires, and as a sign that people had a hand in that bird\u2019s end. A study of 2016 gave the eggs to a much smaller extinct bird instead, a large megapode such as Progura. In 2022 proteins kept in the shell answered it: the eggs are not a megapode\u2019s, and belong with Genyornis.",
    src: "Miller and others 2016, Nature Communications 7:10496; Demarchi and others 2022, PNAS 119(43), which also reports Grellet-Tinner and others 2016" },
  { id: "axe", group: "camp", title: "The axe", when: (c) => c.turns >= 8,
    text: "Wikipedia calls the Warratyi shelter, first used about 49,000 years ago, the earliest evidence in Australia of stone-axe technology, though it gives no date for the axe itself. The study behind it, read in full, says nothing of axes: it speaks of tools set in handles, 38,000 to 35,000 years old. At Nauwalabila, a shelter in Kakadu, pieces of axes lie all through the deposit back to 30,000 years ago. A review of 1996 tells of two more from the tropics. On the Huon terraces of New Guinea lay axes flaked with a waist, worn where they were bound to a handle, in ground it put at about 45,000 years. Near Laura in Cape York a small axe with a ground edge came from the bottom of a shelter, from ground about 32,000 years old. In 1996 ice-age axes with ground edges were known only from the tropical north. Since then a chip struck from the ground edge of an axe has been reported from Carpenter\u2019s Gap in the Kimberley, beside charcoal 48,900 to 43,900 years old, and axes from Madjedbebe in Arnhem Land in a layer its study dates to 68,700 to 50,400. A handbook chapter of 2014 draws the same line: axes with ground edges and handles in northern Australia, flaked and waisted axes in New Guinea, and none at all in the south. The game puts no axe in anyone\u2019s hand, since it shows no one at work.",
    src: "Hamm and others 2016, Nature 539: 280–283; Warratyi and Nauwalabila I, Wikipedia; Flood 1996, \u201cCulture in Early Aboriginal Australia\u201d; Hiscock and others 2016, Australian Archaeology 82(1): 2–11; Hayes and others 2022, Scientific Reports 12: 11747; O’Connor and Hiscock 2014, “The Peopling of Sahul and Near Oceania”, The Oxford Handbook of Prehistoric Oceania" },
  { id: "fire", group: "country", title: "Fire on the land", when: (c) => c.turns >= 10,
    text: "Fire-stick farming, or cool burning, is the name for the way Aboriginal people regularly burn country with fire. An archaeologist coined the term in 1969. How old the practice is, nobody agrees. Pollen from Lake George has been read as burning 120,000 years ago. A study of charcoal from more than 220 places found no clear rise in fire when people arrived. So that the band can burn country from the game\u2019s first season is the game\u2019s choice, not a finding.",
    src: "Mooney and others 2011, Quaternary Science Reviews 30, abstract; Australian Museum, contents of Australian Natural History 16(7), 1969; Fire-stick farming, Wikipedia" },
  { id: "rising", group: "country", title: "Land the sea takes", when: (c) => c.sea || c.drowned,
    text: "The shore of the game is not today\u2019s. About 21,000 years ago the sea stood lowest of all, 125 to 134 metres under today\u2019s. From about 16,500 years ago it rose fast. The plain to New Guinea went under about 8,000 years ago. For the plain to Tasmania the dates given run from about 14,000 to about 8,000, and a study of 2023 has about 12,000. Leave the band for a generation or a thousand years and the game\u2019s shore moves with it. The Dreaming, on the map, has more on what people may remember of the sea coming in.",
    src: "Lambeck and others 2014, PNAS 111; Hamacher and others 2023, Journal of Archaeological Science 159, abstract; Last Glacial Maximum, Bass Strait and Cape York Peninsula, Wikipedia" },
  { id: "song", group: "people", title: "Song", when: (c) => c.turns >= 6,
    text: "Nothing is left of the songs of these years, and the game plays none. Among the oldest recordings of Aboriginal singing are wax cylinders made in March and April 1901 at Stevenson’s Creek and Charlotte Waters, in the centre, by Baldwin Spencer and Francis Gillen. Of 36 cylinders, 8 broke on the way south. In 1912 Spencer recorded again in the north. Alice Moyle, who studied the cylinders in 1957, heard singing that nearly always begins on its highest note and falls to its lowest. It is kept in time with sticks, with boomerangs struck together and with clapping, and in the north with a wooden trumpet, now called the didjeridu. She thought the trumpet a later comer than the sticks. Nothing dates any of it to the years of the game. The songs belong to the peoples who sang them, and some are for ceremony.",
    src: "Moyle 1959, Memoirs of the National Museum of Victoria 24: 7–36" },
  { id: "trackstone", group: "food", title: "Tracks cut in stone", when: (c) => c.foods.has("game") && c.turns >= 9,
    text: "The first pictures of real things cut into rock in this land, one review says, were the tracks of animals and birds. At Sturts Meadows in western New South Wales a study set 233 engraved kangaroo tracks beside the feet of real animals. The engravings are scaled copies of real footprints. They are true enough to tell a red kangaroo or a euro from a grey. Where tracks run in a line they show the animal\u2019s gait, its speed and its weight. Crusts that grew over some of them are about 10,000 years old, so those engravings are older. One researcher says an engraved track holds what a real one holds: what animal passed, and how. Nothing dates such engravings to the game\u2019s own time, and the game draws none.",
    src: "Flood 1996, \u201cCulture in Early Aboriginal Australia\u201d, reporting McDonald 1983, Dragovich 1986 and Clegg 1984" },
  { id: "howlong", group: "time", title: "How long, as it was told", when: (c) => c.turns >= 12,
    text: "How long people have been here was once not known at all. In 1938 a professor of anthropology in Sydney wrote, in a book meant for the public, that no one knew even roughly when people came, whether one thousand years ago or many. He reported another professor\u2019s view that people had been in Victoria only about four hundred years, and called it surprising. Dating by radiocarbon came later. By 1996 an archaeologist could write of more than 165 ice-age sites on record, most dated by radiocarbon to between 10,000 and 40,000 years, and of two shelters in the north put at 53,000 to 60,000 years by a newer method. The game\u2019s 48,000 years rests on that later work.",
    src: "Elkin 1938, The Australian Aborigines, chapter 1; Flood 1996, \u201cCulture in Early Aboriginal Australia\u201d" },
  { id: "paintstone", group: "camp", title: "Paint on a fallen stone", when: (c) => c.turns >= 14,
    text: "In a limestone shelter in the Kimberley called Carpenter\u2019s Gap, a piece of stone lay in ground dated by radiocarbon to about 40,000 years, with red pigment on one rough face. It was no grinding stone. It seems to be a piece of the painted roof that fell. When an archaeologist reviewed the find in 1996 it was the oldest sign of paint on rock in this land. Things last so well in that shelter that seeds, paperbark and wood shavings lie in its lowest levels. What the painting was, no one can tell.",
    src: "Flood 1996, \u201cCulture in Early Aboriginal Australia\u201d, reporting O\u2019Connor 1995" },
  { id: "ochre1", group: "camp", title: "A kilogram of red", when: (c) => c.turns >= 16,
    text: "Ochre that shows signs of use lies in almost all of this land\u2019s oldest camps. In the lowest layer of Nauwalabila, a shelter in Kakadu, was a piece of fine red haematite that weighed a kilogram. Its faces were ground and scratched from use, and it had been carried from a long way off. The paper of 1996 that tells of it put that layer at 53,000 to 60,000 years by a method then new, and says the method\u2019s critics came to allow at least 50,000. What the red was put on, skin or tools or rock, the stone does not say.",
    src: "Flood 1996, \u201cCulture in Early Aboriginal Australia\u201d" },
  { id: "after", group: "people", title: "What came of it", when: (c) => !!c.ended,
    text: "Some 48,000 years after the game begins, when ships came from Britain, the people of this land were about 600 nations and spoke about 250 languages. Wikipedia says that in the 150 years that followed, nine in ten of them died, of brought-in disease and in fighting with the colonists. How many people there were is not known. A book of 1938 reckoned about 300,000. A chapter of 2014 gives between 300,000 and 950,000, with about 260 language groups and 500 dialects.",
    src: "History of Indigenous Australians, Wikipedia; Elkin 1938, The Australian Aborigines, chapter 1; Dudgeon and others 2014, Working Together, chapter 1" }
];

// The page id of a note in the walk.
export function noteId(site, note, spot) {
  if (site && site.notes.includes(note)) return site.key + "/" + note.at;
  if (note.at === "rockart") return "art/" + spot.art.key;
  if (note.at === "rockart2") return "art/" + spot.art.extra.key;
  return note.at === "crow" ? "crow/" + spot.living.crow : note.at;
}

// Every page there is: id, group, title, text, source, and for a page not
// yet found, a word on where to look.
export function catalogue() {
  const out = [];
  const words = (note, spot) => ["title", "text", "src"].map((k) => (typeof note[k] === "function" ? note[k](spot) : note[k]));
  for (const site of SITES) for (const note of site.notes) {
    const gone = note.at === "zygomaturus";
    const [title, text, src] = words(note, {});
    out.push({ id: site.key + "/" + note.at, group: gone ? "gone" : "places", title: site.mark || gone ? title : title + ", at " + site.name.replace(/^the lake now called /, ""),
      text, src, hint: site.mark ? "Come to " + site.name + "." : "On foot at " + site.name + "." });
  }
  for (const note of GENERAL) {
    if (note.at === "crow") {
      for (const kind of Object.keys(CROW)) {
        const [title, text, src] = words(note, { living: { crow: kind } });
        out.push({ id: "crow/" + kind, group: "living", title: kind === "raven" ? title : kind === "little" ? "Little crows" : "Torresian crows", text, src, hint: CROW[kind] });
      }
      continue;
    }
    const [group, hint] = WHERE[note.at] || ["country", ""];
    const [title, text, src] = words(note, { hands: { people: 24, seasons: 2, now: true }, other: { km: 50 }, burnt: 1, frost: true });
    out.push({ id: note.at, group, title, text, src, hint });
  }
  for (const p of PLACES) if (p.pic) {
    const n = artNote(p);
    out.push({ id: "art/" + p.key, group: "places", title: n.title, text: n.text, src: n.src, hint: "On foot at its diamond on the map." });
    if (p.extra) {
      const e = extraNote(p);
      out.push({ id: "art/" + p.extra.key, group: "food", title: e.title, text: e.text, src: e.src, hint: "On foot at " + p.name + ", by the painted wall." });
    }
  }
  for (const e of CHRONICLE) out.push({ id: "time/" + e.id, group: "time", title: e.year.toLocaleString("en") + " years ago: " + e.title, text: e.text, src: e.src,
    hint: "Told when the years reach it. Leave the band for a generation or a thousand years." });
  for (const c of CARDS) out.push({ id: "card/" + c.id, group: c.group, title: c.title, text: c.text, src: c.src, hint: "Told after a season, when it fits." });
  return out;
}

// Keep a page. `page` is its own words, for a page whose words depend on
// when it was read. Returns true if it is new.
export function keep(state, id, page) {
  if (!state.book) state.book = {};
  const fresh = !state.book[id];
  state.book[id] = page || state.book[id] || 1;
  return fresh;
}

// The next card to show after a season: the first that fits and has not
// been shown. One a season, so they last.
export function nextCard(state, ctx) {
  for (const c of CARDS) if (!(state.book && state.book["card/" + c.id]) && c.when(ctx)) return c;
  return null;
}

// The book as it stands: each group with its pages, found ones first.
// `open` is the reference view: every page, found or not.
export function pages(state, open) {
  const all = catalogue(), book = state.book || {};
  return GROUPS.map(([key, name]) => {
    const list = all.filter((p) => p.group === key).map((p) => {
      const kept = book[p.id] || (open ? 1 : 0);
      return Array.isArray(kept) ? Object.assign({}, p, { title: kept[0], text: kept[1], src: kept[2], found: true }) : Object.assign({}, p, { found: !!kept });
    });
    return { key, name, found: list.filter((p) => p.found), missing: list.filter((p) => !p.found) };
  });
}
