# Level 5: all of Estonia. The brief for every builder

Level 5 (`eesti.html`) is level 4 with the whole country around Tallinn: the same engine (`linn.js`, `level4.js`), the same plug-in kinds and the same metres (x = east - 542000, z = 6588000 - north). Every house is generated from open data. A builder makes what has to be handmade, in files of its own.

## Read first
- `tools/l4/LIIDES.md`: the interface (Koht, Sisu, Fassaad, Asi, the kits E and K, budgets, texts). All of it holds here.
- `AGENTS.md`: the rules of the repo.
- One finished place as an example: `l4/kohad/kaarli.js` (a church) or `l4/kohad/peetrimaja.js` (a small museum house).

## Files
- A handmade place: `l5/kohad/<id>.js`, one `Koht({...})`. The whole file inside `{ }`. Ids start with the town (`rapla_kirik`) so they never collide with Tallinn's.
- Styles of houses: facades `l5/fassaad/<name>.js`, insides `l5/sees/<name>.js`, props `l5/asjad/<name>.js`, living parts `l5/osad/<name>.js`, all as in LIIDES.md. The styles level 4 does not have are listed in `l5/allikas.js` (`stiilid`); the converter already gives them to houses, and until somebody draws them they are plain boxes. Texture layers: at most 5 a file, their names begin with the file's name.
- In a `Sisu` write kinds and styles out as lists (`k: ['kuur', 'eramu']`): `World.KIND` comes out empty in `nimekiri.json` and the room never loads.
- Only your own new files. Never edit `linn.js`, `level4.js`, `l4/`, somebody else's file or a list made by a script. Something missing in the engine: work around it in your file and say so in your report.
- **No git commands at all.** The lead commits.

## Where the houses are
    node tools/l5/leia.js "3660,46798,150"      houses, roads and water within 150 m of a place in the map data: ETAK id, kind, style, floors, height, outline
A handmade place that replaces a real house lists its id in `etak` and builds its walls on the real outline (collisions come from what you build). With `jata: true` and `sees` the house stays and its doors are still painted on it, but they get no button: put your `K.uks` on the house's own door. `takso: [x, z, a]` is in map metres, not in the frame of the place. A `K.tegu` with `sc: 1` belongs to a running scene: outside a seated one it shows at any distance. `y = 0` of the place is the ground at its x, z; the ground around can differ, see `G.W.ground` in LIIDES.md.

A house of your style: `node tools/l5/leia.js "x,z,3000" | grep " rehi "`. The pilot area is Rapla (about x 3660, z 46800), Alu (2100, 44900), Hagudi (4570, 40300). The whole country is converted for trying out into `l5/koik/` (not in git): add `ANDMED=l5/koik/` before `leia.js` and `--andmed=l5/koik/` to `pilt.js`. Tartu 117210,113699; Narva 196047,-1572; Pärnu -12923,116232; Kuressaare -129863,130663; Võru 135797,172158; Setomaa 169002,175956; Mustvee 128358,61289.

## Walk it like a player
A place is tested by walking with the keys (`game.key.KeyW`, `game.cv.yaw`, `game.step`) from the street to the door, in, through every room and out again, not only with `game.sisse`, `game.koht` or buttons. A door drawn open is walked through; a closed one has its button.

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
- No military sites, prisons or guarded border installations beyond what the public map shows. No handmade outside or inside for anything that today belongs to the defence forces, the Defence League, the police or a prison, old manor or not: leave it generated.

## Code
Style as in the repo: dense, no comments beyond the one line at the top that says what the place is. `List`/arrays as the others do. No build step, no npm, no new libraries.

## Report
When done, at most 10 lines: what stands, what was seen on a screen (and at which sizes), what was not tried, what did not work.
