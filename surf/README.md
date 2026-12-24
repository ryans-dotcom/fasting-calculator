# Swell

A 3D surfing game that runs in the browser. Six breaks, real breaking waves you can ride inside, reef life under the water, and three-wave heats scored like a contest.

## Run it

It is plain HTML and JavaScript modules with nothing to build. Serve this folder with any static file server and open it:

```
cd surf
python3 -m http.server 8123
```

Then go to <http://localhost:8123>. It needs a browser with WebGL 2 and a real graphics chip. Add `?tier=low`, `medium`, `high` or `ultra` to force a graphics level.

## Controls

| | Keyboard | Touch | Gamepad |
|---|---|---|---|
| Carve | A and D, or arrows | Slide left side of screen | Left stick |
| Pump for speed | W | Slide up | Right trigger |
| Stall for the tube | S | Slide down | Left trigger |
| Pop up, slide the fins, launch | Space | Trick | A |
| Slow time | Shift | Flow | X or right bumper |
| Camera | C | View | Y |
| Pause | Esc | Pause | Start |
| Photo mode | P | Pause menu | Pause menu |

## How it is put together

| Files | What they do |
|---|---|
| `js/waveprofile.js`, `wavefield.js` | The shape of a breaking wave, shared by the physics and the graphics card so what you see is what you ride |
| `js/physics.js`, `rules.js` | Board and surfer physics, tricks, judging, goals, saves |
| `js/water.js`, `fft.js`, `spray.js`, `sky.js`, `post.js` | Water, wind chop, spray, sky, and final image |
| `js/surfer.js`, `board.js` | Animated surfers and boards |
| `js/levels.js`, `terrain.js`, `props.js`, `life.js` | The six breaks: coastline, boats and buildings, fish, birds, dolphins and whales |
| `js/cameras.js`, `replay.js`, `audio.js`, `input.js`, `ui.js`, `game.js` | Cameras, replays, sound, controls, menus, game flow |

To add a break, add an entry to `js/levels.js` and a 1280 by 720 picture to `assets/stills/`.

## Put it on a games site

```
npm install --no-save esbuild@0.28.2
node pack.mjs
```

This writes `dist/swell-surfing.zip`: one `index.html` with every file inside it, plus the licence texts. It makes no network requests, so it runs in the sealed frames those sites use. When a heat ends, the game calls `window.postHighScore(points)` if the site provides it, with the heat total times 100 (19.70 is sent as 1970).

Progress is kept in the browser's local storage under `swell.save.v1`.

## Credits

- [three.js](https://threejs.org) r180, MIT licence, in `vendor/`
- Skies and ground textures from [Poly Haven](https://polyhaven.com), CC0: kloofendal_48d_partly_cloudy_puresky, belfast_sunset_puresky, table_mountain_1_puresky, qwantani_moonrise_puresky, kloppenheim_02_puresky, mud_road_puresky, aerial_beach_01, aerial_grass_rock, snow_field_aerial, coral_ground_02, cliff_side, coral_gravel
- Surfer bodies, skin, hair and eyes from [MakeHuman](http://www.makehumancommunity.org) and its community, CC0. Bun hairstyle by RehmanPolanski, CC0
- [Archivo](https://github.com/Omnibus-Type/Archivo) typeface, SIL Open Font License, licence text in `assets/fonts/LICENSE`

The breaks and surfers are fictional.
