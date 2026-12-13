# Designs: seven systems, four built

Written 12 December 2026, for Rick and for whoever builds them. As of 13
December 2026 designs 1, 2, 4 and 5 are in the game and the other three are not. A
status line under each heading says which, and what Rick has decided; the
designs below are left as they were written, so where a built one differs, the
status line and `SOURCES.md` are right. Each design says what the player would see, the rules, what
is sourced and what is the game's own, what changes in the code, how to check
it, and what is left to decide.

They keep the rules the game already has: every claim names its source;
physics can be worked out but people cannot; no tech tree; no invented
ceremony, names or words; and anything made up is labelled as the game's own.

Revised the same day after a review by the session that built the game. What
that changed is at the end.

## In short

| | Design | What it adds | Size | Sources | Status |
|---|---|---|---|---| --- |
| 1 | The band splits | A purpose for the long game | Large | Good | **Built** |
| 2 | Flood years | A reason to risk the dry inland | Medium | Good for the lakes, thin for people | **Built** |
| 3 | Country that changes with fire | Thousand-year turns that depend on how you lived | Medium | Good, and they limit what can be claimed | Not built; approved |
| 4 | Shelter in the cold | Caves worth finding | Small | Good for shelter, none for moving on when wood runs out | **Built**, PR 12 |
| 5 | Ground seed | A way through lean seasons in dry country | Small | Good, and they correct the game | **Built**, PR 13 |
| 6 | Children near the camp | Life on foot, no rule | Small | Good, and they changed the idea twice | Not built; approved |
| 7 | The eel channels at Budj Bim | A place that does not wear out | Small | Good, but ask first | Card only; Rick to write first |

**Order of what is left: 3, 6**, and 7 only with a yes. The first order
was 5, 1, 2, 4, 3, 6, 7.

**One question over all of them.** The game's rule is that physics can be
worked out and people cannot. Designs 2, 4 and 5 are mostly land and food.
Designs 1 and 7 say what people did: who leaves, who is welcomed. Calling
that "the game's own" is honest, but it is still a choice, and it is Rick's.

## Two things the sources put right

1. **Grinding stones and axes.** Hayes and others 2022 (design 5) report both
   at Madjedbebe from its oldest layer. The notes and cards were corrected on
   main on 12 December 2026, and then, on Rick's word, where the game
   *places* the two. Grinding stones lie at camps in Arnhem Land and Kakadu
   from the first year, and in the dry inland from 30,000 years ago as before
   (PR 13). The axe is at camps of the tropical north from the first year, on
   that paper and on Hiscock and others 2016 for the Kimberley (PR 13).
2. **Burning in patches.** `SOURCES.md` says nothing read for the game
   describes it. Bliege Bird and others 2008 and 2012 (design 3) do, for
   Martu country in recent times.

## What was measured first

Run on 12 December 2026 with the game's own modules, seeded, from a scratch
script that is not in the repository. The player in these runs always moves
to the best-fed ground with known water.

- **Deep time is safe.** Eight bands from each of the four starts were left
  for 40 generations. All 32 lived. From three of the starts the band had 30
  people or more in every generation; from Madjedbebe, in about half.
- **Seasons are not.** After 160 seasons, twelve bands from Lake Mungo stood
  anywhere from 15 to 50 people.
- **The land is nearly full.** At the start there are 603 other bands, and
  243 empty squares that hold some lasting water. Within 300 kilometres of
  Lake Mungo there are two such squares, and of Madjedbebe none.

---

## 1. The band splits

*Status, 13 December 2026: built. Decided by Rick: the player may choose who
leaves, and may go with them: then the one who is followed goes too, and those
who stay become another band, and kin. What changed
in the building: the place is chosen from a short list, the best of each
square, and not by a tap on the map; a square takes only one band that came
from this one; `state.young` holds four numbers to a band, the fourth the turn
its smoke went out; and in years left to itself the band is taken to have
ties with the neighbours whose smoke it has seen, since without that it parted once or not
at all in most of the runs tried.*

