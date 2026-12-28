# Level 4: Tallinn. The interface everybody builds against

Frozen. Only the owner of the core (`linn.js`, `level4.js`) changes it, and says so in the commit message. Missing something? Use what is here, or keep it inside your own file; do not edit somebody else's.

## Files

| Path | What | Who |
| --- | --- | --- |
| `level4.html`, `level4.js` | page, player, Opel, camera, screen, saving | core |
| `linn.js` | `World` for level 4: tiles, ground, collisions, the kits E and K, the registries `Fassaad`, `Sisu`, `Asi`, `Koht`, `Osa` | core |
| `l4/andmed/` | the map: `linn.json`, `kauge.json`, `kaart.json`, `t/<i>_<j>.json` | data |
| `l4/fassaad/<name>.js` | outsides by style | one each |
| `l4/sees/<name>.js` | insides by kind | one each |
| `l4/asjad/<name>.js` | props: furniture, taps, weights... | one each |
| `l4/kohad/<id>.js` | handmade places | one each |
| `l4/osad/<name>.js` | living parts of the city: trams, traffic, people, sea... | one each |
| `l4/nimekiri.json` | list of the files above, made by `node tools/l4/nimekiri.js`, never by hand, committed only by the integrator | integrator |
| `tools/l4/` | data scripts, picture tool, checks. Not loaded by the game | data, tools |

`Asi`, `Osa` and `Fassaad` files load at the start, `Sisu` files when the player first comes near a door of that kind, `Koht` files when the player is within `kaugus` metres. A request for a missing file is an error: only `nimekiri.json` decides what is loaded.

## Space

- Metres. x = east - 542000, z = 6588000 - north (EPSG:3301). East is +x, north is -z, up is +y (metres above sea). Facing `a` looks at (sin a, cos a), so 0 is south, PI is north, PI/2 is east.
- Tile (i, j) covers x from i*256 to i*256+256 and z from j*256 to j*256+256. A building belongs to the tile of its centre. Tile meshes have tile-local vertices and a position, never city coordinates in the vertices.
- Known points: Raekoda x 295 z -1029, Kolm Lõvi x -339 z -1569, HC Gym x 2577 z 264, Prisma Sikupilli x 2505 z 123, Teletorn x 8312 z -4948.

## Budgets (iPhone, measured with `R.info` and `game.mootmed()`)

| What | At most |
| --- | --- |
| draw calls in one picture | 150 outside, 120 inside |
| triangles in one picture | 300 000 |
| one Koht outside / one floor inside | 25 000 triangles, 25 draw calls outside and 50 inside; Kolm Lõvi, HC Gym, Alxi juures, Prisma 60 000 and 50 |
| one Asi | 600 triangles, 3 materials, one call after baking |
| building one house of a tile | 1 ms on average on this computer |
| canvas texture of a Koht / Sisu | 2 of 512x512 (the four main places 6) |
| real lights | the core's sun and sky, and 3 point lights inside. The rest is `MeshBasicMaterial` or emissive |
| everything under `l4/andmed` | 25 MB |

## Map files (data -> core)

All numbers are integers. Lengths in decimetres, coordinates relative to the corner of the tile (they may go below 0 and over 2560), angles in degrees with the facing rule above.

`linn.json`: `{ v: 1, tanavad: [names], linnaosad: [names], asumid: [[name, linnaosa]], tiles: [[i, j, buildings]], kokku: { linnaosa: { allikas, tiles } } }`

`t/<i>_<j>.json`:

    { h: [289],          ground every 16 m: 17 rows (z), 17 in a row (x), decimetres. Sea bottom -20, lakes 15 under their surface
      b: [[id, k, s, f, H, year, street, nr, name, door, pts, asum], ...],
      r: [[c, w, lvl, street, pts], ...],
      a: [[t, pts, holes?], ...],
      t: [x, z, x, z, ...] single trees from the map,
      o: [[t, x, z, a, name], ...] }

- b: `id` ETAK id; `k` kind, `s` style (below); `f` floors above ground; `H` height to the ridge; `year` or 0; `street` index in `tanavad` or -1; `nr` house number as text or 0; `name` or 0; `door` [x, z, a, ...] in decimetres and degrees, main door first, a = looking out of the house; at least one always; `pts` [x, z, ...] outer ring without the repeated last point, the inside on the right hand when walking along it seen from above with north up; `asum` index.
- r `c`: 0 main road, 1 street, 2 yard road, 3 foot or cycle path, 4 steps, 5 tram, 6 railway. `w` width, `lvl` -1 tunnel or cut, 0 ground, 1.. bridge.
- a `t`: 0 sea, 1 lake or river, 2 forest, 3 park or grass, 4 sand, 5 paved square, 6 car park, 7 sports ground, 8 cemetery, 9 bare or industrial, 10 yard, 11 field, 12 reeds or bog, 13 runway.
- o `t`: 0 lamp, 1 bench, 2 bus or tram stop, 3 crossing, 4 traffic light, 5 statue, 6 chimney, 7 mast, 8 playground, 9 post box or kiosk, 10 gate, 11 wall (a = direction, name = length), 12 fuel pump, 13 fountain.

`kauge.json`: `[[x, z, half width, half depth, a, H, colour index], ...]` whole metres, city coordinates: everything over 25 m and blocks of houses melted together, at most 9000. `kaart.json`: coast, water, parks, main roads, districts for the map screen, whole metres.

Kinds `k`: 0 korter, 1 eramu, 2 ridaelamu, 3 pood, 4 toit, 5 kontor, 6 hotell, 7 kool, 8 lasteaed, 9 kirik, 10 tervis, 11 kultuur, 12 sport, 13 avalik, 14 jaam, 15 toostus, 16 ladu, 17 garaaz, 18 kuur, 19 tankla, 20 parkla, 21 tehno, 22 muu, 23 ehitus.

Styles `s`: 0 puit, 1 tallinnamaja, 2 vanalinn, 3 juugend, 4 funk, 5 stalin, 6 hrustsovka, 7 paneel9, 8 paneel16, 9 tellis, 10 eramu_vana, 11 eramu_nouk, 12 eramu_uus, 13 rida, 14 uuskorter, 15 klaas, 16 kontor_nouk, 17 kool_nouk, 18 avalik_vana, 19 kirik, 20 ostukeskus, 21 pood_vaike, 22 toostus, 23 ladu, 24 paekivi, 25 garaaz, 26 kuur, 27 tankla, 28 parkla, 29 tehno, 30 ehitus.

`World.KIND[k]` and `World.STIIL[s]` give these names; the registries take the names.

