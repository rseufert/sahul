# Sources

Every fact the game states about people, places and animals is listed here
with where it comes from. If a thing has no entry, it does not go in the
game. Entries marked **secondary** rest on an encyclopedia or a news piece
and should be replaced by the primary work when someone has read it.

## The land

- **Heights and depths.** Terrarium terrain tiles from the AWS Open Data
  registry (`elevation-tiles-prod`), made by Mapzen from ETOPO1, GEBCO, SRTM
  and other open data. `tools/heightmap.py` turns 36 tiles into
  `data/elevation.png`, one cell to five minutes of arc.
  <https://registry.opendata.aws/terrain-tiles/>
- **The sea level.** The game draws the sea 65 metres below today's. During
  the period this falls in (Marine Isotope Stage 3) sea level ranged between
  about 60 and 90 metres below present, higher early and lower late; a Red
  Sea record puts it near 75 metres below at 50,000 years ago. The figure of
  65 metres for 45,000 years ago is the game's reading between those, not a
  published value.
  Siddall and others 2008, *Reviews of Geophysics* 46; Grant and others
  2012, *Nature* 491; both as cited in Kuijjer and others (preprint,
  University of Southampton) and Williams and others 2018, *Quaternary
  Science Reviews* 182: 144.
- **Lake Carpentaria and the land bridges.** Not drawn by hand. They follow
  from the heights and the sea level: a hollow on the shelf that the lowered
  sea cannot reach is drawn as a lake, filled to its rim. That is the most
  the lake could have been, not a measurement of what it was.
- **Rain, rivers, pans and seasons.** The game's own rough model
  (`js/land.js`): today's broad pattern of a summer monsoon in the north,
  winter rain in the south, a wetter east coast and a dry centre, with water
  run downhill over the heights. It is not a reconstruction of the climate
  45,000 years ago.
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
- **Most occupation between 45,000 and 42,000 years ago.** University of
  Adelaide news release on the same paper, 2003.
  <https://www.adelaide.edu.au/news/news472.html> Not used in the game's
  text. The game begins at the start of that span.
- **When the game is set, and how early people were here.** The game begins
  45,000 years ago. It first began at 42,000; the date was moved back on
  10 December 2026 so that it sits inside the firm record for people at
  this lake (50,000 to 46,000 years, above) and inside the dated record of
  Genyornis. Older claims are reported on the About page and not built on:
  - Madjedbebe, on the country of the Mirarr people: "Human occupation of
    northern Australia by 65,000 years ago", Clarkson and others 2017,
    *Nature* 547: 306-310, doi:10.1038/nature22968, as described by its
    authors in *The Conversation*, 19 July 2017.
    <https://theconversation.com/buried-tools-and-pigments-tell-a-new-history-of-humans-in-australia-for-65-000-years-81021>
  - **Secondary:** that the 65,000 date has been questioned (O'Connell and
    others 2018 among them), that about 50,000 years has been widely
    accepted since the 1990s, and the uncertainty of about 6,000 years:
    "Madjedbebe", Wikipedia. <https://en.wikipedia.org/wiki/Madjedbebe>
  - **Secondary:** Thorne and others 1999 dating one of the Mungo burials to
    62,000 years, give or take 6,000, and the 2003 agreement on about
    40,000: "Lake Mungo remains", Wikipedia.
    <https://en.wikipedia.org/wiki/Lake_Mungo_remains>
- **About 15 metres deep and about 200 square kilometres; the dune (lunette)
  on the eastern side; fireplaces along the old shoreline; freshwater
  mussels, fish, emus and marsupials eaten; fish ear-bones (otoliths) in the
  hearths.** **Secondary:** "Lake Mungo", Wikipedia.
  <https://en.wikipedia.org/wiki/Lake_Mungo>
- **Lunettes on the eastern shores of the lakes; clean quartz sand laid down
  while the lakes were full and deep, wind-blown clay heaped on the lunettes
  as they dried.** **Secondary:** "Willandra Lakes Region", Wikipedia.
  <https://en.wikipedia.org/wiki/Willandra_Lakes_Region>
- **Zygomaturus trilobus: wombat-like, the size of a very large bull; a
  specimen from the Willandra Lakes that died about 33,000 years ago; people
  and megafauna together for at least 17,000 years.** **Secondary:**
  Westaway, "Aboriginal Australians co-existed with the megafauna for at
  least 17,000 years", *The Conversation*, 11 January 2017, reporting
  Westaway, Olley and Grün 2017 in *Quaternary Science Reviews*.
  <https://theconversation.com/aboriginal-australians-co-existed-with-the-megafauna-for-at-least-17-000-years-70589>
- **Whose country it is.** The NSW National Parks and Wildlife Service names
  "the Ngyiampaa, Mutthi Mutthi and Southern Paakantyi people", and on its
  joint management page "the Barkindji, Mutthi Mutthi and Ngyiampaa", and
  says it manages the park together with elders of the three groups. The
  game writes Paakantyi, Mutthi Mutthi and Ngiyampaa.
  <https://www.nationalparks.nsw.gov.au/visit-a-park/parks/mungo-national-park>
  <https://www.nationalparks.nsw.gov.au/conservation-programs/mungo-national-park-joint-management-program>