**What the player sees.** When the band is large and fed, the panel says it
has grown big for one camp, and that some would go. The player may let them,
and chooses who: mostly the young, mostly the old, or an even share. They
walk off to a water the player picks. From then on there is smoke there, and
it is kin. The record keeps a count and a map of every band that came from
this one.

**Rules**
- Offered at 36 people or more, after a good season, and not again for ten
  years. A third go.
- The place must be known, with water in every season, and within two
  seasons' walk. Either its square has no band in it, or the band there is
  kin: no one settles on another band's water without a tie. Because the
  land is nearly full, ties decide where a split can go.
- What the leavers know goes with them. If only the old go, the far country
  they alone carry passes into song at home, and only walking it again brings
  it back, as now.
- The new band is kin for as long as anyone at home was alive at the split,
  in place of the ten years of an ordinary tie. A generation is longer than
  ten years, so an ordinary tie would always lapse in deep time.
- The person whose life is followed stays.
- In a thousand-year turn it happens by itself, at most once in ten
  generations, and is told at the end with the count. That limit is the only
  brake: in runs at Lake Mungo a band of 24 was back at 36 in two or three
  generations.
- When the sea or the drying takes the new band's water, it moves to the
  nearest that lasts, by the rule `generation` has for the player's own camp.
  If there is none, its smoke goes out and the record says so.

**Why 36.** Trial of 24 bands from each start over 160 seasons:

| | Bands lost, of 96 | People left at home, mean by start |
|---|---|---|
| No split | 0 | 25 to 40 |
| Split at 30 | 7 | 18 to 29 |
| Split at 36 | 0 | 22 to 29 |

At 36 a band split 0.8 to 2.5 times in those forty years, by start.

**Sources.** Bradshaw and others 2021, *Nature Communications* 12: 2440,
doi:10.1038/s41467-021-21551-3 (methods read). Their model of the peopling of
Sahul takes from Birdsell that groups bud off at 30 to 70 per cent of what
the country can carry, and has about a third leave. It peoples the whole land
in 156 to 208 generations. Bird and others 2019, *Journal of Human Evolution*,
doi:10.1016/j.jhevol.2019.03.005 (abstract): Martu camps are mostly people who
are not close relatives, and who lives in them is fluid. So the game should
say "some of the people", never "families" or "clans".

**The game's own.** The 36, the ten years, the choice of who goes, and
everything about where. Birdsell's figure is a share of what the country
carries; 36 of the game's limit of 50 is 72 per cent, a little over it.

**In the code**
- `js/band.js`: `canSplit`, `split(state, land, who, cell)`, a step in
  `generation`, and `state.young`, three numbers to a band: cell, turn of
  the split, and people.
- `js/others.js`: `others(land)` is worked out from the land alone and kept
  on it. Its callers there, and the one in `js/walk.js`, need the new bands
  added from `state`. Numbers from 10,000 up keep clear of the others and
  pass the check in `load`.
- The long tie must be known to `isKin` and to `thinning`, which both read
  `TIE`. "Someone at home was alive at the split" is `folk[0] <= turn`.
- `census` reads a fall in numbers as deaths when a save has no tallies, and
  `past.least` would take the smaller band for a low. The record needs a
  count of those who left.
- `save` and `load`: the new field, checked like the rest. An old save loads
  with none.

**Checks.** People add up across a split, and none is counted as a death; a
new band never stands in the sea; no split onto a band
that is not kin; the trial above, again; a save made before it still loads.

**To decide.** May the player go with the leavers and take up the smaller
band? It would be a good hard choice, but it doubles what must be tested. I
would leave it for later.

---

## 2. Flood years

*Status, 13 December 2026: built. It differs from what follows in five ways.
The water is laid over the land already worked out, so there is no pause. Each
150 kilometres or so of a large pan has a floor of its own. A pan no one has
seen can flood too, and the band is told only which way the birds go. A pan within
55 kilometres or so of a lake that stands all year does not flood. In deep
time the two people come in one generation in three, with a pan within a
season's walk. Kati Thanda has no ring, since the game keeps off its bed;
whether it should have one is still Rick's to say.*

**What the player sees.** Word comes two seasons ahead: water is running
inland. A dry pan on the map fills, and the birds come after it. For a year
or so it is the best-fed place in reach. Then it shrinks, and each season the
panel says how much is left. A band still there at the end has a dry walk
out.

