# Shitbox, notes for Claude

- Static site, no build step, no npm. Plain scripts share globals: `THREE`, `World`, `Models`, `Drinks`, `Sound`, `Salv`, `Lae`.
- `world.js` (level 1) and `road.js` (level 2) both define `World`, so the levels are separate pages.
- Game texts are casual spoken Estonian. The owner's own lines are final: fix only õ/ä/ö/ü and plain typos.
- It must run on a computer and on an iPhone, upright and sideways. Check both sizes (390x664, 734x343) after changing the screen layout.
- Opening a page with `#test` stops the clock and exposes `window.game` (`step(seconds)`, `op(id)`, `S`, `P`) for scripted tests.
- Progress is saved in `localStorage` (`shitbox.save`). New progress state in level 1 must be added to `save()` and `cont()` in `game.js`, in level 2 to the same functions in `level2.js`. Plain values put on `S` are saved by themselves; `S` must stay JSON-safe.
- Nudity is only a joke: nothing modelled, pixel mosaic over it. Flashing effects stay slow (under 3 Hz).
- In `markusv1/shitbox` itself: work on a branch and open a pull request, never push straight to `main`. When `test/kontroll.js` passes, the pull request is merged and goes live by itself, so finish and try the work first. Open a draft to hold it back.
- In somebody's fork: its `main` is that person's own test version (GitHub Pages), so push there when they ask. They send the change to `markusv1/shitbox` themselves with GitHub's Contribute button, and it is merged by itself after the check if their username is in `.github/sobrad.txt` and nothing in `.github` changes; otherwise the owner merges it. Add names to that list only when the owner asks.
- Friends work in their fork, mostly cannot code, and should only have to say what they want. Do the technical steps for them: first bring in the newest `main` of `https://github.com/markusv1/shitbox` (if that fails, ask them to press **Sync fork**), make the change, run the check, show a screenshot, push to their `main` and give their test link `https://NAME.github.io/shitbox/` (`level2.html` for level 2; it needs Settings, Pages, Branch `main` switched on once). When they say it is good, give them `https://github.com/markusv1/shitbox/compare/main...NAME:shitbox:main?expand=1` and tell them to press **Create pull request**. NAME is the owner of the fork.
- Run `node test/kontroll.js` before pushing. Extend it when a new level or main mission is added.
