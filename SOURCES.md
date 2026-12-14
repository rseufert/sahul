# Sources

Every fact the game states about people, places and animals is listed here
with where it comes from. If a thing has no entry, it does not go in the
game. Entries marked **secondary** rest on an encyclopedia or a news piece
and should be replaced by the primary work when someone has read it.
## The land

- **Heights and depths.** Terrarium terrain tiles from the AWS Open Data
  registry (`elevation-tiles-prod`), made by Mapzen from open data. By
  Mapzen's own table of sources, tiles at zoom 6 take the sea floor from
  ETOPO1 and the land from GMTED2010; the landmark tiles at zooms 11 to 13
  take the land from SRTM, with Geoscience Australia's finer model on some
  coasts (Tilezen, Joerd, "Data sources", read 14 December 2026). Until that
  day this entry also named GEBCO, which that table does not list. The
  makers ask for this credit (Tilezen, Joerd, "Attribution"): Mapzen;
  Australia terrain data © Commonwealth of Australia (Geoscience Australia)
  2017; global ETOPO1 terrain data U.S. National Oceanic and Atmospheric
  Administration; global GMTED2010 and SRTM terrain data courtesy of the
  U.S. Geological Survey. `tools/heightmap.py` turns 110 tiles at zoom 6 into
  `data/elevation.png`, one cell to two and a half minutes of arc, about
  4.6 kilometres. Until 10 December 2026 the cells were twice that size,
  from 36 tiles at zoom 5. The rules of play are still counted in the old
  nine kilometres (`GRAIN` in `js/land.js`), so distances, reach and sight
  are what they were. What the finer heights changed is listed under "The
  finer grid" below.
  <https://registry.opendata.aws/terrain-tiles/>
- **The sea level.** The game draws the sea 65 metres below today's. During
  the period this falls in (Marine Isotope Stage 3) sea level ranged between
  about 60 and 90 metres below present, higher early and lower late; a Red
  Sea record puts it near 75 metres below at 50,000 years ago. The figure of
  65 metres for 48,000 to 45,000 years ago is the game's reading between
  those, not a published value.
  Siddall and others 2008, *Reviews of Geophysics* 46; Grant and others
  2012, *Nature* 491; both as cited in Kuijjer and others (preprint,
  University of Southampton) and Williams and others 2018, *Quaternary
  Science Reviews* 182: 144.
  Sought directly 10 December 2026: the abstract of Grant and others 2012
  ("Rapid coupling between ice volume and polar temperature over the past
  150,000 years", <https://doi.org/10.1038/nature11593>, read in the Europe
  PMC record for PubMed 23151478) gives no level for 50,000 years ago.
  Siddall and others 2008 (<https://doi.org/10.1029/2007RG000226>) could
  not be read: two repository copies refused automated reading (403). So
  the figures above still rest on the two citing papers.
- **Lake Carpentaria and the land bridges.** Not drawn by hand. They follow
  from the heights and the sea level: a hollow on the shelf that the lowered
  sea cannot reach is drawn as a lake, filled to its rim. That is the most
  the lake could have been, not a measurement of what it was.
- **Rain, rivers, pans and seasons.** The game's own rough model
  (`js/land.js`): today's broad pattern of a summer monsoon in the north,
  winter rain in the south, a wetter east coast and a dry centre, with water
  run downhill over the heights. It is not a reconstruction of the climate
  48,000 years ago.
- **The ground on foot.** A likeness made from the same model
  (`js/walk.js`). The plants are generic: trees, mallee, shrubs, grass and
  reeds, by how wet the place is. No claim is made about which species grew
  where.

## Lake Mungo

- **People at the lake by 50,000 to 46,000 years ago; two burials at about
  40,000 years; the lake swinging between full and drier from 50,000 to
  40,000 years ago, then drying.**
  Bowler, Johnston, Olley, Prescott, Roberts, Shawcross and Spooner 2003,
  "New ages for human occupation and climatic change at Lake Mungo,
  Australia", *Nature* 421: 837–840. <https://doi.org/10.1038/nature01383>
  "Stratigraphic evidence indicates fluctuations between lake-full and
  drier conditions from 50 to 40 kyr ago" (read abstract, in the Europe PMC
  record for PubMed 12594511, 10 December 2026). The abstract also gives
  the burials as 40 thousand years old, give or take 2, people present by
  50 to 46 thousand years ago, and sustained aridity between 40 and 30
  thousand years ago. It rests on 25 optical ages.
- **Most occupation between 45,000 and 42,000 years ago.** **Secondary:**
  University of Adelaide news release on the same paper, 2003.
  <https://www.adelaide.edu.au/news/news472.html> Not used in the game's
  text. The game begins 3,000 years before that span.
  Primary sought 10 December 2026: the abstract of Bowler and others 2003
  does not say when most occupation was, the full text was not readable,
  and the release's address now opens a news index, not the release.
- **When the game is set, and how early people were here.** The game begins
  48,000 years ago. It first began at 42,000 and then at 45,000, and was
  moved to 48,000 on 10 December 2026, at Rick's word, after the papers
  behind the game's sources were read. At 48,000 it sits inside the firm
  record for people at this lake (50,000 to 46,000 years, above); at the
  young end of the 48,000 to 50,000 years that the review of 2018 argues
  for people's arrival (below); inside the years the joined inland lake
  last ran to Lake Eyre (50,000 to 47,000, Cohen and others 2011); near the
  end of Genyornis, whose scorched shell is likely older than 47,000 (Miller
  and others 2016); and before the collapse of the big animals that one
  record puts at 45,000 to 43,100. What the move costs: Karnatukul (about
  47,800) and Nawarla Gabarnmang (about 45,000) have no dated use yet when
  the game begins, and their notes give their own dates. The eggshell
  record of the cold begins at 45,000 years, and no source read gives the
  sea or the rain for 48,000, so for its first 3,000 years the game holds
  its cold, its sea and its rain level with its figures for 45,000. That is
  the game's own. A game saved under an earlier start keeps its seasons
  played and is moved to the new start. Older claims are reported on the
  About page and not built on:
  - Madjedbebe, on the country of the Mirarr people: Clarkson, Jacobs,
    Marwick, Fullagar, Wallis, Smith, Roberts and others 2017, "Human
    occupation of northern Australia by 65,000 years ago", *Nature* 547:
    306-310. <https://doi.org/10.1038/nature22968> "Human occupation began
    around 65,000 years ago" (read abstract, in the Europe PMC record for
    PubMed 28726833, 10 December 2026). The abstract names grinding stones
    and ground ochres among the finds and gives no uncertainty.
    Also: the authors in *The Conversation*, 19 July 2017.
    <https://theconversation.com/buried-tools-and-pigments-tell-a-new-history-of-humans-in-australia-for-65-000-years-81021>
  - That the 65,000 date has been questioned, and its uncertainty of about
    6,000 years: O'Connell, Allen, Williams, Williams, Turney, Spooner,
    Kamminga, Brown and Cooper 2018, "When did Homo sapiens first reach
    Southeast Asia and Sahul?", *Proceedings of the National Academy of
    Sciences* 115 (34): 8482-8490. <https://doi.org/10.1073/pnas.1808385115>
    "We find that an age estimate of >50 ka for this site is unlikely to be
    valid." (read full text, all but its last pages, at
    <https://pmc.ncbi.nlm.nih.gov/articles/PMC6112744/>, 10 December 2026).
    The paper gives the published age as 65.0 thousand years with
    uncertainties of 3.7 and 5.7 thousand; the game's 6,000 is the larger,
    rounded. It argues the deposit was disturbed, most of all by termites.
    Also: "Madjedbebe", Wikipedia. <https://en.wikipedia.org/wiki/Madjedbebe>
  - **Secondary:** that about 50,000 years has been widely accepted since
    the 1990s: "Madjedbebe", Wikipedia.
    <https://en.wikipedia.org/wiki/Madjedbebe>
    Primary sought 10 December 2026: Wikipedia's sentence has no footnote
    for this; O'Connell and others 2018 put first arrival at "around 48–50
    ka" but do not say since when that has been accepted.
  - Thorne and others 1999 dating one of the Mungo burials to 62,000 years,
    give or take 6,000: Thorne, Grün, Mortimer, Spooner, Simpson,
    McCulloch, Taylor and Curnoe 1999, "Australia's oldest human remains:
    age of the Lake Mungo 3 skeleton", *Journal of Human Evolution* 36 (6):
    591-612. <https://doi.org/10.1006/jhev.1999.0305> "yielding
    62,000+/-6000 years" (read abstract only, in the Europe PMC record for
    PubMed 10330330, 10 December 2026). The 2003 agreement on about 40,000:
    Bowler and others 2003, above, "both burials occurred at 40 +/- 2 kyr
    ago" (read abstract only, same day).
    Also: "Lake Mungo remains", Wikipedia.
    <https://en.wikipedia.org/wiki/Lake_Mungo_remains>
- **About 15 metres deep and about 200 square kilometres; the dune (lunette)
  on the eastern side; fireplaces along the old shoreline; freshwater
  mussels, fish, emus and marsupials eaten; fish ear-bones (otoliths) in the
  hearths.** This entry now rests on four things:
  - The lunette on the eastern side, the fireplaces, and fish and
    marsupials eaten: Stern 2015, "The Archaeology of the Willandra: Its
    empirical structure and narrative potential", chapter 13 in McGrath and
    Jebb (editors), *Long History, Deep Time: Deepening Histories of
    Place*, ANU Press. <https://doi.org/10.22459/LHDT.05.2015>
    <https://press-files.anu.edu.au/downloads/press/p319821/html/ch13.xhtml>
    "50 per cent of the features recorded in the study area are hearths"
    (read full text, 10 December 2026). The study area is the central part
    of the Mungo lunette. The chapter puts each lake's lunette on its
    eastern margin, and tells of hearths that hold only fish bones, of
    bones of medium and large macropods, and of the cooking of a bettong
    and of an emu egg.
  - Fireplaces on the shoreline dune, and fish ear-bones with them:
    Fitzsimmons, Stern, Murray-Wallace, Truscott and Pop 2015, "The Mungo
    Mega-Lake Event, Semi-Arid Australia: Non-Linear Descent into the Last
    Ice Age, Implications for Human Behaviour", *PLOS ONE* 10 (6):
    e0127008. <https://doi.org/10.1371/journal.pone.0127008> "clusters of
    burned and fragmented animal bones and fish otoliths" (read full text,
    all but its last pages, at
    <https://pmc.ncbi.nlm.nih.gov/articles/PMC4470511/>, 10 December 2026).
    It calls the dune a shoreline lunette and tells of baked sediment
    hearths on it.
  - Fish ear-bones from hearths, about 19,000 years old: Long, Stern,
    Williams, Kinsley, Wood, Sporcic, Smith, Fallon, Kokkonen, Moffat and
    one more 2014, "Fish otolith geochemistry, environmental conditions and
    human occupation at Lake Mungo, Australia", *Quaternary Science
    Reviews* 88: 82-95. <https://doi.org/10.1016/j.quascirev.2014.01.012>
    "from hearths directly associated with human activity" (read abstract
    only, at
    <https://openresearch-repository.anu.edu.au/items/9ee7de16-a576-46cb-933b-f95aeeb28851>,
    10 December 2026; volume and pages are from Wikipedia's footnote). The
    abstract dates them to within 240 years of 19,350 years ago, and
    suggests the drying lake drew people to take fish made sluggish by want
    of oxygen in saltier water.
  - **Secondary:** the depth of about 15 metres, the area of about 200
    square kilometres, and freshwater mussels and emus among the foods:
    "Lake Mungo", Wikipedia. <https://en.wikipedia.org/wiki/Lake_Mungo>
    Primary sought 10 December 2026: Wikipedia takes depth and area from
    visitmungo.com.au, which now redirects to the NSW National Parks page
    for the park, and that page gives neither; no paper read gives them.
    For the foods Wikipedia cites a paper on grazing in reserves (Mills and
    others 2020), not read. Stern 2015 has an emu egg cooked, not emus
    eaten, and mentions shell tools but no mussels as food.
- **Lunettes on the eastern shores of the lakes; clean quartz sand laid down
  while the lakes were full and deep, wind-blown clay heaped on the lunettes
  as they dried.** Stern 2015, chapter 13 in *Long History, Deep Time*, ANU
  Press, cited in full in the entry above.
  <https://press-files.anu.edu.au/downloads/press/p319821/html/ch13.xhtml>
  "the lenses of quartz sand reflecting high lake levels" (read full text,
  10 December 2026). The chapter puts each lake's lunette on its eastern
  margin. Its sand and clay are those of the Mungo lunette: quartz sand
  from high lake levels, and pelletal clays blown up from the lake floor
  when levels were low. That the same holds for every lake in the chain
  still rests on the page below.
  Also: "Willandra Lakes Region", Wikipedia.
  <https://en.wikipedia.org/wiki/Willandra_Lakes_Region>
  Primary sought 10 December 2026 for the whole chain: Wikipedia copies the
  NSW State Heritage Register entry for Willandra Lakes, which refused
  automated reading (403), as did UNESCO's page; the Australian
  Government's World Heritage page did not answer.
- **Zygomaturus trilobus: wombat-like, the size of a very large bull; a
  specimen from the Willandra Lakes that died about 33,000 years ago; people
  and megafauna together for at least 17,000 years.** **Secondary:**
  Westaway, "Aboriginal Australians co-existed with the megafauna for at
  least 17,000 years", *The Conversation*, 11 January 2017, reporting
  Westaway, Olley and Grün 2017 in *Quaternary Science Reviews*.
  <https://theconversation.com/aboriginal-australians-co-existed-with-the-megafauna-for-at-least-17-000-years-70589>
  Primary sought 10 December 2026: Westaway, Olley and Grün 2017, "At least
  17,000 years of coexistence: Modern humans and megafauna at the Willandra
  Lakes, South-Eastern Australia", *Quaternary Science Reviews* 157:
  206-211, <https://doi.org/10.1016/j.quascirev.2016.11.031>. The
  publisher's page refused automated reading (403), and the Crossref and
  Semantic Scholar records carry no abstract. Title and pages confirmed
  from the Crossref record only.
- **Whose country it is.** The NSW National Parks and Wildlife Service names
  "the Ngyiampaa, Mutthi Mutthi and Southern Paakantyi people", and on its
  joint management page "the Barkindji, Mutthi Mutthi and Ngyiampaa", and
  says it manages the park together with elders of the three groups. The
  game writes Paakantyi, Mutthi Mutthi and Ngiyampaa.
  <https://www.nationalparks.nsw.gov.au/visit-a-park/parks/mungo-national-park>
  <https://www.nationalparks.nsw.gov.au/conservation-programs/mungo-national-park-joint-management-program>

## The climate when the game begins

Each of these was read as the paper's abstract, at the address given. The
papers themselves were not read.

- **The interior was at least 9 °C cooler on average between 45,000 and
  16,000 years ago than since 16,000 years ago.** From amino acids in dated
  emu eggshell from the continental interior. It is an average over that
  whole span, not a figure for any one time in it. Miller, Magee and Jull
  1997, *Nature* 385: 241.
  <https://ideas.repec.org/a/nat/nature/v385y1997i6613d10.1038_385241a0.html>
- **Lake Mega-Frome, the lakes Frome, Blanche, Callabonna and Gregory
  joined, was connected to Lake Eyre for the last time 50,000 to 47,000
  years ago; then came a final disconnection and a progressive drop in its
  level, which the authors call a major shift to aridity.** The abstract
  gives no date for the drop. Since 11 December 2026 the game shows the
  lake full until 45,000 years ago, on the grounds set out under "The
  great inland lake", below. It says the drying "coincided with" the arrival of
  people and the loss of the megafauna, and calls the cause contentious.
  It names tropical and Southern Ocean sources for the water at different
  times. Cohen and others 2011, *Geology* 39: 167.
  <https://apo.ansto.gov.au/dspace/handle/10238/3103>
- **Off south-western Australia, the dung fungus Sporormiella, a measure of
  how many large plant-eaters there were, is high from 150,000 to 45,000
  years ago and declines from 45,000 to 43,100.** The authors say this
  rules out climate change and points to people as the main cause. It is
  one record from one region. van der Kaars and others 2017, *Nature
  Communications* 8: 14142.
  <https://ideas.repec.org/a/nat/natcom/v8y2017i1d10.1038_ncomms14142.html>
- **Offshore from the Murray-Darling Basin, C4 plants made up 60 to 70 per
  cent of the cover from 58,000 to 44,000 years ago and 30 per cent by
  43,000, with more burning; the shift lasted about 3,000 years.** The
  authors place it directly after a megafaunal extinction at 48,900 to
  43,600 years ago, and conclude that the change in plants did not cause
  the extinction. Lopes dos Santos and others 2013, *Nature Geoscience* 6:
  627. <https://marineinfo.org/doc/publication/230799>
- **At the Last Glacial Maximum, about 21,000 years ago, the sea was about
  125 metres lower than today.** **Secondary:** "Last Glacial Maximum",
  Wikipedia. <https://en.wikipedia.org/wiki/Last_Glacial_Maximum>
  Lambeck, Rouby, Purcell, Sun and Sambridge 2014, "Sea level and global
  ice volumes from the Last Glacial Maximum to the Holocene", *Proceedings
  of the National Academy of Sciences* 111 (43): 15296-15303.
  <https://doi.org/10.1073/pnas.1411762111> "a slow fall to −134 m from 29
  to 21 ka BP" (read abstract, and searched the full text, at
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC4217469/>, 10 December 2026).
  **Differs:** the paper gives 134 metres below today's at 21,000 years
  ago, for the world as a whole, not 125. The date agrees.
  Primary sought 10 December 2026 for the 125: Wikipedia rests it on a US
  Geological Survey page (its fact sheet refused automated reading, 403)
  and on Fairbanks 1989 in *Nature* (not read), and gives 125 metres for
  the Bonaparte Gulf from Yokoyama and others 2001, *Palaeogeography,
  Palaeoclimatology, Palaeoecology* 165: 281, whose abstract in the ANU
  repository is cut short before any figure in metres.
- **What popular summaries add that the game does not repeat.** That the
  sea was over 100 metres lower at 45,000 years ago: that figure belongs to
  the glacial maximum, some 24,000 years later, and the game's 65 metres
  stands. That it was 8 to 9 °C cooler at 50,000 years ago and cooled
  further: the eggshell figure is an average from 45,000 years on. That the
  joined lake lasted until about 45,000 years ago: the abstract's dates are
  50,000 to 47,000 for its last connection to Lake Eyre. That westerlies
  and Coral Sea trade winds carried the rain: no page read says so. That
  most megafauna across the continent collapsed at 45,000 to 43,000: the
  two records are regional.
- **What the game does with this.** It tells it on the About page and in a
  note at Lake Callabonna. From its first season on, the game's rain thins
  and its big animals go: see "Deep time" below for what that rests on.
  The air is drawn no colder.
## Deep time: the sea, the rain, the lakes and the animals by year

The game runs from 48,000 years ago to about 250 years ago. `js/time.js`
holds the lines below. Read on 10 December 2026.

- **The sea from 35,000 years ago.** "A rapid final fall in global sea
  level of ∼40 m in <2,000 y at the onset of the glacial maximum ∼30,000 y
  before present"; "a slow fall to −134 m from 29 to 21 ka BP"; "the main
  phase of deglaciation occurred from ∼16.5 ka BP to ∼8.2 ka BP at an
  average rate of rise of 12 m⋅ka−1", fastest "at 14.5–14.0 ka BP at ≥40
  mm⋅y−1 (MWP-1A)"; "a progressive decrease in the rate of rise from 8.2
  ka to ∼2.5 ka BP"; after that "ocean volumes remained nearly constant".
  Lambeck, Rouby, Purcell, Sun and Sambridge 2014, "Sea level and global
  ice volumes from the Last Glacial Maximum to the Holocene", *PNAS*
  111(43): 15296–15303. The abstract and significance statement only. The
  paper covers the past 35,000 years.
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC4217469/>
- **The game's line for the sea**, in metres against today's: 48,000 and
  45,000 years ago −65; 31,000 −82; 29,000 −122; 21,000 −134; 16,500 −120; 14,500 −104;
  14,000 −84; 8,200 −20; 6,700 −4; 4,200 −1; 2,500 and after, 0. Straight
  between each. From the paper: the 40-metre fall, −134 at 21,000, the 12
  metres a thousand years from 16,500 to 8,200, the 20 metres or more in
  the 500 years from 14,500, and today's level from 2,500. **The game's
  own:** everything before 31,000 (the reading between 60 and 90 metres set
  out under "The land"), the level of −120 at 16,500 (the abstract gives no
  figure for the first of the rise), and the level at 8,200, which follows
  from the average rate. The levels at 6,700 and 4,200 were changed on 10
  December 2026 to the paper's own, set out below; until then the line had
  −5 at 6,500 and −3 at 5,000. "sea levels 5000 years ago were
  around 3m lower than present day": **Secondary:** "Past sea level",
  Wikipedia, which also says "about 130 metres" for the lowest stand and
  that sea levels have been "comparatively stable over the past 6,500
  years". <https://en.wikipedia.org/wiki/Past_sea_level>
  Primary for the last 6,700 years: Lambeck and others 2014, as above,
  Discussion and Conclusions: "The total global rise for the past 6.7 ka
  was ∼4 m", about 3 metres of it between 6,700 and 4,200 years ago (read
  full text, 10 December 2026).
  **Differs** (the game's line now follows the paper): the paper gives no figure at 5,000 years ago. Its figures
  put the sea about 4 metres below today's at 6,700 years ago and about 1
  metre below at 4,200, so somewhere near 2 metres below at 5,000, not 3,
  and nearer 4 than 5 at 6,500. Its lowest stand is 134 metres, not "about
  130". Primary sought 10 December 2026 for the Wikipedia sentence itself:
  it cites Blanchon 2011 in the *Encyclopedia of Modern Coral Reefs*
  (Springer), a book behind a paywall, not read.
- **Two figures for the lowest sea.** 134 metres is the paper's figure for
  the world. "In the Bonaparte Gulf of northwestern Australia, sea levels
  were about 125 metres lower than present": **Secondary:** "Last Glacial
  Maximum", Wikipedia. The game draws 134 and tells both.
  Primary sought 10 December 2026: Wikipedia cites Yokoyama, De Deckker,
  Lambeck, Johnston and Fifield 2001, "Sea-level at the Last Glacial
  Maximum: evidence from northwestern Australia to constrain ice volumes
  for oxygen isotope stage 2", *Palaeogeography, Palaeoclimatology,
  Palaeoecology* 165(3–4): 281–297, doi:10.1016/S0031-0182(00)00164-4.
  The publisher's page refused automated reading and the university
  repository shows only the first lines of the abstract, with the full
  text closed. The abstract of the companion paper (Yokoyama and others
  2000, *Nature* 406: 713–716, read at Europe PMC) gives no depth in
  metres. The figure of 125 stays on Wikipedia's word.
- **When the plains go under.** "sea levels rose and flooded the Bassian
  Plain to form Bass Strait at around 8,000 years ago"; "forming a westward
  embayment from 11,800 BP to 8700 BP"; "the basin rim was completely
  flooded by about 8000 BP". **Secondary:** "Bass Strait", Wikipedia.
  "until the shallow Torres Strait was last flooded around 8,000 years
  ago": **Secondary:** "Cape York Peninsula", Wikipedia. "Tasmania became
  separated from the mainland some 14,000 years ago", and Aboriginal
  Tasmanians "were isolated from the mainland from about 14,000 years ago":
  **Secondary:** "Prehistory of Australia", Wikipedia. The pages disagree,
  and the game says so. **In the game** nothing is set by hand: with its
  heights of 5 arc-minutes and its line for the sea, Tasmania is cut off
  between 8,500 and 8,250 years ago and New Guinea about 6,700 years ago. That is
  the game's model, not a date.
  <https://en.wikipedia.org/wiki/Bass_Strait>
  <https://en.wikipedia.org/wiki/Cape_York_Peninsula>
  <https://en.wikipedia.org/wiki/Prehistory_of_Australia>
  One primary was read for the plain to Tasmania: Hamacher, Nunn,
  Gantevoort, Taylor, Lehman, Law and Miles 2023, "The archaeology of
  orality: Dating Tasmanian Aboriginal oral traditions to the Late
  Pleistocene", *Journal of Archaeological Science* 159: 105819,
  doi:10.1016/j.jas.2023.105819: "we estimate the Bassian Land Bridge was
  finally submerged approximately 11,960 years Before Present (BP)." (read
  abstract only, university repository record, 10 December 2026).
  <https://research.usc.edu.au/esploro/outputs/journalArticle/The-Archaeology-of-Orality-Dating-Tasmanian/99741797602621>
  **Differs:** this is a third date for the cutting off of Tasmania, about
  12,000 years ago, against Wikipedia's 8,000 and 14,000. It is for the
  last dry crossing, from the depths of the sea floor; Wikipedia's 8,000
  is for the whole rim of the basin going under.
  Primary sought 10 December 2026 for the Wikipedia lines themselves. The
  embayment and "about 8000 BP" cite Blom and Alsop 1988, "Carbonate mud
  sedimentation on a temperate shelf: Bass Basin, southeastern Australia",
  *Sedimentary Geology* 60: 269–280, doi:10.1016/0037-0738(88)90124-8: no
  open copy or abstract found. The Torres Strait line cites a book
  (Mittermeier and others 2002, *Wilderness: Earth's last wild places*);
  a review of the Gulf of Carpentaria (Sloss and others 2018, university
  repository copy) came as a file the reader could not open. "Some 14,000
  years ago" cites Veth and O'Connor 2013 in *The Cambridge History of
  Australia*, volume 1, a book behind a paywall. The National Museum of
  Australia's page on the separation of Tasmania refused automated
  reading. None of these was read.
- **Colder and drier.** "About 30,000 years ago, sea levels began to
  fall"; "temperatures in the south-east of the continent dropped by as
  much as 9 degrees Celsius"; "the interior of Australia became more
  arid";
  "About 19,000 years ago temperatures and sea levels began to rise";
  "Sea levels stabilised at around their current level about 6,500 years
  ago"; "between 8,000 and 6,000 years ago thousands of islands in the
  Torres Strait and around the coast of Australia were formed"; fish and
  eel traps with "channels up to three kilometres long" in western
  Victoria "from about 6,500 years ago"; "New coastal societies emerged";
  the flooding "might have led to greater emphasis on territorial
  boundaries". **Secondary:** "Prehistory of Australia", Wikipedia.
  At the glacial maximum climates were "cooler and almost everywhere
  drier"; "In Australia, shifting sand dunes covered half the continent";
  "Interior Australia saw widespread aridity, evidenced by extensive dune
  activity and falling lake levels"; eastern forest gave way to "open
  woodland"; "In southwestern Western Australia, forests disappeared";
  North Stradbroke Island, the Flinders Ranges and Kangaroo Island stayed
  humid; in extreme cases, southern Australia among them, "rainfall could
  have been diminished by up to 90%". The page dates the maximum "between
  26,000 and 20,000 years ago" and says there are "no agreed dates".
  **Secondary:** "Last Glacial Maximum", Wikipedia.
  <https://en.wikipedia.org/wiki/Last_Glacial_Maximum>
  Primary sought 10 December 2026. The "Prehistory of Australia" lines
  cite books that are not open to read: Veth and O'Connor 2013, "The past
  50,000 years: an archaeological view", in *The Cambridge History of
  Australia*, volume 1 (pages 29–38); Flood 2019, *The Original
  Australians* (the line on territorial boundaries); and Ward 2010, *The
  Flooded Earth*. They stay on Wikipedia's word, the 9 degrees in the
  south-east, the islands, the traps and the coastal societies among
  them. Four lines of the two pages were checked against papers read on
  10 December 2026:
  - *The sea begins to fall about 30,000 years ago.* Lambeck and others
    2014, as above, full text: "followed by a rapid fall during 31–29 ka".
  - *Warming and rising from about 19,000.* Yokoyama, Lambeck, De Deckker,
    Johnston and Fifield 2000, "Timing of the Last Glacial Maximum from
    observed sea-level minima", *Nature* 406(6797): 713–716,
    doi:10.1038/35021035: "terminated the Last Glacial Maximum at 19,000
    +/- 250 years" (read abstract only, Europe PMC). **Differs:** Lambeck
    and others 2014 put it earlier: the ice begins to go at about 21,000
    to 20,000 years ago, with a first rise of 10 to 15 metres before
    18,000.
  - *The dates of the maximum.* Clark, Dyke, Shakun, Carlson, Clark,
    Wohlfarth, Mitrovica, Hostetler and McCabe 2009, "The Last Glacial
    Maximum", *Science* 325(5941): 710–714, doi:10.1126/science.1172873:
    "Nearly all ice sheets were at their LGM positions from 26.5 ka to 19
    to 20 ka" (read abstract only, Europe PMC). Wikipedia's own footnote
    for "26,000 and 20,000" is a paper on a climate model.
  - *Forest lost in the south-west.* Sniderman, Hellstrom, Woodhead,
    Drysdale, Bajo, Archer and Hatcher 2019, "Vegetation and Climate
    Change in Southwestern Australia During the Last Glacial Maximum",
    *Geophysical Research Letters* 46(3): 1709–1720,
    doi:10.1029/2018GL080832: "at ~28 ka forest cover was essentially
    eliminated", with trees coming back from about 17,500 (read abstract
    only, in the Semantic Scholar index; the publisher's page refused).
  - *The Flinders Ranges stayed humid.* Treble, Baker, Ayliffe, Cohen,
    Hellstrom, Gagan, Frisia, Drysdale, Griffiths and Borsato 2017,
    "Hydroclimate of the Last Glacial Maximum and deglaciation in southern
    Australia's arid margin interpreted from speleothem records (23–15
    ka)", *Climate of the Past* 13: 667–687, doi:10.5194/cp-13-667-2017:
    "the Flinders Ranges were relatively wet during the LGM and early
    deglaciation" (read abstract, publisher's page).
    <https://cp.copernicus.org/articles/13/667/2017/>
  Not read: Wikipedia's sources for the dry interior (Fitzsimmons and
  others 2013, *Quaternary Science Reviews* 74: 78–96), North Stradbroke
  Island (Petherick, Moss and McGowan 2017, *Quaternary International*
  432: 1–12) and Kangaroo Island (Forbes and others 2010,
  *Palaeogeography, Palaeoclimatology, Palaeoecology* 291: 319–327). All
  three are with one publisher, whose pages refused automated reading,
  and the open index tried holds no abstract for them. No primary
  can be named for "shifting sand dunes covered half the continent",
  "cooler and almost everywhere drier", the open woodland in the east,
  "up to 90%" or "no agreed dates": the page gives those sentences no
  footnote.
- **The game's line for the rain is its own.** The rain everywhere is
  scaled against the game's pattern at the start: 1 from 48,000 to 45,000
  years ago,
  0.86 at 30,000, 0.62 at 21,000, 0.7 at 16,500, and 1 from 10,000 on. No
  source read gives a figure for the whole land, and the same page says
  some places stayed humid, which the game does not show. The game's start
  is itself today's pattern, though the same page says country that is now
  desert was wetter 60,000 to 40,000 years ago. The air is drawn no colder
  and the plants on foot do not change.
- **The Willandra Lakes.** "the lakes were full of deep relatively fresh
  water between 50,000 and 19,000 years ago", then came "periods of
  fluctuating water levels, before the lakes finally dried up".
  **Secondary:** "Willandra Lakes Region", Wikipedia. "Lake Mungo has been
  dry for approximately 20,000 years"; "Around 14,000 years ago, the
  Willandra Creek ... ceased to flow", which "resulted in the lakes
  permanently drying out"; and a "mega-lake" between 22,700 and 24,700
  years ago. **Secondary:** "Lake Mungo", Wikipedia, which gives three
  different dates for the drying. **In the game** the four lakes are lakes
  until 19,000 years ago and dry ground after. The rising and falling, and
  the mega-lake, are not shown.
  Primary for the creek and the mega-lake: Fitzsimmons, Stern,
  Murray-Wallace, Truscott and Pop 2015, "The Mungo Mega-Lake Event,
  Semi-Arid Australia: Non-Linear Descent into the Last Ice Age,
  Implications for Human Behaviour", *PLOS ONE* 10(6): e0127008,
  doi:10.1371/journal.pone.0127008: "This regime persisted until ca. 14 ka
  when the major inflow channel, the Willandra Creek" stopped flowing,
  and the lakes have stayed dry since; the creek is an old channel of the
  Lachlan River. The mega-lake is put at 24,000 years ago, with a mean age
  of 23,700 give or take 1,000, which is Wikipedia's 22,700 to 24,700; it
  stood up to 5 metres above the usual full lake (read full text,
  10 December 2026).
  <https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0127008>
  **Differs:** the paper has the lakes dry only since about 14,000 years
  ago, and still filling and drying by turns around 21,800 (give or take
  3,400). That does not fit "dry for approximately 20,000 years", which
  has no footnote on Wikipedia's page.
  Primary sought 10 December 2026 for "between 50,000 and 19,000 years
  ago" and the "fluctuating water levels": Wikipedia takes both from the
  New South Wales State Heritage Register, "Willandra Lakes", item H01010.
  That page and UNESCO's page for the Willandra Lakes Region refused
  automated reading, and the Australian Government's World Heritage page
  did not answer. Not read; those two lines stay **Secondary**.
- **The big animals by year.** "Australia lost more than 90% of its
  megafauna around 50–40,000 years ago"; the thylacine "became extinct on
  mainland Australia and New Guinea approximately 3,600–3,200 years ago",
  its estimated extinction "around 3,200 years ago, synchronous with that
  of Tasmanian devil"; dingoes were "a contributing factor" and "larger
  factors were the intense human population growth, technological
  advances, and the abrupt change in the climate"; "it survived into the
  1930s on the island of Tasmania". **Secondary:** "Thylacine", Wikipedia.
  One study had all mainland megafauna gone "approximately 46,000 years
  ago", and "these results were subsequently disputed"; Genyornis "is
  believed to have gone extinct 40,000 years ago", and when it vanished
  "is still an open question"; "A surprisingly late date of 33-37 kya is
  known for a Zygomaturus specimen from the Willandra Lakes Region";
  people "appear to have rapidly eliminated the megafauna of Tasmania
  about 41,000 years ago". **Secondary:** "Australian megafauna",
  Wikipedia. <https://en.wikipedia.org/wiki/Thylacine>
  <https://en.wikipedia.org/wiki/Australian_megafauna>
  The primaries behind these lines, each read on 10 December 2026:
  - *Nine in ten.* Prideaux, Gully, Couzens, Ayliffe, Jankowski, Jacobs,
    Roberts, Hellstrom, Gagan and Hatcher 2010, "Timing and dynamics of
    Late Pleistocene mammal extinctions in southwestern Australia", *PNAS*
    107(51): 22157–22162, doi:10.1073/pnas.1011073107: "Australia lost
    >90% of its larger species by around 40 thousand years (ka) ago" (read
    abstract, Europe PMC). **Differs:** the paper says "by around" 40,000
    years ago, not "around 50–40,000", and "larger species", not
    megafauna.
  - *The thylacine on the mainland.* White, Saltré, Bradshaw and Austin
    2018, "High-quality fossil dates support a synchronous, Late Holocene
    extinction of devils and thylacines in mainland Australia", *Biology
    Letters* 14(1): 20170642, doi:10.1098/rsbl.2017.0642: "estimating that
    the mainland devil and thylacine extinctions occurred between 3179 and
    3227 years BP." (read abstract only, Europe PMC; the full text at PMC
    asked for a browser check). **Differs:** the paper's estimate is about
    3,200 years ago for the mainland, with the youngest fossil dates about
    3,500; the abstract gives no range of 3,600 to 3,200 and no date for
    New Guinea. Primary sought for New Guinea: none found.
  - *Why.* Prowse, Johnson, Bradshaw and Brook 2014, "An ecological regime
    shift resulting from disrupted predator–prey interactions in Holocene
    Australia", *Ecology* 95(3): 693–702, doi:10.1890/13-0746.1: "This
    approach identified human intensification as the most probable cause"
    (read abstract only, Europe PMC). The abstract glosses intensification
    as "population growth and technological advances", names climate
    change, "particularly increased ENSO variability", as working with it,
    and says the extinctions "have been widely attributed" to the dingo.
    It does not itself call the dingo a contributing factor.
  - *Tasmania.* Department of Natural Resources and Environment Tasmania,
    "Tasmanian Tiger": "The last known thylacine died in Hobart Zoo on 7th
    September, 1936." (read institution page). The same page says the
    dingo "may have contributed" to the loss from the mainland and New
    Guinea.
    <https://nre.tas.gov.au/wildlife-management/fauna-of-tasmania/mammals/carnivorous-marsupials-and-bandicoots/tasmanian-tiger>
  - *46,000 years ago.* Roberts, Flannery, Ayliffe, Yoshida, Olley,
    Prideaux, Laslett, Baynes, Smith, Jones and Smith 2001, "New ages for
    the last Australian megafauna: continent-wide extinction about 46,000
    years ago", *Science* 292(5523): 1888–1892,
    doi:10.1126/science.1060264: "infer extinction across the continent
    around 46,400 years ago" (read abstract only, Europe PMC).
  - *Disputed.* Wroe, Field, Archer, Grayson, Price, Louys, Faith, Webb,
    Davidson and Mooney 2013, "Climate change frames debate over the
    extinction of megafauna in Sahul (Pleistocene Australia-New Guinea)",
    *PNAS* 110(22): 8777–8781, doi:10.1073/pnas.1302698110: "as many as 50
    of the 88 known extinct megafaunal taxa are absent from fossil
    records" after the ice age before the last; firm evidence of overlap
    with people for only about 8 to 14 kinds (read full text, PMC).
    <https://pmc.ncbi.nlm.nih.gov/articles/PMC3670326/>
  - *Genyornis at 40,000.* **Differs:** Wikipedia's source for "gone
    extinct 40,000 years ago" is a news report (ABC News, 31 May 2010).
    Miller and others 2016, under "Genyornis" below, puts the end at about
    47,000 years ago and finds no shell clearly younger than 50,000, give
    or take 5,000. "Still an open question" has no footnote on the page.
  - *Zygomaturus.* Westaway, Olley and Grün 2017, "At least 17,000 years
    of coexistence: Modern humans and megafauna at the Willandra Lakes,
    South-Eastern Australia", *Quaternary Science Reviews* 157: 206–211,
    doi:10.1016/j.quascirev.2016.11.031. Primary sought 10 December 2026:
    the publisher's page refused automated reading and no open copy or
    abstract was found. Not read; the date stays on Wikipedia's word.
  - *Tasmania at 41,000.* Turney, Flannery, Roberts, Reid, Fifield,
    Higham, Jacobs, Kemp, Colhoun, Kalin and Ogle 2008, "Late-surviving
    megafauna in Tasmania, Australia, implicate human involvement in their
    extinction", *PNAS* 105(34): 12150–12153,
    doi:10.1073/pnas.0801360105: "some Tasmanian megafauna survived until
    at least 41 ka" (read abstract only, Europe PMC). The abstract calls
    its results consistent with extinction by people, most probably by
    hunting; "rapidly eliminated" is Wikipedia's wording.
- **The game's rule for the animals is its own.** Genyornis, Diprotodon,
  Procoptodon, Thylacoleo, Wonambi and Quinkana turn up in fewer and fewer
  places from the start and in none from 40,000 years ago; Zygomaturus at
  Lake Mungo until 33,000; the thylacine on the mainland and in New Guinea
  until 3,200, and in Tasmania to the end. One date for six kinds is a
  convenience: no source read dates each. The Tasmanian date of 41,000 is
  not used, since the game claims no big animal for Tasmania but the
  thylacine.
- **The dingo.** "The dingo reached Australia about 4,000 years ago."
  Australian Museum, "Dingo": "introduced to Australia, probably by Asian
  seafarers, about 4,000 years ago" (read institution page, 10 December
  2026). <https://australian.museum/learn/animals/mammals/dingo/>
  Also: "Prehistory of Australia", Wikipedia, where the sentence has no
  footnote of its own. The oldest dated
  bones, about 3,300 years, are under "The dingo, the cold, burning and
  far smoke" below. The game draws the dingo from 4,000 years ago.
- **The chronicle** (`CHRONICLE` in `js/time.js`). Thirteen dated entries,
  each told once when the years pass it, each with its source on the card.
  They draw on the entries above and on ones already in this file: the
  south-western core (van der Kaars 2017), Budj Bim (Matchan 2020 by way of
  AuScope), Warreen Cave, the shell beads (Balme and O'Connor 2017), the
  Mungo footprints (Australian Museum) and the accounts of the sea (Nunn
  and Reid 2015). "Four metres in a hundred years" is the paper's 40
  millimetres a year multiplied out.
- **A generation is the game's own.** Twenty-five years is a round figure
  chosen for the game. So is everything a generation does: that a band
  stays in the country within about 55 kilometres of its camp; that such
  country keeps 40 people where there is water in every season and plenty
  to eat, 30 or 20 where there is less, and 14 where water fails in one
  season; that the band moves a third of the way there or less each
  generation; that where water fails in two seasons or more the band walks
  to the nearest water that lasts within about 420 kilometres and a third
  of its people die; that a band whose camp the sea covers moves to the
  nearest dry ground and loses no one; and that the band knows the country
  around its camp and keeps the rest only as long as someone who walked it
  lives. Nothing read for the game says where people went in the dry
  years or what it cost them, and the game's cards say so.
- **The end.** The game stops at 250 years ago, a round figure for 1788.
  Its last card is "What came of it", sourced under "Food, hunting,
  landmarks and the field book". "The peoples of this land are here still"
  rests on the joint management of Mungo National Park and the other
  present-day sources in this file.
- **Not read.** Wikipedia's "Torres Strait" gave no date for the flooding
  in the part read. "Lake Carpentaria" redirects to "Cape York Peninsula".
  "Holocene climatic optimum" says only "significantly wetter conditions in
  Africa, Australia and Japan", with no date for Australia, and is not
  used. Refuges for people in the dry years are not on any page read.

## Genyornis

- **The eggshell and its dates: scorched shell between about 54,000 and
  44,000 years ago, no shell younger than about 45,000, the scorching
  "likely" from people's fires, "presumably to cook the eggs".**
  **Secondary:** University of Colorado Boulder, "Ancient extinction of
  giant Australian bird points to humans", 28 January 2016, reporting
  Miller and others 2016, "Human predation contributed to the extinction of
  the Australian megafaunal bird Genyornis newtoni ~47 ka", *Nature
  Communications* 7:10496, doi:10.1038/ncomms10496.
  <https://www.colorado.edu/asmagazine/2016/01/28/ancient-extinction-giant-bird-points-humans>
  The paper itself, on nature.com, refuses automated reading; its open
  copy at Europe PMC was read instead. Miller, Magee, Smith, Spooner,
  Baynes, Lehman, Fogel, Johnston, Williams, Clark, Florian, Holst and
  DeVogel 2016, as titled above: "Dating by three methods restricts their
  occurrence to between 53.9 and 43.4 ka, and likely before 47 ka." (read
  full text, Europe PMC copy PMC4740177, 10 December 2026). The paper also
  has the burnt shell at more than 200 sites and the fires as "presumably
  made to cook the eggs".
  <https://www.ebi.ac.uk/europepmc/webservices/rest/PMC4740177/fullTextXML>
  **Differs:** the paper's window for scorched shell ends at 43,400 years
  ago, not about 44,000, and it adds "likely before 47 ka": burnt shell is
  "unlikely to be younger than 47.5 ka". For all Genyornis shell, from
  nearly 2,000 places, it says none is clearly younger than 50,000 years,
  give or take 5,000; 45,000 is the young end of that, not the figure. And
  it is firmer than "likely" on the cause: it concludes that natural
  wildfire could not have made the burn patterns.
- **The skull from Lake Callabonna, found in 2019: a tall upper jaw shaped
  like a goose's, a wide gape, a casque on the head, kin to waterfowl; about
  230 kilograms.** Flinders University, "'Giga-goose' shows its face",
  4 June 2024, reporting McInerney, Blokland and Worthy 2024 in *Historical
  Biology*, doi:10.1080/08912963.2024.2308212.
  <https://news.flinders.edu.au/blog/2024/06/04/giga-goose-shows-its-face/>
- **More than two metres tall; the eggshell is Genyornis and not a giant
  malleefowl (argued in 2016, settled by proteins in 2022); remains from
  South Australia and New South Wales.** Height and finds: Australian
  Museum, "Genyornis newtoni": "Genyornis was over two metres tall and
  would have weighed from 220-240 kilograms."; it lists fossils from Lake
  Callabonna, Baldina Creek, Mount Gambier, Salt Creek and Naracoorte
  Caves in South Australia and from Wellington Caves and Cuddie Springs in
  New South Wales (read institution page, 10 December 2026).
  <https://australian.museum/learn/australia-over-time/extinct-animals/genyornis-newtoni/>
  The eggshell: Demarchi, Stiller, Grealy, Mackie, Deng, Gilbert, Clarke,
  Legendre, Boano, Sicheritz-Pontén, Magee, Zhang, Bunce, Collins and
  Miller 2022, "Ancient proteins resolve controversy over the identity of
  Genyornis eggshell", *PNAS* 119(43): e2109326119,
  doi:10.1073/pnas.2109326119. The eggs are those of the wider group that
  holds Genyornis "and not of the megapode (Megapodiidae, crown
  Galliformes)" (read full text, first 100,000 characters, Europe PMC copy
  PMC9995833, 10 December 2026). It names the challenge it answers as
  Grellet-Tinner, Spooner and Worthy 2016, *Quaternary Science Reviews*
  133: 147–164, which gave the shell to "an extinct large megapode such as
  Progura". Primary sought 10 December 2026 for the 2016 paper itself: no
  open copy found, not read.
  <https://www.ebi.ac.uk/europepmc/webservices/rest/PMC9995833/fullTextXML>
  Also: "Genyornis", Wikipedia. <https://en.wikipedia.org/wiki/Genyornis>
- **The game's choice.** The game begins 48,000 years ago, inside the dated
  range of the scorched eggshell and near the end of the unscorched record
  (50,000 years, give or take 5,000). The note says the bird is near its
  end when the game begins.
  Where it turns up (Lake Callabonna always, and about one
  place in three of the dry country) is the game's rule, not a finding. No
  find is claimed at Lake Mungo. Its colours are a guess.
## The Dreaming

- **What the Dreaming is; the word and its translation; Jukurrpa (Warlpiri)
  and Manguny (Martu Wangka); "everywhen" and W. E. H. Stanner's essay (written 1953, printed 1956; see "Stanner on the Dreaming" below);
  that it is passed on by telling and carries law and knowledge of Country;
  that it is not a religion and Ancestral Beings are not gods.** Common
  Ground, "The Dreaming", written by the Common Ground team, published
  27 May 2019. Common Ground describes itself as a First Nations
  not-for-profit. <https://www.commonground.org.au/article/the-dreaming>
- **Where the English word comes from: "dream times" first in print in
  1896, in the report of the Horn Scientific Expedition, as Gillen's
  rendering of Alcheringa; Carl Strehlow's answer that the word did not mean
  dream; Stanner's choice of "The Dreaming" in 1953.** **Secondary:** Colin
  Dean, *The Australian Aboriginal 'Dreamtime' (Its History, Cosmogenesis
  Cosmology and Ontology)*, Gamahucher Press, West Geelong, 1996, pages 12
  to 18, from a copy Rick supplied on 10 December 2026; and "The Dreaming",
  Wikipedia, which gives Gillen's and Spencer's first names, the spelling
  Arrernte, and Strehlow's Arrernte contacts explaining altjira as eternal
  and without beginning. Dean notes that another writer gives the first use
  to a German missionary at Hermannsburg. Dean and Stockton date Stanner's
  essay 1953; Common Ground gives 1956. The game's page says only "the essay
  named below".
  <https://en.wikipedia.org/wiki/The_Dreaming>
  The 1896 printing, read 10 December 2026: Gillen, F. J. 1896, "Notes
  on Some Manners and Customs of the Aborigines of the McDonnell Ranges
  Belonging to the Arunta Tribe", in Spencer, B. (ed.), *Report on the
  Work of the Horn Scientific Expedition to Central Australia*, Part IV,
  Anthropology, Dulau, London, and Melville, Mullen and Slade, Melbourne,
  pages 161-186. On page 185, of the people's ancestors in the distant
  past: "which really means in the dream-times" (read full text of the
  Internet Archive's scan, as machine-read text, 10 December 2026).
  <https://archive.org/details/reportonworkofho04horn>
  **Differs** (the game's words now follow this, changed 10 December 2026): the report prints the word with a hyphen, dream-times, not
  as two words. It stands in Gillen's own paper, in the part Spencer
  edited. On page 177 the scan's text spells the Arrernte word
  Alchurringa and glosses it as long ago; the spelling Alcheringa is not
  in that paper as read. The report cannot itself show that this was the
  first time in print.
  That the translation was disputed: Green, J. 2012, "The Altyerre Story:
  'Suffering Badly by Translation'", *The Australian Journal of
  Anthropology* 23(2): 158-178, doi:10.1111/j.1757-6547.2012.00179.x. The
  abstract says that putting Alcheringa into English as dream-times
  "sparked a debate" (read abstract only, from the publisher's
  record at Crossref, 10 December 2026; it names neither Strehlow nor
  Stanner). <https://api.crossref.org/works/10.1111/j.1757-6547.2012.00179.x>
  Primary sought 10 December 2026 for Strehlow's answer and Stanner's
  date: Carl Strehlow's own volumes and Stanner's essay were not found in
  a copy open to reading. Those two stay on Dean and Wikipedia.
- **"Dreaming" as a mistranslation of an Arrernte phrase better put as
  originating from eternity (citing T. G. H. Strehlow 1978); that Aboriginal
  people in many areas prefer "the Law".** Eugene Stockton, "The Dreaming in
  Australian Aboriginal culture", *The Way*, pages 148-156. The copy gives
  no volume or year. Stockton is described there as a priest who has also
  been an archaeologist. From a copy Rick supplied.
  <https://www.theway.org.uk/Back/40Stockton.pdf>
- **What the game does not take from those two.** Dean's book is
  self-published and of its time. It retells creation stories region by
  region from early ethnographies, and it passes judgement on Aboriginal
  thought in words the game will not repeat. Only its history of the English
  word is used, and that is checked against a second page. Stockton writes
  as a Catholic priest and reads the Dreaming through Christian theology.
  Only his two points about the word are used. His account of dadirri, the
  deep listening described by Miriam-Rose Ungunmerr, is left for her own
  writing to tell.
- **Wilgie Mia: in the Weld Range near Cue; the largest and deepest historic
  Aboriginal ochre mine in Australia; in use for 27,000 to 40,000 years;
  significant and sacred to the Wajarri Yamatji people and their neighbours;
  the ochre said to be the blood of a red kangaroo; on the National Heritage
  List since 2011.** **Secondary:** "Wilgie Mia", Wikipedia, which gives no
  dating method for the age. The game's position is the page's, 26.967
  degrees south and 117.650 east.
  <https://en.wikipedia.org/wiki/Wilgie_Mia>
  Primaries read 10 December 2026 for three of those facts. Whose place
  it is: Yamatji Marlpa Aboriginal Corporation, "Weld Range National
  Heritage Listing": "The Wajarri Yamatji people are the Traditional
  Owners of the Weld Range and its famous ochre mine, Wilgie Mia." The
  page says people have mined ochre there for thousands of years and
  gives no figure (read institution page).
  <https://www.ymac.org.au/case-studies/weld-range-national-heritage-listing/>
  Where it is: the same corporation's notice of 25 February 2011, "Weld
  Range added to the National Heritage List", puts the range about sixty
  kilometres north-west of Cue (read institution page).
  <https://www.ymac.org.au/weld-range-added-to-the-national-heritage-list/>
  The listing: Western Australia's inHerit heritage database, "Wilgie
  Mia", gives National Heritage List, registered 24 February 2011 (read
  institution page).
  <https://inherit.dplh.wa.gov.au/Public/Inventory/Details/fe406b18-6e70-46dd-abc5-589b6d16d695>
  Primary sought 10 December 2026 for the rest: none of those pages says
  largest and deepest, gives 27,000 to 40,000 years, or tells of the
  ochre; the Australian Government's National Heritage page for the place
  refuses automated reading. Those three stay on Wikipedia, and the
  ochre's telling rests on Joan Martin, next.
- **Joan Martin's telling: taught by her Uncle Tom, her mother and her Aunty
  Eva; "Wilgi Mia" at Cue, with Widi country next to Cue and going east; the
  red ochre as the blood of the red kangaroo; people coming from Queensland
  for it; one story she says she will not go into.** *Joan Martin (Yaarna):
  A Widi Woman*, as told to Bruce Shaw, Aboriginal Studies Press (AIATSIS),
  2011, chapter 6, "Dreaming stories", pages 76-80, read from the
  publisher's sample chapter, which Rick supplied. The title and publisher
  are from the AIATSIS shop page. The game quotes one sentence of hers, of
  ten words, and points to the book for the rest.
  <https://shop.aiatsis.gov.au/products/joan-martin-yaarna>
- **What the game does not take from that chapter.** She tells of a stone in
  the lake now called Lake Moore, of the snake Beemarra and its track, of
  the echidna, and of the Bungarra and the Emu. The game retells none of
  them and marks none of their places. She says that only special people
  would see the stone, and that part of the snake's story is not for telling.
- **Tjukurpa: the foundation of Anangu culture, law and "religious
  philosophy"; not written down; passed on to the right people; the secret
  and sacred parts stay with senior Anangu; much is shared with visitors;
  Anangu are Yankunytjatjara and Pitjantjatjara people.** Parks Australia,
  Uluru-Kata Tjuta National Park, "Tjukurpa" and "Anangu culture", written
  in Anangu's voice. The park is jointly managed by Anangu and the
  Australian Government.
  <https://uluru.gov.au/discover/culture/tjukurpa/>
  <https://uluru.gov.au/discover/culture>
- **Budj Bim as a Gunditjmara Ancestral Being and the volcano; the story
  "intimately related" to the eruption; the eel traps at least 6,600 years
  old.** Budj Bim Cultural Landscape, "Gunditjmara Culture & People" and
  "World Heritage". The site names Gunditj Mirring Traditional Owners
  Aboriginal Corporation, Winda-Mara Aboriginal Corporation and Parks
  Victoria as partners. It gives the eruption as "around 30,000 years ago".
  <https://www.budjbim.com.au/about-us/our-culture/>
  <https://www.budjbim.com.au/about-us/world-heritage/>
- **The eruption dated to 36,900 years, give or take 3,100; the "if" about
  the story.** Matchan, E. L., Phillips, D., Jourdan, F. and Oostingh, K.
  2020, "Early human occupation of southeastern Australia: New insights
  from 40Ar/39Ar dating of young volcanoes", *Geology* 48(4): 390-394,
  doi:10.1130/G47166.1. The abstract gives the Budj Bim eruption age as
  "36.9 ± 3.1 ka (95% confidence interval)", and Tower Hill's as 36.8 ±
  3.8 ka. It says that if oral traditions about Budj Bim or its lava
  landforms reflect volcanic activity, they could be read as some of the
  oldest in existence (read abstract only, from the publisher's record at
  Crossref, 10 December 2026; the journal page refused automated
  reading). <https://api.crossref.org/works/10.1130/G47166.1>
  Also: AuScope, "Uncovering a new layer of history in southwest
  Victoria", 4 May 2020, a release on the paper.
  <https://auscope.org.au/posts/uncovering-history-in-southwest-victoria>
- **The Mungo footprints, about 20,000 years old, and Leanne Mitchell's
  words.** Australian Museum, "Mungo footprint mould", quoting the 2018
  short film *No Distance Between Us*. The museum writes
  "Barkandji/Paakantji, Ngiyampaa, and Mutthi Mutthi".
  <https://australian.museum/learn/first-nations/unsettled/unsettled-introduction/mungo-footprint-mould/>
- **Accounts of the sea coming in: Spencer Gulf (Narungga, spelt Narrangga
  in the account), Fitzroy Island and Green Island (Yidindji), 21 places in
  all, "plausible" in most cases, more than 7,000 years.** Nunn and Reid,
  "Ancient Aboriginal stories preserve history of a rise in sea level",
  *The Conversation*, 12 January 2015; and Nunn and Reid 2016, "Aboriginal
  Memories of Inundation of the Australian Coast Dating from More than 7000
  Years Ago", *Australian Geographer* 47(1): 11-47,
  doi:10.1080/00049182.2015.1077539 (abstract read, not the full paper).
  <https://theconversation.com/ancient-aboriginal-stories-preserve-history-of-a-rise-in-sea-level-36010>
  <https://hdl.handle.net/1959.11/22097>
- **Kangaroo Island (Ngarrindjeri, Ngurunderi), the Tiwi Islands (Tiwi), and
  the age ranges for each place.** **Secondary:** Upton, "Ancient Sea Rise
  Tale Told Accurately for 10,000 Years", *Scientific American*, 26 January
  2015, reporting Nunn and Reid's early results.
  <https://www.scientificamerican.com/article/ancient-sea-rise-tale-told-accurately-for-10-000-years/>
  Primary sought 10 December 2026: the place-by-place ages are in the
  body of Nunn and Reid 2016 (above), of which only the abstract is open,
  and of Nunn, P. 2016, "Australian Aboriginal traditions about coastal
  change reconciled with postglacial sea-level history: a first
  synthesis", *Environment and History* 22(3): 393-420,
  doi:10.3197/096734016X14661540219311. That paper's abstract, on the
  University of the Sunshine Coast's repository, names "Kangaroo Island,
  South Australia" and Bathurst and Melville Islands among its six
  places, and gives 7,500 to 13,400 years for all six together. It gives
  no age for each place and does not name the peoples. The repository
  holds an open copy of the accepted paper, but the reading tool could
  not turn the PDF into text. A person could read it there.
  <https://research.usc.edu.au/esploro/outputs/journalArticle/Australian-Aboriginal-traditions-about-coastal-change/99449365002621>
- **A caution.** Some of the coastal accounts reached print through
  outsiders who wrote them down, not through the nations themselves. The
  game repeats one or two sentences of each, as the studies give them, and
  no more. Port Phillip Bay, Rottnest Island and the Wellesley Islands are
  in the same studies and are left off the map, because the pages read did
  not name whose accounts they are.
- **That the four coastal places are sea today and dry land in the game** is
  worked out from the heights, and `tools/check.mjs` checks it.

## Great landforms

Each is a landmark on the map and a shape on foot.

**Their shapes (changed 11 December 2026).** Until this date each was a
flat picture, the game's own drawing, the same from every side. Nine of
the ten are now solid forms made from height data (`tools/forms.py`,
`data/forms.png`, `js/forms.js`).
- **The heights.** The same Terrarium terrain tiles as the map (see "The
  land"), at zooms 11 to 13. Mapzen's notes on its sources say the tiles
  on land at these zooms are from the Shuttle Radar Topography Mission,
  30 metres apart with a nominal quality of 90 metres (Tilezen, Joerd,
  "Data sources", read 11 December 2026). The heights are of the ground
  today. The game uses them for every year: that these rocks and ranges
  stood much as they do 48,000 years ago is the game's assumption, safe
  for rock this old but not for the ice on Nemangkawi, whose surface
  the data gives as it is now.
- **What the game does to them.** For each landform it takes a square of
  128 by 128 points and averages nine heights into each. A point is 20
  metres across at Kandimalal, 53 at Uluṟu, 66 at Watarrka, 100 at Kata
  Tjuṯa, 117 at Burringurrah, 156 at Kosciuszko and Nemangkawi, and 203
  at Ikara and the Bungle Bungles. Nothing finer than a point is in the
  game: no cave, ledge, pool or marking.
- **Above what.** The game keeps only what stands above the ground around
  each landform. For eight of them that ground is a smooth surface carried
  inward from the heights on a circle round it. For Watarrka, a cliff at
  the edge of a range that runs on, it is one low level, and the range is
  faded out toward the edge of the circle: the rounded far side of it in
  the game is that fade and is not the real range. The lowest twentieth
  of each is brought down to nothing so that it has a clear foot, and low
  ground standing apart from it is left out. The three mountains,
  Kosciuszko, Nemangkawi and Ikara, are cut from their ranges in the same
  way, at 10 to 13 kilometres from their middles.
- **How high they come out.** Uluṟu 331 metres (its entry below gives 348),
  Kata Tjuṯa 473, the Bungle Bungles 284, Kandimalal 28, Ikara 782,
  Burringurrah 669, Kosciuszko 1,024, Watarrka 223, Nemangkawi 1,569. Each
  is a little lower than the true figure because a point is an average.
- **Colour.** Each has the plain colours of its old drawing: a darker
  one on steep faces, a lighter one on gentler ground. Kosciuszko has a
  wooded foot and the season's snow; Nemangkawi has forest below and ice
  on its gentler high ground; the Bungle Bungles have a dark band to
  every sixteen metres of a steep face, after the banding of their
  domes. Where each colour falls is the game's own. The sun and the sky
  of the game light them, and far ones are paled by the air between.
- **Karlu Karlu** keeps its flat drawing (`js/art.js`, `landform`). Its
  boulders are a few metres across, smaller than a point of the data.

**On foot.** Each stands in one place and the walk stops at its foot.
- **Place.** Each stands where the height data puts it. If the camp would
  fall on a landform, or nearer than the walk may come, the game sets the
  landform back along the line from the camp, to 250 metres beyond where
  the walk stops. That is the game's own, and it means a landform can
  stand up to its own width from its true place for a camp begun on it.
- **How near.** The walk stops 30 metres outside the foot, which on each
  bearing is the farthest point of the landform from its middle. That is
  the game's own. Where a place's people or its park ask for distance,
  the walk stays farther back (`HELD_BACK` in `js/forms.js`): Uluṟu, 3.5
  kilometres from its middle from a little west of north round to a
  little south of east, because the park asks that the north-east face
  be pictured only from far off; Kata Tjuṯa on every side, 3 kilometres
  from its foot, because Aṉangu ask that sensitive sites there not be
  photographed; Watarrka on every side, a kilometre from its foot,
  because part of the gorge is a sacred site; Karlu Karlu on every side,
  because most of the reserve is a registered sacred site. Each reason
  is from the place's own entry below. No source sets these distances.
  The game widened Uluṟu's from the north-east quarter when the rock
  became a solid form, because a solid face can be seen from beside it.
- **Pace.** In the Explore view the pace on foot can be set: a walk, or a
  stride of a third of a day's walk, one, three or seven days' walk in
  the game's day. A day's walk is the game's 24 kilometres. These are
  aids to looking around and stand for nothing in the record.

- **Uluṟu: arkose; began to form about 550 million years ago; the softer
  rock eroded away "over the last 300 million years".** Parks Australia,
  Uluṟu-Kata Tjuṯa National Park, "Geology".
  <https://uluru.gov.au/discover/nature/geology/>
  **348 m high; perimeter 9.4 km; ownership returned on 26 October 1985;
  shared decision-making; Aṉangu do not climb it; the chain removed in
  2019; people in the area more than 10,000 years ago; coordinates.**
  Height and perimeter: Parks Australia, Uluṟu-Kata Tjuṯa National Park,
  "Uluṟu": "It stands 348 metres high and has a circumference of 9.4 km."
  (read institution page, 10 December 2026). The park's management plan
  gives "about 340 metres above the surrounding plain" and the same 9.4
  kilometres (Director of National Parks, *Uluru-Kata Tjuta National Park
  Management Plan 2010-2020*, "Natural values", read in part).
  <https://uluru.gov.au/discover/highlights/uluru/>
  <https://www.legislation.gov.au/F2010L00057/asmade/2010-01-08/text/original/epub/OEBPS/document_1/document_1.html>
  The return of ownership: the park's "History" page: "On 26 October
  1985, the Governor-General of Australia returned the title deeds to the
  park to Aṉangu" (read institution page, 10 December 2026).
  <https://uluru.gov.au/discover/history/>
  Shared decision-making: the park's "Joint management" page says a board
  of management makes the major decisions, and that eight of its twelve
  members are Aboriginal members nominated by Traditional Owners (read
  institution page, 10 December 2026).
  <https://uluru.gov.au/about/joint-management/>
  The climb: the park's "Uluṟu climb closure" page: "The Uluṟu climb
  closed permanently from 26 October 2019." It says that climbing was not
  generally permitted under Tjukurpa, and that signs asked visitors on
  behalf of Aṉangu not to climb. It does not say in so many words that
  Aṉangu do not climb, and it does not say the chain was taken down (read
  institution page, 10 December 2026).
  <https://uluru.gov.au/discover/history/uluru-climb-closure/>
  **Differs** (the game's words now follow this, changed 10 December 2026): on how long people have been here, the park's "History"
  page says Aboriginal people have lived in the area around Uluṟu and Kata
  Tjuṯa for at least 30,000 years, not more than 10,000. Its "Amazing
  facts" page says more than 30,000 years for Central Australia.
  <https://uluru.gov.au/discover/highlights/amazing-facts/>
  **Secondary:** for the chain removed in 2019 and the coordinates,
  "Uluru", Wikipedia. Primary sought 10 December 2026: the park's pages on
  the climb, history and culture, and its 2010 plan, do not mention the
  chain coming down; news sites report it but are not primary. No primary
  was sought for the coordinates.
  Also: "Uluru", Wikipedia. <https://en.wikipedia.org/wiki/Uluru>
  That the rock stood in the game's season much as it does now is the
  game's inference from those dates.
- **How Aṉangu ask Uluṟu and Kata Tjuṯa to be pictured.** The park's
  photography page: the details of sensitive sites "are equivalent to sacred
  scripture for Aṉangu"; images of them should not be viewed elsewhere, so
  photographing them is prohibited; of the north-east face, photographers
  are asked to "only take wide shots from a distance"; photos or videos of
  the park used for commercial purposes or public display need a media
  permit. The page speaks of photographs and video, not drawings. The game
  uses no photograph or video of the park. Its shapes are drawn from
  nothing captured there, from far off, with no surface detail.
  <https://uluru.gov.au/things-do/activities/photography/>
  <https://uluru.gov.au/discover/culture/respecting-culture>
- **Kata Tjuṯa: 36 domes; conglomerate; Mount Olga 1,066 m above sea level;
  25 km west of Uluṟu; the name means "many heads".** Director of National
  Parks, *Uluru-Kata Tjuta National Park Management Plan 2010-2020*,
  "Natural values": "Kata Tjuta comprises 36 rock domes of varying sizes
  made from a sedimentary rock called conglomerate." It gives the highest
  dome as about 500 metres above the plain, or 1,066 metres above sea
  level, and does not name it (read in part, on the Federal Register of
  Legislation, 10 December 2026).
  <https://www.legislation.gov.au/F2010L00057/asmade/2010-01-08/text/original/epub/OEBPS/document_1/document_1.html>
  The name: Parks Australia, Uluṟu-Kata Tjuṯa National Park, "Kata
  Tjuṯa": "‘Kata Tjuṯa’ is a Pitjantjatjara term that means ‘many heads’."
  The page also has the 36 domes, and gives their height as up to 546
  metres above the plain (read institution page, 10 December 2026).
  <https://uluru.gov.au/discover/highlights/kata-tjuta/>
  That the mountain is registered as Kata Tjuta / Mount Olga: Northern
  Territory Place Names Register, extract 15673, which puts it at 25.3009
  degrees south and 130.7373 east (read institution page, 10 December
  2026). <https://www.ntlis.nt.gov.au/placenames/print_extract.jsp?id=15673>
  **Secondary:** for 25 km west of Uluṟu, "Kata Tjuta", Wikipedia. Primary
  sought 10 December 2026: the park's pages and the part of the 2010 plan
  read give no distance; the Australian Government's heritage page for the
  park refuses automated reading. The register's position for Mount Olga
  is about 30 km from the game's point for Uluṟu, so 25 km may be measured
  from edge to edge. The maintainer should check.
  Also: "Kata Tjuta", Wikipedia. <https://en.wikipedia.org/wiki/Kata_Tjuta>
- **Karlu Karlu: granite boulders; the name "translates as 'round
  boulders'"; shaped by weathering; some split by thermal stress; most of
  the reserve a Registered Sacred Site; handed back in October 2008 and
  jointly managed; the Kaytetye, Warumungu, Warlpiri and Alyawarre; "Only a
  handful of stories are considered suitable to tell to uninitiated
  visitors."** **Secondary:** "Karlu Karlu / Devils Marbles Conservation
  Reserve", Wikipedia. The page gives no age for the boulders' shapes.
  <https://en.wikipedia.org/wiki/Karlu_Karlu_/_Devils_Marbles_Conservation_Reserve>
  Primaries read 10 December 2026 for the handing back and the peoples.
  Central Land Council, "Devils Marbles handed back to traditional
  owners", media release, 28 October 2008: the title was handed over "at
  a ceremony at the site, 100 km south of Tennant Creek today (Tuesday 28
  October 2008)." It calls the place one of the most significant sacred
  sites for Warumungu, Kaytetye, Warlpiri and Alyawarr people, and says
  the land trust would lease it to the Northern Territory Government for
  99 years so that it stays a park under joint management (read
  institution page). <https://www.clc.org.au/?p=7862>
  The Australian Government's release of the same day, "Major NT landmark
  returned to Traditional Owners", says the site is "shared by the
  Warumungu, Kaytetye, Warlpiri and Alyawarra people." (read institution
  page).
  <https://formerministers.dss.gov.au/14867/major-nt-landmark-returned-to-traditional-owners/>
  The name: Northern Territory Place Names Register, extracts 12336 and
  23548, which call Karlu Karlu the local indigenous name for the feature
  and the area, and give no translation (read institution pages).
  <https://www.ntlis.nt.gov.au/placenames/print_extract.jsp?id=12336>
  Primary sought 10 December 2026 for the rest (granite and how it
  weathered and split, "round boulders", the Registered Sacred Site, and
  the quoted line about stories): the Northern Territory Government's
  park page, its news page and its 2009 joint management plan all
  refused automated reading. Those stay on Wikipedia.
- **The Bungle Bungle Range: up to 578 m; a plateau of Devonian sandstone
  eroded over 20 million years; formation "not yet completely understood";
  banding from cyanobacteria and iron oxide; the Bungle Bungles Aboriginal
  Corporation holding native title for the Jaru, Gija (or Kija) and Malngin
  people.** The rock and its wearing down: IUCN World Heritage Outlook,
  "Purnululu National Park": "Devonian-age quartz sandstone eroded over a
  period of 20 million years". It gives the towers as rising 250 metres
  above the grasslands around them (read institution page, 10 December
  2026). <https://worldheritageoutlook.iucn.org/node/1123>
  The banding: Western Australia's Department of Biodiversity,
  Conservation and Attractions, "Purnululu National Park World Heritage
  Area", which puts the grey bands down to cyanobacteria and says: "The
  orange bands are oxidised iron compounds that have dried out too
  quickly for the cyanobacteria to grow." (read institution page,
  10 December 2026). <https://dbca.wa.gov.au/node/394>
  Native title: Kimberley Land Council, "'28 Years in the Making':
  Traditional Owners Celebrate Recognition of Rights On-Country at
  Purnululu National Park", 2 June 2023, which records "the establishment
  of the Bungle Bungles Aboriginal Corporation to look after the native
  title rights" and gives the holders' language identities as Kija, Jaru
  and Malgnin, in that spelling (read institution page, 10 December
  2026). The department's own magazine has "Jaru, Gija and Malngin".
  <https://www.klc.org.au/newsroom/2023/6/2/28-years-in-the-making-traditional-owners-celebrate-recognition-of-rights-on-country-at-purnululu-national-park>
  <https://www.dbca.wa.gov.au/landscope/spring-2023/purnululu-national-park>
  **Differs** (the game's words now follow this, changed 10 December 2026): the game's note adds that the park is run together with
  its traditional owners. The Kimberley Land Council's page on the park
  says Traditional Owners are pushing to develop a joint management plan
  with the State Government, so one was not yet in place when that page
  was written. <https://www.klc.org.au/whl-project/purnululu>
  **Secondary:** for up to 578 m, for the plateau, and for formation "not
  yet completely understood", "Purnululu National Park", Wikipedia.
  Primary sought 10 December 2026: the pages above and the park's own
  pages give no 578 and no such doubt; UNESCO's pages and the Federal
  Court's judgment refuse automated reading.
  Also: "Purnululu National Park", Wikipedia.
  <https://en.wikipedia.org/wiki/Purnululu_National_Park>
- **Kandimalal (Wolfe Creek Crater): 875 m across; 60 m from rim to floor;
  a meteorite of about 15 m; "less than 120,000 years old" in the text and
  about 150,000 in the page's summary box; named by the Djaru (Jaru)
  people; "multiple Dreaming stories about the formation of the crater".**
  The name and the stories: Western Australia's Department of
  Biodiversity, Conservation and Attractions, Explore Parks WA, "Wolfe
  Creek Crater": "The crater is known as “Kandimalal” in the Jaru
  language." The page says Jaru Elders refer to several stories relating
  to the crater, and the park's page names Jaru people as its Traditional
  Owners (read institution pages, 10 December 2026).
  <https://exploreparks.dbca.wa.gov.au/site/wolfe-creek-crater>
  <https://exploreparks.dbca.wa.gov.au/park/wolfe-creek-crater-national-park>
  The age: Barrows, T. T., Magee, J., Miller, G. and Fifield, L. K. 2019,
  "The age of Wolfe Creek meteorite crater (Kandimalal), Western
  Australia", *Meteoritics & Planetary Science* 54(11): 2686-2697,
  doi:10.1111/maps.13378: "the most likely age of the crater is 120 ± 9
  ka" (read abstract only, from the publisher's record at Crossref,
  10 December 2026). <https://api.crossref.org/works/10.1111/maps.13378>
  **Differs** (the game's words now follow this, changed 10 December 2026): on the age, the paper's abstract gives a most likely age
  of 120,000 years, give or take 9,000, with 137,000 as the most its
  buried-sand dates allow. It does not say less than 120,000, and it does
  not give 150,000. The park's own page says around 300,000 years ago. By
  any of these the crater was there when the game begins.
  **Differs:** on the width, the park's page says the crater is 880
  metres across, not 875. The University of Wollongong's release on the
  paper gives an average of 892 metres. The game's note, as read late on
  10 December 2026, already says about 880.
  **Secondary:** for the meteorite of about 15 m, University of
  Wollongong, "New study reveals secrets of Wolfe Creek Crater", 2019, a
  release on the paper, which says "about 15 metres in diameter". For 875
  m and for 60 m from rim to floor, "Wolfe Creek Crater", Wikipedia.
  Primary sought 10 December 2026: the abstract and the park's pages give
  no depth and no size for the meteorite; the full paper was not tried at
  its publisher, Wiley, which is reported to refuse automated reading,
  and three university repository records for it refused.
  <https://www.uow.edu.au/media/2019/new-study-reveals-secrets-of-wolfe-creek-crater.php>
  Also: "Wolfe Creek Crater", Wikipedia.
  <https://en.wikipedia.org/wiki/Wolfe_Creek_Crater>
- **Ikara (Wilpena Pound): Rawnsley Quartzite and Bonney Sandstone of the
  Ediacaran Period; a synclinal basin, not a volcano; St Mary Peak 1,171 m;
  Ikara meaning "meeting place" in Adnyamathanha; co-managed with
  Adnyamathanha people; some ask walkers to stop short of the peak.**
  The name, the peak and the park's running: National Parks and Wildlife
  Service South Australia, "Ikara-Flinders Ranges National Park": "Today,
  the Adnyamathanha people translate the word Wilpena as Ikara meaning
  'meeting place'." The page gives St Mary Peak as 1171 m above sea
  level, says the park is co-managed by a board of Adnyamathanha and
  departmental representatives, and says the Adnyamathanha people would
  prefer that visitors do not climb to the summit of the peak. It says
  the higher walls of the pound are quartzite (read institution page,
  10 December 2026).
  <https://www.parks.sa.gov.au/parks/ikara-flinders-ranges-national-park>
  **Differs** (the game's words now follow this, changed 10 December 2026): in one small way. The park's page puts the request about
  the peak as the preference of the Adnyamathanha people, not of some of
  them, and does not itself call the peak sacred. The page calls the
  pound a remnant valley floor of an old mountain range, and does not
  use the word syncline.
  **Secondary:** for Rawnsley Quartzite and Bonney Sandstone, the
  Ediacaran Period, the synclinal basin, and not a volcano, "Wilpena
  Pound", Wikipedia. Primary sought 10 December 2026: the park's page
  and South Australia's pages on the Flinders Ranges World Heritage
  nomination do not name the rock units or the fold; the state's
  geological catalogue and a university thesis record refused automated
  reading, and the park's management plan is a PDF the reading tool
  could not turn into text.
  Also: "Wilpena Pound", Wikipedia.
  <https://en.wikipedia.org/wiki/Wilpena_Pound>
- **Not told.** No story of any of these places is told. Mount Augustus
  (Burringurrah) was read and left out for now.
## Art, ochre and the sky

- **The rule for pictures (set by Rick Seufert, 10 December 2026).** The
  game depicts ancient art that is already shown to the public, so that it
  is seen and remembered. It draws a picture only where the people the art
  belongs to, or a park that works with them, open the art to visitors or
  have published it themselves. Each picture is a likeness drawn in code for
  the game (`js/art.js`), not a copy of a photograph. Each is given with its
  place, its people, its age and its source, and with a plain line on the
  year from which the game has it on its rock. The game draws no Ancestral Beings
  and no human figures, nothing its custodians ask people not to share, and
  no made-up design in an Aboriginal style. Where a place is not open to
  visitors (Nawarla Gabarnmang), there are words and no picture.
- **What the guidance says, and where the game stands against it.**
  Designs, symbols, stories and sacred material are Indigenous Cultural and
  Intellectual Property. The guidance is to collaborate with traditional
  owners and seek their free, prior and informed consent for any use, to
  keep secret and sacred material out, to credit custodians and to share
  benefit. The principles named are respect, self-determination, consent and
  consultation, interpretation, cultural integrity, secrecy and privacy,
  attribution, benefit sharing, maintaining First Nations culture, and
  recognition and protection. This is guidance, not law: "Australian law
  currently does not specifically protect ICIP". The game has not asked the
  owners of the pictures it draws. It keeps to what they show in public,
  credits them, leaves secret and sacred material out, and says on its
  Dreaming page that a picture will be changed or taken down if they ask.
  That falls short of the guidance, and this file says so. Arts Law Centre
  of Australia, "Indigenous Cultural and Intellectual Property (ICIP)",
  reviewed 2024.
  <https://www.artslaw.com.au/information-sheet/indigenous-cultural-intellectual-property-icip-aitb/>
- **The harm of imitation.** Indigenous Art Code, "Fake Art Harms Culture":
  work in an Indigenous style with no connection to a community
  misappropriates culture and takes income from Aboriginal artists.
  <https://indigenousartcode.org/fake-art-harms-culture/>
- **If the game is ever to carry new Aboriginal art or music,** the same
  guidance says how: commission or license it from Aboriginal artists, with a written
  agreement, credit and payment. Creative Australia's protocols are the
  practical guide; its page was not readable by automated fetch.
- **Dot painting on board began at Papunya in 1971.** Papunya Tula Artists,
  "History": "The Papunya Tula Art Movement began in 1971" (read
  institution page, 10 December 2026).
  <https://papunyatula.com.au/pages/history>
  National Gallery of Victoria, "Papunya Tula": in 1971 people began to
  "paint on any available materials, including hardboards and floor tiles"
  (read institution page, 10 December 2026).
  <https://www.ngv.vic.gov.au/explore/collection/conservation/caring-for-first-nations-collections/papunya-tula/>
  The year and the boards are from those two pages. Neither uses the word
  "dot", so that word still rests on: **Secondary:** "Papunya Tula",
  Wikipedia. <https://en.wikipedia.org/wiki/Papunya_Tula>
  Primary sought 10 December 2026: the National Museum of Australia's two
  pages on Papunya refused automated reading (HTTP 403).
- **The X-ray style goes back to 2000-1000 BCE; the oldest firmly dated rock
  painting is the fragment from Nawarla Gabarnmang at 28,000 years; the
  oldest painting still in place is a macropod in the Kimberley, about
  17,300 years, dated in 2021.** The macropod: Finch and others 2021,
  *Nature Human Behaviour* 5(3): 310-318, cited in full in the next entry:
  "one painting of a kangaroo is securely dated to between 17,500 and
  17,100 years" (read full text, the accepted manuscript, 10 December
  2026). Its middle value is 17,300 years, and the repository dates the
  paper 22 February 2021. <https://hdl.handle.net/11343/355979>
  The fragment: B. David, B. Barker, F. Petchey, J.-J. Delannoy, J.-M.
  Geneste, C. Rowe, M. Eccleston, L. Lamb and R. Whear 2013, "A 28,000
  year old excavated painted rock from Nawarla Gabarnmang, northern
  Australia", *Journal of Archaeological Science* 40(5): 2493-2501,
  doi:10.1016/j.jas.2012.08.015: "This represents the oldest confirmed
  pictograph in Australia." (read abstract only, in the repository records
  of James Cook University and the University of Waikato, 10 December
  2026). <https://researchonline.jcu.edu.au/37163/>
  **Differs** (the game's words now follow the abstract, changed 10 December 2026): the abstract does not say "firmly dated". It calls the find
  part of a charcoal design, likely to be about 28,000 years old, on a
  small slab fallen from the ceiling, and says its layers bound it only to
  between 15,600 and 45,600 cal BP. Finch and others 2021 say of this
  fragment, and of one other dug up elsewhere and put at about 40,000
  years, that neither is unambiguously classed as a painted rock art
  motif. The X-ray style: **Secondary:** "Indigenous Australian art",
  Wikipedia. <https://en.wikipedia.org/wiki/Indigenous_Australian_art>
  Primary sought 10 December 2026: the Metropolitan Museum essay cited
  below returned HTTP 429 to automated reading three times. The entry
  below quotes it, from an earlier reading, for 2000 B.C. alone.
- **The Kimberley kangaroo: on the Unghango clan estate in Balanggarra
  Country in the north-eastern Kimberley; dated by radiocarbon on mud wasp
  nests under and over the paint; the Balanggarra Aboriginal Corporation as
  partner; the words of its chair, Cissy Gore-Birch, given in paraphrase.**
  Damien Finch, Andrew Gleadow, Janet Hergt, Pauline Heaney, Helen Green,
  Cecilia Myers, Peter Veth, Sam Harper, Sven Ouzman and Vladimir A.
  Levchenko 2021, "Ages for Australia's oldest rock paintings", *Nature
  Human Behaviour* 5(3): 310-318, doi:10.1038/s41562-020-01041-0: "c.
  17,300-year-old painting of a kangaroo is the oldest in situ rock
  painting radiometrically dated in Australia" (read full text, the
  accepted manuscript in the University of Melbourne's repository, 10
  December 2026). <https://hdl.handle.net/11343/355979>
  The paper gives the age as between 17,500 and 17,100 years, with 17,300
  the middle value, from radiocarbon dates on three wasp nests over the
  painting and three under it. It puts its eight sites in the
  north-eastern Kimberley. It thanks the Balanggarra Aboriginal
  Corporation, its rangers and Traditional Owners for permission to work
  on their Country, and says the corporation gave support in kind for the
  fieldwork and issued research permits with the Kimberley Land Council.
  It says the corporation reviewed a draft and agreed that the
  images in the paper can be published. The paper thanks Augustine
  Unghango and family but does not use the words "Unghango clan estate",
  and it does not carry Cissy Gore-Birch's words. **Secondary:** for those
  two, University of Western Australia news, 23 February 2021, a
  university release on the paper, which gives the age as 17,000 years.
  <https://www.uwa.edu.au/news/article/2021/february/scientists-date-australias-oldest-rock-shelter-painting>
  The release does not say where the shelter is. The paper says its
  samples came from eight sites up to 16 km apart in Drysdale River
  National Park, and that the Balanggarra Traditional Owners asked that
  the places of the sites not be disclosed. So the game's diamond is set
  at the coordinates of Drysdale River National Park only to stand for
  the north-east Kimberley, and the page says so. The likeness is drawn
  after the photograph at the head of that news page: an animal in outline
  with its body filled by strokes. Which way the real animal faces, its
  size and the colour of its paint are not stated on the page read, and the
  drawing is the game's own in those.
- **Ubirr: open to walkers, with ranger talks; a thylacine painted near the
  main gallery; the animal "believed to have become extinct on the mainland
  2,000-3,000 years ago"; fish, turtles, goanna and other food animals;
  X-ray paintings of the last 1,500 years; some paintings in Kakadu up to
  20,000 years old; the act of painting mattering more than the painting;
  some paintings only for people with the right knowledge; Bininj/Mungguy;
  paintings that tell of creation, the Rainbow Serpent among them.** Kakadu
  National Park (Parks Australia).
  <https://kakadu.gov.au/things-do/activities/rock-art/>
  <https://kakadu.gov.au/things-do/activities/rock-art/ubirr/>
  <https://kakadu.gov.au/things-do/activities/walks/ubirr-walk/>
  Coordinates: **Secondary:** "Ubirr", Wikipedia.
  <https://en.wikipedia.org/wiki/Ubirr>
  Primary sought 10 December 2026: the park's rock art page gives no
  coordinates, and a web search found no entry for Ubirr in the Northern
  Territory Place Names Register.
  The park's pages read set no rule on pictures of the art. The likeness is
  drawn after "Ubirr rock art Jul2013 17.jpg" by Dave Pape, dedicated to the
  public domain, on Wikimedia Commons. The photograph is not used.
  <https://commons.wikimedia.org/wiki/File:Ubirr_rock_art_Jul2013_17.jpg>
- **What the game does not draw at Ubirr.** The paintings of creation that
  the park names (Mabuyu, the Narmarrkan Sisters, the Rainbow Serpent) and
  the paintings of people, including the figures painted over and beside
  the fish.
- **The X-ray style: internal organs and bone structure shown; a silhouette
  "often in white" with the inside added "in red or yellow"; ochre pigments
  and charcoal; early work showing backbone, ribs and organs, later work
  muscle, body fat and optic nerves; "thought to have developed around 2000
  B.C." and continuing to the present; sacred images of ancestral beings as
  well as "fish and animals that were important food sources"; painters
  expressing their relationships with the natural and supernatural worlds;
  Ubirr as a camp for the wet season.** Jennifer Wagelie, "X-ray Style in
  Arnhem Land Rock Art", Heilbrunn Timeline of Art History, Metropolitan
  Museum of Art, October 2002.
  <https://www.metmuseum.org/essays/x-ray-style-in-arnhem-land-rock-art>
- **Most X-ray paintings at Ubirr "from the freshwater period, within the
  last 1,500 years", showing "fish, waterfowl, mussels, wallabies, goanna,
  echidnas and yams"; pigments crushed on a stone palette and mixed with
  water; brushes of human hair, reeds, feathers and chewed sticks; the art
  showing "animals they still hunt".** Kakadu National Park, as above.
  **Barramundi, catfish, mullet, goanna, snake-necked turtle, pig-nosed
  turtle, a ringtail possum and wallaby in the main gallery.**
  **Secondary:** "Ubirr", Wikipedia. **Animals painted "to increase their
  abundance and to ensure a successful hunt".** **Secondary:** "Kakadu
  National Park", Wikipedia, of rock art in general and not of the X-ray
  style alone. <https://en.wikipedia.org/wiki/Kakadu_National_Park>
  Primary sought 10 December 2026, for the list of animals and for the
  reason: the park's rock art page, read again, has neither; an older park
  note on Ubirr held at agriculture.gov.au did not answer in three tries.
- **What the sources read do not say about X-ray painting.** That it taught
  how to butcher, share out or cook an animal, or which parts are best to
  eat. That is often said, and the game does not say it.
- **The five X-ray likenesses.** Each is drawn in code after a photograph of
  a painting at Ubirr on Wikimedia Commons, in the category "Ubirr rock
  art": a banded fish after "Ubirr Rock Art004a.jpg", a yellow fish after
  "(1)Ubirr-3.jpg", a deep-bodied fish after "(1)Ubirr-7.jpg", a yellow
  turtle after "Ubirr rock art Jul2013 06.jpg" and a white turtle after
  "Ubirr rock art Jul2013 26.jpg". The photographs are not used. The game
  does not say which kind of fish each is: no page read matches a painting
  to a species. The inner lines of each likeness are simplified, and are
  the game's own in their detail. No wallaby, goanna, echidna or bird is
  drawn, because no photograph found was clear enough to draw one from.
  <https://commons.wikimedia.org/wiki/Category:Ubirr_rock_art>
- **Images taken in Kakadu and commercial use.** Wikimedia Commons carries a
  notice that images captured in Kakadu National Park cannot be used for
  commercial gain without a permit, under the Environment Protection and
  Biodiversity Conservation Regulations 2000. The game is free, uses no
  such image, and only draws after them. If the game is ever sold, this
  needs a second look.
- **Murujuga: the engravings made by taking away the outer millimetres of
  red-brown iron oxide; the thylacine among the subjects.** The thylacine:
  Department of Biodiversity, Conservation and Attractions (Western
  Australia), Explore Parks WA, "Murujuga National Park": "Check out the
  engravings of Thylacines (Tasmanian tiger)." (read institution page, 10
  December 2026). <https://exploreparks.dbca.wa.gov.au/park/murujuga>
  How the engravings were made: **Secondary:** "Burrup Peninsula",
  Wikipedia. <https://en.wikipedia.org/wiki/Burrup_Peninsula>
  Primary sought 10 December 2026: the department's page and the Murujuga
  Aboriginal Corporation's pages do not say how; UNESCO's page for the
  listing refused automated reading (HTTP 403); the Commonwealth heritage
  pages at dcceew.gov.au did not answer.
  **The 700-metre boardwalk at Nganjarli; tours led by rangers of the
  Murujuga Aboriginal Corporation, who are Traditional Custodians; the
  request not to photograph or share pictures of faces or humanoid figures;
  some sites closed under Aboriginal lore and custom.** Murujuga Aboriginal
  Corporation. <https://murujuga.org.au/our-land/national-park/>
  <https://murujuga.org.au/rock-art-tours-and-cultural-training/>
  The corporation spells the place Nganjarli; Wikipedia has Ngajarli. The
  game's thylacine there is drawn from the description alone and copies no
  one engraving. A photograph of a Murujuga engraving on Wikimedia Commons
  carries a note that it is culturally restricted; it was not opened or
  used.
- **The emu at Elvina: the engraving in Ku-ring-gai Chase National Park "in
  the same pose and orientation as the Emu in the Sky"; the Guringai
  people.** Ray P. Norris 2016, "Dawes Review 5: Australian Aboriginal
  Astronomy and Navigation", *Publications of the Astronomical Society of
  Australia*, doi:10.1017/pasa.2016.25: "the orientation of the emu on the
  ground mirrors that of the emu in the sky above it" (read full text of
  the author's copy, arXiv:1607.02215, in its parts on the Emu and on the
  Sydney engravings, 10 December 2026).
  <https://arxiv.org/abs/1607.02215>
  The review puts the engraving near the Elvina Track, calls the park once
  home to the Guringai people, and says the place of the engraved legs is
  like that of the Emu in the Sky. "The same pose" is Wikipedia's wording.
  The review says the two line up at the time of year when emus are laying
  their eggs. Ray P. Norris and Duane W. Hamacher 2009, "The Astronomy of
  Aboriginal Australia", in D. Valls-Gabaud and A. Boksenberg (eds), *The
  Role of Astronomy in Society and Culture*, Proceedings IAU Symposium
  260, Cambridge University Press, pages 39-47,
  doi:10.1017/S1743921311002122, says the same (read full text,
  arXiv:0906.0155, 10 December 2026). <https://arxiv.org/abs/0906.0155>
  The same two authors are more guarded in 2013, in "Australian
  Aboriginal Astronomy: Overview", arXiv:1306.0971, read in full, where
  the engraving is one "which may depict" the Emu. Also: "Australian
  Aboriginal astronomy", Wikipedia.
  <https://en.wikipedia.org/wiki/Australian_Aboriginal_astronomy>
  **That the Emu stands over the engraving in this way in autumn; the place
  of the engraving; the tracing the likeness is drawn after.** Barnaby
  Norris and Ray Norris, 2006, on Wikimedia Commons, licensed CC BY-SA 4.0.
  The game redraws the outline and uses neither the photograph nor the
  tracing itself.
  <https://commons.wikimedia.org/wiki/File:Emu_in_the_Sky_with_a_tracing_of_the_Rock_Engraving_superimposed.tif>
  **How Sydney engravings were made (holes with a pointed stone or shell,
  joined into a groove about 2 cm deep and wide); "around 5,000 years, with
  some possibly as old as 7,000".** The holes and the joining of them:
  Aboriginal Heritage Office (of the councils of northern Sydney),
  "Identifying Aboriginal Sites": "They were made by drilling a series of
  holes in turn which were then connected to form a line." (read
  institution page, 10 December 2026).
  <https://www.aboriginalheritage.org/sites/identification/>
  Woollahra Municipal Council, "Pictures in stone": the outlines were
  probably made by "hitting the rock surface with sharp stones to make
  small holes", and in some the holes were joined into a groove by rubbing
  with a stone (read institution page, 10 December 2026).
  <https://www.woollahra.nsw.gov.au/Community/Our-Community/Aboriginal-and-Torres-Strait-Islander-Peoples/Aboriginal-Heritage/pictures-in-stone>
  **Differs** (the game now gives both, changed 10 December 2026): on the age. The council's page says most engravings around
  Sydney are hard to date, and estimates that most are over 200 years old
  and many more than 2,000. No primary page read gives 5,000 or 7,000
  years. The shell, the 2 cm and the ages of 5,000 and 7,000 years still
  rest on: **Secondary:** "Sydney rock engravings", Wikipedia.
  <https://en.wikipedia.org/wiki/Sydney_rock_engravings>
  Primary sought 10 December 2026 for those three: neither page above nor
  Norris 2016 gives them, and a web search found no museum or park page
  that does.
  **The Aboriginal Heritage walk; "Please don't touch or interfere with the
  artworks"; "It's not known how old some of this art is."** NSW National
  Parks and Wildlife Service.
  <https://www.nationalparks.nsw.gov.au/things-to-do/walking-tracks/aboriginal-heritage-walk>
  The Sydney engravings also include Ancestral figures, Baiame and
  Daramulan among them. The game draws neither. The name Guringai was first
  given as those pages give it. A page read later says the park "gets its
  name from the Guringai Aboriginal people who were long thought to be the
  traditional owners" and that "more contemporary research suggests that
  this was not the case". The game now says so and names no one for the
  place. The research: Aboriginal Heritage Office, "Filling a Void:
  history of word 'Guringai'", the office's page on its review of 2015,
  which calls the word "a term created by Fraser in 1892 to define a
  super-tribe" (read institution page, 10 December 2026). It finds that
  early Europeans recorded no widely understood name for the language or
  people of the area, says the use of Guringai in any spelling is not
  warranted, and advises clan names for local areas.
  <https://www.aboriginalheritage.org/history/filling-a-void-history-of-word-guringai/>
  That the park takes its name from the word: **Secondary:** "Ku-ring-gai
  Chase National Park", Wikipedia.
  <https://en.wikipedia.org/wiki/Ku-ring-gai_Chase_National_Park>
  Primary sought 10 December 2026: the office's page does not speak of
  the park's name.
- **Not drawn, for want of a source read.** Carnarvon Gorge and the
  shelters of Gariwerd: the park pages refused automated reading, and
  Wikipedia did not say what is painted where. Bunjil's Shelter shows an
  Ancestral Being and is left for Rick to decide.
- **Each picture comes onto its rock in its own year.** Until 10 December
  2026 the game showed them all from its first season with a line saying
  so. Now see "Tracks to read, what a camp leaves, and art in its own
  year", below.
- **Nawarla Gabarnmang: Jawoyn country; the meaning of the name; charcoal
  from the lowest layer at 45,180 years, give or take 910; "at least 44,000
  years"; the painted slab with ash dated to 27,631 years, give or take 717;
  worn hematite crayons from Malakunanja II (Madjedbebe) and Nauwalabila 1
  in layers 45,000 to 60,000 years old.** Jawoyn country and the oldest
  date: B. David, J.-M. Geneste, R. Whear, J.-J. Delannoy, M. Katherine,
  B. Gunn, C. Clarkson, H. Plisson, P. Lee, F. Petchey, C. Rowe, B.
  Barker, L. Lamb, W. Miller, S. Hoerlé, D. James, É. Boche, K. Aplin, I.
  McNiven, T. Richards, A. Fairbairn and J. Matthews 2011, "Nawarla
  Gabarnmang, a 45,180±910 cal BP site in Jawoyn Country, southwest
  Arnhem Land plateau", *Australian Archaeology* 73: 73-77. Its dates are
  on "individual pieces of charcoal reliably associated with stone
  artefacts" (read abstract only, in James Cook University's repository
  record, whose own title has "Gabarmang" and "Southeast", 10 December
  2026). The abstract gives a run of dates reaching back to 45,180±910
  cal BP and does not say which layer the oldest is from.
  <https://researchonline.jcu.edu.au/37170/>
  The slab: David and others 2013, *Journal of Archaeological Science*
  40(5): 2493-2501, doi:10.1016/j.jas.2012.08.015, cited in full under the
  X-ray style above: part of a charcoal design "likely to be c. 28,000
  years old", on a small slab fallen from the ceiling of the shelter in
  Jawoyn country (read abstract only, 10 December 2026).
  <https://researchonline.jcu.edu.au/37163/>
  **Differs:** the abstract gives no ash and no 27,631±717. It bounds the
  design by its layers only to between 15,600 and 45,600 cal BP, and it
  speaks of a design in charcoal. A later chapter by the same team says
  the site "was first occupied around 50,000 years ago": B. David, J.-J.
  Delannoy, R. Gunn and others 2017, "Dating painted Panel E1 at Nawarla
  Gabarnmang, central-western Arnhem Land plateau", chapter 11 of *The
  Archaeology of Rock Art in Western Arnhem Land, Australia*, Terra
  Australis 47, ANU Press (read most of the full text, 10 December 2026).
  <https://press-files.anu.edu.au/downloads/press/n3991/html/ch11.xhtml>
  The meaning of the name, "at least 44,000 years", the ash and its date,
  and the crayons still rest on: **Secondary:** "Gabarnmung", Wikipedia.
  <https://en.wikipedia.org/wiki/Gabarnmung>
  Primary sought 10 December 2026: none of the three texts above gives
  them in the parts read; the publishers' pages for the two papers
  refused automated reading (HTTP 403), and so did a university copy of
  the 2011 paper (HTTP 405).
- **Ochre "crayons" in the lowest levels at Madjedbebe.** Clarkson and
  others in *The Conversation*, 2017 (above).
- **Murujuga: over a million engravings; the thylacine among them; the five
  groups and the Murujuga Aboriginal Corporation; "generally estimated" at
  40,000 to 50,000 years; World Heritage, July 2025.** Department of
  Biodiversity, Conservation and Attractions (Western Australia), Explore
  Parks WA, "Murujuga National Park": "With an estimated one to two
  million images," (read institution page, 10 December 2026). The page
  names engravings of thylacines, names the Ngarluma, Yindjibarndi,
  Yaburara, Mardudhunera and Wong-Goo-Tt-Oo peoples, says the Murujuga
  Aboriginal Corporation stands for those five groups and owns the park,
  and says the Murujuga Cultural Landscape was put on the World Heritage
  List in July 2025. <https://exploreparks.dbca.wa.gov.au/park/murujuga>
  Murujuga Aboriginal Corporation, "About the Murujuga Cultural
  Landscape": "Some of the petroglyphs are estimated to be more than
  50,000 years old" (read institution page, 10 December 2026). Its
  "Summary" page says the World Heritage Committee decided to inscribe
  Murujuga in July 2025.
  <https://murujuga.org.au/world-heritage/about-the-murujuga-cultural-landscape/>
  <https://murujuga.org.au/world-heritage/summary/>
  **Differs** (the game now gives the corporation's and the department's figures, changed 10 December 2026): on the age. The corporation says more than 50,000 years for
  some engravings, and the department says the art holds at least 47,000
  years of human life. Neither gives 40,000 to 50,000, which is
  Wikipedia's. On the number, the department says one to two million and
  the corporation up to 2 million, where the entry has over a million.
  Neither page gives a dating method, so the game still calls the age an
  estimate. That the sea is about 90 kilometres away in the game is worked
  out from the heights. Also: "Burrup Peninsula", Wikipedia.
  <https://en.wikipedia.org/wiki/Murujuga>
- **The emu in the dark lanes of the Milky Way: the head is the Coalsack
  beside the Southern Cross, the body and legs follow the dark rift towards
  Scorpius; Gugurmin as the Wiradjuri name.** The head and the body: Ray
  P. Norris and Duane W. Hamacher 2009, "The Astronomy of Aboriginal
  Australia", in D. Valls-Gabaud and A. Boksenberg (eds), *The Role of
  Astronomy in Society and Culture*, Proceedings IAU Symposium 260,
  Cambridge University Press, pages 39-47,
  doi:10.1017/S1743921311002122: "The emu's body stretches down to the
  left towards Scorpius, dominating the southern Milky Way." (read full
  text, arXiv:0906.0155, 10 December 2026). The paper says the Coalsack, a
  dark cloud close to the Southern Cross, is to many groups the head of
  the Emu. It names the body and not the legs. Norris 2016, cited under
  the emu at Elvina above, has the Coalsack as the head and the body lying
  along the Milky Way. <https://arxiv.org/abs/0906.0155>
  Gugurmin: **Secondary:** "Australian Aboriginal astronomy", Wikipedia.
  <https://en.wikipedia.org/wiki/Australian_Aboriginal_astronomy>
  Primary sought 10 December 2026: the likely primary is Trevor M. Leaman
  and Duane W. Hamacher 2019, "Baiami and the emu chase", *Journal of
  Astronomical History and Heritage* 22(2): 225-237, found by search and
  not read; the Australian Space Agency's page on the name did not answer,
  and a University of Melbourne article refused automated reading (HTTP
  403). Neither paper by Norris gives the name.
- **Kamilaroi and Euahlayi sky knowledge: the dark spaces of the Milky Way
  matter more than the stars; the Emu in the sky is Gawarrgay in Kamilaroi;
  it first shows in the evening in April and May, seeming to run, when emus
  breed and eggs begin to be gathered; in June and July it sits on the nest
  and eggs are still gathered; in August it can look like two eggs, a sign
  that they are hatching and should be left; the peoples' country is in the
  north-centre and north-west of New South Wales.** *Star Stories of the
  Dreaming: Astronomy of the Kamilaroi and Euahlayi Peoples and their
  neighbours*, a study guide for schools, Macquarie University 2014, revised
  2017. Its stories are by Robert Fuller from his MPhil project, and it says
  they were made available by their owners or responsible persons: Ghillar
  Michael Anderson, Greg Griffiths, Rhonda Ashby, Lachie Dennis, Paul
  Gordon, Brenda McBride and Jason Wilson, whose intellectual property they
  remain. Read in full from a copy Rick supplied on 10 December 2026. A copy
  is hosted by the New South Wales Department of Education.
  <https://new.schoolsequella.det.nsw.edu.au/file/757400a6-bfa1-4286-80a6-09958dab2ade/1/8351.zip/indigenous-astronomy-guide.pdf>
- **What the game does not take from that guide.** It tells stories of
  Baiame, the Southern Cross, the Pleiades, the Sun, the Moon and more. The
  game retells none of them, draws no figure in its sky, and says nothing of
  the ceremony the guide ties the Emu to. It takes only the reading of the
  season, which the guide offers for teaching. This is knowledge recorded in
  this century. Nothing dates it, and the game does not place it 48,000
  years ago.
- **The game's own.** The Milky Way in the game is a likeness: a band of
  faint stars with a dark patch and a dark rift left out, and six bright
  stars for the Cross and the Pointers. Since 10 December 2026 the game
  turns that sky to its year and moves those six stars by their own drift:
  see "The sky of each year" below. The ochre by every fire is the game's guess outside the
  north.

### Song

- **The oldest recordings named: wax cylinders made in March and April 1901
  at Stevenson's Creek and Charlotte Waters by Baldwin Spencer with F. J.
  Gillen; 36 cylinders, of which 8 cracked in transit; more in 1912 at the
  Katherine River, Oenpelli and Bathurst Island; an earlier set, of a singer
  from Tasmania, played to the Royal Society of Tasmania in 1899; singing
  that with few exceptions begins on the highest note and ends on the
  lowest; sticks, boomerangs struck together two to a player, clapping, and
  thuds that may be stamping; the wooden trumpet or didjeridu, which Spencer
  called a conch, heard in the 1912 recordings from the north; the argument
  that the trumpet is a later comer than sticks and boomerangs and came in
  from the north; 14 transcribed examples.** Alice M. Moyle 1959, "Sir
  Baldwin Spencer's Recordings of Australian Aboriginal Singing", *Memoirs
  of the National Museum of Victoria* 24: 7-36, read in full from a copy
  Rick supplied on 10 December 2026. Gillen's first name is from "The
  Dreaming", Wikipedia. The Australian Dictionary of Biography heads its
  entry "Francis James Gillen (1855–1912)" (read the page's title only,
  as the body did not load for automated reading, 10 December 2026).
  <https://adb.anu.edu.au/biography/gillen-francis-james-6383>
  Because of the 1899 cylinders, the game says "among
  the oldest" and not "the oldest".
  <https://doi.org/10.24199/j.mmv.1959.24.01>
- **Why the game plays none of it.** The paper writes out melodies from the
  cylinders. They are songs of named peoples, and its own list includes
  songs of initiation, of mourning, of rain-making and one it calls sacred.
  The Arts Law Centre's guidance on cultural property, given above for
  pictures, names songs and sound recordings among the forms it covers. The game has no one's consent, so it plays
  none of these melodies, makes no music in their likeness, and gives none
  of the song titles. It has no didjeridu, sticks or boomerangs either:
  nothing dates any of them to the game's season. The paper is of 1959 and
  uses words for people that the game does not repeat.
## Hands and the record

- **The oldest dated hand stencils: at least 67,800 years, in a cave on Muna
  off south-eastern Sulawesi, dated by uranium-series on the calcite over
  and under the paint; its authors say it supports people reaching Sahul by
  a northern route through Sulawesi.** Oktaviana, Joannes-Boyau, Hakim and
  others 2026, "Rock art from at least 67,800 years ago in Sulawesi",
  *Nature* 650: 652-656, doi:10.1038/s41586-025-09968-y: "providing a
  minimum-age constraint of 67.8 ka for the underlying motif", a hand
  stencil at Liang Metanduno on Muna; the paper places the cave on the
  northern route to Sahul (read full text, the open copy at Europe PMC,
  PMC12916292, 10 December 2026).
  <https://europepmc.org/article/PMC/PMC12916292>
  **Differs:** the 67,800 years rests on calcite over the paint only. The
  paper dated calcite under the paint in some cases, for other motifs,
  and reports no such date for this stencil.
  Also: the journal's press release of 22 January 2026.
  <https://www.natureasia.com/en/info/press-releases/detail/9213>
- **How a hand stencil is made: ochre ground with water on a slab, then
  "spraying paint from the mouth over a hand held against the wall"; red,
  purple and yellow from ochre clays; "We do not fully know why Aboriginal
  people produced rock art."** First Peoples - State Relations, Victorian
  Government, "Fact sheet: Aboriginal rock art", updated 20 November 2024.
  The same page says never to disturb or touch a real site.
  <https://www.firstpeoplesrelations.vic.gov.au/fact-sheet-aboriginal-rock-art>
- **Hand stencils are found in Europe, eastern Asia, Australia and South
  America; no age is given for any in Australia.** **Secondary:** "Cave
  painting", Wikipedia. <https://en.wikipedia.org/wiki/Cave_painting>
  Primary sought 10 December 2026: no one primary read gives all four
  regions. Oktaviana and others 2026, above, has hand stencils in Sulawesi
  and compares a hand stencil in Spain (read full text). Aubert, Brumm,
  Ramli and others 2014, "Pleistocene cave art from Sulawesi, Indonesia",
  *Nature* 514: 223-227, doi:10.1038/nature13422, has one at Maros that
  was then "the oldest known hand stencil in the world" (read abstract
  only, the record at Europe PMC). Australia rests on the Victorian fact
  sheet above. For South America nothing could be read: UNESCO, which
  lists Cueva de las Manos, is known to refuse automated reading and was
  not tried, and an open paper on the cave by Aschero asked for payment
  (402). The game does not state this fact.
- **The game's own.** The rock by the camp, the hands on it (one for each
  person in the band the last season it lived there), the red hands on the
  map and the band's record are all the game's invention. A hand stencil is
  the print of a person's own hand, made the same way around the world; no
  people's design is used. No hand stencil in Australia is dated as old as
  the game, and nothing says a band counted itself this way. No count of
  people survives from this time; the numbers in the record are the game's.

## Knowledge held by people, and kept in song

- **The rule is the game's own.** Nothing read says how a band of this
  time kept or lost its knowledge of water, and the game does not claim to
  know. The parts of the rule, all invented for the game (`js/band.js`):
  the ages of the 24 people at the start, from 1 to 62; that a person
  carries the country they have walked from the age of ten; that a person
  dies of age somewhere between about 58 and 72; that hardship is likeliest
  to take children under five and people over 45; that the land is cut
  into squares of eight cells, each keeping the season it was last walked;
  that the three eldest walked three far waters 49, 41 and 36 years before
  the game begins; that country no living person has walked is "kept in
  song", so that the band knows there is water somewhere in a square and
  in which seasons, but not in which cell; and that walking into such a
  square makes all of it exact again. The three far waters are chosen by
  the game from its own land model: places with water in every season, 185
  to 335 kilometres from the camp, in three directions.
- **What the rule leans on.** Songlines: "A knowledgeable person is able to
  navigate across the land by repeating the words of the song", which tell
  of landmarks, waterholes and other natural features; songlines "are
  often passed down in families". These words are from "Songline",
  Wikipedia, which gives no footnote for the first. The primary read:
  Norris 2016, "Dawes Review 5: Australian Aboriginal Astronomy and
  Navigation", *Publications of the Astronomical Society of Australia*,
  doi:10.1017/pasa.2016.25, arXiv:1607.02215. Of a Yolngu song it says the
  song "describes her path across the land, including the location of
  mountains, waterholes, landmarks, and boundaries", and so is an oral map
  by which a traveller can find the way. It also says a songline, or
  dreaming track, is typically the path said to have been followed by a
  creator spirit or ancestor; that this song is known in a number of
  languages along its path; and that some songlines cross the whole
  continent (read full text, the ar5iv web rendering of the arXiv copy,
  all but the last tenth, 10 December 2026).
  <https://ar5iv.labs.arxiv.org/html/1607.02215>
  "Often passed down in families" stays **Secondary:** on Wikipedia, which
  cites an ABC Radio National programme of 8 July 2016. Primary sought 10
  December 2026: Norris says only that songlines are passed to present
  generations by a line of singers, and names no families; Norris and
  Harney 2014 (arXiv:1404.2361) was readable in abstract only, which calls
  songlines oral maps of the landscape. No primary read says songlines are
  held in "song cycles, stories, dance and art" in those words.
  Also: <https://en.wikipedia.org/wiki/Songline>
  Accounts of the sea coming in, argued to be more than 7,000 years old:
  Nunn and Reid, under "The Dreaming" above.
- **Where the game goes beyond its sources.** No song survives from 48,000
  years ago, and nothing read says that people of that time kept country
  in song. The game takes it that they did. That song keeps the fact of
  water but blurs the place is the game's device, chosen by Rick Seufert
  on 10 December 2026 as a middle ground: the first version of the rule
  had the knowledge lost outright, which was harsher than the sources. The
  sources read say the opposite of a blur, that the words of a song tell
  where the waterholes are. The About page, the record and the card "What
  the old carry" each say the rule is the game's own.
- **What the game does not do.** It makes up no song, gives none any words
  or tune, plays none, and tells no story of any place. A songline is the
  path of a creator-being, and the game draws none: the band's dotted
  tracks on the map are its own walks and are not called songlines.
- **"The eldest", not "Elder".** An Elder is "someone who has gained
  recognition as a custodian of knowledge and lore", and "may be male or
  female, and of any age". These words are from "Australian Aboriginal
  elder", Wikipedia. The primary read: Deadly Story, "Do we reference
  Elders, older family members as Aunty, Uncle?", undated, a site made in
  partnership by the Koorie Heritage Trust, SNAICC, the Federation of
  Victorian Traditional Owner Corporations, the Victorian Aboriginal Child
  Care Agency and Victoria's Department of Health and Human Services:
  "They have gained recognition as a custodian of knowledge and lore."
  The page also says that age alone does not decide whether someone is
  recognised as an Elder (read institution page, 10 December 2026).
  <https://www.deadlystory.com/page/tools/aboriginal-cultural-support-planning/cultural-planning---frequently-asked-questions/do-we-reference-elders-older-family-members-as-aunty-uncle>
  "Male or female" stays **Secondary:** on Wikipedia. Primary sought 10
  December 2026: the Deadly Story page does not say it, and the SNAICC
  page Wikipedia cites for it no longer resolves. The game's card does not
  say it. So the game says "the eldest" and "the old", which are about
  age alone, and does not call anyone in the band an Elder.
  Also: <https://en.wikipedia.org/wiki/Australian_Aboriginal_elder>
- **Not used.** The Songline page's sentence that some songlines run
  hundreds of kilometres through the lands of many peoples carries a
  "citation needed" tag. No page read says who in a community holds a
  song, beyond families, and the game does not say.

## Other bands, kin, shell and ochre

- **The other bands are the game's own** (`js/others.js`). The game puts at
  most one band in each square of 16 cells, about 150 kilometres, at a
  place its land model gives water in every season: 586 bands in all, none
  in the dry interior. A band keeps to that water all year, which no real
  band did. The bands have no names, no language and no country drawn for
  them. No one knows who camped where 48,000 years ago, and the game does
  not map the nations of today back onto that time. The map covers land
  north of Sahul as well, and the game puts bands there by the same rule.
- **The rules are the game's own.** That bands within about 55 kilometres
  meet; that smoke is seen from about 130 kilometres; that a season with
  enough to eat makes a marriage and a tie of kin; that a tie lapses after
  ten years without a meeting; that kin within a season's walk take the
  band in when its camp has no water; that they do so once and are then
  owed a gift; that a band inland wants shell and gives ochre, and a band
  within 140 kilometres of the sea wants ochre and gives shell; that the
  band starts with ochre and gathers shell when it camps by the sea; that
  two bands on one water leave less food for each. No marriage in the game
  moves a person from one band to the other.
- **Meeting when there is enough, and marrying between groups.** Of the
  Ngaatjatjarra of the Western Desert: people came together in larger
  numbers "only for particular circumstances", "when favourable ecological
  conditions made it possible for a large number of people to remain at one
  spot". "During good periods, such as after heavy rains, people are able
  to meet up with visitors and neighbouring groups", and "remain together
  for longer periods when food resources remain plentiful". "They
  intermarry and thus increase the strength and efficacy of the network
  even further." *Australian Aboriginal Kinship*, part one, "A historical
  and ethnographic overview", pages 14 to 44, pacific-credo Publications.
  The page as read shows no author's name; search results and the
  publisher's listing give Laurent Dousset, 2011. About the first 80,000
  of the chapter's 123,000 characters were read.
  <https://books.openedition.org/pacific/561?lang=en>
- **Relying on other groups in drought.** The same chapter: "During
  droughts, people rely on both cultural conventions and their connections
  with other groups and families" to keep access to country "favoured by
  some rainfall"; "families and groups throughout the desert have rights of
  mutual access and reciprocity"; "marriage may also play a role in the
  distribution of privileges of access to sites". This is ethnography of
  the last century from one region. The chapter does not say people went
  "to kin" in those words, and it says nothing of a debt or a gift: the
  game's "taken in once, then owed" is invented.
- **The bunya gatherings.** "The largest pan-tribal gathering place in
  eastern Australia"; held when the bunya nuts ripened, "especially during
  'bumper crops'" about every three or four years; "evidently the largest
  and widest-attended Indigenous gatherings in Australia"; among what was
  done there, "the arrangement of marriages and the settling of disputes";
  "1902 was the final known gathering on the range". These words are from
  "Bunya Mountains", Wikipedia. Two primaries were read for them.
  Queensland Museum, "Giant pine nut", Question of the month, October 2019
  (no author named): at the festival people could "create kinship ties
  such as arranged marriages, and to resolve any disputes"; the page also
  says the last recorded Bunya festival was in 1902, and that people came
  from about 450 kilometres around (read institution page, 10 December
  2026).
  <https://www.museum.qld.gov.au/learn-and-discover/ask-an-expert/question-of-the-month/giant-pine-nut/>
  Office of the Registrar of Indigenous Corporations, "Bunya governance",
  2 May 2022: "largest and most significant gathering of Aboriginal people
  in Queensland", and, the sentence goes on, possibly in all of Australia
  (read institution page, 10 December 2026).
  <https://www.oric.gov.au/spotlight/bunya-governance>
  **Differs** (the game's card now says about every three years and gives "largest" as Wikipedia's, changed 10 December 2026): the museum says a bumper harvest comes once every three
  years, not every three or four; the Registrar says every 3 years too.
  The Registrar says only that the festival is possibly the largest in
  Australia, and says it of the festival as held today; neither page says
  "evidently", and neither says "widest-attended". "The largest
  pan-tribal gathering place in eastern Australia" was found in no
  primary: that phrase stays **Secondary:** on Wikipedia, and the game
  does not use it. Primary sought 10 December 2026: the
  Queensland parks page on the park's culture refused automated reading
  (403); the Bunya Peoples' Aboriginal Corporation site was down (503);
  Evans 2002, *Queensland Review* 9(2): 47-64,
  doi:10.1017/S1321816600002956, showed only an extract, which calls the
  festivals triennial.
  Also: <https://en.wikipedia.org/wiki/Bunya_Mountains>
- **Shell carried far from the sea.** "Aboriginal people carried other
  types of shell over great distances": "32,000-year-old baler shell from
  Widgingarri, 32,000-year-old cone shell beads from Mandu Mandu Creek,
  30,000-year-old tusk shell beads from Riwi"; "The Riwi beads, found 500
  kilometres from the ancient coast, are an exciting glimpse of an early
  long-distance network." Western Australian Museum, *Lustre* online text
  panels, "Guwan". The page names no author.
  <http://museum.wa.gov.au/explore/lustre-online-text-panels/guwan/>
  "Shell beads were made in Australia from about 35,000 years ago"; beads
  at sites "more than 500 km from the coast at the time of their
  deposition" suggest "they were either traded or exchanged 'down the
  line.'" Balme and O'Connor 2017, "Traditions and Change in Scaphopod
  Shell Beads in Northern Australia from the Pleistocene to the Recent
  Past", in *Not Just For Show*, Oxbow Books: the abstract only. The
  abstract places the beads that far inland mainly in the early Holocene.
  <https://openresearch-repository.anu.edu.au/items/088a1f69-18bb-4a9c-8485-a533ad699069>
  That Riwi is in the Kimberley: Balme, O'Connor, Maloney,
  Vannieuwenhuyse, Aplin and Dilkes-Hall 2019, "Long-term occupation on
  the edge of the desert: Riwi Cave in the southern Kimberley, Western
  Australia", *Archaeology in Oceania*, doi:10.1002/arco.5166: "Aboriginal
  people occupied Riwi, a limestone cave in the south-central Kimberley
  region" (read abstract only, the Australian National University's
  repository record, 10 December 2026).
  <https://openresearch-repository.anu.edu.au/items/5ce3cb7a-fa13-4f32-aee1-c0178106cc26>
  That Mandu Mandu Creek is on the Cape Range peninsula of Western
  Australia: Morse 1993, "Shell beads from Mandu Mandu Creek rock-shelter,
  Cape Range peninsula, Western Australia, dated before 30,000 b.p.",
  *Antiquity* 67(257): 877-883, doi:10.1017/S0003598X00063894 (read the
  title and one-line extract on the journal's page, 10 December 2026; the
  page shows no abstract).
  <https://www.cambridge.org/core/journals/antiquity/article/shell-beads-from-mandu-mandu-creek-rockshelter-cape-range-peninsula-western-australia-dated-before-30000-bp/AE2F11951EA74939D1548B167A8CBACD>
- **The game is ahead of this evidence.** The oldest shell in these sources
  is about 35,000 years old, some 13,000 years after the game begins.
  The card "Shell far from the sea" says so.
- **Ochre from far off.** The bones of the cremation burial at Lake Mungo
  were "liberally covered with ochre, sourced from a location several
  hundred kilometres from the site". **Secondary:** "Lake Mungo remains",
  Wikipedia. The game says only that ochre "was used at a burial beside
  Lake Mungo" and shows nothing of it. Whether the ochre was fetched or
  exchanged, the page does not say.
  <https://en.wikipedia.org/wiki/Lake_Mungo_remains>
  The Wikipedia sentence carries no footnote. Bowler, Johnston, Olley,
  Prescott, Roberts, Shawcross and Spooner 2003, "New ages for human
  occupation and climatic change at Lake Mungo, Australia", *Nature* 421:
  837-840, doi:10.1038/nature01383: the remains "include the world's
  oldest ritual ochre burial (Mungo III) and the first recorded cremation
  (Mungo I)", both about 40,000 years ago, give or take 2,000 (read
  abstract only, the record at Europe PMC, 10 December 2026).
  <https://europepmc.org/search?query=DOI:10.1038/nature01383>
  **Differs:** the paper names the ochre burial as Mungo III, known as
  Mungo Man, and names the cremation, Mungo I, apart from it. It does not
  say the cremated bones were covered with ochre. The game's card says
  only "a burial", which holds for Mungo III.
  That the ochre was not local: NSW Department of Education, Lake Mungo
  virtual excursion, "Burial customs", where a park ranger says of the
  ochre on Mungo Man, "You cannot get ochre from around this here area."
  (read institution page, 10 December 2026). The page gives no distance.
  <https://education.nsw.gov.au/teaching-and-learning/curriculum/hsie/planning-programming-and-assessing-hsie-7-10/virtual-excursions-hsie/lake-mungo-virtual-excursion/burial-customs>
  "Several hundred kilometres" stays **Secondary:** on Wikipedia. Primary
  sought 10 December 2026: Stern 2015 (ANU Press) does not speak of the
  burial's ochre; the Australian Dictionary of Biography entry "Mungo Man"
  came back without its text; the National Museum of Australia refuses
  automated reading; search results give distances from about 100 to more
  than 200 kilometres, none from a primary that could be read.
  Red ochre mined in the north-west of South Australia; goods "transported
  and exchanged along the trade routes"; "Trade exchanges happened either
  with just one person or with large groups at market places and trading
  centres"; routes meeting at waterholes and rivers. Queensland Museum
  blog, "Indigenous Science: 'Australia Had Ancient Trade Routes Too'", 16
  May 2012. The post has no byline.
  <https://blog.qm.qld.gov.au/2012/05/16/indigenous-science-australia-had-ancient-trade-routes-too-2/>
- **Not used.** The Wikipedia page "Ochre" on ochre traded "through the
  network of ancient songlines" was not read word for word. The National
  Gallery's page on trade refused automated reading. The Riwi paper came
  back unreadable. The Western Australian Museum's names for Kimberley
  exchange networks belong to named peoples of today and are not put on
  the game's bands. The pages on the Pintupi, the Martu and kinship
  systems held nothing on these points.
- **Not built.** Other bands are not seen on foot.

## More animals and plants

- **Diprotodon optatum: up to 3.8 metres long, 1.7 at the shoulder, up to
  2,700 kilograms; semi-arid plains, savannah and open woodland; hundreds
  trapped at Lake Callabonna; not known from New Guinea, the south-west,
  the Northern Territory or Tasmania; alongside people "for over 20,000
  years"; gone about 25,000 years ago.** Australian Museum, "Diprotodon
  optatum".
  <https://australian.museum/learn/australia-over-time/extinct-animals/diprotodon-optatum/>
- **Procoptodon goliah: up to 2 metres tall and 200 kilograms; short, flat
  face; mainly semi-arid New South Wales and South Australia; Lake Menindee
  when it was full; gone about 15,000 years ago by this page.** Australian
  Museum, "Procoptodon goliah".
  <https://australian.museum/learn/australia-over-time/extinct-animals/procoptodon-goliah/>
- **The thylacine: once across the continent from New Guinea to Tasmania;
  15 to 20 stripes; a carcass in a Nullarbor cave 4,000 to 5,000 years old;
  gone from the mainland "not less than 2000 years ago".** Australian
  Museum, "The Thylacine".
  <https://australian.museum/learn/australia-over-time/extinct-animals/the-thylacine/>
- **Thylacoleo carnifex: 101 to 130 kilograms on average; until around
  40,000 years ago; the Nullarbor the greatest finding site; "limited
  evidence of human interaction".** The weight: Wroe, Myers, Wells and
  Gillespie 1999, "Estimating the weight of the Pleistocene marsupial
  lion, Thylacoleo carnifex (Thylacoleonidae: Marsupialia)", *Australian
  Journal of Zoology* 47(5): 489-498, doi:10.1071/ZO99006: "Our estimates
  of average weight for the species range from 101 to 130 kg." (read
  abstract only, 10 December 2026).
  <https://connectsci.au/zo/article/47/5/489/43361/Estimating-the-weight-of-the-Pleistocene-marsupial>
  The date and the evidence: Hocknull, Lewis, Arnold and others 2020,
  "Extinction of eastern Sahul megafauna coincides with sustained
  environmental deterioration", *Nature Communications* 11: 2250,
  doi:10.1038/s41467-020-15785-w. Thylacoleo is among the megafauna of
  South Walker Creek in Queensland, which "suffered extinction sometime
  after 40,100 (±1700) years ago"; the paper speaks of megafauna as a
  whole as having no evidence of butchery or kill sites, which is stronger
  than "limited", and gives no date for Thylacoleo alone (read abstract
  and the first 100,000 characters of the full text, the open copy at
  Europe PMC, PMC7231803, 10 December 2026).
  <https://europepmc.org/article/PMC/PMC7231803>
  The Nullarbor: Musser, "Thylacoleo carnifex", Australian Museum:
  "Several complete individuals have been discovered in Thylacoleo Cave on
  the Nullarbor Plain" (read institution page, 10 December 2026). The page
  does not call the Nullarbor the greatest finding site in those words; it
  gives the weight as 90 to 160 kilograms, a range and not an average.
  <https://australian.museum/learn/animals/mammals/thylacoleo-carnifex/>
  Also: "Thylacoleo", Wikipedia. <https://en.wikipedia.org/wiki/Thylacoleo>
- **Wedge-tailed eagle, red kangaroo, emu and saltbush at Mungo today.** NSW
  National Parks and Wildlife Service, Mungo National Park, "Learn more".
  <https://www.nationalparks.nsw.gov.au/visit-a-park/parks/mungo-national-park/learn-more>
- **Spinifex (Triodia) in the arid regions; mulga (Acacia aneura) across the
  inland of five states, in New South Wales west of Nyngan and Griffith;
  the boab (Adansonia gregorii) in the Kimberley and east into the Northern
  Territory.** Spinifex: Australian National Botanic Gardens and Centre
  for Australian National Biodiversity Research, "Hummock grasslands",
  Australian Vegetation, undated: hummock grasslands are typified by
  Triodia, called spinifex or porcupine grass, in "communities of the arid
  lands" (read institution page, 10 December 2026).
  <https://anbg.gov.au/photo/vegetation/hummock-grasslands.html>
  Mulga: Harden and Kodela, "Acacia aneura", PlantNET, New South Wales
  Flora Online, National Herbarium of New South Wales, Royal Botanic
  Garden Sydney, undated: "in New South Wales chiefly west from Nyngan and
  Griffith but as far east as the upper Hunter Valley", where it may have
  been introduced; elsewhere in Queensland, Western Australia, the
  Northern Territory and South Australia, which makes four states and a
  territory (read institution page, 10 December 2026; the authors' names
  are as Wikipedia's footnote gives them).
  <https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?page=nswfl&lvl=sp&name=Acacia~aneura>
  Boab: Rangan, Bell, Baum and others 2015, "New Genetic and Linguistic
  Analyses Show Ancient Human Influence on Baobab Evolution and
  Distribution in Australia", *PLoS ONE* 10(4): e0119758,
  doi:10.1371/journal.pone.0119758: mainly in the Kimberley, "with a small
  extension eastward into the Victoria River District in the Northern
  Territory" (read full text, the first two thirds, the open copy at
  Europe PMC, PMC4382155, 10 December 2026).
  <https://europepmc.org/article/PMC/PMC4382155>
  Western Australian Herbarium, Florabase, "Adansonia gregorii", lists it
  only for the Kimberley shires of Broome, Derby-West Kimberley, Halls
  Creek and Wyndham-East Kimberley (read institution page, 10 December
  2026). <https://florabase.dbca.wa.gov.au/browse/profile/4995>
  Also: Wikipedia, "Triodia (plant)", "Acacia aneura", "Adansonia
  gregorii".
- **The game's own.** None of these animals is claimed at Lake Mungo by a
  source read here. Where each turns up, and how often, is the game's rule
  (`beastsAt` in `js/sites.js`), drawn loosely from the ranges above. The
  plants follow where each grows today, not a reconstruction of 48,000
  years ago. Megalania was left out at first and was added on 10 December
  2026; see the section on reptiles and birds. The Tasmanian devil is left out for now: the page read
  did not say where it stood on the mainland this early.
## Reptiles, birds, a spider, a shark and a grass fire

Checked 10 December 2026. Most of these are living animals, and nothing read
here gives most of them a fossil record. For those the game shows today's
animal in today's range, and each note on foot says so.

- **Saltwater crocodile: northern coasts and drainages from Broome to about
  Gladstone; rivers, estuaries, creeks, swamps, lagoons and billabongs; fresh
  water to twice the salt of the sea; not above 250 metres in north-east
  Queensland; adults 3 to 5 metres, one carcass giving at least 6.15; the big
  ones bask on open mud banks in June and July and keep out of the sun from
  October to December.** Australian Museum, "Estuarine Crocodile".
  <https://australian.museum/learn/animals/reptiles/estuarine-crocodile/>
- **Bones from northern Queensland put to this species are Pliocene in
  age.** Molnar 1979, "Crocodylus porosus from the Pliocene Allingham
  Formation of North Queensland. Results of the Ray E. Lemley Expeditions,
  Part 5", *Memoirs of the Queensland Museum* 19(3): 357-365: "It indicates
  that C. porosus has been present in Australia for at least 4 million
  years" (read full text, the scan held by BioStor and the Internet
  Archive, 10 December 2026). The bone is one incomplete snout from the
  Bluff Downs local fauna. <https://biostor.org/reference/260043>
  **Differs** (the game's note now says this, changed 10 December 2026): the newest review read does not treat this as settled.
  Ristevski and others 2026, "The late Quaternary crocodylian record from
  Australasia", *Zoological Journal of the Linnean Society* 207(1):
  zlag065: "Crocodylus porosus has an ambiguous fossil record potentially
  going back over 40 kya" (read abstract and part of the full text, 10
  December 2026). It says species of Crocodylus have been in Australia and
  New Guinea since the Pliocene, and that which species they were is not
  yet worked out. <https://doi.org/10.1093/zoolinnean/zlag065>
  Also: "Saltwater crocodile", Wikipedia.
  <https://en.wikipedia.org/wiki/Saltwater_crocodile>
- **Freshwater crocodile: rivers, creeks, pools, billabongs and swamps from
  King Sound to northern Cape York, much more common inland; to 3 metres;
  shy, flees to water; goannas take most eggs and hatchlings.** Australian
  Museum, "Freshwater Crocodile".
  <https://australian.museum/learn/animals/reptiles/freshwater-crocodile/>
  **Secondary:** Wikipedia's summary box dates the species "Pleistocene to
  present" and its text names no site.
  <https://en.wikipedia.org/wiki/Freshwater_crocodile>
  **Differs** (the game's note now says this, changed 10 December 2026): the primary does name a site, and gives a possible age.
  Ristevski and others 2026, "The late Quaternary crocodylian record from
  Australasia", *Zoological Journal of the Linnean Society* 207(1):
  zlag065: "Crocodylus johnstoni occurs in palaeontological (potentially
  28 kya) and archaeological sites in Australia" (read abstract and part
  of the full text, 10 December 2026). The fossil is one nearly complete
  left lower jaw from the Terrace Site at Riversleigh. The paper's table
  gives 28,000 to 21,000 years and marks the dates as of uncertain
  reliability. That is late Pleistocene, so "Pleistocene to present"
  stands, but only just, and "names no site" is true of Wikipedia alone.
  <https://doi.org/10.1093/zoolinnean/zlag065>
- **Quinkana: about 3 metres by estimate, from broken remains, with no whole
  skeleton known; most fossils from Queensland, in sediments of woodland
  beside ponds, streams and billabongs; whether it lived on land is argued;
  extinct "somewhere between 40,000 and 20,000 years ago", hedged.**
  **Secondary:** "Quinkana", Wikipedia. The Australian Museum's page did not
  load. <https://en.wikipedia.org/wiki/Quinkana>
  Primaries read 10 December 2026 bear out part of this and differ on the
  rest.
  Broken remains: Sobbe, Price and Knezour 2013, "A ziphodont crocodile
  from the late Pleistocene King Creek catchment, Darling Downs,
  Queensland", *Memoirs of the Queensland Museum - Nature* 56(2): 601-606:
  "all species of Quinkana are described from specimens with limited
  retained teeth or only associated teeth" (read full text).
  <https://doi.org/10.17082/j.2204-1478.56.2.2013-14>
  Queensland, and the argument over land: Molnar 1981 (printed 31 January
  1982), "Pleistocene ziphodont crocodilians of Queensland", *Records of
  the Australian Museum* 33(19): 803-834: "Isolated ziphodont teeth have
  also been found in eastern Queensland" (read abstract; the full text
  refused automated reading). The type is part of a snout from Tea Tree
  Cave near Chillagoe. The abstract says the beds give no evidence for or
  against a fully terrestrial habitat. Ristevski and others 2026 (cited
  under the freshwater crocodile) say such crocodiles are hypothesised to
  have been mainly hunters on land.
  <https://doi.org/10.3853/j.0067-1975.33.1981.198>
  The end: Hocknull and others 2020, "Extinction of eastern Sahul
  megafauna coincides with sustained environmental deterioration", *Nature
  Communications* 11: 2250, whose fauna at South Walker Creek in
  Queensland includes a 'Quinkana' species: "suffered extinction sometime
  after 40,100 (±1700) years ago" (read full text, Europe PMC open copy).
  <https://doi.org/10.1038/s41467-020-15785-w>
  **Differs** (the game's note now says this, changed 10 December 2026): size. The Australian Museum's page, which loads at a
  different address from the one first tried, gives the length, head to
  tail, as 7 metres, not 3, and says without hedging that it lived on
  land: "It lived 1,600,000 to 40,000 years ago, Pleistocene." (read
  institution page). Sobbe and others give no length, only about 200
  kilograms. No primary read gives 3 metres.
  <https://australian.museum/learn/australia-over-time/extinct-animals/quinkana/>
  **Differs** (the game's note now says this, changed 10 December 2026): the 20,000 end. Ristevski and others 2026 say the one
  crocodile fossil dated directly, to about 20,000 years, is a cone-shaped
  tooth from South Walker Creek that they put to no genus, and that not
  all the late blade-toothed remains belong to Quinkana. On the primaries
  the youngest remains called Quinkana are about 40,100 years old, and the
  animal died out some time after that.
  Primary sought 10 December 2026 for "woodland beside ponds, streams and
  billabongs" and for 3 metres: none found. Hocknull and others describe
  South Walker Creek as sclerophyll forest with a heathy understorey.
- **Inland taipan: the Channel Country of south-west Queensland and
  north-east South Australia; cracking clay floodplains; shelters in soil
  cracks; active in the early morning; about 2 metres, at most 2.5; often
  cited as the most venomous snake, and "far from the most dangerous"; shy,
  placid and rarely met.** Australian Museum, "Inland Taipan".
  <https://australian.museum/learn/animals/reptiles/inland-taipan/>
- **Coastal taipan: the warm, wetter coast from Grafton north and across the
  top to north-west Western Australia, and southern New Guinea; forest and
  woodland; about 2 metres; active in the morning; nervous and alert; often
  regarded as Australia's most dangerous snake; prefers to get away.**
  Australian Museum, "Coastal Taipan".
  <https://australian.museum/learn/animals/reptiles/coastal-taipan/>
- **Wonambi naracoortensis: more than 4 to 6 metres; a constrictor without
  venom; first described from Naracoorte, South Australia; cool, dry
  country; thought to ambush at waterholes; the last species extinct "in the
  last 50,000 years".** **Secondary:** "Wonambi", Wikipedia. The same page's
  summary box gives a different end date, about 12,000 years ago, so the
  game claims only what the note says. The Australian Museum's page did not
  load. <https://en.wikipedia.org/wiki/Wonambi>
  Primaries read 10 December 2026 bear out part of this and differ on the
  rest. The Australian Museum has no page of its own for this snake; its
  Naracoorte page only names it as "a gigantic snake".
  Naracoorte, the length and the end: Barrie 1990, "Skull elements and
  additional remains of the Pleistocene boid snake Wonambi
  naracoortensis", *Memoirs of the Queensland Museum* 28(1): 139-151:
  "Wonambi survived well into the Pleistocene, to become extinct along
  with much of the Australian megafauna." (read full text, the scan held
  by BioStor and the Internet Archive, whose machine-read text has
  slips). It says the first description, by Smith in 1976, rested on
  eight vertebrae and a jaw fragment, and its reference list gives that
  paper as on Victoria Fossil Cave, Naracoorte. Smith's paper itself was
  not found in a readable copy. <https://biostor.org/reference/109957>
  Cool, dry country: Palci, Hutchinson, Caldwell, Scanlon and Lee 2018,
  "Palaeoecological inferences for the fossil Australian snakes
  Yurlunggur and Wonambi (Serpentes, Madtsoiidae)", *Royal Society Open
  Science* 5(3): 172012: "W. naracoortensis occupied much cooler and drier
  regions of the Australian continent" (read full text, Europe PMC open
  copy). <https://doi.org/10.1098/rsos.172012>
  **Differs** (the game's note now says this, changed 10 December 2026): length. Barrie works out one snake, from Henschke's Quarry
  Fossil Cave at Naracoorte, at between 5.39 and 6.13 metres. No primary
  read gives "more than 4".
  **Differs** (the game's note now says this, changed 10 December 2026): squeezing. Barrie says the stiffness of its back would
  limit its ability to constrict, that its jaws were rather weak, and
  that it probably lived mainly on small prey. He does not speak of
  venom. He thinks it was built for climbing and may have lived in the
  caves, which held water; nothing read has it lying in wait at
  waterholes.
  Primary sought 10 December 2026 for "in the last 50,000 years": no date
  found. Scanlon and Lee 2000, "The Pleistocene serpent Wonambi and the
  early evolution of snakes", *Nature* 403: 416-420, say only: "Despite
  its recent age, which could have overlapped with human history in
  Australia" (read abstract, Europe PMC; the publisher's page refuses
  automated reading). <https://doi.org/10.1038/35000188>
- **Perentie: arid Western Australia, South Australia, the Northern
  Territory and Queensland; rock outcrops and gorges; to 2.5 metres; digs,
  climbs, stands on hind legs and tail; shy and rarely seen.**
  Government of South Australia, Natural Resources Adelaide and Mt Lofty
  Ranges, "Perentie Varanus giganteus", bioregion fact sheet (undated;
  the file was made in 2012): "To get a better view of their surroundings
  they can stand on their hind legs and balance on their tails." (read
  institution fact sheet in full, 10 December 2026). It gives up to 2.5
  metres, arid and semi-arid country from western Queensland to coastal
  Western Australia, a liking for rocky hills and outcrops, and burrows
  dug with the front legs.
  <https://cdn.environment.sa.gov.au/landscape/docs/hf/perentie-bio-region-fact.pdf>
  Parks Australia, "Perentie", Uluru-Kata Tjuta National Park: "They
  generally try to avoid people and can run away extremely fast when
  detected." (read institution page, 10 December 2026). It says they
  climb trees easily. <https://uluru.gov.au/discover/nature/animals/perentie>
  Neither page names gorges, lists the four states one by one, or says
  the animal is rarely seen; those words rest on Wikipedia still.
  Also: "Perentie", Wikipedia. The habitat sentence there is flagged as
  needing a citation. <https://en.wikipedia.org/wiki/Perentie>
- **Lace monitor: eastern Australia from Cape Bedford to south-east South
  Australia; forests; to 2 metres; climbs when disturbed; middle Pleistocene
  fossils at Naracoorte Caves.** NSW National Parks and Wildlife Service,
  "Lace monitor": "can grow to 2m in length and is found in forests and
  coastal tablelands across eastern Australia" (read institution page, 10
  December 2026). It calls the animal tree-dwelling.
  <https://www.nationalparks.nsw.gov.au/plants-and-animals/lace-monitor>
  The fossils: Donato, Palci, Hutchinson and Reed 2024, "Putting a Name to
  a Face: Using Geometric Morphometrics to Identify Middle Pleistocene
  Varanid Cranial Fossils from Naracoorte Caves", *Journal of Herpetology*
  58(3): 221-237: "Our sample of fossils were all unambiguously classified
  as V. varius." (read abstract only, from the Crossref record of the
  paper, 10 December 2026; the publisher's page gave no text). They are
  five skull and jaw bones from the Fossil Chamber of Victoria Fossil
  Cave. <https://doi.org/10.1670/23-056>
  **Secondary:** Cape Bedford, south-east South Australia and climbing
  when disturbed rest on Wikipedia still. Primary sought 10 December 2026:
  no Australian Museum page for this lizard was found, and Museums
  Victoria's pages refuse automated reading.
  Also: "Lace monitor", Wikipedia.
  <https://en.wikipedia.org/wiki/Lace_monitor>
- **White shark: recorded in Australia from southern Queensland round to
  north-western Western Australia; temperate coastal water over the shelf;
  to at least 6 metres and 3,000 kilograms; adults eat seals, sea lions,
  dolphins and dead whales; one of the few sharks dangerous to people, and
  the fear "may not be entirely warranted".** Australian Museum, "White
  Shark". The page does not say how old the species is or how close inshore
  it comes.
  <https://australian.museum/learn/animals/fishes/white-shark-carcharodon-carcharias-linnaeus-1758/>
- **Australian raven: eastern, southern and central Australia, in all
  habitats but the more arid parts of Western Australia; mainly carnivorous;
  usually in pairs; a slow, rather high call.** Australian Museum,
  "Australian Raven". <https://australian.museum/learn/animals/birds/australian-raven/>
- **Torresian crow: the north and west, south to about Forster on the east
  coast; almost any habitat with permanent water; 48 to 53 centimetres;
  invertebrates, berries, much carrion, stranded fish.** **Secondary:**
  "Torresian crow", Wikipedia. <https://en.wikipedia.org/wiki/Torresian_crow>
  The range is borne out by a primary: Australian Museum, "Torresian
  Crow": "The Torresian Crow is found across northern Australia and in
  Western Australia, from Geraldton to Norseman." (read institution page,
  10 December 2026). It calls this the most common crow or raven of
  coastal towns from Forster to Brisbane, and in Darwin.
  <https://australian.museum/learn/animals/birds/torresian-crow/>
  **Differs** (the game's note now says this, changed 10 December 2026): food. The museum says it eats the most grain of all the
  crows and ravens, and also fruit, insects and other invertebrates, eggs,
  garbage and carrion. Rowley and Vestjens 1973, "The comparative ecology
  of Australian corvids. V. Food", *CSIRO Wildlife Research* 18: 131-155:
  "C. orru ate a large quantity of seeds including grain grown for
  commercial purposes" (read abstract, 10 December 2026). The abstract
  names two ravens, not this crow, as the main eaters of carrion. Neither
  source says "much carrion", and neither names berries or stranded fish.
  <https://doi.org/10.1071/CWR9730131>
  Primary sought 10 December 2026 for 48 to 53 centimetres and for
  permanent water: the museum's page gives no length and lists
  watercourses, beaches and dry areas among its habitats; BirdLife
  Australia's page gives only a size class, 45 to 60 centimetres; Rowley
  1970, the paper Wikipedia cites for water, is open as an abstract only,
  which does not carry it.
- **Little crow: western and central Australia, often very dry country; 38
  to 45 centimetres; feeds mainly on the ground; less of a scavenger; called
  waagaan and waagiyan by Gamilaraay and Yuwaalaraay people, per a
  dictionary the page cites.** **Secondary:** "Little crow (bird)",
  Wikipedia. <https://en.wikipedia.org/wiki/Little_crow_(bird)>
  The names are borne out by the dictionary's own online edition: Giacon
  and Nathan 2021 (version 2, 2023), *Gaman guladha Gamilaraay,
  Yuwaalaraay, Yuwaalayaay*, built on the printed dictionary of Ash,
  Giacon and Lissarrague. Its entries give waagaan as a Gamilaraay noun
  and waagiyan as a Yuwaalaraay and Yuwaalayaay noun, each glossed
  "little crow" with the name Corvus bennetti (read the dictionary's W
  page, 10 December 2026). <https://dnathan.com/gaman/>
  **Differs** (the game's note now says this, changed 10 December 2026): size. BirdLife Australia, Birds in Backyards, "Little
  Crow", gives 44 to 48 centimetres, 46 on average, not 38 to 45: "Little
  Crows are found mainly in dry open woodlands, especially in Mallee,
  Mulga and other acacia scrubs." (read institution page, 10 December
  2026). It places the bird west of the Great Divide on the mainland.
  <https://www.birdsinbackyards.net/species/Corvus-bennetti>
  Dry country is also in Rowley and Vestjens 1973 (cited under the
  Torresian crow): "C. bennetti, the nomadic species of the arid interior,
  was particularly versatile in its range of food" (read abstract).
  Primary sought 10 December 2026 for feeding mainly on the ground and
  for scavenging less: none found. BirdLife Australia lists meat or
  carrion among its foods, and no Australian Museum page for this bird
  was found.
- **Golden orb weavers: dry open forest and woodland, coastal dune scrub and
  mangroves; large webs kept for a long time, in gaps where insects fly;
  silk with a golden sheen; female 2 to 4 centimetres, male about 5
  millimetres; reluctant to bite, with mild effects.** Australian Museum,
  "Golden Orb Weaving Spiders". The page speaks mostly of the Sydney region.
  <https://australian.museum/learn/animals/spiders/golden-orb-weaving-spiders/>
- **Huntsman spiders: widely distributed in Australia; under loose bark, in
  crevices and under rocks; leg span up to 15 centimetres.** Australian
  Museum, "Huntsman Spiders".
  <https://australian.museum/learn/animals/spiders/huntsman-spiders/>
- **Kites at fires: kites gather at fire fronts in hundreds; black kites,
  whistling kites and brown falcons are said to carry burning sticks in
  talons or beaks and drop them in unburnt grass, at times across a
  watercourse, road or firebreak, as far as a kilometre; the purpose, to
  flush prey, is what observers impute; knowledge from 12 Aboriginal groups
  (Table 1 names Alawa, MalakMalak, Matngala, Dalabon, Jawoyn, Bilinarra,
  Gurindji, Malngin, Tiwi, Ngarinyin, Wunambal and Wororra) and from
  non-Aboriginal observers, firefighters among them; only one bird or a
  small share of those at a fire does it; no unequivocal photograph or
  film; often discounted by scientists as unintentional; reported from the
  Northern Territory, Western Australia and Queensland.** Bonta, Gosford,
  Eussen, Ferguson, Loveless and Witwer 2017, "Intentional Fire-Spreading
  by 'Firehawk' Raptors in Northern Australia", *Journal of Ethnobiology*
  37(4): 700-718. The paper was read in full, from a copy Rick supplied on
  10 December 2026, and every line of the note was checked back against it.
  <https://doi.org/10.2993/0278-0771-37.4.700>
- **Waipuldanya (Philip Roberts), an Alawa man, and the 1963 book.** The
  same paper, quoting Lockwood 1963, *I, the Aboriginal*, which it calls a
  ghost-written autobiography and warns is less than rigorous by today's
  standards. Waipuldanya thought his forefathers might have learnt the use
  of grass fire in hunting from the birds. The authors say they are not
  necessarily claiming he was right. The book itself was not read.
- **What the game does not say about the fire birds.** The paper says
  firehawk knowledge is tied to protected ceremonies and sites, and its
  authors left out every unpublished account Aboriginal people gave them.
  The game names no ceremony, tells no story, and gives none of the names
  for the birds in Aboriginal languages that the paper lists. The paper
  gives no age for the habit or for the knowledge of it, so the game claims
  none. Which bird does it is unsure: the paper marks many identifications
  as uncertain, and was told the brown falcon is the main fire-spreader on
  the Roper River. The game draws kites.
- **The game's own.** Where each animal turns up and how often is the game's
  rule (`livingAt` in `js/sites.js`). The crocodiles and the coastal taipan
  are also placed on the plain between Australia and New Guinea, which is
  under the sea today; no source speaks for it. Nothing is claimed for the
  islands in the map's north-west corner, which were never part of Sahul.
  Crocodiles are put on the bank in autumn and winter and in the shallows in
  spring and summer, from the months the museum gives. Every colour is a
  guess, and so are Quinkana's long legs. The grass fire is in the northern
  grass country in winter and spring, in about one place in three; no source
  read gives a season, and the game does not say who or what lit it. The
  shark is drawn about 50 metres off the beach; the source says only
  "coastal". The crow's call is the game's own. No animal here can hurt the
  walker, and the game makes no game of danger.
- **Megalania, the giant goanna (added 10 December 2026).** Australian
  Museum, "Megalania prisca": 3.5 to 5 metres head to tail; kin of the
  Komodo dragon, and maybe closer to the perentie; open forests, woodlands
  and perhaps grasslands; it may have eaten large mammals, snakes, other
  reptiles and birds; bones from stream and river deposits and caves in
  Queensland, New South Wales (Cuddie Springs among them), southern coastal
  Victoria and South Australia (the Lake Eyre region and Naracoorte Caves),
  and "not yet known from Tasmania, Western Australia or New Guinea" (read
  institution page, through a reader, 10 December 2026).
  <https://australian.museum/learn/australia-over-time/extinct-animals/megalania-prisca/>
  That it lasted into the game's years: Hocknull and others 2020, *Nature
  Communications* 11: 2250, on South Walker Creek near Nebo in Queensland:
  "two giant monitor lizards ( Varanus priscus (“Megalania”) and a Komodo
  Dragon-sized species)" (read full text, Europe PMC open copy, 10 December
  2026). The youngest deposit there is 40,100 years old, give or take
  1,700, and the paper says its animals died out locally some time after
  that. It also says the first bones were found by Barada Barna Traditional
  Owners. <https://doi.org/10.1038/s41467-020-15785-w>
  **Secondary:** "Megalania", Wikipedia, for a length of perhaps 7 metres,
  for every estimate being "highly uncertain", and for the idea that it
  "may have been venomous". <https://en.wikipedia.org/wiki/Megalania>
- **Paludirex, the wide-snouted freshwater crocodile (added 10 December
  2026).** **Secondary:** "Paludirex", Wikipedia: up to 5 metres for the
  larger kind; a skull "proportionally very wide"; "a large and robust
  semi-aquatic ambush hunter" of lakes, swamps and rivers; bones from the
  Darling Downs north to the Nebo district; the older name Pallimnarchus.
  <https://en.wikipedia.org/wiki/Paludirex>
  That it lasted into the game's years: Hocknull and others 2020 (above)
  list a Pallimnarchus species at South Walker Creek and say "Our new
  record refutes the claimed extinction timing of Pallimnarchus" (read full
  text). They think it and Quinkana failed as the inland waters dried,
  while Crocodylus held on at the coast. Ristevski and others 2026 (cited
  under the freshwater crocodile) call a late Pleistocene record of
  Paludirex vincenti uncertain, and the note says a review is less sure.
- **The game's own, for these two.** Megalania turns up in about one place
  in eleven of the open country east of about 136.5 degrees, and at Cuddie
  Springs and Naracoorte, which the Museum's list names; Paludirex in about
  one fresh water in five in Queensland south of about 17.5 degrees. Both
  are thinned from the start and gone by 40,000 years ago; the paper says
  only "sometime after" 40,100, so the last year is the game's reading. The
  colours are guesses, Megalania is drawn as a large goanna without the
  crest the Museum describes, and Paludirex as a crocodile with a wider
  snout. Paludirex slides into the water when the walker comes close;
  Megalania takes no notice. Neither can hurt the walker.
- **Not used.** Wikipedia's line that meetings with Megalania "may have
  inspired" stories of a creature it names: it ties a people's story to an
  animal without that people's word, so the game does not repeat it. That
  people had a hand in either animal's end: the 2020 paper found "no
  evidence of butchery or kill sites" and argues for the drying climate,
  and the game takes no side.
- **Left out.** No crow is drawn in Tasmania or New Guinea, since no page
  read covers them. Megalania and Paludirex were left out until 10 December
  2026: the Australian Museum gives Megalania only "Pleistocene", and
  Wikipedia puts its youngest possible remains at about 50,000 years and
  says Paludirex lasted to at least 50,000 years ago.
  **Differs** (both animals are now in the game, changed 10 December 2026): on a primary read 10 December 2026, neither stops short.
  Hocknull and others 2020 (cited under Quinkana) list Varanus priscus
  ("Megalania") and a Pallimnarchus species, the name the big freshwater
  crocodile went by before Ristevski and others 2020 set up Paludirex, in
  the South Walker Creek fauna that lasted to 40,100 years ago, give or
  take 1,700: "Our discoveries provide the first reliably-dated
  occurrences for several megafauna taxa within the last 50 ka" (read full
  text, Europe PMC open copy). That is after the game begins. Ristevski
  and others 2026 (cited under the freshwater crocodile) are more
  careful about the crocodile: they call a late Pleistocene record of
  Paludirex vincenti uncertain. The Australian Museum's Megalania page,
  read again the same day, still gives only "Pleistocene".
  <https://australian.museum/learn/australia-over-time/extinct-animals/megalania-prisca/>
## Food, hunting, landmarks and the field book

Almost everything in this section is from Wikipedia, read on 2026-12-10, so
it is **secondary** throughout unless a line says otherwise. Each claim was
checked against the page's own words by a second reading. Long pages come
back partly summarised; only what was read word for word is used.

### Food by season

- **Lake Mungo: people "would have consumed" emus, marsupials, crustaceans,
  freshwater mussels and fish; fish ear-bones in hearths dated about 19,000
  years; the reading that fish were trapped as the lake shrank and, short of
  oxygen, were sluggish and easy to catch; three shell tools 40,000 to
  30,000 years old and a possible fourth older.** For the fish: Long and
  others 2014, "Fish otolith geochemistry, environmental conditions and
  human occupation at Lake Mungo, Australia", *Quaternary Science Reviews*
  88: 82-95, doi:10.1016/j.quascirev.2014.01.012: "fish that might have
  become sluggish through oxygen starvation in an increasingly saline water
  body" (read abstract only, in the Australian National University
  repository record, 10 December 2026). The abstract dates five hearths to
  a span of less than 240 years around 19,350 calibrated years ago, and
  calls Mungo an overflow lake that filled only in floods and emptied by
  evaporation.
  <https://openresearch-repository.anu.edu.au/items/9ee7de16-a576-46cb-933b-f95aeeb28851>
  **Secondary** still for the list of foods and for the shell tools.
  Primary sought 10 December 2026: the shell tools are from Weston, Szabo
  and Stern 2017, *Quaternary International* 427: 229-242, whose record in
  the University of Wollongong repository refused automated reading. Also:
  "Lake Mungo", Wikipedia. <https://en.wikipedia.org/wiki/Lake_Mungo>
- **Willandra lakes: Mulurulu, Garnpung, Leaghur, Mungo, Arumpo and the
  Chibnalwood lakes, with Willandra Creek; full of deep, fairly fresh water
  from about 50,000 to 19,000 years ago; fed by an old channel of the
  Lachlan; the creek stopped flowing about 14,000 years ago.** For the
  creek: Fitzsimmons and others 2015, "The Mungo Mega-Lake Event, Semi-Arid
  Australia: Non-Linear Descent into the Last Ice Age, Implications for
  Human Behaviour", *PLOS ONE* 10(6): e0127008,
  doi:10.1371/journal.pone.0127008: "Since then, the Willandra lakes have
  remained dry." (read full text, 10 December 2026). The paper calls
  Willandra Creek the major inflow channel and a paleochannel of the
  Lachlan River, and has it cease to flow about 14,000 years ago.
  <https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0127008>
  **Differs** (the game's words now follow this, changed 10 December 2026): the paper does not give one full phase from 50,000 to 19,000
  years. As read, it has the lakes full about 50,000 years ago, lake levels
  oscillating and drying between 43,000 and 31,000, and a short, very high
  filling of Lake Mungo at about 24,000.
  **Secondary** still for the list of lakes, which the paper does not give,
  and for the span of 50,000 to 19,000 years. Also: "Willandra Lakes
  Region" and "Lake Mungo", Wikipedia.
  <https://en.wikipedia.org/wiki/Willandra_Lakes_Region>
- **Floodplain mussel: still fresh water in Queensland, New South Wales,
  Victoria and South Australia; lives over 20 years; food for Aboriginal
  people though the flesh is tough.** "Floodplain mussel", Wikipedia.
  <https://en.wikipedia.org/wiki/Floodplain_mussel>
- **Yabby: inland south-east; 10 to 20 centimetres; active in the warm
  months and dormant below 16 degrees; the name from yabidj in Wemba Wemba
  and Woiwurrung-Taungurung.** "Common yabby", Wikipedia.
  <https://en.wikipedia.org/wiki/Common_yabby>
- **Emu: to 1.9 metres, 18 to 60 kilograms, 48 kilometres an hour; breeds in
  May and June; the male incubates for about eight weeks, hardly eats or
  drinks and loses a significant amount of weight.** For height and
  incubation: Australian Museum, "Emu": "The male incubates the eggs
  without drinking, feeding, defecating or leaving the nest." (read
  institution page, 10 December 2026). The page gives 1.6 to 1.9 metres
  standing and 55 days of incubation.
  <https://australian.museum/learn/animals/birds/emu/>
  **Differs** (the game's words now follow this, changed 10 December 2026): the museum page gives the breeding season as April to June,
  where this entry has May and June.
  **Secondary** still for the weight, the speed and the loss of weight,
  which the museum page does not give. Also: "Emu", Wikipedia. This
  is why eggs are a winter food in the game, and not a spring one.
  <https://en.wikipedia.org/wiki/Emu>
- **Red kangaroo: males 1.3 to 1.6 metres head and body and 55 to 90
  kilograms, females 18 to 40; eats mainly green grass; open country; not in
  the fertile south-west, the east coast or the northern rainforest.**
  Australian Museum, "Red Kangaroo": "The Red Kangaroo prefers sparsely
  wooded or open plains." (read institution page, 10 December 2026).
  <https://australian.museum/learn/animals/mammals/red-kangaroo/>
  **Differs** (the game's words now follow this, changed 10 December 2026): the museum page gives males a body length of up to 1.4
  metres and a weight of up to 92 kilograms, and females up to 1.1 metres
  and up to 39 kilograms. It says they graze mainly on grasses and also eat
  forbs and the leaves of shrubs; it does not say "green" grass.
  **Secondary** still for where the animal is absent, which the museum page
  does not give. Also: "Red kangaroo", Wikipedia.
  <https://en.wikipedia.org/wiki/Red_kangaroo>
- **Murnong: southern Australia; a sweet tuber replaced each year; in the
  south-east women dug it with a digging stick, carried it in a dillybag and
  roasted it in an earth oven; leaving part of the tuber made more plants
  grow; cattle, sheep and goats led to its near extinction.** "Microseris
  walteri", Wikipedia. The page gives no harvest season and no date for the
  practice, and the card says so.
  <https://en.wikipedia.org/wiki/Microseris_walteri>
- **Native millet: inland; seeds from December to May; a staple ground to
  flour.** For the name and the season: National Herbarium of New South
  Wales, PlantNET, "Panicum decompositum": "Widespread on good soils."
  (read institution page, 10 December 2026). The page gives the common name
  Native Millet and has it flowering in summer.
  <https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?page=nswfl&lvl=sp&name=Panicum~decompositum>
  **Secondary** still for seed from December to May and for the flour,
  which the herbarium page does not give. Also: "Panicum decompositum",
  Wikipedia. <https://en.wikipedia.org/wiki/Panicum_decompositum>
- **Grinding stones: Madjedbebe from its lowest dense layer, 68,700 to
  50,400 years ago; two of those with traces read as seed grinding.** Hayes,
  Fullagar, Field, Coster, Matheson, Nango, Djandjomerr, Marwick, Wallis,
  Smith and Clarkson 2022, "65,000-years of continuous grinding stone use at
  Madjedbebe, Northern Australia", *Scientific Reports* 12: 11747.
  <https://doi.org/10.1038/s41598-022-15174-x> (read on the journal's page,
  12 December 2026: abstract, the dating of the phases, the passages on
  plant and seed processing and on axes; not the tables or supplement).
  Use-wear and residues were studied on 104 stones, 29 of them from Phase 2,
  which the paper dates to 68.7 to 50.4 thousand years ago. Sixty were used
  on plants. Seventeen of those have wear or residues "consistent with seed
  processing", at least two of them from Phase 2, and on those two no starch
  was found. The paper calls these the earliest seed-grinding implements
  known in Australia, older than those of Cuddie Springs and Lake Mungo. It
  also reports edge-ground axes made and kept sharp in Phase 2. The older
  end of Madjedbebe's dating is questioned: see the Madjedbebe entry near
  the top of this file, and the place's own entry.
  **Differs (corrected 12 December 2026):** until this date the grinding
  stone's note and the card "Seed and stone" said the oldest grinding
  stones known in this land were about 30,000 years old, and the card gave
  that as the reason the band grinds no seed. Both now give Madjedbebe
  first. Later the same day the game's placing was moved too: see "Ground
  seed", below. The axe was moved on 13 December 2026: see the next entry.
- **Ground-edge axes: a flake from the ground edge of an axe at Carpenter's
  Gap 1, in the Kimberley, with charcoal of 48,875 to 43,941 years ago.**
  Hiscock, O'Connor, Balme and Maloney 2016, "World's earliest ground-edge
  axe production coincides with human colonisation of Australia",
  *Australian Archaeology* 82(1): 2-11.
  <https://doi.org/10.1080/03122417.2016.1164379> (read 13 December 2026 in
  the copy kept by Rock Art Australia: abstract, introduction, the dating
  and the passages on where axes are found). The flake and the charcoal come
  from one excavation unit near the base of the deposit. The paper lists
  other ice-age axes in the Kimberley, western Arnhem Land and at Sandy
  Creek on Cape York, and says axes were made in most of the south only from
  the Holocene. "About the size of a thumbnail", and "Axes were only made in
  the tropical north": University of Sydney, 11 May 2016,
  <https://www.sydney.edu.au/news-opinion/news/2016/05/11/world_s-oldest-axe-fragment-found-in-australia.html>
  (press release, read the same day).
  **Differs:** the paper was cautious of older axes claimed at Madjedbebe,
  because the flakes known by then had no ground edge. Hayes and others
  2022, above, report edge-ground axes there. The release gives 45,000 to
  49,000 years where the paper gives 44,000 to 49,000; the game uses the
  paper's.
- **Grinding stones: Cuddie Springs about 30,000 years; Lake Mungo 25,000 to
  14,000.** "Australian Aboriginal artefacts" and "Lake Mungo", Wikipedia.
  <https://en.wikipedia.org/wiki/Australian_Aboriginal_artefacts>
  Primary sought 10 December 2026: Fullagar and Field 1997, "Pleistocene
  seed-grinding implements from the Australian arid zone", *Antiquity*
  71(272): 300-307, is the paper on the Cuddie Springs stones, but
  Cambridge Core shows only an extract that gives no date. The abstracts
  on Lake Mungo have been read since: see "Ground seed", below.
- **Shell middens: the page read gives no Australian dates.** "Midden",
  Wikipedia. <https://en.wikipedia.org/wiki/Midden>

The game's own: how much each food is worth; that a place gives "plenty" at
six, "enough" at four and is "lean" below that; that a long stay wears a
place out; that game is better in a place's wet season (a reading of the
red kangaroo following green feed); where the food of the sea shore is
found, since that shore is under the sea now; and the chances of a birth or
a death in each kind of season.

### Hunting and tools

- **Spear-thrower: in use in Australia from about 5,000 years ago.**
  "Woomera (spear-thrower)" and "Spear-thrower", Wikipedia.
  <https://en.wikipedia.org/wiki/Woomera_(spear-thrower)>
- **Wooden spears elsewhere in the world are at least 400,000 years old; the
  pages read give no date for a hand-thrown spear in Australia.** For the
  age: Thieme 1997, "Lower Palaeolithic hunting spears from Germany",
  *Nature* 385(6619): 807-810, doi:10.1038/385807a0: "about 400,000 years
  old" (read abstract only, in the Europe PMC record, 10 December 2026).
  The spears were found in 1995 at Schoningen in Germany.
  <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1038/385807a0&resultType=core&format=json>
  Also: "Spear", Wikipedia. <https://en.wikipedia.org/wiki/Spear>
- **The oldest boomerang found, from Wyrie Swamp in South Australia, is
  about 10,000 years old.** "Boomerang", Wikipedia. Two pages word the age
  differently, about 10,000 years and 9,500 years.
  <https://en.wikipedia.org/wiki/Boomerang>
  Primary sought 10 December 2026: the National Museum of Australia's page
  on the Wyrie Swamp boomerangs refused automated reading, and Europe PMC
  holds no record of Luebbers 1975 in *Nature* 253.
- **Nauwalabila I, in Kakadu: axe fragments throughout the deposit, back to
  30,000 years.** "Nauwalabila I", Wikipedia.
  <https://en.wikipedia.org/wiki/Nauwalabila_I>
- **Fire-stick farming: the practice of regularly burning vegetation; the
  term coined by Rhys Jones in 1969; Lake George pollen read as burning
  about 120,000 years ago; a 2010 study of more than 220 sites found no rise
  in fire at human arrival.** For the study of sites: Mooney and others
  2011, "Late Quaternary fire regimes of Australasia", *Quaternary Science
  Reviews* 30(1-2): 28-46, doi:10.1016/j.quascirev.2010.10.010: "There is
  no distinct change in fire regime corresponding to the arrival of humans
  in Australia at 50 ± 10 ka" (read abstract only, in the James Cook
  University repository record, 10 December 2026). The abstract counts 223
  sedimentary charcoal records. <https://researchonline.jcu.edu.au/15092/>
  **Differs:** in a small way. The journal issue is dated 2011, where this
  entry says a 2010 study, and the 223 are charcoal records, not sites.
  **Secondary** still for what the term means, for Rhys Jones coining it
  in 1969 and for the Lake George pollen. Primary sought 10 December 2026:
  the reprint of Jones 1969 in *Fire Ecology* 8 (2012) would not load
  without cookies, and the Royal Society's page for Singh and Geissler
  1985, the Lake George paper, refused automated reading.
  Also: "Fire-stick farming", Wikipedia.
  <https://en.wikipedia.org/wiki/Fire-stick_farming>

The game's own: that the band carries three plain wooden spears; how fast
and far one flies; that only kangaroo and emu fall to one; how close an
animal lets a walker come, and that creeping, standing still and the wind
change it; and that looking at mussels or a nest gathers some. The fallen
animal is shown lying down and nothing more.

### Landmarks

Each is placed by the coordinates its page gives.

- **Warratyi.** Read in full on 11 December 2026, from copies the game's
  maker supplied: Hamm, Mitchell, Arnold, Prideaux, Questiaux, Spooner,
  Levchenko, Foley, Worthy, Stephenson, Coulthard, Coulthard, Wilton and
  Johnston 2016, "Cultural innovation and megafauna interaction in the
  early settlement of arid Australia", *Nature* 539(7628): 280-283,
  doi:10.1038/nature20125; and Hamm 2017, "Nature and Timing of
  Prehistoric Human Occupation in Arid Australia: Evidence from Warratyi
  Rock Shelter, Northern Flinders Ranges", PhD thesis, La Trobe
  University (sections 2.6, 3.2 to 3.4, 6.3.6 and 7 to 8 read closely, the
  rest searched). What the game takes from them:
  - *The paper.* People in arid Australia "by around 49 ka"; red ochre at
    or before 49,000 to 46,000 years ago, the earliest known use in
    Australia and South-east Asia; gypsum pigment at 40,000 to 33,000; a
    bone point at 40,000 to 38,000, of a kind read elsewhere as needle or
    awl work on skins; hafted tools at 38,000 to 35,000; backed artefacts
    at 30,000 to 24,000; emu eggshell; a radius of a young *Diprotodon
    optatum*; eggshell of "a large, ground-nesting megapode bird (shell
    type formerly identified as *Genyornis newtoni*)"; bone mostly of
    medium-sized macropods; the shelter on a steep escarpment in
    Adnyamathanha country; and that the use was "repeated but ephemeral",
    a refuge when the lowlands were too arid and a temporary camp when
    conditions were steadier.
  - *The thesis.* The name is Adnyamathanha for emu. The shelter was found
    on a routine survey of gorge country, after advice from Cliff
    Coulthard, a senior Adnyamathanha elder and cultural teacher, that the
    northern ranges held rock art centred on large springs. Small springs
    and waterholes lie about 3 kilometres upstream, with no permanent
    water in the creek by the shelter today. The macropod bone is most
    likely the yellow-footed rock-wallaby. Springs are the most lasting
    water of the Flinders Ranges, and the thesis has people keeping to them
    in dry times and going out to the plains and lakes in wet ones.
  - *The eggshell.* **Secondary:** Demarchi and others 2022, "Ancient
    proteins resolve controversy over the identity of Genyornis eggshell",
    *PNAS* 119, found from the shell's proteins that this shell type is
    Genyornis and not a megapode (read only as the abstract's summary in a
    web search, 11 December 2026). The game gives both readings.
    <https://ui.adsabs.harvard.edu/abs/2022PNAS..11909326D>
  **Differs** (the game's words now follow the paper and thesis, changed
  11 December 2026):
  - The game said "remains of Genyornis". The paper calls the shell a
    megapode's, of a type formerly taken for Genyornis.
  - The game said bone tools "which Wikipedia calls needles". The paper has
    one bone point, and says only that such points are read elsewhere as
    needle or awl work.
  - The game said "shreds of plant fibre that may be from nets". Neither
    the paper nor the thesis reports this. The thesis names net technology
    only as something future work might find. Removed.
  - The game said the site was found in 2011 by two people "who came on a
    spring with rock art around it". The thesis has a routine survey, and
    the springs 3 kilometres upstream. The game's placed water stays, now
    described as those springs.
  - The game said "the oldest place people are known to have lived in the
    inland". The paper says the use was repeated but ephemeral, so the
    game now says "the oldest known use".
  Earlier **Secondary** sources, kept for the record: ANSTO, "Cutting-edge
  nuclear techniques help prove Australia's oldest Aboriginal site", 3
  November 2016
  <https://www.ansto.gov.au/news/cutting-edge-nuclear-techniques-help-prove-australias-oldest-aboriginal-site>;
  "Warratyi", Wikipedia <https://en.wikipedia.org/wiki/Warratyi>.
- **Devil's Lair.** Limestone cave 5 kilometres from the modern coast;
  occupation as early as 48,000 years ago, though the same page also gives
  31,000; hearths, stone and bone artefacts; beads of macropod limb-bone
  19,000 to 12,700 years old; named for Tasmanian devil remains. For the
  early date: Turney and others 2001, "Early Human Occupation at Devil's
  Lair, Southwestern Australia 50,000 Years Ago", *Quaternary Research*
  55(1): 3-13, doi:10.1006/qres.2000.2195: "The ABOX-SC chronology suggests
  that people were in the area by 48,000 cal yr B.P." (read abstract only,
  at Cambridge Core, 10 December 2026). The abstract says the first
  occupation had been dated before then to 35,000 radiocarbon years.
  <https://www.cambridge.org/core/journals/quaternary-research/article/abs/early-human-occupation-at-devils-lair-southwestern-australia-50000-years-ago/F27F3628F0F59042FF19C3A39B8CD471>
  **Secondary** still for the 5 kilometres, the 31,000, the hearths and
  artefacts, the beads and the name, none of which is in the abstract.
  Also: "Devil's Lair", Wikipedia.
  <https://en.wikipedia.org/wiki/Devil%27s_Lair>
- **Karnatukul.** About 47,830 years, a 2018 study; the oldest known site of
  continuous occupation in the Western Desert; wattle collected throughout,
  for firewood, food, medicine and tools; the Martu recognised as
  traditional owners today; "used to congregate at Katjarra when other
  water sources had dried up". For the date: McDonald and others 2018,
  "Karnatukul (Serpent's Glen): A new chronology for the oldest site in
  Australia's Western Desert", *PLOS ONE* 13(9): e0202511,
  doi:10.1371/journal.pone.0202511: "to before 47,830 cal. BP (modelled
  median age)" (read full text, 10 December 2026). The paper puts the
  shelter in the Carnarvon Ranges, at the western end of Katjarra, says it
  is known as Karnatukul to its traditional custodians, and tells of fairly
  reliable rock pools near it. It gives no coordinates either.
  <https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0202511>
  **Differs** (the game's words now follow this, changed 10 December 2026): the paper does not call the occupation continuous. It
  speaks of repeated visits, and of low levels of episodic occupation
  through the Pleistocene. Its title calls the shelter the oldest site in
  the Western Desert.
  **Secondary** still for wattle used for firewood, food, medicine and
  tools (the paper lists Acacia among the charcoal and calls it a food
  resource, no more), for the Martu as traditional owners (the paper's
  acknowledgements speak of the Martu and Birriliburu native title
  claims), and for people gathering at Katjarra when other water had
  dried up, which the paper does not say. Also: "Little Sandy Desert",
  Wikipedia. The page
  gives no coordinates for the shelter, so the mark is at the desert's.
  <https://en.wikipedia.org/wiki/Little_Sandy_Desert>
- **Naracoorte Caves.** Animals fell into open caves; silt up to 20 metres
  thick in places; the largest Pleistocene vertebrate fossil cave deposit; a
  Thylacoleo skeleton in the Victoria Fossil Cave. For the traps:
  Department for Environment and Water, South Australia, Naracoorte Caves,
  "Why are these caves so special?": "the caves have acted as pitfall traps
  and owl roosting sites" (read institution page, 10 December 2026). The
  page says the caves have collected animals for at least 500,000 years and
  names Thylacoleo carnifex among the megafauna found.
  <https://www.naracoortecaves.sa.gov.au/world-heritage/why-are-these-caves-so-special>
  **Secondary** still for the 20 metres of silt, for the largest
  Pleistocene deposit and for the skeleton in the Victoria Fossil Cave,
  which the park's pages read do not give. Primary sought 10 December
  2026: the Australian Government World Heritage page did not answer, and
  UNESCO refuses automated reading. Also: "Naracoorte Caves National
  Park", Wikipedia.
  <https://en.wikipedia.org/wiki/Naracoorte_Caves_National_Park>
- **Cuddie Springs.** A claypan on the floor of an ancient ephemeral lake;
  Diprotodon, Genyornis and others identified from a well sunk in 1876;
  megafauna bone with stone tools and grinding stones dated 28,000 to
  33,000 years; the association disputed. For the claypan and the
  association: Field and Dodson 1999, "Late Pleistocene Megafauna and
  Archaeology from Cuddie Springs, South-eastern Australia", *Proceedings
  of the Prehistoric Society* 65: 275-301, doi:10.1017/S0079497X00002024:
  "fossil deposits preserved in a claypan on the floor of an ancient
  ephemeral lake" (read abstract only, at Cambridge Core, 10 December
  2026). The abstract has people arriving some time before 30,000 BP, with
  flaked stone through that level and five kinds of megafauna, and has the
  megafauna gone from the record at about 28,000 BP.
  <https://www.cambridge.org/core/journals/proceedings-of-the-prehistoric-society/article/late-pleistocene-megafauna-and-archaeology-from-cuddie-springs-southeastern-australia/CE65011C506B32EC52231A826263C706>
  **Secondary** still for the names of the animals, the well of 1876, the
  grinding stones, the span of 28,000 to 33,000 years and the dispute,
  none of which is in the abstract. Also: "Cuddie Springs", Wikipedia.
  <https://en.wikipedia.org/wiki/Cuddie_Springs>
- **Weereewa, Lake George.** Names in the Ngunnawal language; Gundungarra,
  Ngunnawal, Ngarigo and Walbanga lands as the page places them; no
  outflow; 1.5 to 4.5 metres deep when full. For the outflow: New South
  Wales Department of Climate Change, Energy, the Environment and Water,
  "Lake George": "The lake has no surface outflow but water is lost through
  evaporation and underground seepage." (read institution page, 10 December
  2026). The page calls the lake very shallow, says it dries up in dry
  periods, and gives no depth.
  <https://www.water.dcceew.nsw.gov.au/about-us/learn-about-water/basins-and-catchments/catchment-snapshots/lake-george>
  **Secondary** still for the names, the lands and the depth, which the
  department's page does not give. Also: "Lake George (New South Wales)",
  Wikipedia.
  <https://en.wikipedia.org/wiki/Lake_George_(New_South_Wales)>
- **Brewarrina.** Stone walls and pens on a rock bar of the Barwon River;
  Baiame's Ngunnhu; Ngemba Wayilwan custodians; "difficult to assign an
  original date"; suggested to be the oldest human construction in the
  world. The page also gives the creation story. The game gives the name
  and does not retell the story. For the name: New South Wales
  Government, "Brewarrina Fish Traps (Baiame's Ngunnhu)": "Known as one of
  the oldest human-made structures in the world." (read institution page,
  10 December 2026). The page says the traps are traditionally known as
  Baiame's Ngunnhu and are river stones set to make ponds and channels.
  <https://www.nsw.gov.au/visiting-and-exploring-nsw/locations-and-attractions/brewarrina-fish-traps-baiames-ngunnhu>
  **Differs** (the game's words now follow this, changed 10 December 2026): the government page says one of the oldest, not the oldest,
  and gives no age.
  **Secondary** still for the rock bar and the Barwon River, the Ngemba
  Wayilwan custodians and the difficulty of dating. Primary sought 10
  December 2026: the Australian Government's National Heritage page did
  not answer, and the New South Wales heritage register returned errors.
  Also: "Brewarrina Aboriginal Fish Traps", Wikipedia.
  <https://en.wikipedia.org/wiki/Brewarrina_Aboriginal_Fish_Traps>
- **Huon Peninsula.** Uplift events of about 3 metres, believed to be from
  earthquakes; reef tracts 33,000 to 52,000 years old; stone tools about
  40,000 years old on the terraces; the Yabob and Morwap named. For the
  stone tools: Groube, Chappell, Muke and Price 1986, "A 40,000 year-old
  human occupation site at Huon Peninsula, Papua New Guinea", *Nature*
  324(6096): 453-455, doi:10.1038/324453a0: "We now report evidence that
  the north coast of Papua New Guinea was occupied at least 40,000 years
  ago." (read abstract only, in the Europe PMC record, 10 December 2026).
  The abstract speaks of a "waisted axe" culture.
  <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1038/324453a0&resultType=core&format=json>
  For the uplift: Ota, Chappell, Berryman and Omura 1995, "Late Quaternary
  Coseismic Uplift, Analysed by Coral Terraces of the Huon Peninsula, Papua
  New Guinea", *Journal of Geography (Chigaku Zasshi)* 104(5): 665-683,
  doi:10.5026/jgeography.104.5_665: "we infer that repeated meter-scale
  uplift events have occurred at least since ca. 52 ka" (read abstract
  only, at J-STAGE, 10 December 2026). The abstract dates the terraces it
  studied between about 52,000 and 38,000 years and puts the events about
  1,000 to 1,500 years apart. It says metre-scale, not 3 metres.
  <https://www.jstage.jst.go.jp/article/jgeography1889/104/5/104_5_665/_article/-char/en>
  **Secondary** still for the 3 metres, for 33,000 as the younger age of
  the reefs, and for the Yabob and Morwap. Primary sought 10 December 2026:
  UNESCO, whose tentative list has the terraces, refuses automated reading.
  Also: "Huon Peninsula", Wikipedia.
  <https://en.wikipedia.org/wiki/Huon_Peninsula>
- **Warreen Cave.** Upper Maxwell River valley; 35,000 years; the oldest
  site of known human settlement in Tasmania; nearly 10,000 pieces of stone,
  mostly milky quartz, and about 30,000 of bone, mostly Bennett's wallaby;
  the name means wombat. <https://en.wikipedia.org/wiki/Warreen_Cave>
  Primary sought 10 December 2026: an Australian Government report on
  Aboriginal heritage in the Tasmanian Wilderness did not answer; the
  abstract of Cosgrove, Allen and Marshall 1990 in *Antiquity* 64 speaks
  only of cave sites used "before 30,000 BP" and does not name this cave;
  the dig report, Allen and others 1989 in *Australian Archaeology*, was
  not found in a copy that could be read.
- **Keilor.** Where Dry Creek meets the Maribyrnong; three terraces; a
  hearth dug in 1971 with charcoal about 31,000 years old; the name Murrup
  Tamboore. The body of the page names no Traditional Owners.
  <https://en.wikipedia.org/wiki/Keilor_archaeological_site>
  Primary sought 10 December 2026: the Victorian Heritage Database refused
  automated reading, and no paper on the 1971 hearth was found.
- **Lake Carpentaria.** An enormous freshwater lake in the centre of what is
  now the Gulf, when land joined Arnhem Land and New Guinea; no dates or
  size on the page; Torres Strait flooded about 8,000 years ago. For the
  lake: Reeves, Chivas, Garcia and De Deckker 2007, "Palaeoenvironmental
  change in the Gulf of Carpentaria (Australia) since the last interglacial
  based on Ostracoda", *Palaeogeography, Palaeoclimatology, Palaeoecology*,
  doi:10.1016/j.palaeo.2006.09.012: "a large, land-locked freshwater lake"
  (read abstract only, in the Australian National University repository
  record, 10 December 2026). The abstract gives what the Wikipedia page
  does not: Lake Carpentaria is a lasting feature from about 40,000 years
  ago, reaches at least to today's 60 metre depth contour, is freshest
  about 16,000 years ago, and the sea comes back in at 10,800.
  <https://openresearch-repository.anu.edu.au/items/790a1558-07c9-4a9f-beba-4b8d177f4e6e>
  **Secondary** still for the land joining Arnhem Land to New Guinea and
  for Torres Strait at 8,000 years. Also: "Cape York
  Peninsula", Wikipedia. <https://en.wikipedia.org/wiki/Cape_York_Peninsula>
- **Bassian Plain.** People reached Tasmania about 40,000 years ago; a large
  shallow lake at the glacial maximum, 18,000 years ago; flooded about 8,000
  years ago. <https://en.wikipedia.org/wiki/Bass_Strait>
- **Arafura Sea.** 50 to 80 metres deep in most places; with the Gulf and
  Torres Strait it formed a large, flat land bridge to New Guinea.
  <https://en.wikipedia.org/wiki/Arafura_Sea>
- **Kati Thanda, Lake Eyre (a card, not a landmark).** The name is Arabana;
  mostly Arabana lands, Dieri to the east, Kuyani at the southern end;
  lowest point about 15 metres below sea level; most often empty, filled
  completely three times between 1860 and 2025. For the depth and the
  fillings: Department for Environment and Water, South Australia, National
  Parks and Wildlife Service, "Kati Thanda-Lake Eyre National Park": "has
  filled to capacity only three times in the past 160 years" (read
  institution page, 10 December 2026). The same page gives the lowest point
  as 15.2 metres below sea level and says the park is managed in
  partnership with Arabana and Dieri people.
  <https://www.parks.sa.gov.au/parks/kati-thanda-lake-eyre-national-park>
  **Secondary** still for the name being Arabana, for the Dieri lying to
  the east and for the Kuyani at the southern end, which the park page does
  not say. Also: "Kati Thanda-Lake Eyre", Wikipedia.
  <https://en.wikipedia.org/wiki/Kati_Thanda%E2%80%93Lake_Eyre>

The game's own: the game's rain leaves Warratyi and Karnatukul with no
water, though people lived at Warratyi before the game begins and at Karnatukul
from within a few hundred years of it. Their pages
speak of a spring at one and of people gathering at the other when water
elsewhere was gone, so the game puts lasting water at each. No ring marks
Kati Thanda: the park there lets no visitors onto the bed, and the game keeps
off it too ("Flood years"). Until December 2026 the reason given here was that
the map had no water within reach; since the small waters were added it has. Mungo and Callabonna, the two older
sites, have no ring either: their notes are found on foot.

Left out: Koonalda Cave, which is sacred to the Mirning people and whose
record is later than the game's season. Madjedbebe and Nauwalabila as
landmarks, since their oldest dates are contested and the About page
already says so. Boodie Cave, Riwi, Parmerpar Meethaner and Kosipe, whose
pages could not be read.

### Cards on people, time and country

- **Bands: at most 30 to 50 people as a rule; families can disperse to join
  other bands; bands split and regroup with the seasons; generally
  egalitarian; the best hunters are recognised without gaining authority;
  the Pitjantjatjara and Aboriginal Tasmanians among the examples.** "Band
  society", Wikipedia. A sentence there about elders deciding carries a
  "citation needed" tag and is not used.
  <https://en.wikipedia.org/wiki/Band_society>
- **Songlines: the paths of creator-beings; recorded in song cycles,
  stories, dance and art; one can span the lands of several language
  groups.** "Songline", Wikipedia. <https://en.wikipedia.org/wiki/Songline>
- **Arrival: by a land bridge through New Guinea, or island-hopping to the
  north-west by way of Timor; a strait about 90 kilometres wide at the
  glacial maximum; a 2021 study's spread of about one kilometre a year and
  5,000 to 6,000 years to reach Tasmania; about 600 nations and 250
  languages at British arrival; 90 per cent dead within 150 years from
  disease and conflict.** For the 2021 study: Bradshaw and others 2021,
  "Stochastic models support rapid peopling of Late Pleistocene Sahul",
  *Nature Communications* 12: 2440, doi:10.1038/s41467-021-21551-3:
  "rapidly across all ecological environments within 156-208 human
  generations (4368-5599 years)" (read the abstract and the first 100,000
  characters of the full text, in the Europe PMC open copy, 10 December
  2026).
  <https://www.ebi.ac.uk/europepmc/webservices/rest/PMC8085232/fullTextXML>
  **Differs** (the game's words now follow this, changed 10 December 2026): the paper gives a rate of 0.71 to 0.92 kilometres a year,
  not about one, and 4,368 to 5,599 years to settle all of Sahul (4,732 to
  5,796 if people came 75,000 years ago), not 5,000 to 6,000 years to
  reach Tasmania. As read, it gives no time to reach Tasmania, and says
  that with an entry 50,000 years ago Tasmania was not peopled within the
  time the model ran. The abstract has people most likely entering first
  by the north-west Sahul Shelf, and perhaps a second time through New
  Guinea.
  **Secondary** still for the two ways in, the 90 kilometre strait, the
  600 nations and 250 languages, and the 90 per cent. Primary sought 10
  December 2026: the AIATSIS page on languages refused automated reading.
  Also: "History of Indigenous Australians", Wikipedia.
  <https://en.wikipedia.org/wiki/History_of_Indigenous_Australians>
- **Wallacea lies between deep-water straits.** "Wallacea", Wikipedia.
  <https://en.wikipedia.org/wiki/Wallacea>
- **Kakadu's six seasons, with the park's own labels: Kudjewk, monsoon;
  Bangkerreng, "knock 'em down" storms; Yekke, cooler but still humid;
  Wurrkeng, cold weather; Kurrung, hot dry weather; Kunumeleng, pre-monsoon
  storms.** Parks Australia, Kakadu National Park, "Seasons". This one is a
  primary source. <https://kakadu.gov.au/discover/nature/seasons/>
- **The Yolngu and the Noongar also count six seasons.** "Indigenous
  Australian seasons", Wikipedia.
  <https://en.wikipedia.org/wiki/Indigenous_Australian_seasons>
  Primary sought 10 December 2026: the Bureau of Meteorology's Nyoongar
  calendar page refused automated reading. Nothing was sought for the
  Yolngu.
- **Megafauna: one study had all mainland megafauna extinct about 46,000
  years ago, and it was disputed; 50 of 88 species have no dates after the
  penultimate glacial maximum; 8 to 14 species firmly overlap with people;
  eggshell from over 200 sites read as Genyornis, and later given to the
  megapode Progura.** Roberts and others 2001, "New ages for the last
  Australian megafauna: continent-wide extinction about 46,000 years ago",
  *Science* 292(5523): 1888-1892, doi:10.1126/science.1060264: "around
  46,400 years ago (95% confidence interval, 51,200 to 39,800 years ago)"
  (read abstract only, in the Europe PMC record, 10 December 2026).
  <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1126/science.1060264&resultType=core&format=json>
  Wroe and others 2013, "Climate change frames debate over the extinction
  of megafauna in Sahul (Pleistocene Australia-New Guinea)", *PNAS*
  110(22): 8777-8781, doi:10.1073/pnas.1302698110: "There is firm evidence
  for only ∼8–14 now-extinct megafaunal species overlapping with human
  presence." (read full text, PubMed Central copy, 10 December 2026). The
  paper also says as many as 50 of the 88 known extinct megafaunal taxa are
  absent from fossil records after the Penultimate Glacial Maximum. Its
  abstract says most species were lost before people came, which goes
  against the first study.
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC3670326/>
  Miller and others 2016, "Human predation contributed to the extinction of
  the Australian megafaunal bird Genyornis newtoni ∼47 ka", *Nature
  Communications* 7: 10496, doi:10.1038/ncomms10496: "found at >200 sites
  across Australia" (read abstract only, in the Europe PMC record, 10
  December 2026).
  <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1038/ncomms10496&resultType=core&format=json>
  **Differs** (the game's words now follow this, changed 10 December 2026): on whose eggs they were, the later record goes the other
  way. Demarchi and others 2022, "Ancient proteins resolve controversy over
  the identity of Genyornis eggshell", *PNAS* 119(43): e2109326119,
  doi:10.1073/pnas.2109326119, tested the shell's proteins, "rejecting the
  megapode hypothesis" (read abstract only, in the Europe PMC record, 10
  December 2026), and gives the eggshell back to Genyornis. The paper that
  gave the eggs to Progura (Grellet-Tinner and others 2016, *Quaternary
  Science Reviews* 133) was not read: its publisher refuses automated
  reading.
  <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1073/pnas.2109326119&resultType=core&format=json>
  Also: "Australian megafauna", Wikipedia.
  <https://en.wikipedia.org/wiki/Australian_megafauna>
- **Sea level about 125 metres lower at the glacial maximum, 21,000 years
  ago.** Lambeck and others 2014, "Sea level and global ice volumes from
  the Last Glacial Maximum to the Holocene", *PNAS* 111(43): 15296-15303,
  doi:10.1073/pnas.1411762111: "a slow fall to -134 m from 29 to 21 ka BP"
  (read abstract only, in the Europe PMC record, 10 December 2026).
  <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1073/pnas.1411762111&resultType=core&format=json>
  **Differs:** this paper has the sea 134 metres lower at 21,000 years ago,
  not about 125. The date agrees. No primary was found for 125 metres.
  **Secondary** still for 125 metres. Also: "Last Glacial Maximum",
  Wikipedia. A map caption on the same page
  says "more than 110 metres".
  <https://en.wikipedia.org/wiki/Last_Glacial_Maximum>

The game's own: which card is shown when, and that there is one a season.

## Languages and ancestry

- **83 genomes of Aboriginal Australians, all speakers of Pama-Nyungan
  languages; one founding population that differentiated about 10,000 to
  32,000 years ago; "a population expansion in northeast Australia during
  the Holocene", "associated with limited gene flow from this region to the
  rest of Australia", "consistent with the spread of the Pama-Nyungan
  languages"; Papuan and Aboriginal Australian ancestors diversified 25,000
  to 40,000 years ago; Sahul settled by 47,500 to 55,000 years ago.**
  Malaspinas and others 2016, "A genomic history of Aboriginal Australia",
  *Nature* 538: 207-214, doi:10.1038/nature18299. The abstract was read in
  the PubMed Central copy. <https://pmc.ncbi.nlm.nih.gov/articles/PMC7617037/>
- **Pama-Nyungan: 306 of the 400 Aboriginal languages, across most of the
  mainland; a mid-Holocene spread from the Gulf Plains of the north-east;
  the parent language "may have been spoken as recently as about 5,000
  years ago".** For the spread: Bouckaert, Bowern and Atkinson 2018, "The
  origin and expansion of Pama-Nyungan languages across Australia", *Nature
  Ecology & Evolution* 2(4): 741-749, doi:10.1038/s41559-018-0489-3: "We
  find strong and robust support for a Pama-Nyungan origin in the Gulf
  Plains region during the mid-Holocene" (read abstract only, in the Europe
  PMC record, 10 December 2026; the journal's own page refuses automated
  reading).
  <https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1038/s41559-018-0489-3&resultType=core&format=json>
  **Differs** (the game's words now follow this, changed 10 December 2026): in the abstract, 306 is the number of Pama-Nyungan languages
  whose basic vocabulary the study used. It is not given as the family's
  share of 400 languages. The abstract gives no age in years.
  **Secondary:** University of Auckland, "Tracking the spread of early
  hunter-gatherers through language", 13 March 2018, a release on the
  paper: "Pama-Nyungan contains more than 75% of Australia's roughly 400
  indigenous languages" (read institution page, 10 December 2026). The
  release puts the origin at about 5,700 years ago, south of the Gulf of
  Carpentaria, where this entry has "as recently as about 5,000".
  <https://www.auckland.ac.nz/en/news/2018/03/13/tracking-the-spread-of-early-hunter-gatherers-through-language.html>
  Also: "Pama-Nyungan languages", Wikipedia.
  <https://en.wikipedia.org/wiki/Pama%E2%80%93Nyungan_languages>
- **Not claimed.** The paper's abstract does not give "4,000 years", does
  not name Cape York as the source, and does not tie the spread to new stone
  tools or to the dingo. Those turn up in popular accounts, and the game
  does not repeat them.
## The dingo, the cold, burning and far smoke

Added on 10 December 2026.

### The dingo

- **Introduced "probably by Asian seafarers, about 4,000 years ago"; "the
  earliest undisputed archaeological finding of the Dingo in Australia has
  been dated to 3,250 years ago"; DNA studies "suggest that Dingoes may have
  been in Australia for longer"; "never reached Tasmania".** Australian
  Museum, "Dingo". <https://australian.museum/learn/animals/mammals/dingo/>
- **Looks.** "a relatively broad head and erect ears"; "The 'standard' coat
  colour is ginger with white feet"; "the tail is quite bushy"; shoulder
  height 440 to 620 millimetres. Same page. The drawing follows these.
- **Habits.** "Dingoes rarely bark. They howl, particularly at night"; "a
  solitary hunter but will form larger packs when hunting bigger game";
  "woodland and grassland areas that extend to the edge of forests"; "only
  limited by access to viable water sources". Same page.
- **With people.** The name "comes from the Dharug language"; Watkin Tench
  wrote in 1789 that the dog was the people's only domestic animal and gave
  the word. Tench, W., "A Narrative of the Expedition to Botany Bay",
  chapter XI, Project Gutenberg text. "The only domestic animal they have
  is the dog, which in their language is called Dingo" (read full text of
  the chapter, 10 December 2026).
  <https://www.gutenberg.org/files/3535/3535-h/3535-h.htm> The Gutenberg
  text gives no year of printing; its introduction is dated 10 July 1788,
  and the year 1789 still rests on Wikipedia. The language: Australian
  National Dictionary Centre, Australian National University, "Borrowings
  from Australian Aboriginal Languages", lists dingo, first recorded 1789,
  among the words of that language. "The Dharuk language was spoken in the
  area around Sydney" (read institution page, 10 December 2026).
  <https://history.cass.anu.edu.au/centres/andc/borrowings-australian-aboriginal-languages>
  **Differs:** the Centre spells the language Dharuk; the entry and the
  game spell it Dharug. Spelling only.
  "They both hunt and sleep together." **Secondary:** "Dingo", Wikipedia.
  <https://en.wikipedia.org/wiki/Dingo> Primary sought 10 December 2026:
  the words are not in Tench's chapter; Wikipedia cites them to Pierotti
  and Fogg 2017, "The First Domestication", a book with no open copy
  found. The museum page says nothing about dingoes and Aboriginal people.
  Also: "Dingo", Wikipedia, as above.
- **Not read word for word:** that pups were taken and raised, and that
  dingoes were kept for warmth. A summary of the Wikipedia page says so, the
  text itself was not reached, and the game does not say it.
- **The game's own:** a dingo is drawn at about half the camps on the
  mainland where the year's rain is under 1,500 millimetres, from 4,000
  years ago, with one by the fire and two further off. That one keeps to
  the fire is a guess from "hunt and sleep together". It has no part in the
  hunt and cannot be speared. No dingo is drawn in New Guinea or Tasmania.
  The game plays no howl.

### The cold on foot

- **At least 9 °C cooler in the interior, 45,000 to 16,000 years ago.**
  Miller, Magee and Jull 1997, above.
- **"In mainland Australia only a very small area in the vicinity of Mount
  Kosciuszko was glaciated, whereas in Tasmania glaciation was more
  widespread"; "Local ice caps existed in the highest mountains of the
  island of New Guinea", where it was "5 to 6 °C colder than at present".**
  The mainland and Tasmania: Geoscience Australia, "Australian Landforms
  and their History". "During the last glaciation, ice covered about 25
  square kilometres around Mount Kosciuszko." The same page says the ice
  was more widespread in Tasmania, over much of its west (read institution
  page, 10 December 2026).
  <https://www.ga.gov.au/scientific-topics/national-location-information/landforms/australian-landforms-and-their-history>
  Barrows, T. T., Stone, J. O., Fifield, L. K. and Cresswell, R. G. 2001,
  "Late Pleistocene glaciation of the Kosciuszko Massif, Snowy Mountains,
  Australia", Quaternary Research 55(2): 179-189,
  doi:10.1006/qres.2001.2216. "Late Pleistocene glaciation of the
  Australian mainland was restricted to a small area of the southeastern
  highlands." (read abstract only, on the Australian National University
  repository record, 10 December 2026).
  <https://openresearch-repository.anu.edu.au/items/3f53e678-b858-47a9-ab46-4d49ba6284a9>
  New Guinea: Löffler, E. 1980, "Neuester Stand der Quartärforschung in
  Neuguinea", E&G Quaternary Science Journal 30: 109-124,
  doi:10.3285/eg.30.1.09. "und rund 2000 km² waren von Eis bedeckt", that
  is, about 2,000 square kilometres were covered by ice (read abstract
  only, in German, 10 December 2026).
  <https://egqsj.copernicus.org/articles/30/109/1980/>
  **Differs:** for the cooling, the abstract gives two figures, 5.5 °C
  and 10 °C, set beside a snowline 1,000 metres lower and a tree line
  1,500 metres or more lower, and says the two kinds of evidence
  disagree. Wikipedia's "5 to 6 °C" fits the first figure only. The game
  states no figure for New Guinea. The two works Wikipedia cites for the
  figure were not read: Löffler 1972 was not found online, and the United
  States Geological Survey page (Professional Paper 1386-H) refused
  automated reading.
  Also: "Last Glacial Period", Wikipedia.
  <https://en.wikipedia.org/wiki/Last_Glacial_Period>
- **The Kosciuszko ice "peaked about 20,000 years ago"; "There is some
  disagreement as to exactly how widespread Pleistocene glaciation was on
  the main range".** Barrows and others 2001, above. "The Early Kosciuszko
  glaciation was the most extensive and the Late Kosciuszko advances were
  progressively less extensive." (read abstract only, 10 December 2026).
  **Differs** (the game's two notes now follow the abstract, changed 10 December 2026): the abstract puts the greatest ice before 59,300 ± 5,400
  years ago (the Snowy River Advance). Three smaller advances followed,
  at 32,000 ± 2,500, 19,100 ± 1,600 (the Blue Lake Advance) and 16,800 ±
  1,400 years ago. So there was an advance about 19,000 years ago, but it
  was not the peak, and the first and largest falls before the game
  begins. The game says "at their peak about 20,000 years ago" and "at
  their greatest about 20,000 years ago". The disagreement over how far
  the ice spread is not in the abstract and stays **Secondary:**
  "Kosciuszko National Park", Wikipedia, which cites Galloway 1963, not
  found online. <https://en.wikipedia.org/wiki/Kosciuszko_National_Park>
- **"shifting sand dunes covered half the continent".** "Last Glacial
  Maximum", Wikipedia, above.
- **Dunes today: "north-south oriented", "static, held in position by
  vegetation", 3 metres high in the west of the Simpson Desert to about 30
  in the east.** **Secondary:** "Simpson Desert", Wikipedia.
  <https://en.wikipedia.org/wiki/Simpson_Desert> The page gives the dunes no
  age. Primary sought 10 December 2026: Wikipedia leaves these sentences
  without a footnote; the nearest is Madigan 1936, Geographical Review
  26(2), not open. The Queensland park pages refused automated reading.
  The South Australian park page was read and says only "parallel red
  sand ridges", with no direction, height or word on vegetation holding
  them.
  <https://www.parks.sa.gov.au/find-a-park/browse_by_region/flinders-ranges-outback/munga-thirri-simpson-desert-conservation-park-regional-reserve>
  A search result, not a page read, has the Queensland park page giving
  dunes of 30 to 40 metres running south-east to north-west and formed
  about 80,000 years ago, which would differ from Wikipedia on both
  height and direction. The maintainer should read that page by hand.
- **The game's own:** the air at a place (`airAt` in `js/weather.js`) is a
  rough reckoning from latitude, height, distance from the sea and season.
  It is not a record of any place. Nine degrees are taken off until 16,000
  years ago, easing to none by 10,000; the easing is invented. Frost is
  drawn when first light falls to freezing, and snow when the day's mean
  falls to 1 °C. Bare sand ridges about 11 metres high, running north and
  south, are drawn on plains with under 190 millimetres of the game's rain
  while that rain is under four-fifths of today's, which is from about
  27,000 to about 12,000 years ago. Where and when dunes really moved was
  not read. No glacier or ice cap is drawn.

### Burning country

- **"Fire-stick farming, also known as cool burning, is a cultural burning
  practice"; coined "by Australian archaeologist Rhys Jones in 1969".
  Purposes: "to facilitate hunting, to change the composition of plant and
  animal species in an area", "weed control, hazard reduction, and increase
  of biodiversity". It "had the long-term effect of turning dry forest into
  savanna", "increasing the populations of grass-eating animals such as
  kangaroos".** **Secondary:** "Fire-stick farming", Wikipedia, above.
  The coining alone is confirmed in part: the Australian Museum's own
  contents page for Australian Natural History 16(7), 1969, lists
  "Fire-stick farming - Jones, Rhys, 1941-2001 - 224" (read institution
  page, 10 December 2026; the article itself was not read).
  <https://museum-publications.australian.museum/aus-nat-hist-1969-v16-iss7/>
  Primary sought 10 December 2026 for the rest: the 2012 reprint of Jones
  in Fire Ecology sent the reader to a sign-in page; Bird and others
  2008, PNAS 105(39), doi:10.1073/pnas.0804757105, refused automated
  reading at PNAS and at PubMed Central. Wikipedia cites the purposes to
  three ABC News reports, and gives no source at all for the sentence on
  savanna and kangaroos.
- **Its age is disputed.** Pollen from Lake George read as burning "around
  120,000 years ago"; a 2010 study of charcoal from "more than 220 sites"
  found that people's arrival "did not result in significantly greater fire
  activity across the continent"; one writer held that it "had little
  impact on the environment". The charcoal study: Mooney, S. D., Harrison,
  S. P., Bartlein, P. J. and others 2011, "Late Quaternary fire regimes
  of Australasia", Quaternary Science Reviews 30(1-2): 28-46,
  doi:10.1016/j.quascirev.2010.10.010. "There is no distinct change in
  fire regime corresponding to the arrival of humans in Australia at 50 ±
  10 ka" (read abstract only, on the James Cook University repository
  record, 10 December 2026). <https://researchonline.jcu.edu.au/15092/>
  The abstract counts 223 charcoal records, which fits "more than 220".
  **Differs:** the journal volume is dated 2011; "2010" is the year it
  went online. The game gives the study no year.
  The other two stay **Secondary:** "Fire-stick farming", Wikipedia.
  Primary sought 10 December 2026: Singh and Geissler 1985, Philosophical
  Transactions of the Royal Society B 311: 379-447,
  doi:10.1098/rstb.1985.0156 (Lake George), refused automated reading;
  Horton 1982, Mankind 13(3): 237-252 ("little impact"), is on Wiley,
  which refuses automated reading.
- **Words for it: "gandyi ngurrawa in the Dharug language" and "djandak wi
  in the Djadjawurrung language".** The second: DJAARA (Dja Dja Wurrung
  Clans Aboriginal Corporation), "Dja Dja Wurrung re-establish Cultural
  burning to care for Country", 15 June 2023. "re-establishing the
  practice of Djandak Wi (Country Fire) on Dja Dja Wurrung Country" (read
  the corporation's own page, 10 December 2026).
  <https://djadjawurrung.com.au/dja-dja-wurrung-re-establish-cultural-burning-to-care-for-country/>
  **Differs** (the game now spells both as the corporation does, changed 10 December 2026): the corporation writes Dja Dja Wurrung, and Djandak Wi
  with capitals; the entry and the game write Djadjawurrung and djandak
  wi. Spelling only.
  The first stays **Secondary:** "Fire-stick farming", Wikipedia. Primary
  sought 10 December 2026: Wikipedia cites Dharug Ngurra and others 2025,
  "Biyani Guwiyang Dharug Ngurrawa: healing fire on Dharug Country",
  Ecosystems and People 21(1), doi:10.1080/26395916.2025.2495016, whose
  publisher refused automated reading. A web search for the words "gandyi
  ngurrawa" found no page at all, and that paper's own title uses
  "guwiyang" where the entry has "gandyi". The game no longer states the
  Dharug words (removed 10 December 2026) until a page that can be read
  gives them.
- **After 1788: "slowly eradicated"; "An early result of the disruption of
  cool burning was the devastating Black Thursday bushfires in February
  1851"; "it has been reintroduced to some Aboriginal groups".**
  **Secondary:** "Fire-stick farming", Wikipedia. That one group is
  bringing it back is in the DJAARA page above. Primary sought 10
  December 2026: the National Museum of Australia's page on the Black
  Thursday fires refused automated reading; Wikipedia cites the link
  between the fires and the end of burning to an ABC News report, and
  the eradication to a BBC News report.
- **Not on the pages read:** the season or weather in which burns were lit,
  that burning made travel easier, and any age for the practice in
  Australia. "Cultural burning", Wikipedia, was read and gives none of
  these. <https://en.wikipedia.org/wiki/Cultural_burning>
- **The game's own:** that the band can burn from the first season; that it
  can burn only where the year's rain is between 250 and 1,600 millimetres,
  only outside the wetter half of the year, and not again for two years;
  that the ground is black for a season and green for a year; and that new
  growth adds to the season's food at that camp, as small game (see
  "Country that changes with fire"). The sources say burning
  helped hunting and raised the numbers of grass-eaters over a long time.
  They give no figure and no one-year effect.

### Smoke of other bands

- The far smoke on foot marks another band within about 55 kilometres. The
  placing of the bands is the game's own (see "Other bands, kin, shell and
  ochre"). No person, camp or shelter of another band is drawn.

## More named places, and whose Country each is today

Added on 10 December 2026. Every page first read here was Wikipedia, so
every fact in this section is **Secondary** unless its entry now names a
primary that was read, with the date it was read. Each new place's note
says what its page does not say.

### The line on whose Country a place is today

- The panel and the walk add one line at a named place (`today` in
  `js/sites.js` and `js/dreaming.js`). It is written "Today" where the page
  read speaks of traditional owners, custodians, native title or the
  people of the place now, and "In later times" where the page only says a
  people lived there before colonisation or for a long time.
- It is never written of the game's years. Nothing read says who the
  people at any place 48,000 years ago were, what they called themselves,
  or whose ancestors they were.
- **No line** at Lake Callabonna, Devil's Lair, Naracoorte, Cuddie Springs,
  Warreen, Mount Kosciuszko, or the three drowned plains: the pages read
  name no people for them, name a language and no people, or are garbled
  (the Naracoorte town page puts two peoples both "to the east").
  **No line** at the Elvina engraving, for the reason given under it above.
- Only named places carry the line. The game holds no map of whose Country
  lies where. The AIATSIS map of Indigenous Australia is not licensed for
  this use and says of itself that it is not suitable for native title or
  boundary questions; that is from memory of the map's own note and was
  not re-read.
- **Sources for the lines on places already in the game:**
  "The Wurundjeri Indigenous Australians inhabited the area for
  approximately 40,000 years." **Secondary:** "Keilor, Victoria",
  Wikipedia. <https://en.wikipedia.org/wiki/Keilor,_Victoria>
  Primary sought 10 December 2026: two Brimbank City Council pages on the
  Traditional Custodians were fetched, and both came through as menus
  with the body cut off. A search result, not a page read, has the
  council naming both the Wurundjeri and the Bunurong peoples as
  Traditional Custodians, the north of the city Wurundjeri and the south
  Bunurong. Keilor is in the north, but that should be read by hand.
  <https://www.brimbank.vic.gov.au/node/346>
  "hold native title in trust for the Jaru, Gija (or Kija) and Malngin
  people". "Purnululu National Park", Wikipedia. Primary: Department of
  Biodiversity, Conservation and Attractions, Western Australia, "Purnululu
  National Park", Explore Parks WA. "We recognise and acknowledge Gija and
  Jaru people as the Traditional Owners of Purnululu National Park." (read
  park authority page, 10 December 2026).
  <https://exploreparks.dbca.wa.gov.au/park/purnululu-national-park>
  **Differs** (the game's line now names Gija and Jaru as the park does and gives Malngin as Wikipedia's, changed 10 December 2026): the park authority names the Gija and Jaru people only.
  It does not name the Malngin people, and says nothing of native title,
  the corporation or joint management. Those stay **Secondary** on
  Wikipedia; no native title determination was read.
  "Karlu Karlu is within country originally belonging to the Alyawarre
  people"; "the Kaytetye, Warumungu and Warlpiri people". "Karlu Karlu /
  Devils Marbles Conservation Reserve", Wikipedia. Primary: Central Land
  Council, "Devils Marbles handed back to traditional owners", media
  release, 28 October 2008. "One of the most significant sacred sites for
  Warumungu, Kaytetye, Warlpiri and Alyawarr people" (read the land
  council's own page, 10 December 2026). <https://www.clc.org.au/?p=7862>
  Also Macklin, J. and Snowdon, W., "Major NT landmark returned to
  traditional owners", joint media release, 28 October 2008, which says
  the site "is shared by the Warumungu, Kaytetye, Warlpiri and Alyawarra
  people" (read government page, 10 December 2026).
  <https://formerministers.dss.gov.au/14867/major-nt-landmark-returned-to-traditional-owners/>
  **Differs** (the game now names the four together and spells Alyawarr as the land council does, changed 10 December 2026): neither primary says the country first belonged to one
  people. Both name four peoples together, and the ministers' release
  says the place is shared by them. The land council spells the fourth
  Alyawarr and the release Alyawarra; the entry and the game have
  Alyawarre. The Northern Territory park page and the joint management
  plan refused automated reading.
  "The local Djaru (Jaru) Aboriginal people refer to the crater as
  Kandimalal". "Wolfe Creek Crater", Wikipedia. Primary for the people:
  Department of Biodiversity, Conservation and Attractions, Western
  Australia, "Wolfe Creek Crater National Park", Explore Parks WA. "We
  recognise and acknowledge Jaru people as the Traditional Owners of
  Wolfe Creek Meteorite Crater National Park." (read park authority page,
  10 December 2026).
  <https://exploreparks.dbca.wa.gov.au/park/wolfe-creek-crater-national-park>
  The park page spells the people Jaru, as the game does. It does not
  give the name Kandimalal, which stays **Secondary** on Wikipedia.
  **Differs** (the game now gives 880 metres and all three ages, changed 10 December 2026): on the crater itself the same page says it is 880 metres
  across and was made around 300,000 years ago. The game's note has
  875 metres and two ages from Wikipedia, less than 120,000 years and
  about 150,000.
  "is the traditional land of the Paakantyi, Muthi Muthi, and Ngiyampaa
  people". "Lake Mungo", Wikipedia. Primary: NSW National Parks and
  Wildlife Service, "Mungo National Park", Learn more. "Walk in the
  footsteps of the Ngyiampaa, Mutthi Mutthi and Southern Paakantyi
  Aboriginal people" (read park authority page, 10 December 2026).
  <https://www.nationalparks.nsw.gov.au/visit-a-park/parks/mungo-national-park/learn-more>
  **Differs:** spelling only. The park service writes Mutthi Mutthi, as
  the game already does, where the Wikipedia quote has Muthi Muthi; it
  writes Southern Paakantyi where the game has Paakantyi; and on this
  page it writes Ngyiampaa where the game has Ngiyampaa.
  The rest restate what each place's own entry above already gives.

### The thirteen places

- **Wadjemup (Rottnest Island).** "a remnant of Pleistocene dune ridges";
  "at least 17,000 years ago"; at the sea's lowest "a conspicuous hill,
  high above the surrounding coastal plain"; cut off "around 7,000 years
  ago" in the lead and "approximately 6,500 years ago" in the body; "There
  is no material evidence or oral tradition of Aboriginal occupation";
  Wadjemup, "place across the water where the spirits are"; an Aboriginal
  prison "between 1838 and 1931" for "over 3,600" people; "an Indigenous
  Land Use Agreement between the state government and the Whadjuk people".
  **Secondary:** <https://en.wikipedia.org/wiki/Rottnest_Island>
  Primary for the prison: Department of the Premier and Cabinet, Western
  Australia, "The Wadjemup Project". "from 1838 to 1931, Rottnest Island
  was used as a place of incarceration, segregation and forced labour"
  (read government page, 10 December 2026).
  <https://www.wa.gov.au/organisation/department-of-the-premier-and-cabinet/the-wadjemup-project>
  The same page names the Wadjemup Aboriginal Burial Ground, and says the
  government is working with the Whadjuk, Noongar and wider Aboriginal
  communities. It spells Whadjuk as the game does.
  **Differs** (the game now gives both counts and the deaths, changed 10 December 2026): that page says over 4,000 Aboriginal men and boys were
  held, and that almost 400 died there. The entry and the game say more
  than 3,600. A search result, not a page read, shows other Western
  Australian government pages giving over 3,500 and 3,700, so the number
  is not settled even among official pages.
  Primary sought 10 December 2026 for the rest (the dune ridges, the
  artefacts, the dates the sea cut it off, the meaning of Wadjemup, the
  land use agreement): the Rottnest Island Authority's pages refused
  automated reading, and the government page read does not give them.
- **Koonalda Cave.** "Large doline 60m in diam. and 25m deep"; "total
  length of cave 1200m"; finger lines "dated as 20,000 years old"; used
  "22,000 years ago"; "abandoned 19,000 years ago"; "Aboriginal people had
  mined flint there"; "the local Mirning people, who consider the site to
  be sacred"; "a prohibited area" from 1968; vandals in December 2022.
  **Secondary:** <https://en.wikipedia.org/wiki/Koonalda_Cave>
  Primary sought 10 December 2026: the National Heritage listing is on
  dcceew.gov.au, which refuses automated reading; a search found only
  news reports of the 2022 damage and no page of a Mirning organisation
  or of the South Australian government that could be read. One news
  summary, not a page read, says Australian law does not recognise the
  Mirning people as the cave's official custodians; the maintainer may
  want that checked before the line "who hold the cave sacred" is leaned
  on for whose Country it is.
- **Koroitj (Tower Hill).** Main crater "3.2 kilometres (2.0 mi) by 2.4";
  "within 3,800 years either side of 36,800 years"; an older date of
  "c.25,000 BP"; the axe "found buried under volcanic ash near Tower Hill
  in 1947"; "minimum age constraint for human presence in Victoria";
  "evidence for the Gunditjmara oral histories"; "The Dhauwurdwurrung name
  for the volcano is Koroitj"; "The Koroitgundidj people long inhabited
  this region". **Secondary:**
  <https://en.wikipedia.org/wiki/Tower_Hill_(volcano)>
  Primary sought 10 December 2026: the dating is Matchan, E. L.,
  Phillips, D., Jourdan, F. and Oostingh, K. 2020, "Early human
  occupation of southeastern Australia: New insights from 40Ar/39Ar
  dating of young volcanoes", Geology, doi:10.1130/G47166.1. Only the
  first lines of its abstract could be read, on the University of
  Melbourne's record, and they stop before the ages; the Geological
  Society of America's release gave a 404.
  <https://findanexpert.unimelb.edu.au/scholarlywork/1445747-early-human-occupation-of-southeastern-australia--new-insights-from-ar-40-ar-39-dating-of-young-volcanoes>
  The park authority's page was read: Parks Victoria, "Tower Hill
  Wildlife Reserve". "Tower Hill Wildlife Reserve is part of an Aboriginal
  cultural landscape." (read park authority page, 10 December 2026).
  <https://www.parks.vic.gov.au/places-to-see/parks/tower-hill-wildlife-reserve>
  **Differs** (the game's line now says the people are Wikipedia's and that the park names none, changed 10 December 2026): Parks Victoria names no people at all for Tower Hill, and
  speaks only of Traditional Owners, so the line "the country of the
  Koroitgundidj people" has no primary behind it. The same page says the reserve was
  formed by eruptions nearly 30,000 years ago, where the game follows the
  2020 dating of about 36,800.
- **Mount Kosciuszko.** "2,228 metres"; "formed by geologic uplift";
  "Eroded granite intrusions remain at the summit as large boulders";
  Ngarigo names for Mount Townsend that "all … mean bogong moth"; the
  proposed dual name and the disagreement over it.
  **Secondary:** <https://en.wikipedia.org/wiki/Mount_Kosciuszko> The ice
  is from "Kosciuszko National Park", above, and see the **Differs** line
  there on when the ice was greatest.
  Primary for the height: Geoscience Australia, "Highest mountains".
  "Australia’s highest mountain on the mainland is Mount Kosciuszko, which
  rises to 2,228 metres above sea level." (read institution page, 10
  December 2026).
  <https://www.ga.gov.au/scientific-topics/national-location-information/landforms/highest-mountains>
  The same page lists Mount Townsend second, at 2,209 metres. It says
  nothing of uplift, granite, the Ngarigo names or the dual name; no
  primary was sought further for those.
- **K'gari.** "123 km (76 mi) long"; "the largest sand island in the world
  at 1,840 km2"; dunes to "244 metres"; lakes "over 35,000 years"; "became
  an island 10,000–20,000 years ago due to rising seas"; "part of the
  traditional lands of the Butchulla people"; native title in 2014. The
  page also says people have lived there "from between 5,000 and 50,000
  years ago", which the game does not repeat as a date.
  **Secondary:** <https://en.wikipedia.org/wiki/K%27gari>
  Primary for the people, the native title, the name and the length:
  Office of the Registrar of Indigenous Corporations, "Paradise
  regained", 1 April 2015. "Fraser Island is the world’s largest sand
  island" (read government page, 10 December 2026).
  <https://www.oric.gov.au/spotlight/paradise-regained>
  The same page gives its length as 123 kilometres and its greatest
  width as 25. It says the Federal Court's determination of late 2014
  recognised the Butchulla people's native title rights over the island,
  as non-exclusive rights, and that K'gari means paradise. It spells the
  people Butchulla, as the game does.
  **Differs:** the Registrar's page says the determination acknowledges
  that the Butchulla people have lived there for 5,000 years. The game
  gives no such date, so nothing in the game is contradicted.
  Primary sought 10 December 2026 for the rest (1,840 square kilometres,
  244 metres, the age of the sand and the lakes, when it became an
  island): the Queensland park pages, UNESCO and the Federal Court's
  judgment page all refused automated reading.
- **The Great Barrier Reef.** "over 2,900 individual reefs"; "2,300
  kilometres"; the living reef "about 9,000 years ago" or "6,000 to 8,000
  years old"; "sea level was 120 metres (390 ft) lower"; "limestone
  platforms that are relics of past (Pleistocene) phases of reef growth";
  "living in the area for at least 40,000 years"; "these 70 or so clan
  groups". The page does not say the platforms stood as dry hills or that
  people lived on them. That is the game's inference, and its note says
  so. **Secondary:** <https://en.wikipedia.org/wiki/Great_Barrier_Reef>
  Primary sought 10 December 2026: the Great Barrier Reef Marine Park
  Authority's own pages did not answer (three tries, no data). Its
  library record for "Reef Facts 4: Traditional Owners of the Great
  Barrier Reef", 2011, was read and gives no count of groups.
  <https://elibrary.gbrmpa.gov.au/entities/publication/f3081caf-ba67-41ef-9978-4473bf8327c5/full>
  **Differs** (the game now gives both, changed 10 December 2026): that record says "evidence of their sea country
  connections dates back over 60,000 years", where the entry and the game
  say at least 40,000 years. The two do not clash, but the Authority's
  own figure is the larger one. A search result, not a page read, has the
  Authority counting about 70 Traditional Owner groups, which would agree
  with the game.
- **Nitmiluk.** "thirteen gorges, with rapids and falls"; "the local
  Jawoyn people, who are custodians of Nitmiluk National Park"; "place of
  the cicada dreaming"; the Jatbula Trail. No dates on the page.
  **Secondary:** <https://en.wikipedia.org/wiki/Nitmiluk_National_Park>
  Primary for the people: Jawoyn Association, "Our Country". "Jawoyn
  jointly manage Nitmiluk National Park with the Northern Territory
  Government." (read the association's own page, 10 December 2026).
  <https://jawoyn.org.au/country> Also Macklin, J., "20th anniversary of
  Nitmiluk National Park hand back", media release, 12 September 2009,
  which calls the Jawoyn people the park's traditional owners (read
  government page, 10 December 2026).
  <https://formerministers.dss.gov.au/14449/20th-anniversary-of-nitmiluk-national-park-hand-back/>
  Both spell the people Jawoyn, as the game does. Neither gives the
  number of gorges, the meaning of the name or the Jatbula Trail.
  Primary sought 10 December 2026 for those: the Northern Territory park
  page refused automated reading and the park's plan of management could
  not be reached.
- **Burringurrah (Mount Augustus).** "1,106 metres"; "approximately 858
  metres … above the surrounding plain"; "almost eight kilometres"; "more
  than twice the size of Uluru"; "about 900 million years ago"; "The local
  Wadjari people call it Burringurrah" (spelt Wajarri elsewhere on the
  page, and in the game); "a sacred site for thousands of years". The page
  tells the story of the name in one clause. The game does not.
  **Secondary:**
  <https://en.wikipedia.org/wiki/Mount_Augustus_(Western_Australia)>
  Primary for the people: Department of Biodiversity, Conservation and
  Attractions, Western Australia, "Mount Augustus National Park", Explore
  Parks WA. "We recognise and acknowledge Burringurrah people as the
  Traditional Owners of Burringurrah / Mount Augustus National Park."
  (read park authority page, 10 December 2026).
  <https://exploreparks.dbca.wa.gov.au/park/mount-augustus-national-park>
  The same page speaks of the Wajarri Traditional Owners' request that
  visitors not walk the mount at night, and of ancient Aboriginal rock
  engravings. It spells the people Wajarri, as the game does.
  **Differs** (the game's line now names both, changed 10 December 2026): the park authority's acknowledgement names the Traditional
  Owners as Burringurrah people, and uses Wajarri in a second place. The
  game's line names the Wajarri only. The page gives none of the
  heights, the length, the age of the rock or the comparison with Uluṟu;
  it calls the mountain the biggest rock in the world. It does not say
  "sacred". Those stay on Wikipedia.
- **Kuk Swamp.** "about 1,550 metres"; drainage "beginning about 9,000
  years ago"; bananas and sugar cane "6,900 – 6,400 years ago"; "one of the
  earliest known sites for the development of agriculture"; "the Kawelka
  people, a Melpa-speaking tribe, lives in the Kuk Swamp area".
  **Secondary:** <https://en.wikipedia.org/wiki/Kuk_Swamp>
  Primary read for the place and height: Golson, J., Denham, T., Hughes,
  P., Swadling, P. and Muke, J. (editors) 2017, "Ten Thousand Years of
  Cultivation at Kuk Swamp in the Highlands of Papua New Guinea", Terra
  Australis 46, ANU Press, doi:10.22459/TA46.07.2017. "Kuk is a
  settlement at c. 1600 m altitude in the upper Wahgi Valley" (read the
  publisher's page for the book, not its chapters, 10 December 2026).
  <https://press.anu.edu.au/publications/series/terra-australis/ten-thousand-years-cultivation-kuk-swamp-highlands-papua-new>
  **Differs** (the game now says 1,550 to 1,600, changed 10 December 2026): the book's page gives about 1,600 metres; the entry and
  the game say about 1,550.
  Primary sought 10 December 2026 for the dates, the crops and the
  Kawelka people: the book's page does not give them and its chapters
  were not read (they are open, and the maintainer could read chapters 11
  to 13 by hand); UNESCO's World Heritage page refuses automated reading.
- **Watarrka (Kings Canyon).** "over 100 m (330 ft) high"; "formed more
  than 400 million years ago"; "Luritja people have inhabited the area for
  at least 20,000 years", cited there to a tour operator's page; "the
  Luritja word for the local umbrella bush"; "Part of the gorge is an
  Aboriginal sacred site"; "visitors are not allowed to swim in it".
  **Secondary:**
  <https://en.wikipedia.org/wiki/Kings_Canyon_(Northern_Territory)>
  Primary for the people: Northern Territory Government, NT Place Names
  Register, extract for Luritja Road. "Named after the Luritja people, the
  traditional Aboriginal owners of the Watarrka National Park." (read
  government register page, 10 December 2026).
  <https://www.ntlis.nt.gov.au/placenames/view.jsp?id=6945>
  Also McCarthy, M., Minister for Indigenous Australians, "Watarrka
  National Park added to National Heritage List", media release, 13
  November 2024. "Watarrka is in the traditional lands of Anangu
  ngurraritja (Traditional Owners)" (read government page, 10 December
  2026).
  <https://ministers.pmc.gov.au/mccarthy/2024/watarrka-national-park-added-national-heritage-list>
  **Differs** (the game's line now says "Today" and cites the register, changed 10 December 2026): the register calls the Luritja people the park's
  traditional owners now, not only of later times, so the game's "In
  later times" could be "Today". The minister's release names the
  Traditional Owners as Anangu and does not use the word Luritja. A
  search result, not a page read, has the park's joint management plan of
  2018 and a Northern Territory release saying the park lies in the
  traditional lands of the Martutjarra people; both of those pages, and
  the park page, refused automated reading. The maintainer should settle
  which name the line uses, from the joint management plan read by hand.
  **Differs:** the minister's release says the Traditional Owners have
  cared for this Country for tens of thousands of years, with no figure;
  it gives 400 million years for patterns in the Mereenie Sandstone, not
  for the valley. Nothing read gives the height of the walls, the meaning
  of Watarrka or the rule against swimming.
- **Madjedbebe.** "possibly by 65,000 ± 6,000 years ago and at least by
  50,000 years ago"; "questioned by some experts"; the 2020 termite study;
  ochre "from the lowest occupation levels"; art mostly "in the last 1500
  years"; public access "No"; "lands traditionally inhabited by the
  Mirarr"; "Mirarr people had always known about the existence of the
  site". **Secondary:** <https://en.wikipedia.org/wiki/Madjedbebe>
  Primary for who the Mirarr are: Gundjeihmi Aboriginal Corporation, "The
  Mirarr". "The Mirarr are the Traditional Aboriginal Owners of lands in
  the north of Australia's Northern Territory." (read the corporation's
  own page, 10 December 2026). <https://www.mirarr.net/mirarr.html>
  It spells the people Mirarr, as the game does. That page does not name
  Madjedbebe, so that the shelter lies on Mirarr land still rests on
  Wikipedia.
  Primary sought 10 December 2026 for the rest: the dating is Clarkson
  and others 2017, Nature 547, which the game's note already cites from
  its abstract; nature.com refuses automated reading, so it was not read
  again here. The corporation's page for the site gave a 404. A search
  result, not a page read, points to a Mirarr brochure on Madjedbebe that
  the maintainer could read by hand.
- **Berrin (Mount Gambier).** "a maar complex"; "four maars"; "one of
  Australia's youngest volcanoes"; "from over 28,000 to less than 4,300";
  "a little before 6000 years ago"; "The Boandik (or Bungandidj) people
  occupied the area before the colonisation"; "the mountain itself was
  called Berrin"; Warwar, "crow country"; the dual names of February 2022.
  The page names an ancestral being and tells part of the story. The game
  does neither. **Secondary:**
  <https://en.wikipedia.org/wiki/Mount_Gambier_(volcano)>
  Primary sought 10 December 2026: three City of Mount Gambier pages on
  reconciliation and dual naming were fetched and each came through
  empty. A search result, not a page read, has the council adopting a
  Dual Naming Policy in February 2022 and the six sites being formally
  named in March 2023, with the language written Bunganditj and the
  names approved by Burrandies Aboriginal Corporation. If so, the game's
  "In 2022 its lakes were given names" may be a year early, and the
  spelling Bunganditj differs from the game's Bungandidj. The maintainer
  should read the council's dual naming page by hand.
  <https://mountgambier.sa.gov.au/services/reconciliation/dual-naming>
- **Nemangkawi (Puncak Jaya).** "4,884 m … the highest mountain peak of an
  island on Earth"; "0.165 ± 0.008 km² in 2024"; "~99% since ~1850";
  "expected to disappear by the beginning of the 2030s"; "free of ice" at
  the peak, with glaciers "on its slopes"; "Nemangkawi Ninggok", "Peak of
  the White Arrow", in "the indigenous Amungme peoples' language". The
  ice caps of the cold years are from "Last Glacial Period", above.
  Primary for the ice and the height: Ibel, D., Mölg, T. and Sommer, C.
  2025, "Brief communication: Tropical glaciers on Puncak Jaya (Irian
  Jaya/West Papua, Indonesia) close to extinction", The Cryosphere 19:
  6629-6637, doi:10.5194/tc-19-6629-2025. "In 2024, glacier area was
  0.165 km2 ± 5 %." (read the paper's own page with its abstract, 10
  December 2026). <https://tc.copernicus.org/articles/19/6629/2025/>
  The same page gives the peak as 4,884 metres, and says the ice that is
  left lies close to the tops of two other peaks of the range, Carstensz
  Timur and Ngga Pulu.
  **Differs** (the game now says "around 2030", changed 10 December 2026): three small things. The paper gives the area's error as 5
  per cent, which comes to the same as Wikipedia's ± 0.008. It says the
  loss since 1850 is more than 99 per cent, not about 99. And it says the
  glaciers will very likely disappear around 2030, where Wikipedia has
  the beginning of the 2030s and the game has "early in the 2030s".
  The rest stays **Secondary:** the paper calls this the highest peak in
  the region and does not say it is the highest on any island, does not
  say in so many words that the summit is free of ice, and does not give
  the Amungme name. Primary sought 10 December 2026: no page of an
  Amungme organisation was found.
  Also: <https://en.wikipedia.org/wiki/Puncak_Jaya>
- **The game's own:** the four far shapes (Burringurrah, Kosciuszko,
  Watarrka, Nemangkawi) are plain outlines drawn for the game, not
  surveys. Snow is drawn on Kosciuszko when the game's air says so, and
  ice on Nemangkawi in every year. The two volcanoes that are not yet
  there when the game begins never appear on foot: the ground does not
  change.
- **Read and not used:** Kutikina Cave (no ages on its page, and it lies
  within Warreen's ring); Carnarvon Gorge (no dates and no people named);
  the Ivane Valley (no page).
## The sky of each year, the sea's arrival, and the lake in the gulf

Added on 10 December 2026. Rick asked what else could safely be worked
out, and the rule agreed was: physics and geometry can be interpolated,
people cannot. Everything in this section is a sum the game does
(`js/sky.js`, `tides` and `fate` in `js/land.js`, `seaComes` in
`js/time.js`) from figures on pages read. Every page is Wikipedia, so every
figure is **Secondary**. Nothing here says what anyone saw, thought or did.
Primaries were sought on 10 December 2026. Where one was read, the entry
below names it and says which figures it carries; the rest are unchanged.

### The sky of each year

- **The turning of the Earth's axis.** "Axial precession", Wikipedia: the
  axis has "a cycle of approximately 26,000 years", and "At present, the
  rate of precession corresponds to a period of 25,772 years". The poles
  trace a circle "with an angular radius of about 23.4°".
  <https://en.wikipedia.org/wiki/Axial_precession>
  "Milankovitch cycles", Wikipedia: the tilt "varies between 22.1° and
  24.5°, over a cycle of about 41,000 years".
  <https://en.wikipedia.org/wiki/Milankovitch_cycles>
  Primary for the period, the tilt today and its range: NASA Science
  Editorial Team (2020, updated 2024), "Milankovitch (Orbital) Cycles and
  Their Role in Earth's Climate", NASA,
  <https://science.nasa.gov/science-research/earth-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/>:
  "The cycle of axial precession spans about 25,771.5 years." The page
  also has the axis "currently tilted 23.4 degrees", a tilt that has
  varied "between 22.1 and 24.5 degrees" over the last million years, and
  a tilt cycle of "about 41,000 years" (read institution page, 10
  December 2026). So 25,772 years, 23.4 degrees, 22.1 to 24.5 degrees and
  41,000 years are no longer **Secondary**. "Approximately 26,000 years"
  is Wikipedia's rounding; NASA's page does not use it.
- **The game's own.** It turns the axis at one steady rate, 25,772 years to
  a turn, with the tilt held at 23.44 degrees. The real rate and tilt both
  vary, so the sum is rough, and rougher further back: at 48,000 years the
  axis has gone round nearly twice, and an error of two in a hundred in the
  rate moves the sky some thirteen degrees.
- **The six stars.** Position, drift across the sky, parallax, speed toward
  or away from us and brightness, from the infobox of each star's page:
  "Acrux", "Mimosa (star)", "Gacrux", "Delta Crucis", "Alpha Centauri" and
  "Beta Centauri", Wikipedia. Alpha Centauri is two stars: the game uses the
  mean of the two drifts (which gives 6.17 arcminutes a century, against the
  page's "about 6.1 arcmin each century" for their centre) and the page's
  "around 22.4 km/s ... towards the Solar System". Each star is moved in a
  straight line. "Proper motion", Wikipedia, says only that "such
  constellations change shape, albeit very slowly"; the sizes of the
  changes are the game's sums.
  Primary for the six stars: SIMBAD, the star database of the Centre de
  Données astronomiques de Strasbourg, read through its Sesame name
  resolver at <https://vizier.cfa.harvard.edu/viz-bin/nph-sesame/-oxp/S?alf%20Cru>
  (and the same address ending bet%20Cru, gam%20Cru, del%20Cru,
  bet%20Cen, alf%20Cen%20A and alf%20Cen%20B; read as data records, 10
  December 2026). For drift and parallax SIMBAD cites van Leeuwen, F.
  (2007), "Validation of the new Hipparcos reduction", Astronomy and
  Astrophysics 474, 653 (2007A&A...474..653V). SUPPORTED, to the last
  figure: the places of all six; the drifts of Acrux (-35.83, -14.86
  thousandths of an arcsecond a year), Mimosa (-42.97, -16.18), Gacrux
  (28.23, -265.08) and Beta Centauri (-33.27, -23.16); the drifts of
  Alpha Centauri A (-3679.25, 473.67) and B (-3614.39, 802.98), whose
  mean is the game's -3646.82, 638.33; the parallaxes of Acrux (10.13),
  Mimosa (11.71) and Gacrux (36.83); Delta Crucis's speed (22.2). Those
  figures are no longer **Secondary**.
  **Differs** (the game now uses SIMBAD's figures for all but Alpha
  Centauri's parallax and speed, which stay Wikipedia's; changed 10
  December 2026, and "game" below means the game before that): SIMBAD now gives Delta Crucis a drift of -36.951, -11.296
  and a parallax of 7.1681 (from Gaia DR3), where the game has -35.81,
  -10.36 and 9.45; Beta Centauri a parallax of 8.32 (game 9.04) and a
  speed of 2.52 km/s (game 9.59); Alpha Centauri a parallax of 742.12
  (game 750.81) and speeds of -15.25 km/s for A and -22.586 for B (game
  -22.4 for the pair); Acrux a speed of 11.90 km/s (game 19.2), Mimosa
  10.30 (game 15.6), Gacrux 21.00 (game 20.6). The records read gave no
  brightness, so the magnitudes are still **Secondary**. Wikipedia's
  "about 6.1 arcmin each century" and "around 22.4 km/s" were not found
  in a primary.
- **The Milky Way.** Its pole and centre from "Galactic coordinate system",
  Wikipedia (12h 51.4m, +27.13°; 17h 45.6m, −28.94°). The Coalsack from
  "Coalsack Nebula", Wikipedia (12h 50m, −62° 30′; 7° by 5°).
  Primary for the Coalsack: SIMBAD (Centre de Données astronomiques de
  Strasbourg), record "NAME Coalsack Nebula", a dark nebula, read through
  <https://vizier.cfa.harvard.edu/viz-bin/nph-sesame/-oxp/S?Coalsack%20Nebula>
  (data record, 10 December 2026). **Differs** (the game now uses SIMBAD's place, changed 10 December 2026): SIMBAD puts it at 12h 31m
  19s, −63° 44′ 36″, about two and a half degrees from Wikipedia's
  place, and gives no size. The patch is some degrees across, so both
  places lie inside it. The pole
  and centre of the Milky Way are still **Secondary**: no primary was
  sought for them on 10 December 2026.
- **Checks against the pages.** The sums give today's Cross 30 degrees from
  the pole and six degrees long, with the Milky Way's centre highest on
  winter evenings. Two thousand years ago they put the Cross 41 degrees
  from the pole, so in sight up to about 41 degrees north: the Mimosa page
  says it "was visible north of 40°" to the Greeks and Romans. They put
  Alpha Centauri nearest the Sun 27,800 years from now at 0.96 parsecs: its
  page says 0.90 parsecs "By about 26,700 CE", or "in 27,000 AD". The game's
  sum is about a tenth off that, which is a fair measure of its roughness.
  The Mimosa and Alpha Centauri lines are still **Secondary**. No primary
  was sought for them on 10 December 2026.
- **One disagreement, left unsaid in the game.** The "Crux" page says the
  Cross will reach "up to 67° south declination". The game's sum has it
  pass about 74 degrees south. The game states neither. Still
  **Secondary**. No primary was sought on 10 December 2026.
- **What the note on foot says for 48,000 years ago**, all computed: the
  Cross 18 degrees from the pole (30 today); its long bar 9 and a half
  degrees (6 today), because Gacrux drifts a quarter of an arcsecond a year;
  Alpha Centauri 25 degrees from its place today, 8.8 light-years off and about
  a magnitude and a half fainter; the Milky Way's centre highest on spring
  evenings. Around 12,000 years ago the Cross stands 60 degrees from the
  pole and rises and sets from every part of the land.
- **The other stars are scattered for show.** Only the Cross, the Pointers
  and the Milky Way are placed. The Sun's path on foot is still the same in
  every season and at every latitude; the stars are not.
- **What is not said.** The Emu in the dark lanes is Kamilaroi and Euahlayi
  knowledge of the sky of later times. Its season in the sky was different
  in other ages, by these sums. The game draws no conclusion from that
  about anyone, and says in the note that it does not guess how the sky of
  its years was read.

### When the sea comes

- **The sum.** For every cell the heights fix two numbers: the height the
  sea must pass to reach it, and the height the sea must pass to cut it
  off from the middle of the mainland. `seaComes` then gives the year the
  game's rising sea first stands above that height, after its lowest at
  21,000 years ago. The map's panel says it for any ground the sea will
  cover or cut off, and for a named place the sea comes within about 30
  kilometres of. The check confirms the two numbers agree with the land the
  game builds at any sea level.
- **Every such line ends "the game's sea on the game's heights, not a
  survey".** Water shallower than four metres is finer than nine-kilometre
  cells of whole metres can tell, and gets no year: that leaves out the
  Tiwi Islands, Groote Eylandt and Port Phillip.
- **The game's sea floor is too shallow where it can be checked.** The
  heights make the middle of the Gulf of Carpentaria 37 metres deep.
  "Gulf of Carpentaria", Wikipedia: "The general depth is between 55 and 66
  metres ... with a maximum depth of 69 metres".
  <https://en.wikipedia.org/wiki/Gulf_of_Carpentaria> Primary: Chivas and
  others 2001 (cited in full under "The lake in the gulf", below) call
  the gulf a sea of "maximum depth 70 m" (read abstract only, 10 December
  2026). **Differs:** 70 metres, not 69; the abstract has no "general
  depth", so "between 55 and 66 metres" is still **Secondary**. The tiles
  the heights come from say 37 at that spot, so this is the data and not
  the game's resampling. The game's sea therefore likely arrives later
  than the real sea did. The About page says so.
- **The game's years beside the published ones.**

  | Place | The game | Published, and where |
  |---|---|---|
  | Tasmania cut off | 8,400 | about 8,000, and about 14,000 ("Bass Strait", "Prehistory of Australia") |
  | King Island | 8,700 | the bridge "submerged around 12,000 years ago" ("King Island (Tasmania)") |
  | New Guinea cut off | 6,700 | "around 8,000 years ago" ("Cape York Peninsula"); "approximately 12,000 years ago" ("Torres Strait Islands") |
  | The Aru Islands | 9,600 | no date on the page |
  | Wadjemup covered or cut off | no year given: the finer heights hold it as an island, parted by water too shallow to tell | about 7,000 and about 6,500 ("Rottnest Island") |
  | Spencer Gulf, at the marked spot | 7,900 | 9,550 to 12,450 (Nunn and Reid, for the account) |
  | Off Fitzroy Island, at the marked spot | 9,200 | 10,000 to 13,000 (Nunn and Reid) |
  | Off Kangaroo Island, at the marked spot | 9,400 | 9,800 to 10,650 (Nunn and Reid) |
  | Between the Tiwi Islands and the mainland, at the marked spot | 7,700 | 8,200 to 9,650 (Nunn and Reid) |
  | Kangaroo Island cut off | 8,600 | "around 10,000 years ago" ("Kangaroo Island") |
  | The Tiwi Islands cut off | no year given | "an estimated 8,200 to 9,650 years ago" ("Tiwi Islands") |
  | Hinchinbrook Island | never parted in these heights | parted only "at times of high sea-level such as the present" |

  Every published year in this table that names a Wikipedia page is still
  **Secondary**. Primary sought 10 December 2026: for Wadjemup, two pages
  of the Rottnest Island Authority refused automated reading; for the
  years of Nunn and Reid (2016, Australian Geographer 47), the
  publisher's page refused automated reading; for Bass Strait, the paper
  found (Adeleye and others 2024, Science Advances 10, eadp6579, abstract
  read at Europe PMC) dates people on the Tasmanian peninsula to about
  41,600 years ago and gives no year for the sea's return, and a
  University of Melbourne release on the drowning of the land bridge
  refused automated reading; for Torres Strait, searches found only news
  and Wikipedia. One primary bears on the table: Chivas and others 2001
  (under "The lake in the gulf", below) give the sea's last return to
  the Gulf of Carpentaria as about 9,700 radiocarbon years ago. No
  primary was sought for King Island, the Aru Islands, Kangaroo Island
  or the Tiwi Islands.

### Islands of later times, as hills

- **King Island.** "originally part of a land bridge linking Tasmania with
  the Australian mainland, which was submerged around 12,000 years ago"; a
  skeleton "dated to approximately 14,000 years ago", "suggesting that the
  area was traversed by the ancestors of Aboriginal Tasmanians but not
  permanently inhabited"; "uninhabited at the time of European discovery".
  The page's two dates do not sit easily together, and the note gives both.
  <https://en.wikipedia.org/wiki/King_Island_(Tasmania)>
  Still **Secondary**. Primary sought 10 December 2026: one search found
  only a hobby site for the skeleton and its age; no paper or government
  page was read.
- **Flinders Island**, in the note for the Bassian Plain: "first inhabited
  at least 35,000 years ago"; "A population remained until about 4,500
  years ago". The page's cause for that end is not repeated.
  <https://en.wikipedia.org/wiki/Flinders_Island>
  Primary: Sim, R. (1998), "The archaeology of isolation? Prehistoric
  occupation in the Furneaux Group of Islands, Bass Strait, Tasmania",
  PhD thesis, Australian National University, doi:10.25911/5d7783717a054,
  <https://openresearch-repository.anu.edu.au/items/45bf8da7-6572-44b6-a417-6b724c6b4326>:
  "people were on Flinders Island until about 4,500 BP but absent in more
  recent times" (read abstract only, 10 December 2026). So the 4,500
  years is no longer **Secondary**.
  **Differs** (the game's note now gives both, changed 10 December 2026): the abstract does not give 35,000 years. It has people in
  the Furneaux islands "from at least 23,000 years ago", and in another
  sentence has the stranded people living on "until about 4,000 or so
  years ago". The 35,000 still rests on Wikipedia alone.
- **The Aru Islands.** "connected to Australia and New Guinea by land when
  sea levels were lower during the ice ages"; Wallace visited in 1857.
  <https://en.wikipedia.org/wiki/Aru_Islands_Regency> "Sahul Shelf",
  Wikipedia: "The Arafura Shelf formed a land bridge between Australia, New
  Guinea, and the Aru Islands". <https://en.wikipedia.org/wiki/Sahul_Shelf>
  Still **Secondary**. No primary was sought on 10 December 2026.
- **The islands of Torres Strait.** The strait "was previously part of a
  land bridge known as the Arafura Plain"; "Many of the western Torres
  Strait Islands are the remaining peaks of this land bridge"; submerged
  "approximately 12,000 years ago".
  <https://en.wikipedia.org/wiki/Torres_Strait_Islands> "Torres Strait",
  Wikipedia: "very shallow (water depth of 7 to 15 m)"; "inhabited by humans
  for at least 2,500 years and possibly much longer".
  <https://en.wikipedia.org/wiki/Torres_Strait> No line on whose Country:
  the parts read do not put it in words the game could use.
  Still **Secondary**, except the depth: Chivas and others 2001 (under
  "The lake in the gulf", below; abstract read 10 December 2026) have
  Torres Strait "currently 12 m deep", inside Wikipedia's 7 to 15.
  Primary sought 10 December 2026 for the year the bridge drowned:
  searches found only news and Wikipedia.
- **Hinchinbrook Island.** "only separated from the mainland at times of
  high sea-level such as the present"; "The channel is the valley of the
  Herbert River flooded following the last glacial period"; "Hinchinbrook
  Island or Pouandai was originally inhabited by the indigenous Biyaygiri
  people". The line reads "In later times", by the rule above. What the
  page says befell them after 1788 is not in the note.
  <https://en.wikipedia.org/wiki/Hinchinbrook_Island>
  Still **Secondary**. Primary sought 10 December 2026: the Queensland
  parks page on the island's culture refused automated reading.
- **Read and not used.** "Kangaroo Island" (people there "as long ago as
  16,000 years", gone from the record after it became an island, perhaps
  "as recently as 2000 years ago"): the island is already a place on the
  Dreaming page, and the game's heights never part it, so no hill is
  marked. "Groote Eylandt": nothing on the sea's rise in the part read.

### The lake in the gulf

- "Gulf of Carpentaria", Wikipedia: dry land "at the peak of the last ice
  age 18,000 years ago", when "a large, shallow lake occupied the centre of
  what is now the Gulf". "Cape York Peninsula", Wikipedia: "an enormous
  freshwater lake (Lake Carpentaria)". Neither gives a size or a date for
  its end.
  Primary: Chivas, A. R. and 17 others (2001), "Sea-level and
  environmental changes since the last interglacial in the Gulf of
  Carpentaria, Australia: an overview", Quaternary International,
  doi:10.1016/S1040-6182(01)00029-5: the lake, before the sea's last
  return, had "a surface area approaching 600 km×300 km and a depth of
  about 15 m" (read abstract only, on the publications page of the U.S.
  Geological Survey,
  <https://www.usgs.gov/publications/sea-level-and-environmental-changes-last-interglacial-gulf-carpentaria-australia>,
  10 December 2026). The abstract also gives the sill to the west as 53
  metres below today's sea, Torres Strait as 12 metres deep, and the
  sea's last return at about 9,700 radiocarbon years ago. So the lake in
  the gulf is no longer **Secondary**. The abstract does not say
  "18,000 years ago" and does not say whether the water was fresh.
  **Differs:** Wikipedia gave no size or end; the primary gives both, and
  the game's note at the gulf now gives the size (changed 10 December 2026).
- **The game's own.** On the finer heights (10 December 2026) the floor of
  the gulf is almost flat, 36 to 38 metres under today's sea, and holds no
  single hollow: only scattered pools, the largest about 1,100 square
  kilometres, with the game's sea coming over the floor about 9,700 years
  ago. The coarser heights had made one shallow hollow of about 8,700
  square kilometres there, and the note said so until this date. Neither
  is a reconstruction. With the true floor some 20 to 30 metres lower, the
  real lake was far wider and deeper and was reached sooner. The note at
  the place says the map holds no such lake, and why.
## Four documents read on 10 December 2026

Four documents were supplied as PDFs. Each was read, and every line the
game takes from one was checked against the document's own text. What was
left out of each, and why, is listed with it.

### Flood 1996 (used most)

Josephine Flood, "Culture in Early Aboriginal Australia", *Cambridge
Archaeological Journal* 6(1), 1996, pp. 3-36.
<https://doi.org/10.1017/S095977430000158X> A review by an archaeologist,
read in full. Its radiocarbon dates are uncalibrated, as its own notes
say, so the game says "radiocarbon years" or "about". It is thirty years
old: where later work in this file differs, the later work stands and the
game says "a review of 1996".

- **The crossing.** Sahul "always separated from Asia by a substantial
  water gap", a trough "at least 70 km wide"; the first people "may have
  used rafts of bamboo"; a bamboo raft "with two woven mats as a sail",
  built in Indonesia, was easy to steer and made "four or five knots"; in a
  computer model rafts "without sails" launched from Timor in the monsoon
  nearly all reached Australia, "most within seven to ten days". Card
  "Across the sea". The card keeps Wikipedia's 90 kilometres beside it.
- **More than 165 ice-age sites on record; most radiocarbon dated between
  10,000 and 40,000; luminescence dates of 53,000 and 60,000 bracketing the
  oldest tools at Nauwalabila I, matching Malakunanja II; critics who "now
  concede the likelihood of at least 50,000 years".** Cards "How long, as
  it was told" and "A kilogram of red"; the Madjedbebe note (more than
  1,500 artefacts and a grindstone in the lowest layer of Malakunanja II).
  That Malakunanja II is Madjedbebe is from Clarkson and others 2017,
  above.
- **Ochre "showing clear signs of use" in almost all of the oldest sites;
  at Nauwalabila I a piece of haematite that "weighed one kilogram and had
  ground facets and striations", brought from "some considerable distance
  away"; used on bodies, artefacts or rock walls, "or possibly all
  three".** Card "A kilogram of red".
- **Carpenter's Gap, Kimberley: red pigment on one rough face of a piece of
  limestone, "definitely not an ochre palette or grindstone", seemingly
  fallen from the ceiling; charcoal in its layer 39,700 +/- 1,000
  radiocarbon years; "the oldest evidence of pigmented art yet found in
  Australia" in 1996; seeds, paperbark and wood shavings preserved "even in
  the lowest levels".** Card "Paint on a fallen stone". Wikipedia has no
  page for the shelter (looked for on this date), so the game gives it no
  ring on the map and names no people for it.
- **Mandu Mandu Creek: "a whole shell necklace of 22 perforated Conus shell
  beads" in a layer of 32,000 radiocarbon years.** Card "Shell far from
  the sea", which already had the beads from other sources.
- **Waisted axes on the Huon terraces, about 45,000 years, with wear from a
  "cane or vine binding"; a small ground-edge axe "both waisted and
  grooved" from a 32,000-year context in Sandy Creek Shelter 1 near Laura;
  ice-age ground-edge axes "found only in tropical Australia".** Card "The
  axe" and the Huon note. The Huon note keeps Wikipedia's 40,000 beside
  the review's 45,000. The Warratyi find, in the same card, was made after
  1996 and is why the card says "in 1996".
- **Hand stencils as marks of "a person's relationship to a place", in the
  reading of Forge 1991 and Rosenfeld 1993, which the review likens to
  signing a visitors' book; Wargata Mina (once Judds Cavern), Tasmania: 23
  hand stencils in red ochre at the last reach of daylight, "both adult and
  children's hands", under stalactites dated to about 12,000 years.** The
  "Hands" note. This is the game's first source for children's hands on a
  wall. Not used: the dates of about 10,700 and 9,240 radiocarbon years
  on blood said to be in the paint, because the review says not everyone
  accepts that it is blood; the meaning it gives for the cave's name; and
  its guess at ceremony in the cave.
- **Koonalda: a design of "74 diagonal incised lines in a row below 37
  parallel finger markings", which the review says "can hardly be a
  coincidence"; flint mined "between about 15,000 and 22,000 bp"; finger
  flutings in "some 60 caves over a distance of 3000 km" of the south
  coast.** The Koonalda note, beside Wikipedia's dates.
- **Tasmania: about 50 caves used in the ice age; wallaby hunters in the
  highlands "from at least 35,000 bp till the end of the Ice Age", when
  rainforest covered the south-west.** The Warreen note.
- **Arnhem Land painting: the earliest shows animals of dry inland country,
  when the plateau "lay about 350 km inland"; the later style is
  "dominated by fish and estuarine crocodiles"; "some 60 depictions of
  thylacine" in the early art and "no definite pictures of the dingo",
  which appears in art of "the last 4000-3000 years"; beeswax figures of
  turtles in a simple X-ray manner dated 4,040 +/- 80 and 3,820 +/- 70
  radiocarbon years; pictures of Thylacoleo in the earliest art "highly
  plausible, but unproven".** The Ubirr notes and the Thylacoleo note.
  The park's "last 1,500 years" for most X-ray paintings at Ubirr, and the
  Metropolitan Museum's 4,000 years for the style, stay beside it.
- **Engraved tracks: the earliest figurative motifs are "animal and bird
  tracks"; at Sturts Meadows 233 engraved macropod tracks are "a scaled
  reproduction of actual macropod footprints", telling red kangaroo or
  euro from grey, and in trails the animal's "gait, speed and weight"
  (McDonald 1983); carbonate over the varnish there dated 10,250 and
  10,410 radiocarbon years (Dragovich 1986); Clegg's view that an engraved
  track carries what a real track carries.** Card "Tracks cut in stone".
  The game does not say the engravings were made to teach hunting: the
  review does not say so.
- **The land bridge to New Guinea "severed between 8500 and 8000 bp".** The
  Torres note. Beside it: Wikipedia's 12,000 and 8,000, the 2014 chapter's
  9,000, and the game's own sea, which parts them 6,100 years ago on
  heights that are too shallow (see the section above).
- **"More than 100,000 rock art sites in Australia"; most "belong to the
  last few hundred or at most the last few thousand years"; what is older
  has lasted through "fortunate preservation conditions".** The Dreaming
  page, under what the game draws.

Read in Flood 1996 and not used:

- **The Olary engravings at 40,000 years.** The review calls them the
  oldest dated rock art in Australia, on Nobbs and Dorn's dating of rock
  varnish. **Secondary:** Wikipedia's "Panaramitee Style" says "Modern
  dating techniques have not supported these claims" of great age, and
  puts the style in "the first half of the Holocene epoch".
  <https://en.wikipedia.org/wiki/Panaramitee_Style> The two do not agree,
  no page read settles it, and the game gives no age for those engravings.
- **A cremation at Lake Mungo at 25,000 years and a burial at 30,000.**
  Bowler and others 2003, above, put both at about 40,000.
- **The thylacine on the mainland until 700 years ago.** A personal
  communication, against the 3,600 to 3,200 years in the deep-time section.
- **People in Australia 125,000 or 140,000 years ago, from pollen and
  charcoal at Lake George and in a sea core.** The review reports the
  claims and the scientists who rejected them. The burning card already
  says the Lake George reading is argued.
- **The painted human figures of Arnhem Land and the Kimberley, their
  dress, and figures part human and part animal.** The game draws no
  human figures.
- **What Wardaman people say of marks they make on rock, what Walbiri
  designs mean, and guesses at initiation and other ceremony from cave
  marks and stencilled hands with missing fingers.** Belief and ceremony:
  not the game's to tell.
- **That Tasmanian culture went backward in isolation.** A judgement on a
  people, argued over then and since. Not repeated.
- **The shapes of ancient skulls, and the graves at Lake Nitchie and
  Roonka.** The game shows no burials.

### Dudgeon, Wright, Paradies, Garvey and Walker 2014

"Aboriginal Social, Cultural and Historical Contexts", chapter 1 of
*Working Together: Aboriginal and Torres Strait Islander Mental Health and
Wellbeing Principles and Practice*, second edition, edited by Dudgeon,
Milroy and Walker, pp. 3-24.
<https://thekids.org.au/globalassets/media/documents/aboriginal-health/working-together-second-edition/wt-part-1-chapt-1-final.pdf>
Read in full. It describes recent and living societies, so the game uses
it only for the time of its last card and for later times, and says so.

- **"between 300,000 to 950,000 Aboriginal people living in Australia when
  the British arrived in 1788"; "approximately 260 distinct language groups
  and 500 dialects".** Card "What came of it", beside Wikipedia's 600
  nations and 250 languages.
- **Family groups "would come together for social, ceremonial and trade
  purposes"; "up to 500 people gathered at the one time".** Card "When
  there is enough", as a record of later times.
- **"approximately 270 islands in the Torres Strait"; a land bridge "between
  80,000 and 9,000 years ago"; Islanders "were, and continue to be,
  gardeners, fishers and hunters", and "expert sailors and navigators" by
  the stars.** The Torres note. Wikipedia counts 274 islands.

Read and not used: **people here "between 50,000 and 120,000 years"**
(the upper figure is the pollen claim Flood 1996 shows was not accepted);
its account of kinship, sharing, who gathered which food, and belief
(true of recent times, and the game does not carry such things back
45,000 years); the words of Helen Milroy and Bill Neidjie (theirs, and the
game does not borrow them); and its history since 1788, which is outside
the game's years apart from the one line on the last card.

### Elkin 1938 (two sentences used)

A. P. Elkin, *The Australian Aborigines: How to Understand Them*, Angus &
Robertson, Sydney. <https://archive.org/details/in.ernet.dli.2015.500648>
The scan's title page reads 1930. Its preface speaks of "the past one
hundred and fifty years", and Open Library gives 1938 for the first
edition, which is the year used here. The scan is 330 page images with no
text. The title pages, contents, and chapters 1 and 2 were read by
machine text recognition, so quotes below may carry a misread letter.
Chapters 3 to 12 were not read.

- **"We do not know, even approximately, when the Aborigines came to
  Australia"; "we do not know whether the Aborigines have been in
  Australia one or many thousands of years"; Professor J. W. Gregory's
  "somewhat surprising conclusion" of "about four hundred years" in
  Victoria.** Card "How long, as it was told" and the About page, as a
  record of what was not known in 1938.
- **"We do not know in what sort of craft the Aborigines crossed these
  waters".** Card "Across the sea".
- **About 300,000 people in 1788.** Card "What came of it", beside the
  2014 chapter's range.

Not used: everything else. The book sorts people into races and ranks
them, measures skulls, and judges languages and ways of life in words no
one should repeat. Its account of tools, huts and movement is of the
1920s and 1930s. Its contents page lists chapters on initiation, sacred
objects and the making of healers, written from what men told an
anthropologist in confidence. Those chapters were left unread on purpose.

### Gogoi 2014 (not used)

Beauty R. Gogoi, "Aboriginal Art and Culture of Australia", *International
Journal of Advanced Research in Social Sciences & Humanities* 2(1), 2014,
pp. 1-5. Read in full. Nothing in the game rests on it. It is a short
summary of other summaries, in terms this game avoids, and several of its
statements are wrong beside the sources above: that people came "at least
30,000 years ago", that the culture had changed little, that the art is
secret. Its one dated claim, engraved circles in the Flinders Ranges "over
35,000 years old", is the varnish dating set aside under Flood 1996.
## Tracks to read, what a camp leaves, and art in its own year

Three things built on 10 December 2026 from the documents above. Each
note in the game says which part is a source's and which is the game's.

- **Footprints on the ground.** A trail of kangaroo prints and one of emu
  prints start some 30 metres from the fire and lead toward the animals.
  They are drawn as an animal leaves them, not as any engraving: the
  kangaroo's in pairs, each "a prominent large distal toe and a smaller
  lateral toe on the exterior", the emu's with three toes (Flood 1996, as
  she describes the real prints that engravings copy).
- **That tracks tell kind, gait, speed and weight.** Flood 1996, reporting
  McDonald 1983 and Clegg 1984 on tracks engraved in later times. The game
  says the engravers knew tracks that closely, and that how the people of
  its own season read tracks "is not known".
- **Reading a trail: the game's own.** Looking at a trail gives the way the
  animals went, roughly how far, and whether the wind carries your scent to
  them, and lays more prints toward them. The distance bands and the wind
  rule are the game's (the wind rule is the one the animals already used).
  No engraved track is drawn anywhere: none is dated to the game's years,
  and the one studied site is not open to the public.
- **What a camp leaves: the game's own, on two facts.** Chips of stone
  after two seasons at a place, burnt bone after four, more and a heap of
  shell after eight where shellfish are eaten, a cold hearth after sixteen,
  and one more for each generation lived there. The facts: nearly 10,000
  stone pieces and about 30,000 of bone in one small pit at Warreen
  (**Secondary:** "Warreen Cave", Wikipedia), and "more than 165
  Pleistocene human occupation sites on record" (Flood 1996). The amounts
  and the pace are invented and the note says so. Primary sought 10
  December 2026: the page gives the two counts no footnote; its main
  source is Allen, J. (ed.) 1996, Report of the Southern Forests
  Archaeological Project, volume 1, and the one copy found (ResearchGate)
  refused automated reading. An Australian Government report on
  Aboriginal heritage in the Tasmanian Wilderness did not answer.
- **The year each picture is made.**

  | Picture | In the game from | Basis |
  |---|---|---|
  | Thylacine at Ubirr | 10,000 years ago | Not dated itself. Flood 1996 has the early art of Arnhem Land, with "some 60 depictions of thylacine", as "probably at least 12,000-10,000 bp". The park says some Kakadu paintings are up to 20,000 years old and that the thylacine died out there 2,000 to 3,000 years ago. The year is the game's choice inside those. |
  | X-ray wall at Ubirr | 4,000 years ago | Wagelie 2002 (about 4,000 years); Flood 1996 ("between about 4000-3000 years ago and the present", beeswax turtles at 4,040 radiocarbon years). The park says most at Ubirr are of the last 1,500 years. |
  | Kimberley kangaroo | 17,300 years ago | Its measured age (Finch and others 2021, above). |
  | Emu at Elvina | 5,000 years ago | **Secondary:** The age Wikipedia gives for the Sydney engravings. This engraving is not dated. Primary sought 10 December 2026: no primary read gives 5,000 years. NSW National Parks and Wildlife Service, "Aboriginal Heritage walk", <https://www.nationalparks.nsw.gov.au/things-to-do/walking-tracks/aboriginal-heritage-walk>: "It's not known how old some of this art is". Wheeler, H. (updated 2019), "Rock engraving of an echidna", Australian Museum, <https://australian.museum/learn/collections/natural-science/australian-archaeology/indigenous-rock-engraving-of-an-echidna/>, says of one Sydney engraving that it is hard to date and "was made in the last few thousand years" (both read as institution pages, 10 December 2026). |
  | Thylacine at Murujuga | every year | Only estimates exist, so no year can be given. |

  Before its year the rock is drawn bare and the note says how many years
  off the picture is. The Dreaming page shows every likeness in every
  year. A painting stays on its rock to the end of the game: the game does
  not model fading or repainting.

## Made things in their own year, and fishing

Built on 10 December 2026. The rule: a made thing is at the camp only from
the year of its oldest dated find or record, and only in the country that
find or record speaks for (`kitAt` in `js/sites.js`). Each is drawn plain,
with no carving, paint or pattern, because the game makes up no design.

| Thing | From (years ago) | Where in the game | Basis |
|---|---|---|---|
| Ground-edge axe | The first year (changed 13 December 2026: before, 32,000) | The tropical north of Australia | Hiscock and others 2016: Carpenter's Gap in the Kimberley, 48,875 to 43,941 years ago. Hayes and others 2022: Madjedbebe in Arnhem Land, 68,700 to 50,400 (both above). Cape York's oldest read is later: Flood 1996, the axe from Sandy Creek near Laura, about 32,000. That Cape York has them from the first year, and that every camp of the north has one, are the game's own |
| Grinding stone | The first year in Arnhem Land and Kakadu; 30,000 in the dry inland (changed 12 December 2026: before, the dry inland only) | As given | Arnhem Land: Hayes and others 2022 report grinding stones at Madjedbebe from 68,700 to 50,400 years ago (see "Grinding stones" above). That camps all over Arnhem Land and Kakadu have one is the game's own. Dry inland: Cuddie Springs. Wheeler, H. (updated 2022), "Grindstones", Australian Museum, <https://australian.museum/learn/cultures/atsi-collection/cultural-objects/grindstones/>: "Fragments of grinding stones dating back 30,000 years to late in the Pleistocene Epoch" (read institution page, 10 December 2026). Also: "Australian Aboriginal artefacts", Wikipedia (entry above) |
| Boomerang | 10,000 | The mainland | **Secondary:** Wyrie Swamp. "Boomerang", Wikipedia: "dated to 10,000 BC"; "Australian Aboriginal artefacts": "estimated to be 9,500 years old". The game says "about 10,000" and that the pages differ. Primary sought 10 December 2026: the paper is Luebbers, R. A. (1975), "Ancient boomerangs discovered in South Australia", Nature 253 (5486), 39, doi:10.1038/253039a0 (citation confirmed at Crossref), but Nature's page asks for a sign-in and no abstract is held elsewhere; the National Museum of Australia page that Wikipedia cites ("Earliest evidence of the boomerang in Australia") refused automated reading. No age was read in a primary |
| Spear-thrower | 5,000 (the later of two accounts; the notes give both since 10 December 2026) | The mainland | **Secondary:** "Woomera (spear-thrower)", Wikipedia: "began to be used about 5,000 years ago", citing a newspaper article of 2004. Primary: Hayward, J. A. (2017), "The agency of artefacts: Socio-ideological functionality and the long-necked spearthrowers of Mirarr Country, northern Australia", chapter 4 in David, B., Taçon, P. S. C., Delannoy, J.-J. and Geneste, J.-M. (eds), The Archaeology of Rock Art in Western Arnhem Land, Australia, Terra Australis 47, ANU Press, <https://press-files.anu.edu.au/downloads/press/n3991/html/ch04.xhtml>: "By Lewis’s estimate, approximately 6000 years ago the first unambiguous spearthrower types are seen." (read full text, 10 December 2026). **Differs:** the primary gives about 6,000 years, not 5,000, and gives it as Lewis's (1988) estimate from the rock paintings of Arnhem Land, not as a dated find; it also says the paintings suggest such implements were first used some time after the end of the ice age. No primary read gives 5,000 |
| Didgeridoo | 1,000 | Arnhem Land and Kakadu | **Secondary:** "Didgeridoo", Wikipedia. The page says "at least 1,000 years ago" in its lead and "less than 1,000 years" in its history, and "no consensus on the exact age". The note says so. Primary sought 10 December 2026: the lead's figure has no footnote; the history's cites Neuenfeldt, K. (ed.) 1997, The Didjeridu: From Arnhemland to Internet, pages 89-98, a book not open to reading online. The two chapters read of Terra Australis 47 (ANU Press 2017, on the rock art of western Arnhem Land) do not mention the instrument |
| Dugout canoe | 300 (changed from 390 on 10 December 2026: the 1700s of the book read, not Wikipedia's 1640) | Sea shores of the north | **Secondary:** "Aboriginal dugout canoe", Wikipedia: "from around 1640", brought by trepang fishers from Makassar. Primary (the book the page cites for 1640): Clark, M. and May, S. K. (2013), "Understanding the Macassans: A regional approach", chapter 1 in Clark and May (eds), Macassan History and Heritage: Journeys, Encounters and Influences, ANU Press, <https://press-files.anu.edu.au/downloads/press/p241301/html/ch01.xhtml>: Macknight "initially placed the origins of the Macassan trepang industry between 1650 and 1750 AD" (read full text of chapter 1 only, 10 December 2026). **Differs:** chapter 1 does not give 1640 and does not date the dugout. It lists canoes among the things the Macassans brought, says the fishery "dates back to at least the 1700s", and reports Macknight's later view that it was not in full swing until the 1780s, with possible visits from the 1750s. It also reports a painting of a prau made before 1664. The other chapters were not read. Also, Western Australian Museum, "Crossing the Ocean", <http://museum.wa.gov.au/explore/online-exhibitions/travellerstraders/crossing-ocean/>: "It is highly likely that the Northern Territory dug-out form is based on the Indonesian examples" (read institution page, 10 December 2026; no date given) |

- **What each note says beyond its date.** Boomerang: "most hunting sticks
  used by Aboriginal groups in Australia were non-returning"; used "from
  kangaroos to parrots"; Tony Butz, quoted on the page, that the returning
  kind was unknown in "most of the Northern Territory, all of Tasmania,
  half of South Australia". Spear-thrower: "an extension of the human
  arm, enabling a spear to travel at a greater speed and force" (Woomera
  page, read 10 December 2026). Didgeridoo: made from a living eucalypt
  hollowed by termites, then "cut down and cleaned out"; yiḏaki in
  north-east Arnhem Land, mako in Bininj Kunwok; "Traditionally, only men
  play the didgeridoo and sing during ceremonial occasions". Dugout: "may
  have been stronger, faster, and more efficient than previous types of
  bark canoes"; used for "hunting dugongs and sea turtles"; bark canoes
  shaped "by a combination of heating with fire and soaking with water",
  ends "fastened with plant-fibre string". All of these lines are still
  **Secondary** (the Wikipedia pages named in the table). Primary sought
  10 December 2026: the National Museum of Australia's boomerang page
  refused automated reading; no primary was found for the spear-thrower
  or didgeridoo lines; the Australian National Maritime Museum's canoe
  records refused automated reading. Read for the bark canoe: Wheeler,
  H., "Bark canoe from New South Wales", Australian Museum,
  <https://australian.museum/learn/cultures/atsi-collection/cultural-objects/indigenous-bark-canoe-from-new-south-wales/>:
  "The bark was softened with fire and folded and tied at both ends with
  plant-fibre string." (read institution page, 10 December 2026). It
  supports the fire and the string, and says nothing of soaking.
- **The game's own.** Where each thing lies at the camp. That Tasmania and
  New Guinea get no boomerang or spear-thrower (the sources speak of
  Australia; the sea had cut Tasmania off before either date). That a
  spear from a thrower leaves the hand 1.4 times as fast. The axe's
  handle. That the boomerang is not thrown.
- **Not used.** The Boomerang page's line that Kimberley art showing
  boomerangs is "potentially up to 50,000 years old": nothing read dates
  it. The Woomera page's line that Mungo Man's elbow shows use of a
  spear-thrower 42,000 or 43,000 years ago: it contradicts the same
  page's 5,000 years. The didgeridoo page on who may and may not play:
  the game has nobody play it. Any sound for it: see "Song", above.
  Bark canoes and rafts: no page read gives them an age, so none is
  drawn. Message sticks, coolamons, bags and cloaks: no ages read.
- **Fish in the shallows.** Where fresh water holds fish, dark shapes lie
  in the shallows and a thrown spear can take one. The spearing is the
  game's own, and the note says so. Facts beside it: the Lake Mungo
  ear-bones (entry above); Jerimalai on Timor, "evidence for advanced
  fishing technique by inhabitants of Timor 42,000 years ago", "the oldest
  evidence of fishing far from the shore", a shell hook "between 16,000
  and 23,000 years old". O'Connor, S., Ono, R. and Clarkson, C. (2011),
  "Pelagic Fishing at 42,000 Years Before the Present and the Maritime
  Skills of Modern Humans", Science 334 (6059), 1117-1121,
  doi:10.1126/science.1207703: "pelagic and other fish species dating to
  42,000 years before the present"; the abstract also names tuna, says
  the people "were fishing in the deep sea", and calls the site's hook
  the earliest sure sign of hook-making in the world (read abstract only,
  at Europe PMC and the ANU repository, 10 December 2026; the publisher's
  page refused automated reading). The abstract does not use the words
  "oldest evidence of fishing far from the shore", and gives the hook no
  age. The hook's age: O'Connor, S. and others (2017), "Fishing in life
  and death: Pleistocene fish-hooks from a burial context on Alor Island,
  Indonesia", Antiquity 91 (360), 1451-1468, doi:10.15184/aqy.2017.186:
  "in a deposit context dated to between c. 23000 and 16000 cal BP" (read
  full text, 10 December 2026). Also: "Jerimalai", Wikipedia. The
  oldest known hooks, from Sakitari Cave on Okinawa, "between 22,380 and
  22,770 years old" (**Secondary:** "Fish hook", Wikipedia, which says
  nothing of Australian hooks). That they are the oldest: Fujita, M. and
  others (2016), "Advanced maritime adaptation in the western Pacific
  coastal region extends back to 35,000-30,000 years before present",
  PNAS 113 (40), 11184-11189, doi:10.1073/pnas.1607857113: "the world's
  oldest fishhooks" (read abstract only, at Europe PMC, 10 December
  2026). The abstract gives the hooks no age, so "22,380 and 22,770"
  still rests on Wikipedia. Primary sought 10 December 2026: the full
  text at PNAS, PMC and Europe PMC refused automated reading or failed.
  O'Connor and others 2017 (above, full text) say only that the Okinawa
  hook lay in a layer "bracketed by AMS dates of c. 23000 cal BP and
  20000 cal BP". In later times men "would throw spears to
  catch fish from the canoe, whereas women would use hooks and lines"
  ("Australian Aboriginal artefacts", Wikipedia, which gives the line no
  footnote). Wheeler, H., "Bark canoe from New South Wales", Australian
  Museum,
  <https://australian.museum/learn/cultures/atsi-collection/cultural-objects/indigenous-bark-canoe-from-new-south-wales/>:
  "women sat and used hooks and lines; men stood to throw spears" (read
  institution page, 10 December 2026; it speaks of New South Wales).
  Sea fishing is not built.
- **Eel traps at Budj Bim.** "one of five eel trap systems at Lake Condah
  has been carbon dated to 6,600 years old"; channels "up to 8,000 years
  old"; eels "harvested with woven traps and often smoked in hollows of
  the manna gum" (**Secondary:** "Budj Bim heritage areas", Wikipedia). A
  field-book card from 6,600 years ago in that country. Not drawn.
  The 6,600 years, the traps and the smoking: Australian National
  Maritime Museum, "An Australian Stonehenge?",
  <https://www.sea.museum/first-nations/an-australian-stonehenge>, where
  Ian McNiven says charcoal from "one of the fish traps found it was
  6,600 years old"; the page also has funnel-shaped baskets set between
  ponds, and eels smoked in hollows of the manna gum (read institution
  page, 10 December 2026). ANSTO (2019), "Research supported World
  Heritage Listing for Aboriginal site",
  <https://www.ansto.gov.au/news/research-supported-world-heritage-listing-for-aboriginal-site>:
  "a 6,600 year old channel feature placed the site amongst the oldest
  known fish traps in the world" (read institution page, a news item by
  the government laboratory that did the dating, 10 December 2026). The
  paper behind both is McNiven, I. J., Crouch, J., Richards, T., Dolby,
  N. and Jacobsen, G. (2012), "Dating Aboriginal stone-walled fishtraps
  at Lake Condah, southeast Australia", Journal of Archaeological
  Science 39 (2), 268-286, doi:10.1016/j.jas.2011.09.007. Primary sought
  10 December 2026: its citation was confirmed at OpenAlex and Semantic
  Scholar, but the publisher's page and the university's refused automated
  reading and no open abstract was found. The UNESCO listing (list 1577)
  refused automated reading, and the Australian Government's National
  Heritage page did not answer. "One of five" trap systems was not found
  in any primary read.
  **Differs** (the card now says it is the researcher's inference from lake
  levels, changed 10 December 2026): "up to 8,000 years old" is not a
  measured age of the channels. Wikipedia's source for it is McNiven, I. J. (2017), "The
  detective work behind the Budj Bim eel traps World Heritage bid", The
  Conversation (the researcher's own article on a news site, so still
  **Secondary**), which says "some traps could have operated 8,000 years
  ago", from a study of old lake levels, and that one channel "was built
  at least 6,600 years ago".
- **Brewarrina.** The page read gives the fish traps no age ("difficult to
  assign an original date"), so the game still gives none. Primary
  sought 10 December 2026: the New South Wales State Heritage Register
  entry (item 5051305) returned an error and the Australian Government's
  National Heritage page did not answer, so the page read is still
  Wikipedia.

Pages read on 10 December 2026:
<https://en.wikipedia.org/wiki/Boomerang>,
<https://en.wikipedia.org/wiki/Didgeridoo>,
<https://en.wikipedia.org/wiki/Woomera_(spear-thrower)>,
<https://en.wikipedia.org/wiki/Spear-thrower>,
<https://en.wikipedia.org/wiki/Aboriginal_dugout_canoe>,
<https://en.wikipedia.org/wiki/Australian_Aboriginal_artefacts>,
<https://en.wikipedia.org/wiki/Jerimalai>,
<https://en.wikipedia.org/wiki/Fish_hook>,
<https://en.wikipedia.org/wiki/Budj_Bim_heritage_areas>,
<https://en.wikipedia.org/wiki/Brewarrina_Aboriginal_Fish_Traps>
## How the people are drawn

Changed on 10 December 2026 at Rick's direction. Until then every figure
was a dark silhouette, while the animals were in colour, and that could be
read as a statement about skin. Now each figure is one flat colour of
paint: charcoal, red ochre, yellow ochre or white clay (`PIGMENTS` in
`js/art.js`, `paintsOf` in `js/sites.js`).

- **The pigments.** "Pieces of red and yellow ochre and ground haematite
  were found with stone artefacts in the lowest layer of both Malakunanja
  II and Nauwalabila I" (Flood 1996). White: "they used white pigment from
  clay deposits found along the route", of Arnhem Land men who in recent
  times daubed themselves before a hunt "to suppress their body odour"
  (Chaloupka 1993, quoted in Flood 1996). Charcoal: the Kakadu rock art
  pages, above.
- **The game's own.** That figures are drawn in these colours at all. Which
  figure has which. That charcoal and red come first, yellow after four
  good seasons running and white after eight, or after a generation in
  which the band did not shrink. No source ties any colour to how a band
  fared, and the note at the fire says the link "says nothing of what any
  colour meant".
- **What it is not.** Not skin. Not body paint: the same passage says body
  decoration for ritual "was usually carried out on ceremonial grounds,
  away from habitation sites", and the game shows no ceremony. Not a copy
  of any painted human figure: the shapes are the game's own stick-plain
  figures, unchanged, and no painted figure of a person or an Ancestral
  Being is used as a model.
- **Not done: figures split in two colours.** Rick has seen figures split
  down the middle. No source read so far shows where that is from or what
  it marks, so it waits for one.

## Children near the camp (added 13 December 2026)

- **Martu children are active and independent hunters, "unsupervised without
  direct instruction by adults"; their skills and decisions "are more directly
  influenced by other children".** Bird and Bliege Bird 2005, "Martu children's hunting strategies in the Western
  Desert, Australia", in *Hunter-Gatherer Childhoods* (read publisher's
  abstract only). It is one people, in recent times, and the note says so. The
  book was not read.
- **The game's own.** That children are drawn at all, two or three of them,
  from five to twelve years old and only when the band has at least two; their
  height; that they go about together within 45 metres of the fire; that they
  stop at tracks and crouch to look; and that they come back at dusk. How
  children spent their days in the years of the game is not known.
- **What they are not.** They give the player nothing, teach nothing, carry no
  knowledge and are in no danger. A spear does not touch them. They have no
  names, no words and no faces, and are drawn as the other people are. None is
  the one who is followed. None is drawn on the ground as it is today.

## Rules of play added on 10 December 2026: the round, the long dry and the rest

None of this section is a finding. Each rule is the game's own, made so
that a season's choice matters, and the About page says so. No source was
read for how the people of the game's years moved through a year, how often
the rains failed them, or how they burnt.

- **Worn country and its rest.** A season's camp takes one step from what
  there is to eat for two cells around, a longer stay takes up to three,
  and rest gives a step back every three seasons. The figures are the
  game's. What it leans on is only what was already here: the card "When
  there is enough" (Dousset, on small groups in the Western Desert that
  came together when the country allowed it), and the statement in
  `js/others.js` that no real band kept to one water all year, for which
  **no source has been read**. A source on how bands moved through a year
  is on the list of things to find.
- **The round.** The camps with water of the last two years, six at most,
  none more than two seasons' walk off. A band left for a generation is
  fed by the best of them in each season, keeps them as walked country, and
  leaves its hands at each. The game's own device.
- **The long dry.** After the sixteenth season, about one season in thirty
  begins one: two seasons' warning, then no water within sixteen cells
  (about 150 kilometres) of where the band was camped, for six seasons.
  Kin inside it cannot take the band in. In a generation a long dry comes
  six times in ten, and costs nothing if someone living has walked lasting
  water beyond it, one person if that water is kept only in song, and about
  one person in eight otherwise. Every figure is the game's own. It leans
  on one line already sourced under "Other bands": that people in drought
  relied on their ties with other groups. Nothing read says how often or
  how widely the rains failed in these years, and on foot the water is
  still drawn during a long dry.
- **Country read on foot.** Three things looked at on foot at a camp show
  the band where water stands there in every season for six cells around;
  everything the camp shows, for nine. Tracks read on foot add one to what
  there is to eat at that camp the next season. The game's own; it rests
  only on the line, already sourced under "Tracks to read", that tracks
  tell kind, gait, speed and weight.
- **The eldest alone.** When one person is the last to have walked a far
  country the band is told once. The game says "the eldest", as before.
- **Gatherings and thinning ties.** In a season of plenty, kin camped
  within a season's walk come in and every tie among them is renewed, not
  more than once in two years; two years before a tie lapses the band is
  told. The game's own, leaning on the same card and on the Bunya
  gatherings already sourced there.
- **Burns of different ages.** Green ground with another burn within five
  cells, made two seasons or more apart, brings one more of game. The
  game's own. Nothing read for the game describes burning in patches, so
  the game does not say that anyone did.

## One life, and going by water (added 10 December 2026)

Neither is a finding. Both are the game's own, and the About page says so.

- **One life.** The player follows one person of the band from about ten
  years old until they die of age, and then chooses a child to follow. The
  person has no name, no words and no thoughts in the game, because nothing
  of the kind is known of anyone of these years, and the rule that people
  are not interpolated holds. What is kept: an age; the kilometres the band
  walked while they were followed; and a tally of what the band did then
  (hunted, read tracks, burnt, met other bands, came through a long dry,
  walked country back out of song). The lives before are listed by the
  year of birth and those tallies. A child's lower eye, a child's shorter
  throw, the slower pace of the old, a life of 58 to 72 years, and the
  mercy that hardship never takes the one who is followed are all the
  game's own. The card "One life" cites Bowler and others 2003 only for
  the age of the Lake Mungo people, as elsewhere.
- **By water.** A band can cross sea that lies within two cells of some
  land, so the widest water it crosses is four cells, about 37 kilometres,
  and it goes faster along a shore than on foot. What is sourced, already
  under "Across the sea": that people crossed water to reach Sahul (Flood
  1996 has it never less than 70 kilometres wide), that what they crossed
  in is not known (Elkin 1938; Flood 1996), and Flood's suggestion of
  bamboo rafts. The game's own: the 37-kilometre limit, which is far less
  than the crossing people are known to have made; the speeds; and that a
  band of these years went along the coast by water at all, for which
  nothing has been read. No craft is drawn, since none is known. In the
  game's land of today the limit leaves Tasmania beyond reach of the
  mainland. Since the grid was made finer (10 December 2026) it holds
  enough of the islands of Torres Strait that a band can cross to New
  Guinea from island to island, as people have long done there; the check
  `by water` holds both.

## The finer grid (10 December 2026)

Nothing here is a new claim about the past. It is what changed when each
cell of the map was cut into four.

- **Same source, next level down.** The heights are the same Terrarium
  tiles, read at zoom 6 and not zoom 5. Cell for cell, the mean of the
  four new cells is within a metre of the old one on average.
- **Islands and straits.** Kangaroo Island now parts from the mainland
  (about 8,600 years ago in the game; "around 10,000" on its Wikipedia
  page). Wadjemup stands as an island today, where the coarser heights
  drowned it; the water that parts it is too shallow for the heights to
  date. Some islands of Torres Strait now hold. Hinchinbrook still never
  parts: its channel is narrower than a cell.
- **Pools.** A flat sea floor in whole metres is full of dimples. A pool
  smaller than about nine kilometres across is drawn as dry ground, which
  is the smallest lake the coarser grid could draw.
- **The gulf.** See "The game's own" under the Gulf of Carpentaria: the
  one shallow lake of the coarser heights is scattered pools in the finer
  ones. The source's lake was far larger than either.
- **Rivers and rain.** The same rules, with the run-off of a cell divided
  by four and the loss along a river halved per cell, so a river carries
  what it did. Counted in old cells, the game has about as much river,
  creek and lake as before.
- **Saved games.** A game saved on the coarser grid is carried over: each
  cell it names becomes the first of the four in its place, and a camp
  that lands on water is moved to the nearest dry ground.
- **A fault mended: how far the sea is.** Until this change the game lost
  count of the distance to the sea beyond about 130 kilometres, and treated
  all ground past that as endlessly far inland. Its own rain rule was
  therefore cut off sharply at that line. The distance is now counted to
  the middle of the continent (about 1,500 kilometres at the farthest),
  and the rule runs smoothly: the far inland is a little less dry in the
  game than it was (Lake Mungo about 340 millimetres a year, where the
  game had about 280). The rain is still the game's own rough picture of
  today's pattern, not a record of the past.
- **A thousand years at a time.** In a turn of a thousand years the land
  is worked out again each time the sea has moved three metres, when the
  rain or the old lakes change, and for the last generation of the turn.
  A turn of one generation is exact. This is for speed only.

## Seven more marked places (added 10 December 2026)

Each was read in a browser on 10 December 2026, on a page of the people
the place belongs to or of a park that works with them. The game gives
words only, no picture, and no more than the page gives.

- **Nitmiluk: Buwurr and Law; Buwurr is of today as well as the past;
  Bolung rests in the deep water of the second gorge, gives life and may
  destroy, is not spoken to or disturbed; no fishing in those pools and no
  drinking water taken from them.** Jawoyn Association, "Our Culture:
  Dreaming". <https://www.jawoyn.org.au/culture/dreaming/>
  Left out: the same page's account of the ancestor Bula and his wives,
  and the rules for pregnant women and new initiates.
- **Burrungkuy (Nourlangie): Namarrkon and the lightning storms; his
  journey from the northern coast to the Arnhem Land plateau; the alyurr
  (Leichhardt's grasshopper) calling in the build-up; the Rainbow Serpent
  as Almudj (Kundjeyhmi) and Bolung (Jawoyn), who made waterholes and rock
  passages and is still here, resting; the Warradjan Aboriginal Cultural
  Centre's words on the creation ancestors.** Parks Australia, Kakadu
  National Park, "Stories".
  <https://kakadu.gov.au/discover/culture/stories/>
  Left out: how the painting shows Namarrkon, and what he did at the
  place called Lightning Dreaming. The page writes "Coburg Peninsula"; the
  game says only "the northern coast". The place's position is the
  game's, from the outcrop's place on a map, not from the page.
- **Kandimalal (Wolfe Creek Crater): that Jaru Elders refer to several
  stories; the two rainbow snakes, Wolfe Creek and Sturt Creek, and the
  one that came out of the ground; Jack Jugarie's account of the evening
  star, recorded in 1999 by John Goldsmith.** Western Australia Parks and
  Wildlife Service, "Wolfe Creek Crater".
  <https://exploreparks.dbca.wa.gov.au/site/wolfe-creek-crater>
  Left out: the page's third story, of a man in the sinkholes. The game
  does not say what any of the accounts remembers; the crater's ages are
  under "Landforms".
- **Ikara (Wilpena Pound): a key landmark in Adnyamathanha stories and a
  meeting place for ceremony; the journey of Yurlu the old kingfisher man;
  places tied to stories matter as much as painted ones, and a damaged one
  can break a link in the story lines; the story is the important part.**
  Alan Harbour, an Adnyamathanha man and the park's ranger in charge, in
  the Department for Environment and Water's "Discover Ikara-Flinders
  Ranges National Park from a new perspective" (the address is dated July
  2021; the page shows 14 October 2024).
  <https://www.environment.sa.gov.au/goodliving/posts/2021/07/ikara-flinders-ranges-adnyamathanha-perspective>
  Left out: the flood story he mentions. Not used: that two serpents form
  the walls of the pound. That is in a search summary of a government
  media kit, which was not read.
- **K'gari: the three lores; children taught the proper way through
  stories, told by the fire or drawn in coloured sands; Boorangoora as a
  place for decisions, and no swimming in drinking water; Aunty Olga
  Miller and Uncle Wilf Reeves wrote the stories down so that they would
  not be forgotten.** Queensland Parks and Forests, K'gari, Great Sandy
  National Park, "Butchulla culture".
  <https://parks.qld.gov.au/parks/kgari-fraser/about/butchulla/culture>
  Not told: how K'gari was made. The state's page of Butchulla stories
  has been taken down, and the story is in the elders' own books.
- **Gulaga: Mother Mountain, a women's place linked to ceremony,
  childbirth and storytelling; Patricia Ellis (Yuin Elder) on the camel
  and the woman lying down; Cheryl Davison (Walbunja/Ngarigo) on Gulaga
  and her two sons; the handback of May 2006.** National Museum of
  Australia, "Gulaga - Mount Dromedary", and NSW National Parks and
  Wildlife Service, "Gulaga National Park".
  <https://www.nma.gov.au/exhibitions/endeavour-voyage/gulaga-mount-dromedary>
  <https://www.nationalparks.nsw.gov.au/visit-a-park/parks/gulaga-national-park>
  Left out: the sons' names, and which places they are. The museum's page
  is not the Yuin people's own; it gives their words under their names.
- **Gariwerd: a member of the family, the return of a stolen family
  member, "a beating heart of Aboriginal spirituality", a place of
  healing, the welcome and the request to care for it.** A joint
  statement of Barengi Gadjin Land Council Aboriginal Corporation, Eastern
  Maar Aboriginal Corporation and Gunditj Mirring Traditional Owners
  Aboriginal Corporation, in a Parks Victoria release of 21 December 2021.
  <https://www.parks.vic.gov.au/news/2021/12/21/01/58/greater-gariwerd-traditional-owners-invite-you-to-learn-visit-and-respect-country>
  Not used: Bunjil and the painted shelter near Stawell. No page of the
  Traditional Owners that was read tells of them.

### The Torres Strait (added later the same day)

Rick supplied the Britannica page on 10 December 2026, and with it the
place went in.

- **Torres Strait Islander peoples are one of Australia's two distinct
  Indigenous groups, with their own practices, languages and beliefs;
  the islands, reefs and waters are theirs by tradition; culture and
  spirituality are tied to the stars and to the stories of Tagai, a
  great fisherman and spirit being held to have made the world, shown by
  stars in the southern sky; law, customs and practices are shaped by
  those stories.** **Secondary:** "Torres Strait Islander peoples",
  Britannica, read in a browser 10 December 2026.
  <https://www.britannica.com/topic/Torres-Strait-Islander-people>
- **Tagai stands in a canoe in the Milky Way; his left hand is the
  Southern Cross, holding a spear; when it dips into the sea the wet
  season, Kuki, is near; stars rising in mid-November tell of turtle and
  dugong mating and of planting.** **Secondary:** Duane Hamacher, "A shark
  in the stars: astronomy and culture in the Torres Strait", The
  Conversation, 9 July 2013, read the same day.
  <https://theconversation.com/a-shark-in-the-stars-astronomy-and-culture-in-the-torres-strait-15850>
- Neither page is Islanders' own, and the entry says so. Neither calls
  Islanders' law "the Dreaming", so the game does not, though the place
  is listed on that page. Left out: the story of Tagai and his crew,
  which the article tells, and the shark in the stars. Not drawn: Tagai.
  A page by Islanders, such as the Torres Strait Regional Authority's,
  is still wanted.
- That the strait is dry land when the game begins is the game's own
  map. The place's position is a point in the middle of the strait,
  chosen for the game.

## Stanner on the Dreaming (added 10 December 2026)

Two books Rick supplied on 10 December 2026, read from their text and
each line below checked against the page:

- W. E. H. Stanner, *White Man Got No Dreaming: Essays 1938-1973*,
  Australian National University Press, Canberra, 1979, in the ANU's
  open-access digitisation. Page numbers are the printed ones. The book
  is in copyright; the game paraphrases it and quotes four short phrases.
- W. E. H. Stanner, *On Aboriginal Religion*, Sydney University Press,
  2014, a reprint of articles in *Oceania*, 1959 to 1963, with
  introductions by Francesca Merlan and L. R. Hiatt. In copyright;
  paraphrased only.

What the game takes, on the Dreaming page ("What one listener wrote",
"Not a time long ago") and in seven field-book cards:

- **"Everywhen"; many things in one (account, charter, principle of
  order); not a golden age looked back on with longing; the name taken
  from what many Aboriginal people called it in English.** "The Dreaming"
  (1953), pages 23 to 24. The essay is headed 1953 in the book, whose
  acknowledgements give its first printing as *Australian Signpost*, ed.
  T. A. G. Hungerford, 1956. That settles the two dates the game had
  from Dean, Stockton and Common Ground: both are right.
- **A person may give the Dreaming as the reason for a custom or law of
  life, and may call a totem or the place their spirit came from their
  Dreaming.** The same essay, page 23.
- **"Follow up the Dreaming", as following a track; not quite a duty and
  not quite a choice.** "Religion, Totemism and Symbolism" (1962), page
  140.
- **Not a landscape but a country full of meanings; a hill, outcrop or
  deep pool as a sign of a marvel; such places approached with respect.**
  The same essay, pages 131 and 134.
- **A place shown by a father to his small son, as his father showed
  him, with the charge to look after it; tradition kept going by
  overlapping lifetimes.** The same essay, page 135. The game's rule that
  country is kept exactly only by those who have walked it is still the
  game's own. This is a parallel from one region in the last century,
  not its source.
- **No English words good enough for the tie of a group to its homeland;
  a word that may mean camp, hearth, country, everlasting home, totem
  place and life source.** "After the Dreaming" (the Boyer Lectures,
  written for the ABC, 1968), page 230.
- **The tie is of particular people with a particular tract.** "Fictions,
  Nettles and Freedoms" (1972), page 306.
- **Histories that left Aboriginal people out, not by absent-mindedness;
  the window; "a cult of forgetfulness"; a history that would bring
  Aboriginal people into the main story.** "After the Dreaming" (1968),
  page 214.
- **In English people chose the word "dreaming" for totems, totem places
  and the time of marvels; the everyday word for a dream was not the word
  used in their own language.** *On Aboriginal Religion*, pages 25 to 26.
- **Findings put forward for one region only; the tradition constantly
  adapted.** *On Aboriginal Religion*, pages 169 and 187.
- **The core observations made in a short time in 1935; the men call the
  rites work, whose purpose is to make men.** Hiatt's introduction, pages
  xxxi and xlix. **The tone more Stanner's than recognisably Aboriginal,
  as some would say.** Merlan's introduction, page xxvi.
- **Secondary:** the spelling Murrinh-Patha, and that Port Keats is now
  Wadeye, are Wikipedia's ("Murrinh-Patha", "Wadeye"). Stanner writes
  Murinbata and Port Keats.

What the game leaves out of these books, and why:

- **The rites.** The men's rite and the others Stanner describes, with
  their procedure, objects and songs. They are restricted, and not the
  game's to repeat.
- **The stories.** Every myth he sets down for the Murrinh-Patha and
  their neighbours, and his reading of what they mean. Stories belong to
  the people who hold them.
- **Words of the language** for spirit, totem and dream, and named
  spirit beings. They are in an outsider's spelling of the 1960s.
- **Named people's lives and words**, among them the lines of verse the
  first book is named for, and every photograph and painting in both
  books.
- **What has dated.** Stanner's own figures for how long people have
  been in Australia (10,000 years, later 30,000), his statements that
  people left no mark on country, had meagre tools, no history and no
  word for time, and the words of his day for Aboriginal people. The
  game uses none of these and does not repeat his wording.
- **His larger argument** about what the religion means. The two
  introductions dispute parts of it, and it is one scholar's.

None of this is evidence for the years of the game. Stanner himself
found the tradition he recorded was remade within living memory.

## Four papers on the first peopling (read 11 December 2026)

Read from copies the game's maker supplied. Each was read for what bears
on the game, not line by line: the passages named were read closely and
the rest searched.

- **O'Connell and Allen 2004**, "Dating the colonization of Sahul
  (Pleistocene Australia–New Guinea): a review of recent research",
  *Journal of Archaeological Science* 31: 835–853 (abstract, sections 5.1,
  5.2, 6 and 7 read). It concludes that 45,000 years "is the best outside
  date" for first arrival, and finds a presence of 45,000 to 40,000 years
  shown at eight sites.
  - *Devil's Lair.* People there "somewhere in the 41–46 ka range", with
    the case for earlier "equivocal".
    **Differs:** the game has people there "as early as 48,000", from the
    abstract of Turney and others 2001. The game keeps that and now gives
    this reading beside it, in the note, on the opening screen and on the
    About page. By this reading the record at Devil's Lair is later than
    the game's first year. The start is kept, and says so.
  - *Huon Peninsula.* The waisted axes are "more than 44 ka", and no upper
    limit below the 52,000 to 61,000 years of their terrace can be set.
    Added to the note, which had about 40,000 and about 45,000.
  - *The argument.* The same two authors, with others, argued in 2018 for
    48,000 to 50,000 (above). The About page now gives both reviews.
- **O'Connor and Hiscock 2014**, "The Peopling of Sahul and Near
  Oceania", in *The Oxford Handbook of Prehistoric Oceania*, online
  October 2014, doi:10.1093/oxfordhb/9780199925070.013.002 (read from the
  routes into Sahul to the end of Near Oceania). A handbook chapter, so
  **Secondary** for the studies it reports, which were not read. The game
  says "a handbook chapter of 2014" each time.
  - Cards "Which way, and on what wind" and "Not one way of living", and
    the timeline entries at 44,000 (the Ivane Valley) and 42,000 (New
    Ireland and Timor), are from it alone.
  - *The Ivane Valley.* The chapter prints "between 45 ka and 39 cal BP",
    which the game reads as 45,000 to 39,000 years. Until now the game had
    no source for the valley.
  - *Warreen Cave.* "At ~40,000" the falling sea joined Tasmania, and the
    first people are at Warreen "at about this time".
    **Differs:** the game has 35,000 years, from Wikipedia. Both figures
    are now given, in the card "No one yet" and the timeline.
  - *Axes.* Hafted, ground-edge axes in the north, waisted axes in New
    Guinea, none in the south. Added to the card on axes.
  - *Devil's Lair.* It gives "about 46,000‒47,000 years ago", citing
    Turney and others 2001, a third reading of the same dates.
  - *Not used.* What it says of the build and health of one of the people
    buried at Lake Mungo. The game says the burials are there and shows and
    describes no one's remains. Its note that boomerangs are not reliably
    dated before 10,000 to 15,000 years ago was checked against the game's
    boomerang note, which makes no older claim.
- **Salles, Joannes-Boyau, Moffat, Husson and Lorcery 2024**,
  "Physiography, foraging mobility, and the first peopling of Sahul",
  *Nature Communications* 15: 3430, doi:10.1038/s41467-024-47662-1
  (abstract, results on speeds, and discussion read). A model, not a dig.
  Card "Along the rivers and the coasts". The card says the model starts
  its walkers 75,000 years ago, which is an input the authors take from
  other models and not a dated site, and the game does not build on it.
  The camp-moving figures for the Anbarra and for "Ngadadjara foragers"
  are **Secondary**, as the paper reports them from other work; the game
  keeps the paper's spelling of the second name and says so.
- **Westaway, Durband and Lambert 2015**, "Human evolution in Sunda and
  Sahul and the continuing contributions of Professor Colin Groves", in
  *Taxonomic Tapestries*, ANU Press (searched, and the passages on descent
  and the conclusion read). **Nothing in the game is taken from it.** It
  is about the measurement and comparison of ancestral remains, which the
  game does not show or describe. It thanks the Elders of the Willandra
  Lakes World Heritage Area for their support of that research.
- **Also corrected while here.** The card "Kangaroo" and the card on axes still cited the Warratyi paper's abstract and Wikipedia.
  They now follow the full paper, which says nothing of axes and gives the
  bone as mostly medium-sized macropods.

## Six papers on food (read 11 December 2026)

Read from copies the game's maker supplied. Four cards were added and no
rule of the game changed.

- **Morrison, Roberts, McNaughton, Westell, Jones, Napranum Aboriginal
  Shire Council and River Murray and Mallee Aboriginal Corporation 2022**,
  "Earth oven cookery and cuisines in Aboriginal Australia", *Australian
  Archaeology* 88(3): 245–267, doi:10.1080/03122417.2022.2089395 (the
  abstract, the introduction and the sections on technique read; the rest
  searched). Card "The earth oven": the pit, the heated stones, clay or
  termite mound, the wrapping and the cover of earth, from Eyre's account
  of 1845 at Moorundie and from Roth and Thomson on Cape York; pit hearths
  in the lowest layers at Madjedbebe, which the paper says their diggers
  do not call ovens; four pits at Riwi "dated to after 34 kya" read as
  ground ovens; and the paper's view that the practice may have come with
  the first people. **Not used:** the two communities' own accounts of
  particular foods and flavourings, beyond what the abstract says of
  herbs, wrappings and water.
- **Hodgson and Wahlqvist 1993**, "Nutrition and health of Victorian
  Aborigines (Kooris)", *Asia Pacific Journal of Clinical Nutrition* 2:
  43–57 (a scan; pages 43 to 45 read as images, the rest not read).
  **Secondary** for Gott's work on roots, which it reports and the game
  has not read. Card "Roots, not seed": roots as the staple in Victoria
  where seed was elsewhere; that they could be dug all year; their kinds;
  and the table's mark of ducks, swans, turkey, malleefowl and fish as
  not eaten in the breeding season. **Not used:** its figures for length
  of life before 1788, and everything on health today.
- **O'Dea 1991**, the discussion printed after "Traditional diet and food
  preferences of Australian Aboriginal hunter-gatherers" (a scan of pages
  240 and 241 only, read as images). The paper itself was not supplied
  and has not been read. The copy's file name gives the meeting as
  "Foraging strategies and natural diet of monkeys, apes and humans",
  1991; the journal's name is not on the pages. Cards "Eaten on the way,
  and carried back" and "Made safe to eat": what went back to camp and
  what was eaten where found; that some food was always carried back to
  share; that movement within a group's country followed the fatness of
  its game; and an estimate that in one region of the north more than
  half the plant foods need cooking or other work. It also says severe
  shortages of food came with long droughts in the arid inland, on
  records since Europeans came, which bears on the game's long dry and is
  not yet told on a card. **Not used:** the exchanges about body build
  and metabolism.
- **Northern Agricultural Catchments Council**, "Sharing Noongar
  Knowledge", part 4, "Bush Food", an education resource (read in full).
  Card "Made safe to eat", shown in the far south-west: by-yu, the zamia
  nut, soaked "for at least a week"; quandong; the bush potato and the
  small ones put back; women finding turtles in drying swamps. The
  Noongar names it gives are marked Yued. The game uses one, by-yu.
  **Not used:** the medicines.
- **Read, and nothing taken.**
  - Cook, Saunders and Jackson 2025, "Wetland Grasses, Ancient Grains,
    and Indigenous Food Production", final report for the Murray–Darling
    Basin Authority (the notices and contents read; the rest searched).
    Its custodians' notice says the cultural knowledge in it was shared
    by Kamilaroi participants and that "No further reuse is permitted"
    without their free, prior and informed consent. The game takes
    nothing from it. Its card on native millet stands on its earlier
    sources.
  - "Traditional food sources for Aboriginal and Torres Strait Islander
    communities", a Year 9 geography handout (read in full). It is about
    health and food since 1788.

## Small waters (added 11 December 2026)

Rock holes in hill country and deep waterholes in creek beds, with water in
every season. Read from copies the game's maker supplied.

- **The survey the game is counted against.** Bird, O'Grady and Ulm 2016,
  "Humans, water, and the colonization of Australia", *Proceedings of the
  National Academy of Sciences*, doi:10.1073/pnas.1608470113 (read: the
  abstract, the results on sites and on distance from water, and the
  discussion of small waters; the rest searched). It maps standing water
  from satellite records together with springs, gnammas, native wells,
  waterholes and rock holes from the 1:250,000 map sheets. Its findings
  the game uses: 84% of archaeological sites older than 30,000 years (46
  of 55, leaving aside four in the Willandra) are within 20 kilometres of
  modern permanent water and all within 40; of 1,049 younger sites 65% are
  within 20 and 20% beyond 40, which it says is like the spread of the
  land itself; and about 818,000 square kilometres, "∼11% of the total
  mainland area", is more than 50 kilometres from permanent water. It
  argues that small waters in bedrock and springs keep to the same kinds
  of place over time, so that today's spread is broadly that of the past.
  It also says that for the first spread of people these small, lone
  waters probably mattered less than waters joined in times of flood.
- **What the game had.** Measured the same way, 48.2% of the game's
  mainland was more than 50 kilometres from water in every season, and
  56.2% more than 20. Its dry inland could not be crossed.
- **The rule.** A rock hole in one of every eight cells whose ground rises
  or falls 37 metres or more to a neighbouring cell; a waterhole that
  lasts in one of every twelve cells of a creek. Which cells is settled by
  a fixed scramble of the cell's number, so a rock hole is in the same
  place in every year and a creek's waterholes go with the creek. (The
  first scramble tried left the rock holes in straight lines down the
  map; it was replaced before release.) The four numbers were chosen so that the game's count comes out near the
  survey's: 11.2% of today's mainland beyond 50 kilometres and 34.0%
  beyond 20. At 48,000 years ago the same rule gives 12.1%, and at the
  driest, 21,000 years ago, 19.5%. **Differs:** the survey measures the
  easiest way over the ground between waters; the game measures a
  straight line, which is shorter, so the game's country is a little
  drier than its count says.
- **The game's own.** Where each small water lies; that hill country and
  creek beds are where they are; that they hold in every year, the driest
  included; and that a waterhole in a creek has the fish and mussels the
  game gives any creek. No source gives the place of any one of them, and
  the survey's own map was not used. Other bands still keep only to
  lakes, rivers and creeks that last.
- **What is recorded of wells, soaks and rock holes** (cards "Water that
  is not a river", "Finding water" and "Mound springs"):
  - Moggridge 2020, "Aboriginal People and Groundwater", *Proceedings of
    The Royal Society of Queensland* 126 (the sections on groundwater
    resources and mound springs read; the rest searched). The author
    writes of his heritage from the Kamilaroi nation. Soaks and native
    wells, wells "up to 7 metres" and averaging 1.5, filled or capped
    (reporting Bayly); mound springs as "semi-permanent oases in the
    desert". **Not used:** the Dreaming accounts of water places it
    retells, among them those of the Kamilaroi and Baakantji. They are
    published, and the game's rule is to tell no story beyond a marked
    place with its own source and people; none of these was made a marked
    place here. They could be, on Rick's word.
  - Bandler 2007, "Water Retention in Prehistory on a Dry Continent –
    Australia", *Schriften der DWhG* 11 (searched, and the passages on
    rock wells, native wells and dams read). A rock well of about 110
    litres; wells half a metre to six metres deep, wider at the bottom;
    clay dams seen by Giles in the Great Victoria Desert. It says the
    dams have not been dated, and the game does not show one.
  - **Secondary:** "How did Aboriginal peoples manage their water
    resources", a three-page fact sheet whose copy names no publisher,
    reporting Bayly 1999, *Journal of the Royal Society of Western
    Australia* 82: 17–25, and others (read in full). Rock holes deepened
    and covered; mallee roots; dew; claypans; birds as signs; the chain of
    waters taught while walking. Bayly was not read.
  - None of these practices is dated to the game's years, and the cards
    say so. The game shows no one digging or covering a well.
- **Read, and nothing taken.**
  - Hanson 2014, "Blood for Water: The Aboriginal Story of Water in the
    Goldfields", Goldfields Aboriginal Languages Project (searched). It
    is the history of water taken from Aboriginal people of the Western
    Australian goldfields after the 1880s, which is after the game ends,
    250 years ago.
  - Frangos, Moggridge, Webb, Bassani and Duncan 2020, "The Original
    Water Industry" (searched). Its examples the game has from other
    sources, and its argument is about the water industry today.

## The great inland lake (added 11 December 2026)

Until 45,000 years ago the game's land has one great lake east of the
Flinders Ranges. Before this the game's land had no water there at all.

- **What it rests on.** Cohen and others 2011 (above): the joined lakes
  last ran to Lake Eyre 50,000 to 47,000 years ago, then fell. Hamm 2017
  (thesis, pages 36 to 37, read in full) reports more. **Secondary**, as
  the thesis reports them and not read themselves: Cohen and others 2011,
  the megalake about 15 metres deep, about 6,500 square kilometres and 70
  cubic kilometres; Cohen and others 2012, Lakes Frome and Callabonna
  combined reaching megalake capacity at 15 metres above sea level; and
  Habeck-Fardy and Nanson 2014, Lake Frome full about 45,000 years ago
  with a marked decline in fillings after. The thesis's own words: Mega
  Lake Frome filled "before 48,000 years BP", and people reaching the
  basin just before 50,000 years ago would have met large bodies of fresh
  water with fish and shellfish.
- **How the game draws it.** Every cell at or below 15 metres that joins
  the floor of Lake Frome by cells as low. On the game's heights that is
  6,524 square kilometres, and it takes in Frome, Callabonna and Blanche.
  Lake Gregory, which Cohen and others 2011 count in, sits above 15 metres
  on the game's heights and stays out. No channel to Lake Eyre is drawn.
- **The game's own.** That the lake stood full in every year down to
  45,000, and then went in one step. The record has it rising and falling.
  The timeline entry at 45,000 years and the note at Lake Callabonna both
  say so. That its shore has fish, mussels and yabbies is the game's usual
  rule for a lake, not a finding from this lake.
- **What it changed.** From the Warratyi springs the lake's near shore is
  62 kilometres off, inside a season's walk, with plenty to eat in every
  season. Before, the nearest lasting water was about 300 kilometres off.

## Starting places (added 11 December 2026)

A band can begin at one of four places, chosen on the opening screen.

- **What each rests on.** Each has a dated record of people at or before
  the game's first year, 48,000 years ago. The records are the ones already
  in this file, and nothing new was read for this section.
  - Lake Mungo: people at the lake by 50,000 to 46,000 years ago (Bowler
    and others 2003; see "When the game is set").
  - Madjedbebe: "possibly by 65,000" and at least by 50,000 years ago
    (Clarkson and others 2017, abstract, for the older date; the younger
    bound is **Secondary**, from "Madjedbebe", Wikipedia; see "When the
    game is set"). The older date is questioned, and the opening screen
    says so.
  - Devil's Lair: people "in the area by 48,000" years ago (Turney and
    others 2001, abstract; see "Devil's Lair", above). The Wikipedia page
    also gives a start of 31,000, which is **Secondary**. O'Connell and
    Allen 2004 read the dates as 46,000 to 41,000 (see "Four papers on the
    first peopling", above). The opening screen gives all three.
  - Warratyi: people "by around 49 ka" (Hamm and others 2016, read in
    full; see "Warratyi", above). The paper says the use was repeated but
    ephemeral, and the opening screen says "in visits and not for long".
    Added the same day, once the great inland lake was in the game's land.
- **The game's own.** That a band of the game camps at any of these places
  in that year. No one knows who camped where. What the opening screen
  says of water and food at each place is read from the game's land, not
  from any source: the game's rain and rivers are a rough model.
- **The trial behind those words.** Twelve bands were run for 60 seasons
  from each place, with the same twelve runs of luck, in two ways: staying
  at the first camp, and moving each season to the best known ground with
  water that was not worn. People left at the end, of 24 at the start:

  | Start | Staying at one camp | Keeping a round |
  |---|---|---|
  | Lake Mungo | 8 to 37, none lost | 17 to 50, none lost |
  | Madjedbebe | 11 of 12 bands lost | 15 to 45, none lost |
  | Devil's Lair | 11 of 12 bands lost | 17 to 50, none lost |
  | Warratyi | 12 of 12 bands lost | 17 to 50, none lost |

  So the opening screen marks Lake Mungo "Easier", Madjedbebe and Devil's
  Lair "Harder" and Warratyi "Hardest", and says why: at Lake Mungo one
  camp can feed the band, and at the others it must keep a round of camps.
  Warratyi is marked hardest for three reasons the trial and the land
  give: the first camp is lean in every season, so the band must move at
  once; the food is a walk away at the lake; and the lake falls 45,000
  years ago, after which the band has only the small waters of the ranges
  (see "After the lake, at Warratyi", below). The marks are the game's own, and say nothing of how
  people lived at these places.
- **After the lake, at Warratyi.** The shelter's record runs from about
  49,000 to about 24,000 years ago, and the paper calls it a refuge when
  the plains were too dry. When this section was first written the game's
  ranges could barely keep a band once the lake fell. With the small
  waters added the same day (below), twelve bands begun at the springs
  with the lake already dry, each keeping a round of camps, all lived 60
  seasons, 17 to 48 people at the end; twelve that stayed at one camp were
  all lost.
- **Left out, and why.**
  - Karnatukul: its first dated use, about 47,800 years ago, is after the
    game begins, and the game's land is as dry there.
  - New Guinea: the Huon Peninsula's tools are put at about 40,000 to
    45,000 years, after the game begins; a review of 2004 says more than
    44,000. The Ivane Valley is put at 45,000 to 39,000 years (O'Connor and
    Hiscock 2014, above), also after the game begins.
  - Tasmania: the oldest place people are known to have lived there,
    Warreen, is at 35,000 years, after the game begins.

## Shelter in the cold (added 12 December 2026)

In a winter whose first light is at -5 degrees or under, a camp at a rock
shelter or among hills has one more to eat. A camp without it loses nothing.

- **In ice-age Tasmania the camps of the coldest years are mostly in the
  highest and most southerly places, and more were used as it grew colder;
  the author deduces that people sought out the rock shelters of the
  highlands against wind chill.** Gilligan 2007, "Resisting the cold in ice
  age Tasmania: thermal environment and settlement strategies", *Antiquity*
  81: 555-568. <https://doi.org/10.1017/S0003598X00095582> (abstract only,
  read 12 December 2026). It is one study of one region, and the reason is
  the author's deduction. The card "Out of the wind" says both.
- **The game's own.** The -5 degrees, the one more to eat, and that it holds
  over the whole land. The cold is the game's rough reckoning of the air
  (see "Sound, light and weather on foot") less the 9 degrees of the cold
  years. Nothing read says what a shelter was worth in food: it stands for a
  winter that costs the band less.
- **What counts as shelter.** Two things. First, three named places whose
  notes say people lived in them: the caves now called Devil's Lair and
  Warreen, and the rock shelter now called Warratyi, for two cells (about 9
  kilometres) around. The rock is there whatever the year, so the rule counts
  Devil's Lair and Warreen from the game's start, before anyone is firmly
  dated to them. Second, hill country: a rise or fall of 100 metres to the
  next cell, about four and a half kilometres off. That is a gentle grade,
  about 1 in 46, and no cliff, so the game's words there are of hills and
  not of rock. It stands in for the shelters no one has named here. Hills
  alone would miss Devil's Lair.
- **What is left out, and why.** Koonalda, because the Mirning people hold
  the cave sacred and the record there is of mining flint, not of wintering.
  Naracoorte, because its caves are known as traps for animals. Karnatukul,
  because the page read gives no place for the shelter. Madjedbebe is never
  cold enough for it to matter. On foot nothing new is drawn: the walk shows
  no shelter at these camps.
- **What it changes.** About a fifth of the places with winter water are this
  cold at 48,000 and 21,000 years ago, and one in fifty by 12,000. Of those,
  about a quarter are in hill country. Twenty-four bands were run from each
  of the four starting places for 60 seasons, staying and keeping a round,
  before and after the rule: the results are the same, so the words on the
  opening screen stand. The rule tells in the highlands. Sixteen bands
  put near Warreen at the game's first year spent 35 winters in a hundred in
  shelter when they took no account of it, and 96 when they did.
- **Deep time does not count it.** A band left for a generation is fed as
  before.

## Ground seed (added 12 December 2026)

In the dry inland, from 25,000 years ago, a band whose summer or autumn would
be lean can gather grass seed and grind it.

- **Seventeen sandstone artefacts from the central lunette at Lake Mungo: ten
  from a layer of about 25,000 to 14,000 years ago, four from one of about
  8,000, three of unknown age; use-wear gives fourteen a likely use on
  seed.** Fullagar, Hayes, Stephenson, Field, Matheson, Stern and
  Fitzsimmons 2015, "Evidence for Pleistocene seed grinding at Lake Mungo,
  south-eastern Australia", *Archaeology in Oceania* 50(S1): 3-19.
  <https://doi.org/10.1002/arco.5053> (abstract only, in the Crossref
  record, read 12 December 2026). The abstract does not say how many of the
  fourteen are among the older ten.
- **Differs: the ten are pieces of only three grindstones, traces of starch
  are low and not from known food plants, and "even if seeds were used, this
  was probably not a seed-based economy".** Smith 2015, "What sort of seed
  grinding at Pleistocene Lake Mungo?", *Archaeology in Oceania* 50(3):
  175-176. <https://doi.org/10.1002/arco.5074> (abstract only, the same way).
- **The first authors answer that it is "premature to speculate about the
  scale of seed grinding at Lake Mungo".** Fullagar and others 2015, "The
  scale of seed grinding at Lake Mungo", *Archaeology in Oceania* 50(3):
  177-179. <https://doi.org/10.1002/arco.5073> (abstract only, the same way).
- **What the game takes from this.** The date, and that seed is a way through
  a lean season and not a staple. The card "Seed and stone" gives both sides.
  Summer and autumn are the native millet's seed, December to May, sourced
  above.
- **The game's own.** That any band of the dry inland could do it, where one
  lake has the stones; that it adds two to what there is to eat; that it is
  offered only where that turns a lean season into enough; that no child is
  born that season, as none is in a lean one; that the country wears one
  step more; and that only a band that stays at its camp can do it, since
  the work takes the season. The choice is to stay on worn ground and grind,
  or to walk and look for better. (Until 13 December 2026 a band could also
  grind at a camp it had just walked to, and then there was no reason not
  to.)
- **What it changes.** Twenty-four bands were run for 60 seasons from each of
  seven places in the dry inland, at 20,000 and at 5,000 years ago, by a
  player who moves to the best known ground, and who stays to grind only
  when that ground would be lean too. Where the country is lean but not bare
  it tells: near the Murchison 5,000 years ago ten bands were lost without
  it and none with it, and in the Pilbara five and none. In the Pilbara
  there was a better camp to walk to about half the times it was offered.
  Where food is better it is seldom offered, and where it is worse it is not
  enough. A band that stays at one camp and grinds whenever it can is still
  lost, at most places, nearly as often as before.
- **Deep time does not count it.**

## The band splits (added 13 December 2026)

A band of 36 people or more, after a season with enough to eat, can let a
third of its people go to a water of their own.

- **In a model of how people spread over Sahul, groups part at between 30 and
  70 per cent of what their country can carry, and about a third leave; the
  whole land is peopled in 156 to 208 generations.** Bradshaw, Norman, Ulm,
  Williams, Clarkson, Chadoeuf and others 2021, "Stochastic models support
  rapid peopling of Late Pleistocene Sahul", *Nature Communications* 12:
  2440. <https://doi.org/10.1038/s41467-021-21551-3> (abstract, and the
  passages of the methods on emigration, read again 13 December 2026). The 30
  to 70 is taken from Birdsell, in works of the 1950s not read for the game.
  The third rests on what the paper says of coastal Aboriginal groups: that
  they tend to part into one larger and one smaller group, and that the
  smaller goes. For that it cites a chapter not read here. It is a model and
  not a record. The card "When a band parts" says so.
- **Most people in a Martu camp are not close kin, and who lives in one
  changes often.** Bird, Bliege Bird, Codding and Zeanah 2019, "Variability
  in the organization and size of hunter-gatherer groups: Foragers do not
  live in small-scale societies", *Journal of Human Evolution* 131: 96-108.
  <https://doi.org/10.1016/j.jhevol.2019.03.005> (abstract only, read 12
  December 2026). A study of recent times, and why the game says "some of the
  people" go, and never a family or a clan.
- **The game's own.** The 36, which is 72 per cent of the most a band of the
  game can be, a little over Birdsell's range; the ten years before a band can
  part again; that it is the player who says whether mostly the young, mostly
  the old or some of every age go; that the player may stay or go with them, and
  the one who is followed with the player; and all
  that is said of where they go. That is a water the band knows in all four
  seasons, within two seasons' walk, more than about 55 kilometres off, in a
  square with no band in it or only kin, and one to a square. No one settles
  on another band's water without a tie.
- **What goes with them.** Country that only the leavers have walked is kept
  in song at home, by the rule for a death. They are not counted as dead.
- **Going with them.** The player then leads the third who go. The followed
  life is one of them. Those who stay are another band from then on, kin by the
  same rule, at the lasting water nearest the old camp. What only they have
  walked passes into song for the player's band, but for the country it crosses
  on its way. The record of places lived, the ties and the shell or ochre
  carried go with the player; the round, food put by and tracks read do not.
  No one is counted as dead, and the walk takes no season, as it takes none
  when others go. In years left to themselves it never happens. The game's own.
  Thirty-two bands from each start for 160 seasons, by a player who moves to
  the best known ground and goes every time it can: of those bands 3 to 5 were
  lost from Lake Mungo, 10 or 11 from Madjedbebe, 2 to 4 from Devil's Lair and
  13 to 16 from Warratyi, by who went. For a player who always stays it was 1,
  3, 0 and 0. A more careful player, who also keeps off ground near its last
  six camps, lost far fewer: of 16 bands from each start, 2 from Lake Mungo, 1
  from Warratyi and none from the other two, going every time. So the danger is
  mostly in how the small band is led. The page says that so small a band may
  not last. Going is also a way out of a long dry that has been warned of, for
  the third who go: two seasons' walk in no time. The game allows it.
- **How long they are kin.** For as long as anyone at home was alive at the
  parting, and after that by the ten years of any other tie. The game's own.
- **When their water goes.** If the sea or the drying takes it, they move to
  the nearest that lasts, as the band itself would, and to a square that no
  other band from this one keeps if there is one in reach. If no water in
  reach lasts, their smoke goes out. The band is told only while the two are
  kin. In a turn of more than a generation the game tells the news of the
  last generation alone, so a move before that is seen only on the map and in
  the record.
- **Years left to themselves.** When more than a generation is to pass, a big
  band parts by itself, evenly, at most once in ten generations. A tie lasts
  ten years and a generation is twenty-five, so by the ordinary rule no band
  would have kin left in those years, and nearly every square is another
  band's. So there the band is taken to have made its ties with the
  neighbours it knows, which are those whose smoke it has seen, and an empty
  square is taken before a neighbour's. The game's own.
- **What it changes.** Twenty-four bands from each start for 160 seasons, by
  a player who moves to the best known ground and lets some go as soon as it
  can. A band parted 0.5 to 2.2 times in those forty years, by start. None
  was lost at Lake Mungo, Devil's Lair or Warratyi, with or without it; at
  Madjedbebe two were lost with it and one without. If the old go, country
  passed into song in some of the partings at every start; if the young go,
  or some of every age, it did not in any of these runs. Left to itself from the first year to the
  last, two bands from each start all lived, and three to five bands came from
  each: the country it knows fills.

## Flood years (added 13 December 2026)

Now and then water comes to the floor of a dry pan, the opposite of the long
dry.

- **Kati Thanda has filled to capacity three times in 160 years. The water is
  mostly monsoon rain from over south-west Queensland. Bony bream, hardyhead,
  perch and shrimp breed as it fills, and waterbirds come in flocks to breed.**
  National Parks and Wildlife Service South Australia, "Kati Thanda-Lake Eyre
  National Park" (page read again 13 December 2026).
  <https://www.parks.sa.gov.au/parks/kati-thanda-lake-eyre-national-park>
  The page names no kind of bird, and does not say how long the water takes
  to come or to go.
- **No one may go onto the bed for recreation.** The same page. It gives
  visitor safety, a fragile environment and "this cultural site" as reasons.
  It says the place is very special to the Arabana and the Dieri people and
  central to many of their stories and songs, and it carries a statement of
  the Arabana Parks Advisory Committee that the bed and its waters are
  sensitive to the effects of visitors. No story is told here. The page is
  about visitors today; that the game's band keeps off the bed too is the
  game's own choice.
- **Banded stilts cross the land to inland water after rain.** Pedler, Ribot
  and Bennett 2014, "Extreme nomadism in desert waterbirds: flights of the
  banded stilt", *Biology Letters* 10(10).
  <https://doi.org/10.1098/rsbl.2014.0547> (abstract only, in Europe PMC, 13
  December 2026). Of 21 birds tracked, two left the coast for the inland after
  rain and flew 1,000 to 2,000 kilometres. The abstract does not say how the
  birds know where the water is. That a band could follow birds to water is
  the game's own.
- **Floods every few years, and three to five years without surface water also
  common, on Mithaka Country.** Westaway and others 2021, "Hidden in plain
  sight", *Antiquity* 95: 1043-1060 (read in part, 12 December 2026). It also
  reports fish kept in pens for gatherings, from accounts of the 1800s and
  later, which the game does not use.

**What they do not say.** Nothing read shows people of the game's years
walking to a flooded lake. The card and the About page both say so.

**The game's own.**

- **How often.** After the sixteenth season, where a pan lies within two
  seasons' walk, about one season in forty begins a flood, and none within six
  years of the last. Never in a long dry, and no long dry begins until the
  water has gone. Real fillings of Kati Thanda are far rarer.
- **How much.** The floor of a pan, lowest ground first: a third of the pan,
  and never more than 400 cells, about the ground under 10 metres below
  today's sea at Kati Thanda, 7,500 square kilometres on the game's heights.
  Half of it while the water rises and falls. Word comes two seasons ahead,
  then two seasons rising, two full, two falling. The band is told the water
  is going two seasons before it goes. Lasting water is within two seasons'
  walk of all but one to three of the 74 to 144 pans in the five ages tried,
  though not always water the band knows of.
- **What it feeds.** What any lake of the game does, two more while it is full,
  for the birds, and one less as it falls.
- **What the band knows.** A pan that someone living has walked is known to
  hold the water as soon as it does. One kept in song, or never seen, is known
  only by the way to it.
- **Years left to themselves.** In about one generation in three a band with a
  pan within a season's walk of its camps gains two people.
- **Which pans.** Any of 24 cells or more, about 450 square kilometres, with
  no lake that stands all year within about 55 kilometres: a pan beside one is
  only its shore.
- **Who meets one.** The pans are far from three of the four starts. At the
  game's first year only a band from Warratyi has any within two seasons' walk,
  and one from Lake Mungo has some in the coldest years.
- **What it changes.** A hundred and sixty bands for 160 seasons, by a player
  who goes to the best known ground. From Warratyi one was lost, against four without
  floods, and both ended at 28 people on average. From Lake Mungo in the world
  of 21,000 years ago 14 were lost against 18, and both ended at 22. Those
  differences are no more than chance: the floods feed a band, and do not
  decide whether it lives. A season by flood water gave about 7 to eat. No other band of
  the game stands on ground that floods, and none is moved.

## Country that changes with fire (added 13 December 2026)

The sources are divided here, and the rules are the game's own.

- **Martu hunting fires are small, and lit mostly in winter; they raise the
  catch of burrowed animals.** Bliege Bird and others 2008, *PNAS* 105:
  14796-14801, doi:10.1073/pnas.0804757105 (read, 12 December 2026). The fires
  are mostly 1 to 10 hectares. They raise the catch of goanna and other
  burrowed animals. For larger prey the study found no significant effect on
  the return. So new growth in the game now brings "small game", where it said
  "grass-eaters".
- **Where lightning does the burning, fires grow large after two wet years;
  where Martu burn, they do not.** Bliege Bird and others 2012, *PNAS* 109:
  10287-10292, doi:10.1073/pnas.1204585109 (read, 12 December 2026). It is
  about spinifex country. The game uses it for all country that can burn.
- **In the south-east, shrub cover fell by about half, from about 30 per cent
  to 15, after 6,000 years ago, as the number of people grew.** Mariani and
  others 2024, *Science*, doi:10.1126/science.adn8668 (read abstract only, 12
  December 2026).
- **Differs: no change in fire when people arrived.** Mooney and others 2011,
  under "Burning country" above. So for most of the game's years no source
  says that people opened the country.
- **The game's own: cover.** Each square of about 74 kilometres that the band
  has camped in, where the game allows burning, is open, as usual, thickening
  or closed. All begin as usual. No other square changes. A burn one to four
  years after another opens it a step. Ten years without a burn closes it a
  step, whether or not the band comes back, so country camped in once and left
  closes in twenty years, and country never camped in does not. Closed country
  gives one less of food.
- **The game's own: the great fire.** In the drier half of the year, when some
  closed country is in a long dry, or within a season's walk of a pan in the
  two years after a flood, the chance is one in four each season that a fire
  takes one such square. There is no food there for two seasons, and it is
  open country. No one is killed by it. The source gives wet years as the
  cause. Most starting places have no pan near that floods, so the long dry
  was added, with no source.
- **The game's own: years left to themselves.** From 6,000 years ago the
  squares of the band's round go a step each 25 years: open if it burnt there
  in the four years before it was left, closed if not. A closed round keeps
  four fewer people. The date is that of the south-east study, used for the
  whole land. Before it, the squares go back to the usual.
- **What it does in play.** Thirty-two bands from each start for 240 seasons,
  at 48,000 and at 6,000 years ago, by a player who keeps moving: those who
  never burnt lost no more bands than when the rules were off, and nor did
  those who burnt whenever they could. Forty generations from each start at
  5,900 years ago, 48 bands each, lost none: those who never burnt kept 3 to 4
  fewer people on average, and those who had burnt 1 to 3 fewer, but at
  Madjedbebe it made no difference, since the rain there is then too high for
  the game to allow burning.

## The two doors and the opening screen (added 11 December 2026)

Nothing here is a claim about the past. It is how the game is entered.

- **The reference view.** "Explore the country" shows the game's own
  model with nothing held back: the whole map, any year from 48,000 to
  250 years ago, any season, every named place and every dated turn of
  the chronicle, and the whole field book. Every fact it shows is one the
  game already tells, with the same source. Water, food and animals at a
  place are the game's model there, as on the About page.
- **What it changes.** It leads no band, keeps no record and saves
  nothing. On foot it draws a camp of 24 people as the game draws one
  after sixteen seasons at a place, so that the camp's notes can be read;
  that camp is an example and not a record of anyone. It shows each
  ancient picture on its rock in every year, and the note then gives the
  picture's own year and says the year chosen is before it. The band's
  game still hides a picture until its year.
- **The drone.** The opening screen plays the walk's wind, water and
  birds, and under them a low drone: plain tones at 55 hertz, the fifth
  above and their octaves, each a pair a fraction of a hertz apart so
  that it beats, each swelling at its own slow pace. It is made in code
  in `js/sound.js`. It is not a recording, it is not modelled on the
  didgeridoo or on any other instrument, and it is not a song. The game
  still plays no music of any people, and the didgeridoo it draws is
  still given no sound.
- **The notice.** The opening screen says that the game may name people
  who have died, and that it speaks of burials. No guide was read for
  it: the wording is the game's own, and a cultural adviser should check
  it. The game names, among others, people quoted on the Dreaming page
  from public pages, and it speaks of the Lake Mungo burials without
  showing them.

## The country at its true size (added 10 December 2026)

Nothing here is a claim about the past. It is how the game draws its own
map on foot.

- **Scale.** A cell of the map is 2.5 minutes of arc, so about 4.63
  kilometres from north to south, and that times the cosine of its
  latitude from east to west. On foot the game uses those lengths as they
  are. By the game's map the mainland is about 4,100 kilometres across at
  25 degrees south. Geometry, not a source.
- **The ground between.** The map holds one height, one kind and one way
  down for each cell. Everything finer on foot is drawn by rule in
  `js/far.js`: the waterline half way between a cell of land and a cell of
  water, wandering by a few hundred metres; a river from the middle of
  its cell to the middle of the next; rises and hollows sized by how much
  the map's heights differ over nine kilometres. It is the same every
  time, and it is no survey. A real shore, bank or hill is not where the
  game puts it.
- **The camp's place.** The band camps in a cell. On foot its fire is put
  seventy metres from that cell's waterline, or sixty from its river, so
  the made-up ground of the camp and the map's ground agree.
- **Stride.** 24 kilometres in the game's day of eight minutes, which is 50
  metres a second of play. The 24 kilometres is the game's own round
  figure for a day's walk. No source read gives a day's walk for the
  people of these years, and the game does not say they walked that far
  or at one pace.
- **Wading.** Any river or creek can be waded in the game. That is for
  play. A real river in flood could not be.
- **What the walk tells the band.** Cells crossed on foot are marked as
  seen for the season, and the cell reached can be chosen as the next
  camp if it is within the band's reach. The game's own.
- **Away from the camp.** No camp, people or made things are drawn, and
  the spears stay at the fire. The plants and animals are those the
  game's rules give the cell reached. At another named place reached
  on foot, what is recorded of it is set out on the ground, as in "This
  ground today".

## The night as a compass and a clock, and "This ground today" (added 10 December 2026)

- **Which way you face, the ring at the turning point, and the Cross as a
  clock.** Geometry only, from the same sums as "The night sky": the axis
  turned at a steady rate (Axial precession, Wikipedia; NASA 2020), the
  Sun's place among the stars in the middle of each season, and the place
  of the Southern Cross from SIMBAD. The south pole of the sky stands as
  many degrees above the horizon as the camp is south of the equator. The
  check `the sky as a clock` holds the sums to today's sky from Lake Mungo:
  the Cross rising in the east on summer evenings and culminating about 64
  degrees up in autumn. "Nightfall" is three hours before midnight. The
  ring is the game's mark; no star stands there.
- **What is not claimed.** That anyone in the game's years steered by the
  stars or told the season by them. The card says so, and gives the one
  sourced reading of later times already in the game: the Emu in the Milky
  Way and the season for emu eggs (Star Stories of the Dreaming, Macquarie
  University 2014).
- **This ground today.** The game's land of its last year, 250 years ago,
  which has today's sea level and the game's model of today's rain, shown
  as "today". No people, camp or made thing is drawn there. The note that
  stands where the fire was is worked out from the game's heights, its sea
  level and its model of water, and says so. That a lake "is dry ground
  today" is the game's model; for Lake Mungo it agrees with the sources
  under "Lake Mungo". The chips of stone, bone and hearths are the same
  invented leavings as in the band's year, and the note says the game does
  not claim any one camp lasts. Notes on what was found and dated at a
  named place are the same sourced notes as in the band's year, moved onto
  the ground.

## What is left out, and why

- **The burials.** Two people were buried at the lake about 40,000 years ago
  (Bowler and others 2003), some 8,000 years after the game begins. The game
  says so on its About page and does not show them.
- **Kangaroos and emus on the walk.** Drawn as generic animals of the
  mainland. Emus and marsupials are attested as food at Lake Mungo (above);
  no claim is made about species.
- **Other megafauna.** Zygomaturus and Genyornis are drawn. Zygomaturus has
  a dated find at these lakes some 15,000 years after the game begins, so
  the animal was here throughout. Genyornis is inside its dated record.
- **Dogs before 4,000 years ago.** There is no dingo at the camp until
  then. The oldest dingo bones in Australia, from the Madura Caves, are
  dated to between 3,348 and 3,081 years ago. **Secondary:** "Dingo",
  Wikipedia. <https://en.wikipedia.org/wiki/Dingo>
- **Glaciers.** None is drawn. See the section before this one.
- **How plants changed.** Trees and grass on foot follow the game's rain,
  which thins towards the coldest years. No pollen record was read for any
  place, so no claim is made about which plants grew where.
- **Dreaming stories.** The game tells none and invents none. See "The
  Dreaming" above for what it does say and where each line comes from.
- **What the nations at Lake Mungo tell.** The Paakantyi, Mutthi Mutthi and
  Ngiyampaa peoples share stories through the park's tours and the Mungo
  Stories app. Those were not read, and nothing from them is in the game.

## Plans

Built 13 December 2026, on Rick's word. The plans, the season each is to be
done by, and what a kept plan can gain (below) are **the game's own**. So is the idea that a band sends word to another
a season or more ahead. The plans rest on rules that have their own sections:
"Other bands, kin, shell and ochre", "Knowledge held by people, and kept in
song", "Flood years" and the landmarks.

- **Messengers named the place of a meeting, and the day if it mattered.**
  Howitt on the Wurunjerri (his spelling), in the 1800s: the messenger "was
  usually one of the younger men, and if possible one whose sister was
  married to some one in that place to which he was to go"; "no messenger
  known as such was ever injured"; the day was shown "by enumerating parts of
  the human body, commencing with the little finger of one hand". On the
  Wotjobaluk: "they are able to reckon up to thirty, with names for each
  place." Card "Word of a meeting" and the About page.
  A. W. Howitt 1904, The Native Tribes of South-East Australia, chapter 11,
  **read in part** (about the first three fifths).
  <https://en.wikisource.org/wiki/Native_Tribes_of_South-East_Australia/Chapter_11>
- **Differs, inside the same chapter.** Of the people about Geelong, Howitt
  gives William Buckley's account: the days were marked on the arm and rubbed
  off one by one. The card does not say the body count was used everywhere.
- **Message sticks are left out of the card.** Howitt calls them "merely a
  kind of tally" and gives cases both ways on whether the marks could be read
  alone. The newer work on them (Kelly 2020, Journal of Material Culture 25;
  the Australian Message Stick Database, PLOS ONE 2024) was found and **not
  read**.
- **Nothing read is from the years of the game.** All of this is one
  outsider's record of the south-east in the 1800s. The card says so.
- **The word "mission" is not used.** Aboriginal reserves, "along with
  missions and other institutions", were used from the 19th century to the
  1960s "to keep Aboriginal people separate from the white Australian
  population". **Secondary:** "Aboriginal reserve", Wikipedia, read 13
  December 2026. AIATSIS has a page on missions, stations and reserves that
  could not be read (a bot check).
  <https://en.wikipedia.org/wiki/Aboriginal_reserve>
- **What a plan can gain.** Two things, both the game's own. An agreed
  meeting makes or renews a tie in a season with little to eat. And in any
  season, where two bands keep near one camp, the band of the plan is met,
  or the tie with it made or renewed, though the other stands nearer: without
  a plan the band meets only the nearest.
- **Trial.** Sixteen bands from each start, 80 seasons, on the land of 48,000
  years ago. Two players always took a plan, at random from those offered, and
  went straight for it from water to water, whatever there was to eat. The
  first stepped only to water the band knew. The second was told where all
  the water is, which no player is: it shows whether the time given is enough.
  A third made no plans.

  | Start | Known water only: kept, out of time | All water: kept, out of time | Bands living: first, second, no plans |
  |---|---|---|---|
  | Lake Mungo | 442, 120 | 724, 3 | 16, 16, 16 |
  | Madjedbebe | 629, 55 | 828, 3 | 16, 16, 16 |
  | Devil's Lair | 738, 31 | 840, 4 | 16, 16, 16 |
  | Warratyi | 485, 44 | 739, 4 | 12, 14, 16 |

  From Lake Mungo the first player missed 82 of 106 landmarks, being shy of
  country it had not seen. At Warratyi going straight for a plan means walking
  past food, and the page for plans warns of it. No gift came up in the
  trial: that kind is tested only in `tools/check.mjs`.
- **Uluṟu is never offered as a plan.** In the game's land there is no water
  to camp by within its ring.

## Sound, light and weather on foot

All of this is the game's own. None of it is a claim about the past.

- **The weather** is a roll weighted by the same rough model of today's
  rain that the map uses: wet in the north's summer and the south's winter.
  It is not a reconstruction of the weather 48,000 years ago.
- **The moon's phase** is carried on from season to season by a fixed step.
  It is not worked out from any calendar.
- **The sounds** are made in code from noise and plain tones. There are no
  recordings. The bird and insect calls are generic and are not meant as
  any one species, living or extinct. Nobody knows what Genyornis or
  Diprotodon sounded like, and the game gives them no voice.
- **The birds** that cross the sky and go up from the ground are plain dark
  shapes and are no one kind of bird.
- **Animals walking to water at dusk** is a general habit of grazing animals
  in dry country. No source was read for any one of the extinct animals
  doing so.

## The two charities on the About page

Checked on 10 December 2026. The game has no tie to either.

- **Country Needs People Ltd, ABN 76 639 858 969: registered, medium.**
  ACNC Charity Register. <https://www.acnc.gov.au/charity/charities?search=Country%20Needs%20People>
- **It supports Indigenous rangers and Indigenous Protected Areas, and is
  "led by a majority Indigenous board".** Its own pages.
  <https://www.countryneedspeople.org.au/about>,
  <https://www.countryneedspeople.org.au/our_people>
  It is also an advocacy group, and its site carries campaigns.
- **Indigenous Literacy Foundation, ABN 45 146 631 843: registered, large,
  last reported 28 April 2026.** ACNC Charity Register.
  <https://www.acnc.gov.au/charity/charities/1fae377e-38af-e811-a963-000d3ad244fd/profile>
- **It supplies books to remote communities and supports them to publish
  their stories in languages of their choice.** Its own pages and its
  register entry. <https://www.ilf.org.au/who-we-are>
  It calls itself community-led. It does not call itself Indigenous-
  controlled, so the About page does not say that. Five of the eight
  directors on its board page are described there as Indigenous.
  <https://www.ilf.org.au/our-board>

## Software

- three.js 0.187.0, MIT licence, in `vendor/three/`. <https://threejs.org>