## Outsides: `l4/fassaad/<name>.js`

    Fassaad({ s: ['puit'], kihid: { puit_laud: { w: 3, h: 3, joon(g, W, H, rnd) {} } }, maja(b, E) {} });

- `kihid`: layers of one shared texture array, 256x256 canvas, repeat in both directions. w, h: how many metres one repeat covers. Names start with the name of the file. At most 5 layers a file (70 in the whole game). Draw them nearly white where the colour of the house should come through: vertex colour multiplies. Windows are part of the layer: one repeat is one window bay wide and one floor high. A layer may have `oo(g, W, H, rnd)`, the same picture as a lamp mask for the night: white is a lit window.
- `b`: `{ id, k, s, f, h, year, y, pts: [[x, z]], edges: [{ x0, z0, x1, z1, len, nx, nz, street, shared }], obb: { x, z, a, w, d }, doors: [{ x, z, a, y }], street, nr, name, asum, linnaosa, rnd }`. Metres, tile-local, `y` floor level of the ground floor, `h` height above y. `street`: this edge looks at a street, `shared`: it touches the next house, leave it bare. `rnd()` is the house's own, the same every time.
- `E` puts everything into the one mesh of the tile: `sein(edge, y0, y1, layer, { col, bays, floors, off })`, `seinad(b, y0, y1, layer, o)`, `katus(b, { t: 'lame' | 'viil' | 'kelp' | 'mansard' | 'pult' | 'telk', h, eave, layer, col, gable: layer })`, `kast(x, y, z, w, h, d, a, { layer, col })` centred on x and z, standing on y, `nelik(p0, p1, p2, p3, { layer, uv, col })`, `kolm(...)`, `toru(x, y, z, r0, r1, h, n, { col })`, `uks(door, { w, h, col, layer })`, `silt(edge or door, text, { y, w, h, bg, fg })` (at most 2 on a house). No layer: plain colour. The kit never makes collisions: walls get them from `pts`.
- No `new THREE.Mesh` in a Fassaad. Under 250 triangles for a normal house, 700 for a big one.

## Insides: `l4/sees/<name>.js`

    Sisu({ k: ['korter'], s: null, korrus(b, n, K) {} });

One floor is built when somebody goes there and thrown away after. `s`: only for these styles (more exact wins). The player comes in through a short fade; the outside stays where it is and is seen through the window holes, since the city's walls have no back side.

- Frame: the origin is on the floor in the middle of the door the player came in by, +z goes into the house, and +x is on your LEFT when you look in (x east, z south, y up; the same everywhere). Use `K.x0`, `K.x1`, `K.z1`: the biggest free rectangle inside the walls is x from x0 to x1, z from 0 to z1. At least 2.4 x 2.4 (small sheds are bigger inside, then `K.kinni` is true and there are no real windows). `K.h` room height, `K.n` floor, `K.nmax` last floor.
- The door out is made by the core. Keep the 1.4 m behind the door free on every floor 0, and 1 m around `K.trepp`.
- Floors: `K.trepp(x, z, a)` puts stairs with the actions "Mine üles" and "Mine alla"; `K.lift(x, z, a)` a lift for houses over 5 floors. The place must be the same on all floors.
- Every room has a way in at least 0.9 m wide, everything reachable from the door. `tools/l4/kinni.js` checks it.

## The kit K, for Sisu and Koht

Local metres in the frame of the place, `K.g` is the group.

- `K.box(x0, y0, z0, x1, y1, z1, mat, solid = true)`, `K.mesh(geo, mat, x, y, z)`, `K.cyl(r0, r1, h, n)`, `K.mat(colour, options)`, `K.M` common materials, `K.tex(w, h, draw)` canvas material, `K.takista(x0, y0, z0, x1, y1, z1)` only a collision, `K.ring(x, z, r)` a round one.
- `K.pind(x0, z0, x1, z1, y or (x, z) => y)` something to walk on: floors, ramps, stairs of your own.
- `K.sein(x0, z0, x1, z1, { h, t: .12, m, uks: [[at, w]], aken: [[at, w, y0, y1]] })` inner wall with openings, `at` in metres from the first end to the middle of the hole. `K.valis({ m, aken: 'reas' })` lines the outer walls of the place, with windows in rows.
- `K.asi(name, x, z, a, { y, col, ... })` a prop with its collision, returns `{ g, x, z, a, ...}`. `K.kobar(name, [[x, z, a], ...], o)` many of the same as one instanced mesh.
- `K.silt(text, w, h, { bg, fg, font })` returns a flat mesh, front +z. `K.valgus(x, y, z, colour, power, range)`.
- `K.tegu({ id, x, z, r: 1.4, on: () => true, label: 'Võta õlu', fn })` an action button; label may be a function. `K.iste(x, z, a, { h, low })` a seat ("Istu maha", "Tõuse püsti").
- `K.inimene({ x, z, a, look: {}, pose: 'seisab' | 'istub' | 'tantsib' | 'joob' | 'tootab' | 'magab', nimi, jutt: [lines] })` an invented person. At most 8 inside.
- `K.tick(fn(dt, t))`, `K.rnd()`, `K.pick(list)`, `K.b` the building, `K.o` a JSON-safe object of this place that is saved, `K.G` the game.
- Bake: the kit glues still meshes together by material after the build. Something that moves goes through `K.lahti(object)` first.

## Props: `l4/asjad/<name>.js`

    Asi({ diivan: { w: 2, d: .9, h: .85, teeb(o, A) {} } });

`teeb` puts meshes in the group `o`, standing on 0, centred, front to +z; `A` is `{ T, mat, M, mesh, cyl, tex, rnd }`. Same materials wherever possible. Names, one file each:

- `kodu`: voodi, nari, diivan, tugitool, laud, laud_ymar, tool, taburet, riiul, kapp, kummut, telekas, vaip, lamp, laelamp, kook (w given), pliit, kylmik, kraanikauss, pott, vann, dussikabiin, peegel, pesumasin, radiaator, lill, pilt, ahi, kamin, nagi, jalanoud, akvaarium, kassiliiv, prygikast, kohver, jalgratas, kelk.
- `baar`: baarilett (w), baaripukk, olletapp (n), pudeliriiul (w), klaasid, noolelaud, piljard, jukebox, mangumasin, lava, konks, kohvimasin, vitriin, kassa, pitsaahi, grill, laud_baar, pink, suitsulaud, tynn, neoon (text).
- `pood`: riiul_pood (w), kylmlett (w), kylmkapp (n), letid, korv, kary, kassalint, isekassa, puuviljalett, leivariiul, lihalett (w), riidestange, mannekeen, kast, kastivirn, aliriiul, hinnasilt, turvavarav.
- `joud`: pink_joud, kang, trapkang, hantliriiul, hantel, ketas (kg), kettariiul, puur (squat cage), loutsk (pull-up bar), roobas (parallel bars), jooksulint, soudeergo, velotrenazoor, trenazoor (n), kott, matt, kast_hype, peeglisein (w), kapid (n), kriit.
- `amet`: koolipink, tahvel, oppetoolid, raamaturiiul, kirjutuslaud, arvuti, kontoritool, printer, koosolekulaud, vastuvott, ootetoolid, haiglavoodi, arstilaud, altar, kirikupink, orel, kroonlyhter, sammas, kohtupink, seif, automaat, valgustahvel, noukogu, trepipiire (w), rongipink.
- `too`: tooriist, tooriistakapp, tookoda_pink, tostuk, kaubaalus, riiul_ladu (w), tynnid, masin (n), generaator, elektrikapp, katel, trepp_metall (h), auto_tostuk, rehvid, kompressor, lapid, saekaater, redel, puuriit, kasvukast.