**Rules**
- The opposite of the long dry, and never at the same time as one. After the
  sixteenth season, about one season in forty begins one, if a pan lies
  within two seasons' walk.
- Only the floor of the pan fills, not all of it. The game's largest pan is
  more than 11,000 cells, and filling it would drown the inland. At Kati
  Thanda, water standing 10 metres below today's sea covers about 7,500
  square kilometres on the game's heights.
- Two seasons rising, two full, two falling. Food comes from the game's own
  rule for a lake, with two more while it is full and one less as it falls.
- A band that has seen the pan knows the water is there as soon as it comes,
  because what is known is kept by place. One that has the pan only in song
  knows there is water but not where.
- In deep time, one line and no effect, except that a band with a pan on its
  round gains two people in a generation with a flood.

**Sources.** National Parks and Wildlife Service South Australia,
"Kati Thanda-Lake Eyre National Park" (page read): full only three times in
160 years; the water comes mostly from rain over south-west Queensland;
bony bream, hardyhead, perch and shrimp breed as it fills, and birds in great
numbers. Pedler and others 2014, *Biology Letters*,
doi:10.1098/rsbl.2014.0547 (abstract): two banded stilts they tracked flew
1,000 to 2,000 kilometres inland after rain. Westaway and others 2021, *Antiquity* 95:
1043-1060 (read in part), on Mithaka Country: floods every few years, three
to five years without surface water also common, and fish and crustaceans in
the waterholes left behind. It also reports fish kept in pens for gatherings,
but from accounts of the 1800s and later.

**What they do not say.** Nothing read shows people of the game's years
walking to a flooded lake. The card must say so.

**The game's own.** How often, how long, how much food. Real fillings are far
rarer than one season in forty: the game's are partial floods of any pan, made
common enough to meet in play, and the note should say that.

**Respect.** The park does not permit visitors on the lake bed, and the
committee that runs it with Arabana people says the lake bed and its waters
are sensitive. Today a band can camp on the dry pan and walk over it. I would
hold back there always, wet or dry: no camp on the bed of Kati Thanda, and
the walk on foot stops at its edge. Doing so only in a flood would mean
little.

**In the code**
- `js/land.js`: `opts.flood`, a list of cells to make lake, beside
  `opts.great`, with a search from the lowest cell like `greatLake`. Water,
  fish, the map and the walk then follow with no new rules.
- This does not disturb the other bands. The review feared it would, since
  they are placed by lasting water, so it was tried: with Kati Thanda flooded,
  and again with all 128 pans flooded at once, none of the 603 moved, came or
  went. Only the flooded cells change; the shore gains no water of its own.
- Building the land again took about 0.6 seconds here, a pause at the start
  and at each change. It should show, or be hidden in the turn.
- `js/time.js`: the flood goes into the world's `key`, so the land is built
  again when it starts, changes and ends.
- `js/band.js`: `state.flood`, shaped like `state.dry`, and lines in `GRAVE`
  for water about to go.

**Checks.** The other bands stay put; the area at Kati Thanda; no flood during a long dry; a band that
leaves when told always reaches water; the time to build the land again.

**To decide.** `SOURCES.md` gives Kati Thanda no ring because there was no
water in reach of it. Since the small waters were added there is lasting
water within about 15 kilometres of its floor. Should it have a ring now?

---

## 3. Country that changes with fire

*Status, 13 December 2026: built (`tend`, `coverOf` and `generation` in
`js/band.js`), with the deep-time half only from 6,000 years ago, as proposed
below. It differs from what follows in four ways. A long dry can bring the
great fire as well as a flood, because most starting places have no pan near
that floods. The fire comes by chance, one in four a season. The habit of
burning is judged over the four years before the band is left, not two, since
a camp cannot be burnt twice in two years. And before 6,000 years ago a turn
of years puts the cover back to 1.*

**What the player sees.** Country a band burns often, a little at a time,
stays open. Country left alone for lifetimes closes up with shrubs. Then a
run of wet years and a dry one brings a fire no one lit, and it takes the
lot. After a thousand years the player sees which they left behind, on the
map and on foot.

