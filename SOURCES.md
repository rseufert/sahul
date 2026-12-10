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
  65 metres for 42,000 years ago is the game's reading between those, not a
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
  42,000 years ago.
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
  text yet.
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

## What is left out, and why

- **The burials.** Two people were buried at the lake about 40,000 years ago
  (Bowler and others 2003). The game says so on its About page and does not
  show them.
- **Kangaroos and emus on the walk.** Drawn as generic animals of the
  mainland. Emus and marsupials are attested as food at Lake Mungo (above);
  no claim is made about species.
- **Other megafauna.** Only Zygomaturus is drawn, because it is the one with
  a dated find at these lakes inside the game's period. Genyornis, for one,
  is left out: its eggshell record ends some thousands of years before
  42,000 years ago, and that needs checking before it goes in.
- **The Dreaming.** The game tells no Dreaming stories. None has been added
  because none has yet been checked against what its owners have published.

## Software

- three.js 0.187.0, MIT licence, in `vendor/three/`. <https://threejs.org>