The core ships a grey box of the right size for every name, so nobody waits for the props.

## Handmade places: `l4/kohad/<id>.js`

    Koht({ id: 'kolmlovi', nimi: 'Kolm Lõvi', x: -339, z: -1569, a: 0, r: 40, kaugus: 700, etak: [571262], jata: false,
      valis(K) {}, kauge(K) {}, sees: { saal: { valis: true, tee(K) {} } }, takso: [x, z, a], tapp: [] });

- `a`: the +z of the frame looks this way (the facing rule), y = 0 is the ground at x, z. `etak`: these houses vanish from the tiles and `valis` builds them, collisions too. `jata: true`: the house stays as it is, `valis` only adds signs and so on. `kauge`: a cheap shape seen past `kaugus` for things known from far away (towers); under 300 triangles.
- `K.uks(x, z, a, { to: 'saal', label, w, y })` in `valis` leads in, in `sees` leads to another room or `to: null` out. Rooms use the same frame as the outside, so windows line up. `valis: true`: the city stays visible from the room.
- A name for the map and the taxi comes from `nimi`; `takso` is where the taxi stops, on a road.

## Living parts: `l4/osad/<name>.js`

    Osa(G => ({ id: 'tramm', fresh: () => ({}), start() {}, cont() {}, tile(t) {}, tileOff(t) {}, tick(dt, t) {}, opts(o) {}, mark() {}, quiet() {} }));

Same shape as the tasks of level 3. `S[id]` is its saved state. `tile(t)`: a tile came, `t` is `{ i, j, x, z, g, b, r, a, trees, o }` decoded to metres, tile-local; put your meshes in `t.g`; what you return from it is thrown away with the tile. `tick` gets only parts that need it.

## The game G

As in level 3 where the names are the same: `T, W, V, M, mat, mesh, cyl, sph, scene, clamp, rnd, pick, wrap, ease, P, S, cv, ALL, who, crew, car, loc, say(o, text, sec), toast(text, 'bad' | 'huge'), add(points, text), puff, item, take, setHand, drink, op(id, label, fn), near(p, r), go(g, x, z, o), vaba, put, pose, sit, sitLow, up2, cheer, walk, fx, hiljem(sec, fn), kino`.

- Money: `G.eur`, `G.maksa(n)` true when there was enough, never below 0. `G.item[k] = { n, make(), joob, two }`.
- `P.sc = { x, y, z, face, pose(m, t), cam: [yaw, pitch, dist], out: [x, y, z, face] }` holds the player in a pose, in city coordinates; `G.koht(K, x, z, a)` turns a place of the kit into it.
- `G.sisse(b or id, room or floor)`, `G.valja()`, `G.kus` = `{ sees: null | { id, room, n } }`, `G.tele(x, z, a)`, `G.autosse()`.

## Connection points for stories (the core gives them, nobody uses them yet)

- `Lugu({ id, nimi, sammud: [{ id, todo: () => text, mark: () => [x, y, z, name], start(), tick(dt, t), opts(o), cont(), ok: () => bool, skip() }] })`: steps one after another, `S.lugu = { id, i, ... }` saved, each step has a jump on pause ("Hüppa edasi") when the address has `?proov`. Files in `l4/lood/`, loaded when the story starts.
- `G.joud = { register(name, { id, K, x, z, a, w }) }`: HC Gym registers its stations here (`louatomme`, `lamades`, `trap`, `planche`, `biitseps`), the contest takes them over.
- `G.pood = { register(shop, [{ item, x, z, hind }]) }`: shelves of Prisma that really can be bought from. `G.korv`: the trolley, `G.pagas`: what is in the car, both lists of item names, saved.
- `G.maailm(name)`: leaves the city for another world file `l4/maailmad/<name>.js` and comes back; the tiles, the parts and the places sleep meanwhile.
- `G.varu.kolmlovi`, `G.varu.alxkodu`: empty objects the places fill with what a story may need (places to sit, the door, the tap, `kass`...).
- `G.varu` is also where parts lend each other things, always checked with `?.`: `G.varu.teed` lane graph of the traffic (nearest lane, way from A to B), `G.varu.rahvas.kuju({ age, skin, clothes })` the cheap person model that `K.inimene`, traffic and police share, `G.varu.rahu = true` calms police, crowd and random happenings while a story needs it.
- `Samm`: an empty global object. A story step in a file of its own puts `Samm.<id> = G => ({ ...one entry of sammud })` there; `l4/lood/<story>.js` strings them together.

## Saving

`Salv.set({ lvl: 4, who, eur, S, p: [x, y, z, face], a: [car x, z, face], kus })`. Works everywhere, inside too. `S` is plain JSON.

## Testing

`level4.html#test` stops the clock. `window.game` has `S, P, G, W, R, cam, cv, key, opts(), op(id), step(sec), save(), cont(), setWho(id), start()` and:

- `await game.mine(x, z, a, { pitch, dist, kell })`: go there and wait until all tiles, places and layers are ready; `await game.sisse(id, { uks: 0, n: 0 })`, `await game.koht(id, room)`, `await game.valja()`, `game.autosse()`.
- `game.mootmed()`: `{ calls, tris, tex, geo, tiles, ms }`. `game.vead`: list of things that went wrong in the plugins.
- A plugin that throws is caught, noted in `game.vead` and replaced with a plain one. The check fails when the list is not empty.

`tools/l4/pilt.js` makes pictures and `tools/l4/kontroll4.js` checks one file quickly; both say how when run without arguments. Every browser run on the common machine goes through the lock script given in your task.

## Texts

Estonian, casual and spoken: about 3 words, lower case, no full stop, "v" for a question mark ("tahad õlut v"), shouting in CAPITALS. Buttons start with a verb and a capital ("Võta õlu"). Points say dryly what you did ("jõid tapi tühjaks"). Real people are never named; homes, staff and guests are invented. No real logos or photos: signs are drawn with our own letters.