**Rules**
- Each square of about 74 kilometres where the game allows burning (about
  half the land) has a cover from 0, open, to 3, closed. All start at 1,
  which means as the game has it now, and **only a square the band has camped
  in ever changes**. The first draft let every square drift. With other bands
  in only 292 of the 1,411, most of the land would have closed up in twenty
  years, which no source supports.
- In seasons: two burns a year apart in a square take it down one. Ten years
  without one puts it up one. At 3 there is one less of game.
- A wildfire needs wet years, and the game has none. A flood year (design 2)
  is the natural one: a closed square near it may burn in the two years
  after, with no food there for two seasons and the cover back to 0.
- In deep time: the squares of the band's round go towards 0 if it burnt
  there in the two years before it was left, and towards 3 if not. A closed
  round keeps four fewer people.

**Sources, and the limits they set.** This design claims least, because the
sources are the most divided.
- Bliege Bird and others 2008, *PNAS* 105: 14796-14801,
  doi:10.1073/pnas.0804757105 (read): Martu hunting fires are mostly 1 to 10
  hectares, lit mostly in winter. They raise the catch of goanna and other
  burrowed animals. For larger prey they found **no significant effect** on
  the return. The game's present burn brings more "game", with grass-eaters
  named. That should become small game, or say it is the game's own.
- Bliege Bird and others 2012, *PNAS* 109: 10287-10292,
  doi:10.1073/pnas.1204585109 (read): where lightning does the burning, fires
  grow large after two wet years, and where Martu burn, they do not. This is
  the best support for the wildfire rule. It is for spinifex country.
- Mariani and others 2024, *Science*, doi:10.1126/science.adn8668
  (abstract): in the south-east, shrub cover fell by about half, from about
  30 per cent to 15, after 6,000 years ago, as the number of people grew.
- Mooney and others 2011, already in `SOURCES.md`: **no change in fire when
  people arrived**. So for most of the game's years no source says people
  opened the country. The note must say the rule is the game's own and the
  evidence for it is late.

**In the code**
- `js/band.js`: `state.cover`, a byte to a square, beside `walked`;
  `generation` clears `state.burnt` and `state.wear` and must read them first.
- `js/walk.js`: the table of plants near line 652 takes a factor for shrubs
  and grass from the cover.
- `js/map.js`: a faint wash, as for country kept in song.

**Checks.** Forty generations burnt and forty not, from each start: the first
must do better, and neither may lose bands that live today.

**To decide.** Whether to start the deep-time half only from 6,000 years ago,
where the south-east evidence is. It is the more honest rule, and it would
give the last part of the game something of its own. I would do that.

---

## 4. Shelter in the cold

*Status, 13 December 2026: built in PR 12. What changed in the building: three
places are marked as rock shelters by name, Devil's Lair, Warreen and
Warratyi, and the rule does not read the places' notes. Koonalda is left out
because the Mirning people hold it sacred, and Madjedbebe because it is never
cold enough. The 100-metre step counts as hills and not as rock, and the
game's words say so. The trial held.*

**What the player sees.** In the cold years a winter camp at a rock shelter
does better than one in the open. A cave in the ranges, which was only a
place to look at, becomes a place to winter.

**Rules**
- Only where first light in winter is -5 degrees or colder by the game's own
  `airAt` and `coolAt`. That is about one in five of the places with winter
  water in the cold years, and one in fifty by 12,000 years ago.
- There, a winter camp with shelter counts one **more** to eat. The first
  draft took one away from camps without it. That would have punished Lake
  Mungo every winter, where the record has people through the coldest years.
- Shelter is any named place whose own note says it is a cave or rock
  shelter, and beyond those, steep ground: a step of 100 metres to the next
  cell. Steepness alone is not enough. It finds Warratyi and Warreen, and
  misses Devil's Lair, Koonalda and Madjedbebe.

**Sources.** Gilligan 2007, *Antiquity* 81: 555-568,
doi:10.1017/S0003598X00095582 (abstract): in Tasmania, the colder it became
the more sites were used, and the highest and most southerly among them; he
argues people sought the rock shelters of the highlands to escape wind chill.