## Genyornis

- **The eggshell and its dates: scorched shell between about 54,000 and
  44,000 years ago, no shell younger than about 45,000, the scorching
  "likely" from people's fires, "presumably to cook the eggs".**
  **Secondary:** University of Colorado Boulder, "Ancient extinction of
  giant Australian bird points to humans", 28 January 2016, reporting
  Miller and others 2016, "Human predation contributed to the extinction of
  the Australian megafaunal bird Genyornis newtoni ~47 ka", *Nature
  Communications* 7:10496, doi:10.1038/ncomms10496. The paper itself sits
  behind a sign-in for automated reading and was not read.
  <https://www.colorado.edu/asmagazine/2016/01/28/ancient-extinction-giant-bird-points-humans>
- **The skull from Lake Callabonna, found in 2019: a tall upper jaw shaped
  like a goose's, a wide gape, a casque on the head, kin to waterfowl; about
  230 kilograms.** Flinders University, "'Giga-goose' shows its face",
  4 June 2024, reporting McInerney, Blokland and Worthy 2024 in *Historical
  Biology*, doi:10.1080/08912963.2024.2308212.
  <https://news.flinders.edu.au/blog/2024/06/04/giga-goose-shows-its-face/>
- **More than two metres tall; the eggshell is Genyornis and not a giant
  malleefowl (argued in 2016, settled by proteins in 2022); remains from
  South Australia and New South Wales.** **Secondary:** "Genyornis",
  Wikipedia. <https://en.wikipedia.org/wiki/Genyornis>
- **The game's choice.** The game is set 45,000 years ago, inside the dated
  range of the scorched eggshell and at the end of the unscorched record.
  Where it turns up (Lake Callabonna always, and about one
  place in three of the dry country) is the game's rule, not a finding. No
  find is claimed at Lake Mungo. Its colours are a guess.

## The Dreaming

- **What the Dreaming is; the word and its translation; Jukurrpa (Warlpiri)
  and Manguny (Martu Wangka); "everywhen" and W. E. H. Stanner's 1956 essay;
  that it is passed on by telling and carries law and knowledge of Country;
  that it is not a religion and Ancestral Beings are not gods.** Common
  Ground, "The Dreaming", written by the Common Ground team, published
  27 May 2019. Common Ground describes itself as a First Nations
  not-for-profit. <https://www.commonground.org.au/article/the-dreaming>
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
  the story.** **Secondary:** AuScope, "Uncovering a new layer of history in
  southwest Victoria", 4 May 2020, reporting Matchan, Phillips, Jourdan and
  Oostingh 2020, "Early human occupation of southeastern Australia: New
  insights from 40Ar/39Ar dating of young volcanoes", *Geology* 48(4):
  390-394, doi:10.1130/G47166.1. The journal page refused automated reading.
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
- **A caution.** Some of the coastal accounts reached print through
  outsiders who wrote them down, not through the nations themselves. The
  game repeats one or two sentences of each, as the studies give them, and
  no more. Port Phillip Bay, Rottnest Island and the Wellesley Islands are
  in the same studies and are left off the map, because the pages read did
  not name whose accounts they are.
- **That the four coastal places are sea today and dry land in the game** is
  worked out from the heights, and `tools/check.mjs` checks it.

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
  years ago".** **Secondary:** "Pama-Nyungan languages", Wikipedia, citing
  Bouckaert, Bowern and Atkinson 2018 in *Nature Ecology & Evolution*, which
  refused automated reading.
  <https://en.wikipedia.org/wiki/Pama%E2%80%93Nyungan_languages>
- **Not claimed.** The paper's abstract does not give "4,000 years", does
  not name Cape York as the source, and does not tie the spread to new stone
  tools or to the dingo. Those turn up in popular accounts, and the game
  does not repeat them.

## What is left out, and why

- **The burials.** Two people were buried at the lake about 40,000 years ago
  (Bowler and others 2003), some 5,000 years after the game begins. The game
  says so on its About page and does not show them.
- **Kangaroos and emus on the walk.** Drawn as generic animals of the
  mainland. Emus and marsupials are attested as food at Lake Mungo (above);
  no claim is made about species.
- **Other megafauna.** Zygomaturus and Genyornis are drawn. Zygomaturus has
  a dated find at these lakes some 12,000 years after the game begins, so
  the animal was here throughout. Genyornis is inside its dated record.
- **Dogs.** There is no dingo at the camp. The oldest dingo bones in
  Australia, from the Madura Caves, are dated to between 3,348 and 3,081
  years ago. **Secondary:** "Dingo", Wikipedia.
  <https://en.wikipedia.org/wiki/Dingo>
- **Dreaming stories.** The game tells none and invents none. See "The
  Dreaming" above for what it does say and where each line comes from.
- **What the nations at Lake Mungo tell.** The Paakantyi, Mutthi Mutthi and
  Ngiyampaa peoples share stories through the park's tours and the Mungo
  Stories app. Those were not read, and nothing from them is in the game.

## Software

- three.js 0.187.0, MIT licence, in `vendor/three/`. <https://threejs.org>