# Additions by the core (l4-a2)

- `G.cheer` is a pose `(m, t)`; called as `G.cheer(G.P)`, `G.cheer(friend)` or `G.cheer()` it makes him cheer for two seconds.
- `label` of `op`, `K.tegu` and `K.uks` may be a function.
- `W.uksiLigi(x, z, r)`: the doors of ordinary houses near a place, `[[door, tile], ...]`. Never look into one tile only: a house stands up to 160 m over the edge of its tile.
- `W.labiUkse(f, x, y, z, t)`: the doorway of a room somebody has just walked through, or null (local metres, seconds).
- `W.vaba(x, z, y)`: with the height he was at it also finds a place down in a tunnel.
- `S.pagas`: keys of things (or their names) in the Opel; in the free city one takes them out at the back of the car. What a thing is called and whether one can drink it is kept in `S.vara`, so it is still in the hand after continuing.
- A room may say how big a hole it needs in the city: `auk: [x0, z0, x1, z1]` in its own metres, or `auk: false` for none (a room high up that looks down on the ground). Without it the hole is as big as the room.
- When the graphics chip loses the picture (`webglcontextlost`) the page saves, loads itself again and goes on; parts need not do anything.
- A texture nobody has seen for 25 s may be freed on the graphics chip and is sent again from its canvas. Never draw several textures one after another on the same canvas, unless `userData.jaab = 1` keeps them.
- `G.W.ground` may be used while a place is built: the core fetches the heights around it first (`r` + 25 m and the 3 x 3 tiles around its middle). What was asked for and missing (heights farther away, `W.mask`, `W.tile`) is noticed, and the place is built once more when it is there and nobody is near. Never keep a height that was read in `kauge` for use in `valis`.
- Sitting down (`K.iste`) only the `sc: 1` actions within reach of the seat are offered; scenes with their own `P.sc` show all.
- Buttons with `onclick` work for a second finger too (the core gives them the click), nothing to do in the parts.

What the core really does where the text above leaves room. Nothing above is taken back unless it says so here.

## Buildings and E
- Decoded `b.k` and `b.s` are the names ('pood', 'puit'), not the numbers. `b.t` is the tile, `b.all` how deep the ground lies under the floor (negative).
- All heights in E count from the floor of the ground floor (`b.y` in the city). A wall that starts at 0 is drawn down into the ground by the kit (plinth colour `sokkel`).
- `E.sein(edge, y0, y1, layer, { col, bays, floors, off, from, to, v0, sokkel })`: `off` metres out from the wall, `from`/`to` metres along the edge for a part of it. `E.seinad(b, y0, y1, layer, o)`: o may be a function edge => options, or null to skip that edge; shared walls are done plain, or not at all when the neighbour is higher (`paljas`: their colour).
- `E.nelik`: uv is kept exactly as given, one unit is one window cell. Without uv it is laid out in metres. `E.katus` uses the `h`, `pts` and `obb` of the `b` it is given, so a copy with another h works; more options: `y` (height of the eaves), `gcol`, `r`, `pts`, `obb`. `E.kast(..., { all: 1 })` also has a bottom. `E.uks(door, { w, h, col, layer, raam, off, aste })` stands out at most 9 cm; a door the file forgets is drawn plain. `E.kork(x, z)`: ground there above the floor. `E.hulk(pts, metres)`: outline made wider.
- While `maja()` runs `b.y` is 0 (and `e.shared.y` counts from this floor too), so it does not matter whether a file adds it. The height above the sea is `b.meri`. `nihe` in E.sein: where the pattern starts, in repeats; `off` is always metres.
- From far away every wall is one panel, the biggest part of it stretched over the whole edge.
- Check a facade without a browser: `node tools/l4/ohus.js --style=puit` (hanging walls, parts away from the house, height, triangles, time).
- Night: a cell (whole number of uv) is lit when a hash of floor(uv) says so, about a third in the evening, where the mask `oo` is white. A layer with `tuled: 'mask'` (and all called uus_...) is lit exactly as its mask is.
- Far away the same `maja()` runs with `E.kaugel` true: only sein, seinad, katus and big boxes and pipes are drawn then. Full houses stand within about 115 m (85 on a phone).
- Back faces are never drawn.

## Data
- `r` with `lvl` > 0 may have a 6th field: heights in dm at every point. Without it the deck runs straight from the ground at one end to the ground at the other.

## Tiles for the parts
- `tile(t)`: also `t.ring(x, z, r, h)`, `t.sein(x0, z0, x1, z1, h)`, `t.tekk(x0, z0, x1, z1, w, y0, y1)` (a deck to walk and drive on): collisions that go away with the tile. `t.kork(x, z)` ground height, tile-local. `t.mask` what lies there, 1 m squares: 0 nothing, 1 + area type, 20 + road class; `W.mask(X, Z)` in the city. `r.ys` heights of a bridge.
- A part with the id `teed`, `sillad`, `meri` or `loodus` replaces the core's own roads, bridges, water, trees. `taevas` may change `W.ILM = { pilv, udu }`.
- `W.liikuv.add({ p, face, w, l, pauk(speed) })` (half sizes): something moving that stops the Opel and pushes people. Take it out with `delete`.
- `W.vmat({ color, vertexColors, map }, { auk: 1 })`: cheap material with the light of the city, day and night, headlights. Use it for everything in `t.g`; `auk: 1` for things lying on the ground. Shared: never dispose it. `W.joonG(P, C, material, group)`, `W.riba(t, pts, width, colour, P, C, lift, off)`: strips on the ground.
- Geometry in `t.g` is disposed with the tile. A geometry used many times: `geometry.userData.yhine = 1`. Materials of your own: `material.userData.oma = 1` when they should go too.
- `W.saast` 0..4: the load governor. When a picture goes over 150 calls or 300 000 triangles the core hides what the parts put into far tiles (from 260 m, 150, 60, then all but the tile you are in), then shortens sight and the circle of full houses. Parts with things of their own in the scene (crowd, traffic) should draw about a quarter less per step. `mesh.userData.kaugelt = 1`: never hidden this way (towers, bridges).
- `tick` sleeps inside houses unless the part has `seesKa: 1`. More hooks: `sisse(where)`, `valja()`, `tuut()` (horn), `karje()` (swearing), `klahv(code)`.
- An option `op(...)` with `klahv: 'E'` is pressed with E (LENDA, Maandu) and shows E on its button. In a car F only gets out; every other button there has a number or its `klahv`, so F never does two things.
- `G.teeAar(x, z, 1)`: nearest road, `{ x, z, a, d, w, street }`, by the kerb.