**Firewood: a card, not a rule.** Byrne and others 2021, *Journal of
Archaeological Science: Reports* 40: 103187,
doi:10.1016/j.jasrep.2021.103187 (part of the abstract), studied charcoal from
Karnatukul for the earliest use of firewood in the Western Desert, and calls
wattle essential to living there. Nothing read says a band moved because its
wood ran out, and worn country already makes a long stay cost something.

**In the code.** `js/band.js`: a term in `camp`, and `sheltered(land, x, y)`
for the panel and the map's label; a mark on the places in `js/sites.js`. No
new state. The card on Warreen is the natural place for the source.

**Checks.** The trial in `SOURCES.md` under "Starting places", run again, with
Lake Mungo still the easiest.

**To decide.** Nothing, if the trial holds.

---

## 5. Ground seed

*Status, 13 December 2026: built in PR 13. Decided by Rick: stones in Arnhem
Land from the start, seed as food in the dry inland from 25,000 years ago, only
for a band that stays at its present camp, and the axe in the north from the
first year. What changed in the building: it is offered only where it turns a
lean season into enough; food from the hunt on foot still counts; and the
three papers on the Lake Mungo stones have been read, as abstracts only.*

**What the player sees.** In dry country, in a season that would be lean, the
panel offers: grind seed. It feeds the band, and it is a season's work, so
the band does nothing else with it.

**Rules**
- Offered where the game already puts a grinding stone (mainland, south of
  20 degrees, under 450 millimetres of rain), in summer and autumn, when the
  season to come would be lean.
- Adds two to what there is to eat. That season brings no birth, the hunt on
  foot does not count, and the country wears one step more.
- It would lift 22 to 44 in a hundred of the watered dry-country camps out
  of a lean summer or autumn, by the year. At one, not two, it would be 7 to
  20, too few to be worth the choice.

**From when.** Two readings, and the game should pick one openly:
- *From the start.* Hayes and others 2022, *Scientific Reports* 12: 11747,
  doi:10.1038/s41598-022-15174-x (read): at Madjedbebe, 17 stones across the
  whole record carry traces "consistent with seed processing", two of them
  from the oldest layer, dated between 68,700 and 50,400 years ago. The
  authors find the lack of starch grains hard to explain, and their
  conclusion counts residues of seed on only one of those two. They class seed
  with lower-ranked foods that take more work.
- *From 25,000 years ago, in the dry inland.* Fullagar and others 2015,
  *Archaeology in Oceania*: of 17 stones at Lake Mungo, 14 were likely used
  on seed, ten of those studied coming from a layer 25,000 to 14,000 years
  old. Smith answered that the ten are three stones, and that this was
  probably not an economy built on seed. I know both from a search summary
  only, and **they must be read before they are cited**.

I would take the first for the stone and the second for the food: a stone by
the fire from the start in Arnhem Land, and seed as a food of the dry inland
from 25,000 years ago, with the card saying why. The axe could move to the
start in the north on the same paper.

**In the code.** `KIT.grindstone`, `KIT.axe` and their regions in
`js/sites.js`, and the card and check that hold 30,000; a `grind` choice beside `burn` in `js/band.js` and
`js/main.js`; one card in `js/book.js`.

**Checks.** The share of lean camps helped, as above; that grinding every
season is worse than keeping a round.

**To decide.** The date. And whether the food needs a name: "native millet"
is already sourced.

---

## 6. Children near the camp

*Status, 13 December 2026: built (`js/children.js`, drawn by `js/walk.js`).
They are the children the band has, so there are none when it has fewer than
two of five to twelve years. The figures needed one new pose, a step.*

This has changed twice. I first suggested walking a child to a waterhole to
teach them. The source says the opposite of a lesson. The next draft had
children follow the player and carry what they saw; the review showed that
was still wrong, and would hardly matter in play.

**What the player sees.** On foot near the camp, two or three children are off
by themselves: stopping at tracks, looking under bark, running on. They do
not follow the player. They go back to the fire at dusk.

**Rules.** None. They change nothing about knowledge or food.

