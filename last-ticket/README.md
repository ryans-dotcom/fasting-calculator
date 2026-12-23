# Last Ticket

An original first/third-person theme park wandering game. Every visit builds a new park from one of
eight worlds, and one ride in it will end the visit in one of 21 ways.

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

- `js/worlds.js` parks, palettes, names; `js/terrain.js` layout, ground, water, grass
- `js/track.js` coasters and flume; `js/flats.js` other rides; `js/deaths.js` the endings
- `js/post.js` render pipeline; `js/main.js` game loop, cameras, UI