## K
- **The angle of `K.uks(x, z, a)`: `a` looks from the door towards the person who uses it, on the side where this door is built.** He stands at x + sin a, z + cos a, before he goes through and after he comes back through it. So for one doorway the two calls differ by PI:
  - in `valis` the user is outside: `a` looks away from the house. A door in the front wall (the wall at z = 7 of a house from z -7 to 7, street at +z): `K.uks(0, 7, 0, { to: 'saal' })`.
  - in `sees` the user is in the room: `a` looks into the room. The same doorway: `K.uks(0, 7, Math.PI, { to: null })`, so he comes in standing at z = 6.
  - a door between two rooms at x = 4, with room `saal` on the smaller x: in saal `K.uks(4, 0, -Math.PI / 2, { to: 'baar' })`, in baar `K.uks(4, 0, Math.PI / 2, { to: 'saal' })`.
  - The core tests the spot: when it is in a wall or has no floor it takes the other side, then the nearest place where one can walk, and notes the place, room and door in `game.vead`. The check fails then: turn the angle.
  - Every room needs `K.pind` under everything one can walk on. Who is more than 1.5 m under the lowest floor, or a second without one, is put back.
- `K.trepp(x, z, a)`: x, z is the foot, the stairs rise towards a, 1.2 x 2.4 m; one stands before the foot. `K.lift(x, z, a)`: the doors look towards a.
- `K.valis({ m, aken, porand, lagi, h, samm, aw, ay, ah })` draws walls, floor and ceiling; without a call the core does it plain.
- Props: the core calls `teeb(o, A, opts)`, opts is what was given to K.asi / K.kobar, also in `A.o`; `A.w, A.d, A.h`. In the definition: `kova: false` no collision, `iste: [[x, z, a, h]]` places to sit. `w, d, h` in opts win over the declared size; `{ w, d, h, kastid: [[x0, z0, x1, z1, h]] }` returned by teeb wins over both.
- Boxes up to 0.5 m high are stepped onto, higher ones block. `K.pind(...)` may give -1e9 for no floor here. `K.sild(x0, z0, x1, z1)`: a deck over water, the map's water does not count there. `K.ring(x, z, r, y0, y1)`. `y` in tegu, uks, asi, inimene is height in the frame; reach needs it within 2 m.
- `K.tegu({ sc: 1 })`: offered only while the player is held by `P.sc`, wherever he is. If nothing is offered for 8 s a plain way out appears.
- `K.iste(x, z, a, { h, y })`: `h` is the seat above its floor, `y` that floor in the frame. Older files give `h` with the floor in it and `y` too; the kit sees that.
- `K.valgus(x, y, z, colour, power, range)`: power about 3 to 12. `K.kastR(x, z, a, half w, half d, y0, y1, material, solid)` a turned box. `K.sph`, `K.linna(x, z)`.
- Plain `K.mat` colours are all melted into one mesh; `K.lahti` keeps a thing apart. Never change the colour of a shared material.
- Rooms of a Koht may have `valgus: { taevas, maa, jou }` for their light.

## G, more
- `G.vali(title, [{ label, fn }])` a list to choose from. `G.inp = { x, y }`. `P.sc.vaade(cam, dt, t)` own camera. `P.sc.iste` a seat one can leave. `G.car.oma = true` the core leaves the Opel alone; `G.carAt()`, `G.ride(q, x, y, z, k, turn)`, `G.SEAT`. `G.kell` hour 0..24. `G.alasti(true)`. `G.varu.vait` stops the small talk. `G.viga(name, error)`.
- `G.varu.kellSeis = true` stops the clock.

- Wrap every file in `{ }`: names at the top level belong to everybody, two files with the same one kill each other. `nimekiri.js` tells.

## Testing, more
- `game.hits(x, y, z, r, h)`, `game.support(x, z, y)` in city metres, in the room when in one; `game.sees` the live K of the room (`x0, x1, z1, h, n, nmax, b, tegud, istmed, uksed, trepid, raam`; `game.G.koht(K, x, z, a)` turns a place into the city) or null; `game.tiles`; `game.registrid`; `game.W`.
- `l4/nimekiri.json` must exist: `node tools/l4/nimekiri.js` first, do not commit it.

# Maailm: the shape of l4/maailmad/<name>.js (addition to LIIDES.md, valid for A2, B0, B3, B4)

    Maailm({ id: 'mets', nimi: 'Mets', algus: [x, z, a], piir: { x0, z0, x1, z1 }, maa: (x, z) => y,
             taevas: 0x2a3350, udu: [colour, near, far], valgus: { taevas: [skyCol, groundCol, power], paike: [col, power, x, y, z] },
             tee(K) {}, tick(dt, t, p, camPos) {}, kinni() {} });

- Own local metres, x east, z south, y up. K is the same kit as for Koht (K.g, box, mesh, cyl, takista, ring, pind, tegu, tick, rnd, lahti ...), so collisions made with it count for player and camera. maa = the ground under everything; piir = where the player is stopped softly.
- G.maailm('mets', { p: [x, z, a] }) -> Promise when ready; G.maailm(null) goes back to the city. After loading a save a step calls G.maailm(name, { p }) again in its cont().
- While a world is open: city tiles, parts, places, city sun/sky/fog and clock sleep; P, camera, says, toast, op, P.sc, puff work in world coordinates; G.kus.maailm = 'mets'.
- The world object is reachable as G.ilm (what the file gave plus whatever tee() put on it).
- A2 owns the loader and may correct this for a technical reason: then change this file and tell main.

## Additions from B0 (version 2, final unless A2 corrects it)
Names stay as above: `maa` (not ground), `piir: { x0, z0, x1, z1 }`, `udu: [colour, near, far]`. New and optional:
- `kell: 20.5` hour of day. Without `taevas`/`valgus` the core makes sky and light from `kell`.
- `auto: [x, z, a]` where the Opel stands, or null = no car there.
- `tee(K)` may return `{ tick(dt, t), opts(o), leave() }`; the core calls them. tick/kinni on the object itself also work. What tee returns is merged into G.ilm.
- `G.maailm(null)` puts the player back where he left the city, the Opel beside him.
- Saving inside: `kus: { ilm: 'mets' }` plus p. G.kus.maailm and the saved kus.ilm carry the same id.

