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
