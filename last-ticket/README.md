# Last Ticket

An original first/third-person theme park wandering game. Every visit builds a new park from one of
eight worlds, and one ride in it will end the visit in one of 21 ways. Rides give upgrades, stalls give
timed power-ups, and anyone fed up with a park can press X for one of ten absurd exits.

Serve this folder with any static server (for example `npx serve last-ticket`) and open `index.html`.
No build step. three.js 0.170.0 loads from a CDN; all models, textures, music and sound are generated in code.

| Key | Does |
| --- | --- |
| WASD / arrows, Shift | walk, run |
| Mouse | look |
| E | ride, or buy from a stall |
| V | first / third person |
| Space | jump, or hands up on a ride |
| M / N | map / sound |
| F | fire yourself from the pocket cannon, once earned |
| X | had enough: leave this park, absurdly |

- `js/worlds.js` parks, palettes, names; `js/layout.js` park plan generator; `js/maps.js` paper maps; `js/terrain.js` ground, water, grass
- `js/track.js` coasters and flume; `js/flats.js` other rides; `js/deaths.js` the endings
- `js/powers.js` upgrades and power-ups; `js/quits.js` the "had enough" endings
- `js/post.js` render pipeline; `js/main.js` game loop, cameras, UI

`upload/` holds the same game packed for game sites: one self-contained `index.html`, and that file zipped.
It is a generated copy (bundled with esbuild), so rebuild it after changing anything in `js/`.
