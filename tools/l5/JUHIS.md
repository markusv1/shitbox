# Level 5: all of Estonia. The brief for every builder

Level 5 (`eesti.html`) is level 4 with the whole country around Tallinn: the same engine (`linn.js`, `level4.js`), the same plug-in kinds and the same metres (x = east - 542000, z = 6588000 - north). Every house is generated from open data. A builder makes what has to be handmade, in files of its own.

## Read first
- `tools/l4/LIIDES.md`: the interface (Koht, Sisu, Fassaad, Asi, the kits E and K, budgets, texts). All of it holds here.
- `AGENTS.md`: the rules of the repo.
- One finished place as an example: `l4/kohad/kaarli.js` (a church) or `l4/kohad/peetrimaja.js` (a small museum house).

## Files
- A handmade place: `l5/kohad/<id>.js`, one `Koht({...})`. The whole file inside `{ }`. Ids start with the town (`rapla_kirik`) so they never collide with Tallinn's.
- Only your own new files. Never edit `linn.js`, `level4.js`, `l4/`, somebody else's file or a list made by a script. Something missing in the engine: work around it in your file and say so in your report.
- **No git commands at all.** The lead commits.

## Where the houses are
    node tools/l5/leia.js "3660,46798,150"      houses, roads and water within 150 m of a place in the map data: ETAK id, kind, style, floors, height, outline
A handmade place that replaces a real house lists its id in `etak` and builds its walls on the real outline (collisions come from what you build). `y = 0` of the place is the ground at its x, z; the ground around can differ, see `G.W.ground` in LIIDES.md.

## Test on the screen
    node tools/l4/nimekiri.js l5                 after adding a file: remakes l5/nimekiri.json
    tools/l5/lukk.sh node tools/l4/pilt.js --leht=eesti OUT "koht:rapla_kirik" "koht:rapla_kirik:0,30,180d,0.2,8" "koht:rapla_kirik:saal" --view=734x343,390x664
Every browser run goes through `tools/l5/lukk.sh`. Look at your pictures; a place is done when it looks right from the street and inside, on both sizes, `game.vead` is empty and everything that can be reached can be left again. Pictures into your scratch folder, not into the repo.

## How a place should be
- Recognisable at once: shape, colours, towers, windows of the real one. Look it up (Wikipedia, the heritage register, ordinary web pages with photos) but put no foreign photo, logo or map tile into the repo, do not scrape, do not get round logins or blocks. Send nothing about this project in any request.
- Inside: invent what is not known. Something to do in every room: a drink, a seat, a joke, a person who says something, a thing that happens. Use the props of `l4/asjad` before making your own.
- Budgets: LIIDES.md (25 000 triangles outside or per floor, 25 draw calls outside, 50 inside, 2 canvas textures of 512x512).

## Content
- Texts are casual spoken Estonian: about 3 words, lower case, no full stop, "v" for a question mark, shouting in CAPITALS. Buttons start with a verb and a capital. Crude humour as in the other levels; the owner's own lines are final.
- Real people are never named. No surnames, no private homes, no private people's names anywhere. Private companies get twisted names, chains are plain words without logos.
- No slurs, nobody mocked for origin, race or religion. Nothing sexual shown; nudity is only a joke under a pixel mosaic. Cartoon violence only, children are never hit or given alcohol. Flashes slower than 3 Hz.
- Memorials, graves, places of deportation and disaster: quiet, no jokes. In churches the humour stays gentle and about your own crew.
- No military sites, prisons or guarded border installations beyond what the public map shows.

## Code
Style as in the repo: dense, no comments beyond the one line at the top that says what the place is. `List`/arrays as the others do. No build step, no npm, no new libraries.

## Report
When done, at most 10 lines: what stands, what was seen on a screen (and at which sizes), what was not tried, what did not work.
