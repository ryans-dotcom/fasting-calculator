# Foldfall

A rage-quit climbing game that flips between 2D and 3D. Separate from the calculator, no build step.

- Play locally: `npx serve game` (Three.js loads from a CDN)
- `sim.js`: level and physics. `game.js`: drawing, input, sound, menus.
- After changing the level or physics, run `node game/tools/check.js`. It fails if the tower can be
  climbed in one dimension, if a rope ledge can be jumped, or if the bots can't reach either summit.
- `leaderboard.js`: fastest and highest boards for each mode. Uses Steam in the desktop app, the
  page's shared database on the web, and this device only anywhere else.
- `desktop/`: the Steam version. See `desktop/README.md`.

## The website

`node site/build.js` writes the public site to `dist-web/`; `api/scores.js` is its leaderboard.

To launch on Vercel:

1. Add New Project, import the repo, set **Root Directory** to `game`, Deploy.
2. In the project: Storage, create **Upstash for Redis**, connect it.
3. Deployments, Redeploy. The board goes live and X link cards get the right address.

How scores stay honest: the server hands each run a signed ticket holding its random seed. The browser
sends back the button presses, and the server replays the climb with the same `sim.js` to work out the
score. It never reads a claimed one. A ticket belongs to one player, and a run can't be longer than the
time since its ticket. A bot that really plays the game well can still post a real run: remove those
with `site/moderate.js`.

## Races

`race.js` runs a race between two devices. Each sends its button presses and the other replays them, so a
race costs almost no data and the rival on screen is their real climb. The score server swaps the first
messages; then the devices talk directly (WebRTC, using Google's and Cloudflare's free address-lookup
servers). Where a network blocks that, messages keep going through the score server, about 3 database
commands a second for each player. Race results are not posted to the leaderboards.

## aigamesclub.com edition

`node game/site/club.js` builds `dist-club/`: one HTML file to paste, and a `zip/` folder to zip with
`index.html` at the top. That site allows no outside servers or links, so online races, shared maps and
Post on X are left out, and scores go to its leaderboard through `window.postHighScore`.

## Player maps

`maps.js` is the list and the builder; the map format and its limits are in `sim.js` (`packMap`, `readMap`,
`mapProblem`). A map can only be posted with a climb of it, which the server replays from the ground to the
flag, so everything on the list can be beaten. A map's id is a hash of its contents, so a copy can't be
posted twice. Each map has its own record board. Changing the physics in `sim.js` can make posted maps
harder or impossible, so avoid that after launch.

Players can report a map. Read the reports and take maps down with:

    node game/site/moderate.js maps all
    node game/site/moderate.js remove <map>

Before every change goes out:

    node game/tools/check.js --stamp   # only after editing sim.js; runs in progress become unranked
    node game/tools/check.js           # both towers can be climbed, and replays match
    node game/tools/check-api.js       # the score server, honest and hostile
    node game/tools/check-race.js      # races: replaying a rival, and room security
    node game/tools/check-maps.js      # player maps: a bot builds, beats, posts and cheats

Keep the code to 2019-era JavaScript so older phones can run it.
