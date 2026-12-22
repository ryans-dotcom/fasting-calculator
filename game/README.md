# Foldfall

A rage-quit climbing game that flips between 2D and 3D. Separate from the calculator, no build step.

- Play locally: `npx serve game` (Three.js loads from a CDN)
- `sim.js`: level and physics. `game.js`: drawing, input, sound, menus.
- After changing the level or physics, run `node game/tools/check.js`. It fails if the tower can be
  climbed in one dimension, if a rope ledge can be jumped, or if the bots can't reach either summit.
- `leaderboard.js`: fastest and highest boards for each mode. Uses Steam in the desktop app, the
  page's shared database on the web, and this device only anywhere else.
- `desktop/`: the Steam version. See `desktop/README.md`.
