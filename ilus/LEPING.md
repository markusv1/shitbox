# ilus/ : realistic graphics and sound, contract between the files

Owner's wish: a pause menu with sliders 0..200 (mudelid, valgus, varjud, läige, märgus, peegeldused, tekstuurid). 0 = the game EXACTLY as now (old code path untouched, no extra cost) on a machine that keeps up; one that does not gets the light picture (kerge.js). 200 = as real as possible, but an iPhone must never go under 35 fps. All four levels (index.html = level 1, level2..4.html). No build step, plain scripts, three.js r160 UMD (`THREE`), WebGL2.

| file | owner | job |
|---|---|---|
| seaded.js | main | settings: `ILUS.s.{mudelid,valgus,varjud,laige,margus,peegeldused,tekstuurid}` 0..200, `ILUS.kuula(fn(what))` on change, `ILUS.koik()` true when any is > 0, `ILUS.touch`, `ILUS.sea(name,v)`, `ILUS.seaKoik(v)`. The menu is open over the still drawn picture, so changes must show at once. `ILUS.seis()` (optional, short Estonian text) and `ILUS.fps` are shown in the menu |
| kiirus.js | speed | `ILUS.kiirus`: measures frame time, adaptive resolution `ILUS.kiirus.mastaap` (0.45..1, what part of the canvas the scene is drawn at), tier `ILUS.kiirus.tase` (0 weak phone, 1 phone, 2 laptop, 3 strong), `ILUS.kiirus.kaader(R)` called once a frame by pilt.js / the levels, distance rules for models (`ILUS.kiirus.kaugus(kind)` → distances where the next coarser model starts) |
| kerge.js | speed | the light picture while all sliders are at 0: `ILUS.kerge` measures through kiirus.js and goes down step by step (fewer points, then no shadows, no smoothed edges, plain texture filtering, shorter sight, shaders with `uKerge`), and back up when there is room. By hand: "Kerge pilt" on the graafika page. In `#test` nothing adapts, `ILUS.kerge.pane(step, R)` sets a step |
| pilt.js | picture | `ILUS.pilt.haara(R, level)` right after each `new WebGLRenderer`; wraps the drawing of the main scene. Post pipeline: scene → half-float target + depth at `mastaap` → composite (AO, sun shadow, relight, procedural textures, wet, reflections, gloss) → bloom, tone, sharpen, grain. All 0 → old path |
| mudel.js, auto.js | models | generators: `ILUS.mudel.tee(...)`, `ILUS.auto.auto(kind, tapsus)` |
| asenda.js | models | puts them into the game in all four levels, with levels of detail, built in slices of at most 5 ms a frame, and takes them away again at mudelid = 0 |
| too.js | models | the worker in which the men are melted; without workers the same is done in bites of 4 ms in the main thread |
| liikumine.js | models | the smooth movement: a layer that is laid over the game's own poses just before the matrices are counted and taken off right after, so the game never sees it. Hooks `World.scene.updateMatrixWorld` and calls the one it found there (the city people of level 4 hang on it too); puts it back at 0 |
| rahvas.js | models | level 4: a rounder shape for the instanced city people and dogs, same bones and attributes; `ILUS.rahvas.haara(near, dogs)` is called once by l4/osad/inimesed.js |
| auto.js end | models | `ILUS.asendaAuto.uus(car, kind)`: a new body over an old car, two levels of detail, the old meshes are only hidden (layers) |
| heli.js | main | sounds, `ILUS.heliAste` 0..3 |
| pinnad.js | surfaces | `ILUS.pinnad` (`P`): 32 photographed surfaces in one texture (`uPind`, layers and sizes in `K`), helpers (`Kuhi` a heap of corners, `lisa` puts the surfaces on a material, `varv`, `juhus`). Loads the files below only when mudelid > 0, those of levels 1 to 3 or those of levels 4 and 5. Each registers `ILUS.pinnad.osad.NAME = { ootel, kaader(dt, cam, mina, auto, R), kinni() }`; `kinni()` must leave the scene exactly as it was |
| mets.js | surfaces | trees, bushes, grass, crop and reeds of levels 1 to 3, the sacred oak, the summer wood of Taevaskoja in level 5. Trees of a level are read from its instanced meshes, new kinds go into `LIIGID` and `NIMED` |
| maa.js, asjad.js, eri.js, loomad.js, loom.js | surfaces | levels 1 to 3: ground and road, houses and things (a new colour gets its surface in `VARVIGA`), windows, fire, smoke, lake, ice hole, sheep and dog |
| linn.js | surfaces | levels 4 and 5: second programs for the city materials. `Vahetus()` gives `vaheta(material, key, fn)` and `lyliti(on)`: the old program stays and comes back at 0. `LN.frag` throws when the text it looks for has changed, then the old look stays |
| linnapuud.js, rohi.js, tanav.js, autod.js, toad.js, puhang.js | surfaces | levels 4 and 5: trees and the Christmas tree, 3D grass, lamps, benches, stops and kiosks, traffic, buses and trams, rooms, smoke and dust |

Marks between them: every material made by mudel.js / auto.js sets `material.userData.ilus = 1` and writes alpha 0.25 into the float target when `ILUS.pilt?.on` is true (uniform `uIlus`), so that pilt.js does not put its procedural textures and relight on top of them. Normal alpha 1 = old flat material.

The alpha of the float target says what a dot is (pilt.js reads it): 1 old still thing; .92 to .99 own surface, .92 + .07 x gloss; .845 lake; .625 paint of a moving car; .5 other moving thing; .262 to .298 realistic people and cars; .1 leaves and grass; 0 shines by itself. A material that writes it itself has `userData.ilus = 1`. An old thing that only throws a shadow is on layer 28 alone; `userData.varjuta` throws none.

Budget: on a phone (tase 0 and 1) up to 150 drawing calls and about 300 000 triangles in a picture. Pictures of the surfaces are in `ilus/pildid/`, all from CC0 sources or drawn for this game.
