# Shitbox, notes for Claude

- Static site, no build step, no npm. Plain scripts share globals: `THREE`, `World`, `Models`, `Drinks`, `Sound`, `Salv`, `Lae`.
- `world.js` (level 1) and `road.js` (level 2) both define `World`, so the levels are separate pages.
- Game texts are casual spoken Estonian. The owner's own lines are final: fix only õ/ä/ö/ü and plain typos.
- It must run on a computer and on an iPhone, upright and sideways. Check both sizes (390x664, 734x343) after changing the screen layout.
- Opening a page with `#test` stops the clock and exposes `window.game` (`step(seconds)`, `op(id)`, `S`, `P`) for scripted tests.
- Progress is saved in `localStorage` (`shitbox.save`). New progress state in level 1 must be added to `save()` and `cont()` in `game.js`, in level 2 to the same functions in `level2.js`. Plain values put on `S` are saved by themselves; `S` must stay JSON-safe.
- Nudity is only a joke: nothing modelled, pixel mosaic over it. Flashing effects stay slow (under 3 Hz).
- Work on a branch of this repository (not a fork) and open a pull request; do not push straight to `main`. When `test/kontroll.js` passes, the pull request is merged and goes live by itself, so finish and try the work first. Open a draft to hold it back.
- Run `node test/kontroll.js` before pushing. Extend it when a new level or main mission is added.