# Lood: how a story runs (A2, B0-B4)
- `G.lugu(id)` loads l4/lood/<id>.js and starts it: `S.lugu = { id, i: 0 }`. Each frame the core calls `ok()` of the current step and goes to the next when it is true; after loading a save it calls that step's `cont()`.
- Lugu may have `algus: G => ({ opts(o), tick(dt, t) })`, run while no story is on. l4/lood/poissmees.js is loaded at the start with the Osa files; step files (joud, prisma, side, mets) only when it starts.
- `G.varu.pidu` from B0's frame: `.s` common saved object; `.o(id)` the saved object of one step, keep ALL step state there (JSON-safe); `.poisid()` the four friends + Greg; `.alasti(true|false)` naked model with the existing blur and back; `.rahu(true)`.
- Handed on: joud -> `.s.punktid = { habe: n, kerb: n, ... }`, `.s.voit = id`; prisma -> `G.pagas` + `.s.arve` euros; side -> `.s.arvas` right guesses; mets -> `.s.metsas` seconds, `.s.kaod` lost things, `.s.riie` 'kott' | 'hernehirmutis' | 0.
- Every step must cope with missing values from earlier steps (test jumps skip them).
- Test core without level4.html: $L/proov/b0/ (B0 makes it).

# Driving and cameras inside a story (asked for by B3; A2 builds, B0's test core mirrors)
1. `G.inp = { x, y }`: the current stick or keys, -1..1, x right, y forward, also filled while P.sc is set. The joystick stays visible while P.sc is set.
2. `G.car.oma = true` (needed): the core leaves G.car and its riders alone: no physics, seating or collisions. The step moves car.p, car.face, car.hop and calls `G.carAt()`. Set to false, everything is as before. The core also resets it to false when a story ends, is skipped or a save is loaded, so the Opel can never stay dead.
3. `P.sc.vaade(cam, dt, t)`: when given, called instead of the normal camera.
4. (needed) `g.own(dt, t, g)` on a friend, and `G.ride(q, x, y, z, k, turn)`, `G.carAt()`, `G.SEAT`, as in origin/l3 level3.js.
5. `G.touch`: true on a phone.

# The frame of the bachelor party (B0, origin/l4-b0) and its test core ($L/proov/b0/, see LOEMIND.txt)
- A2: a lood file calls `Lugu(G => ({ id, nimi, sammud: [...], algus: G => ({ opts, tick }) }))`: a function like Osa. `G.viga(name, error)` notes an error in game.vead. `S.pidu = 1` when the party is over.
- Steps: files that fill Samm.<id>, plugged in by command line in the test core. `await game.hupe(i)`: 0 algus, 1 joud, 2 prisma, 3 side, 4 mets, 5 lopp. A step that throws is noted in game.vead and replaced by a plain button; that is a safety net, a finished step has no errors there.
- Talk line by line: `G.varu.pidu.jutt([[who, text], ...])`, who = 'P', a number (one of the friends) or an id (the line is left out when he is the groom).
- While P.sc is set only options with `sc: 1` are shown.

# Buttons while a pose holds the player (P.sc)
- `K.tegu({ ..., sc: 1 })` is offered while P.sc is set, and only then those with `sc: 1` (the same rule as for story options). Without P.sc they are not shown. Works in Koht, Sisu and Maailm.
- Every pose needs a way out: at least one `sc: 1` button must be on at any time, or the pose ends by itself.

## Missions, cars, followers (second round, C1)
- **Mission** = two files. `l4/ules/<id>.js` (tiny, put together with the others in `l4/ules.js` by nimekiri.js, one statement `Ules({...})`): `Ules({ id, nimi, lugu, koht: [x, y, z], r: 3, toas, ruumis, nupp, todo, tasu, korda, kui, who, autos, tehtud })`.
  - `lugu`: the file in l4/lood without `.js`, default the id. Steps in further files must be called `lood/<lugu>_something.js`, they are loaded with it.
  - `koht`: city metres, y the height of the floor there (0 = the ground). `toas: 'place:room'` or `'houseId:floor'`: the button is offered inside that room, anywhere or within `r` of `ruumis: [x, z]` (metres of the room); `koht` is then the outer door, for the map.
  - The mission chosen on the map or in the telephone is offered first, and in its own place already from the door on (`ruumis` and `r` count only for the others).
  - `kysi: 'pikk õhtu'`: the button asks first with this text (long missions).
  - `nupp: null`: no button of the core, it stands in the list and on the map only. `kui: G => bool`, `tehtud: G => bool` (done by other means), `autos: true`: the button is not taken away from somebody who starts it from code while in a car.
  - Start by code: `G.ules.alusta(id)`. Also `G.ules.saab(id)`, `G.ules.koik()`, `G.ules.leht()`, `G.ules.jata()`.
- `l4/lood/<lugu>.js`: a normal `Lugu(G => ({ id, nimi, sammud, lopp }))`. A new start makes the story anew (the function runs again), so closures are clean; everything that must survive closing the page belongs into `S.lugu.o` (starts as `{}`). `S.lugu.ules` is the mission. After the last step the core adds `S.tehtud[id]`, pays `tasu` and says so; say your own joke in the last step.
- **"Jäta pooleli"** on pause: calls `jata()` of the step and of the story if they have one, then the core goes back to the city, puts the clothes on, frees friends and cars, forgets `G.hiljem`, calls `lopp()`. `lopp()` runs after every end: take away your props there. Nothing is counted as done.
- **Cars**: `G.car` is always the one last used (read it fresh, never keep it), `G.autod` all: `{ id: 'opel' | 'volvo', nimi, p, face, g, s, oma, w, l }`. `G.kutsu(id, x, z, face?)` puts one on the nearest street, or exactly there when `face` is given. `G.autosse(false, car)` sits into a certain one. The Volvo stands in front of Graniidi 33. The bachelor party takes the Opel by itself.
- **A model**: `Auto('volvo', () => ({ g, wheels: [4 meshes], sw, ...the fields of Models.opel() }))` in l4/asjad/volvo.js, may carry `w`, `l` (half sizes). It replaces the stand-in when the file has come.
- **Followers**: `G.kaasa.lisa({ id, g, p?, r: .22, h: .5, tuba: true, iste: [x, y, z], vahe: 1.5, kiirus: 7.8, tick(dt, t, o) })`. The core walks it after the player, through doors (`tuba: false`: it waits outside), into the car (`iste` in the metres of the car). In `tick` you only animate: `o.sp` is its speed, `o.autos` whether it rides, `o.face`. `o.siht = { x, z }` sends it somewhere, `null` calls it back; `o.ise = true`: you move `o.g` yourself. `G.kaasa.eemalda(id)`, `G.kaasa.get(id)`. Nothing is saved: call `lisa` again in `start()` and `cont()` of your Osa.