**Why no rule.** A child who carried country from six, not ten, would hold it
four years longer, fifty years later, and few play that long by seasons. It
would also need each person to be told apart. People are kept as a birth and
a death, and after a few generations about one in seven shares a birth with
someone else.

**Sources.** Bird and Bliege Bird 2005, "Martu children's hunting strategies
in the Western Desert, Australia", in *Hunter-Gatherer Childhoods*
(publisher's abstract): Martu children are active and independent hunters,
"unsupervised without direct instruction by adults", and their skills and
decisions are "more directly influenced by other children". It is one people
in recent times, and the note must say so.

**In the code.** `js/walk.js` only: the figures exist (`Art.person`), drawn
smaller, with a path of their own inside a short way of the fire. No names
and no speech.

**Checks.** The walk keeps its speed on a phone; no children when the ground
is shown as it is today.

**To decide.** Nothing.

---

## 7. The eel channels at Budj Bim

*Status, 13 December 2026: not built. Decided by Rick: yes to writing to the
Gunditj Mirring corporation. Nothing goes past the card the game already has
until there is an answer.*

I first called this the one thing the player builds. I would not do that now.
The channels are the work of a known people, the Gunditjmara, on their own
Country, and a band the player made up should not be given the credit.

**What the player would see.** From 6,600 years ago, a band that comes to the
lava country in the south-west of today's Victoria finds channels and ponds
of stone, and people who keep them.

**Not to be built without a yes.** The game names no band, because the nations
of today cannot be read back into its years. This would be the first named
people to act in it, and any welcome they gave would be invented. Until
Gunditjmara people have been asked, the field-book card the game already has
is as far as it should go.

**Rules, if there is a yes**
- The other band the game already has in that square, if there is one, is
  held at Lake Condah from 6,600 years ago and keeps its number.
- Country there does not wear for that band.
- What passes between it and the player's band is for the people asked to say.
- Nothing is unlocked, and nothing like it can be built elsewhere.

On the game's land that country already has plenty in every season, so
the gift is not more food but a camp that does not wear out.

**Sources.** Office of the Registrar of Indigenous Corporations,
"Recognising Budj Bim", 1 January 2020 (page read in part): about 6,600 years
ago Gunditjmara people began to use the volcanic rock to build ponds and
channels, with large woven baskets to take the grown eels; it was made to
keep up a supply "to support a settled community"; they also built stone
houses. The date and the smoking of eels are already in `SOURCES.md` from
the National Maritime Museum, ANSTO, and McNiven and others 2012. Four other
pages could not be read.

**Asking.** Nothing read says how Gunditjmara people want this shown. The
Gunditj Mirring Traditional Owners Aboriginal Corporation is the body to ask,
and the question is a short one: may a free game show the channels, and is
this telling right? If there is no answer, the field-book card the game
already has is enough.

**In the code.** `others(land)` does not know the year, so it must be told;
then one held cell there, an exception in `wear`, and a shape on foot in
`js/walk.js`.

**To decide.** Whether you want to write to them. It should come from you.

---

## What every one of them needs

- A section in `SOURCES.md`, a line on the About page for what is the game's
  own, and a check in `tools/check.mjs`.
- `load` drops any field and any `did` flag it does not know, so each new one
  must be added there as well as in `save`.
- The "Starting places" trial run again, since all but 6 and 7 change how
  hard the game is.
- Papers marked "abstract" above read in full, or marked so in `SOURCES.md`.

## What the review changed

The session that built the game read the first draft on 12 December 2026.
Its points were tried against the code where they could be.

- **Taken:** country the leavers knew is not given back by a meeting (1); new
  bands must move when the land does (1), since 127 of the others do between
  16,000 and 14,000 years ago; only country the band has camped in changes
  with fire (3); shelter is a gain and not a penalty, and is not found by
  slope alone (4); children are there and carry nothing (6); nothing past the
  card at Budj Bim without a yes (7).
- **Tried and not so:** that a flood built into the land would move the other
  bands (2).
- **To keep in mind:** any new use of chance in `camp` changes every later
  draw, so the trials quoted in `SOURCES.md` will not come out the same and
  must be run again.