## Flying (l4/osad/propeller.js)
- `P.lend` is set while the player flies on the propeller: he is in the air above whatever `W.support` says, only buttons with `lend: 1` are shown, saving puts him on the ground at `P.lend.out`. `G.varu.propeller = { anna(), algus(), maandu(), lendab }`. The pose, the words of the gang and the buttons are in `propeller.js` in the root, shared by all levels; it also holds the whole flight for the small maps (`Propeller.lend(E)`, levels 2 and 3).
- `G.varu.eiLenda = true` keeps him on the ground (also ends a flight); set it back to false in `lopp()`. Scenes with `P.sc`, rooms, cars and `G.varu.vaikus` do that by themselves.
## The way there, running (C2)
- `l4/osad/juht.js` shows an arrow (`#suund`), metres and small arrows on the street to `mark()` of the running step, else to the place chosen on the map, else quietly to the nearest mission. A step only has to give a good `mark()`: `[x, y, z, name]` in city metres; without one there is no arrow. `G.looMark()` is that mark now, `G.lugu1` the running story or null. `G.varu.juht.vali(id)` points at a mission.
- A talk that ends in a room, and he walks out of it in the middle (his own door, taxi, teleport, police): take `const a = G.ankur()` when it begins, do nothing while `G.kinni(a)` is true (the arrow says JUTT JÄI POOLELI and leads back), run its end with `if (!G.proovi(a, fn)) ...try again later`. `jutt`/`siis` of lovi_mang, m3, burks, volvo, kontorid, kakikodu, riik and poissmees do it themselves, `G.hiljem` tries again when its function broke because he was away.
- On foot the way to the goal is searched on what one can really walk on (`otsiJalg` in juht.js: gates, yards, stairs, doors 0.9 m wide), the last 125 m outside and everything inside; so `mark()` may name the goal itself, no waypoints needed. `G.varu.juht.leitav(x, z)` tells whether one can get there on foot from where he stands: `{ ok, d, l }`, good for tests.
- `G.varu.teed.tee(x0, z0, x1, z1, heading?, onFoot?)`.
- Running: 2 s in about the same direction, or Shift. `P.jooks` true while he runs, 9.2 m/s in the city, 5.4 in rooms, walking 4.6 and 3.4, all times `P.kiirus`. `P.komist > 0`: he has tripped.
- The taxi: a tap or a key ends the ride as soon as the other end is there.

## Other people's cars and scooters (C2)
- `G.laena(o, id?)` makes a car from plain data (see the comment at `laena` in level4.js), saved by itself, `G.araLaen(car)` takes it away. `car.liik` is 'laen' (a taken car, `l4/osad/varas.js`) or 'touks' (`l4/osad/touks.js`); the Opel and the Volvo have none. `G.car` may be any of them: a story that needs the Opel calls `G.kutsu('opel', x, z)` and `G.autosse(false, G.autod[0])`.
- A story that needs a real car says `auto: 1` beside its `id`: it begins with the Opel or the Volvo as `G.car`, and while it runs nobody can get on a scooter. The bachelor party begins in the Opel, later any car or scooter will do (`G.asemele(id)` puts an own car in the place of the one he came with).
- The order of the buttons (`jark5`, `viis`, `uuenda`, `drawOpts` in level4.js). Never more than five with "Veel"; on an upright phone, and on any phone in the free city, three and "Veel" (more only when the running story itself has four). "Veel" comes only when two or more things wait.
  1. Order of a new list: the door the running story's arrow leads through, the running story's own `opts()`, start buttons (`ules_`, a story's `algus`), what one rides or goes through (`ESI`), the rest, drinks and `taga: 1`, jokes and `taga: 2`. Within a step the order they were given in. `jrk: number` on a button sets its place by hand (-1 with the story's own, 0 first in the city). `pea: 1` (with `jrk: -2`): the story's main button, it has F and is the white one wherever it stands.
  2. "Mine välja", "Olen kinni" and putting down what is carried are always among those shown, after the story's own.
  3. Waiting under "Veel": what does not fit; jokes and "Haara ..." as soon as there are two real things; while the story has a button here also the seats and doings of the room (`K.tegu`, `K.iste`).
  4. While the player stands about still (within 1 m, same room, same seat) every button keeps its place, one that goes leaves a hole, a new one comes after the others and takes nobody's place unless it matters more. Some steps further those that were there keep their order (nearer or not); a door, a car or a story goes before what matters less by point 1, anything else new comes after them, and an empty place waits 8 s for its own button. What is in the hand to drink or eat is always in the row. "Veel" is always at the right edge on a phone.
  A button with `eiF: 1` never gets the key F, only its number (the ticket inspector's answers).
  5. A button that has just come, moved or changed its words (numbers don't count) takes no tap or key for .3 s. A button with another id than what stood there waits .55 s, one that ends or leaves something 1.5 s (known by its words, `LOPP` in level4.js, or `lopp: 1` on the button, `lopp: 0` against it; it has no F, only its number, and stands apart from the row, on the screen and in the numbers, where nothing else stood within 10 s; seats and doors do not count), and nobody who keeps pressing the same key or spot from before presses it. `G.jahe(on, button)` shows a repeated button pale and dead while it cools down, so it keeps its place: better than leaving it out. Don't make anything that must be pressed at once after its button appears.
  Tests: `game.op(id)` also finds what waits under "Veel", `game.act(i)` counts the shown buttons without holes and without the .3 s, `game.opts()` is what is shown.
- `K.kaamera = 1.75` in a handmade room: how near the camera may come before walls are cut away (2.3 to 2.5 without it).
- `G.varu.juht.maa({ x, z })` metres along the streets, `.maaT()` the same as text: the one measure for arrow, label, taxi and lists. Don't show a straight distance to the player.
- `takso: false` on a story or on a step: no taxi while it runs. Otherwise the taxi stands under the arrow from 300 m on.
- The clock: when a step sets `G.kell` more than 20 minutes ahead the player is told by the core; a few hours back is ignored, the time stays (not with `varu.kellSeis`). If he really slept or was out cold, set `G.varu.magas = 1` with it, else it says "aeg lendas".
- New rooms or doors in a handmade place: run `node tools/l4/uksed.js`, it writes l4/andmed/uksed.json, from which the arrow knows the way through rooms nobody has been in.
- `G.votta.push(() => [{ d, id, label, fn }])`: things to take on the street, sorted in with the doors by d (metres). `G.autoLiik[liik] = { vette(car, riding), kukkus(car, speed) }`.
- `G.varu.politsei.teade('vargus', x, z, true)`: only if they see it. `.helista(kind, seconds)`: somebody phones.
- Top speeds: `car.kiirus` * 1.16 m/s, pull `car.kiirendus` * 1.4 (Opel 31 and 8.5).
- Ules, for the arrow inside: `ruumis: [x, z, y]` and `trepp: [foot x, z, top x, z]` when the room has two floors. The arrow stays until the start button is offered; indoors it points to the door, lift or stairs that lead there (`G.varu.juht.toas`). A step's `mark()` always wins over the place chosen on the map. When a step belongs in another room of the same house, `mark()` gives the outer door of that house, as before.

## Climbing and standing on things (C3, l4/osad/ronimine.js)
- The core asks `W.roni` (support, seinast, hits, move in linn.js; outOf, the friends' trail and the list of buttons in level4.js). It sleeps while the player is on the ground. `W.majaPind(b)` gives the triangles of a house; places keep theirs in `f.pinnad` (made before the first drawing, meshes forget them).
- `S.tipud`: ids of the tops reached, twenty in all (`TIPUD` in the file). `S.ronimine.tipp`: he sits on a point, restored after continuing. `P.sc.roni`: he climbs, slides, crouches or lies.
- `W.roni.korgel()`: on a roof or on the way there. `G.varu.roni.alusta()` / `.alla()` by code.
- No climbing at memorials and graves: the list `EI_SIIA` in the file and wherever `G.varu.seltskond.vaikne` holds.
- Check without a browser: `node tools/l4/ronimine.js --n=200`, `--tipud`, `--koht=id,id`.

## The size of people (Z1)
- The world is in real metres and so are the people now: `Models.man` in this level puts a joint of .86 between `m.g` and `m.body` (`m.suurus`), `rahvas.kuju` draws at .9. Torja is 1.84 high and .77 wide, Kak 1.77, Boge and Greg 1.64, Alx 1.61, Kerb 1.84 with the hat, the people of the city 1.5 to 1.8. `m.g` keeps scale 1 and takes city metres; **everything inside (`m.body.position`, things in `m.hand`, `m.torso`, `m.head`) is in the old measures** (hips .86, shoulder 1.38, eyes 1.75) and shrinks with him, so old poses stay right.
- Real height of a point: `y * (m.suurus || 1) * m.body.scale.y`. When a pose must put hands or hips at an exact place of the world, divide by `m.suurus` first (see `haara` in hcgym.js, `raam` in joud.js).
- **Sitting**: `G.sit` puts the hips .10 above `P.sc.y`, so `y` = floor + top of the seat, 5 cm less when it is soft. Feet reach the floor from seats of .40 to .48 (Torja .46 to .52); lower seats `G.sitLow` (legs forward, .12 to .38), higher ones (bar stool .7 to .8) let the feet hang on the ring. The middle of the seat is where the hips are, knees .36 in front, the back needs .12 behind. Eyes about .70 above the seat, `eye: .75`.
- **Lying**: `m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85)` with `P.sc.y` = top of the mattress: he lies on his back, head towards minus `face`, from .73 in front of the point (feet) to .92 behind it (head), Torja 1.03. A bed of 1.9 m is long enough for everybody: the point is the middle of the bed, .1 towards the feet. Width .5 (Torja .8), two in a bed .45 to each side.
- **Standing at things**: worktop, basin, bar .85 to 1.05, hands reach .55 in front of the shoulder and up to 1.75 (Torja 1.95); a man needs .6 of free width to pass, Torja .8.
- **Camera in rooms**: up to 4.1 m behind him, never nearer than 2.5 (upright) or 2.3; the wall, wardrobe or door frame in between is cut away along its own face (`cv.loik = [nx, nz, d]`, `loika` in level4.js, laid into the near plane by `W.loika` just before the near scene). Nothing to do for a room; a scene with its own `P.sc.vaade` has no cut.
- **Friends in rooms** stand 1.5 to 2.6 m off, by the walls, never in a doorway or on stairs. In a small handmade room (bounding box under 26 m2) two come in, in a generated one a man for every 14 m2; the others wait at the door and now and then say a line from there. While a story runs all come into handmade rooms.
- `node tools/l4/ruum.js --n=40 --kind=eramu` or `ruum.js kakikodu:kodu`: width of every room, and where furniture leaves less than about .85 m to walk.

## Food (sook)
- An item with `sook: 1` is food: `G.drink(k)` eats it ("... söödud"), it counts in `S.soodud`, never in `S.joodud`, makes nobody drunk and fills no bladder.

## Bars, hitting and peeing (N1)
- `S.health`, `S.stress` (0..100), the bladder `varu.nupud.kusi`, `S.drunk`. Change them through `G.varu.elu?.viga(n, why)` (hurts), `.ravi(n)`, `.pinge(n)` (stress up), `.lahe(n)` (stress down), `.soo(hp, bad)` (food). `G.fx('gulp')` alone counts as a bite: +7 Elu, -5 Stress; so call it when something is eaten.
- Empty Elu or full Stress = a blackout and waking up nearby. In a story or another world all of it works at half strength and nobody leaves his step.
- `varu.rahu = true`: no police, no walking gags; `'pidu'`: the police come only for peeing, fights and thefts and let him go for a fine. Hitting and peeing always work, except when `P.sc` holds him, while `varu.vaikus` is on (hitting only) and at memorials. Whoever has `own`, `job` or was spoken to with `G.say` and has a model `m` is only knocked a bit and goes on.
- `ilmaKa: 1` on an Osa: its tick runs in other worlds (`Maailm`) too.
- `G.asemele('opel')`: our own car in the place of the last used one (a story that draws things on the Opel). `G.kiirsoit(x, z, a)`: the drive left out, all sit in the car there; a promise.
- `G.varu.magama` (`l4/osad/magama.js`): the button "Maga sihtkohani" for every goal more than 1.5 km of road away, `mine({ x, z })` starts it, `kaib` while it runs. A step in which the driving itself is the task says `magama: false`.
- `G.varu.touks?.pane(K, [{ x, z, y, a, joonis, votab }])`: scooters in a handmade place that can be rented; joonis: the place draws it itself and takes it away in votab().

## Phone, called cars, trials
- `G.varu.telefon`: `ava(page)`, `kinni()`, `helista(id, place)` calls a friend, `koikTagasi()`. A task shows up in the phone from `VIHJED`.
- `G.varu.autokutse.kutsu('opel' | 'volvo' | 'lada' | 'sivik')`: the car comes in its own way.
- `G.varu.lada` (`S.lada.olek`: 0 new, 1 broken, 2 repaired). `car.lend(dt, t)`: the car moves itself; no crash damage and no police while it is set.
- `G.varu.vetsus.saada(friend, 'pott' | 'vann' | 'kraanikauss' | 'aken')`: a friend goes to pee there.
- `G.varu.suizo`: Kerb as the player smokes where the others swear; his bladder and stress rise at a third of the speed.
- `KATSEALAD[id].veel`: more circles of the same trial, `G.varu.ala` switches by itself when the player gets there.
