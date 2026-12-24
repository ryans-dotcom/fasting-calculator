# Slowlight

A space exploration game for the browser. Design a ship or take the one on the pad, cruise past ringed giants, black holes and whale herds, then jump through hyperspace to somewhere new. Every place is generated from a number, so there is no end to them.

## Run it

It is a plain static site with no build step. Serve this folder and open it:

    cd slowlight
    python3 -m http.server 8000      # then http://localhost:8000

Opening `index.html` straight from disk will not work, because browsers block modules and models loaded that way. It needs WebGL 2.

`?type=blackhole&seed=44` opens a particular place. `?quality=low|medium|high|ultra` fixes the level of detail.

## Put it on a game site

    cd slowlight
    ./pack.sh                        # makes slowlight.zip

Upload that ZIP to [aigamesclub.com](https://aigamesclub.com/upload), or to any other site that hosts browser games as a ZIP with `index.html` at the top.

## What is where

| Folder | What it holds |
| --- | --- |
| `js/scapes.js` | The 18 kinds of place and how each is put together from a seed |
| `js/sky.js`, `js/planet.js`, `js/world.js` | Nebulae, planets, and everything else in a place: rocks, stations, black holes, creatures |
| `js/ship.js` | Ship parts, paint, presets and trails |
| `js/main.js` | Flight, autopilot, hyperspace, camera |
| `js/ui.js`, `style.css` | Hangar, star chart, photo mode, settings |
| `js/audio.js` | Music and engine sound, all synthesised |
| `blender/` | Python scripts that model every ship part and structure |
| `assets/` | What those scripts produce |

## Rebuilding the models

Only needed if you change something in `blender/`. It uses Blender as a Python module (`pip install bpy`), and `npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions` inside `blender/`.

    cd slowlight/blender
    PYTHON=python3 ./build.sh

If a host will not serve `.glb` files, run `node blender/pack-text.mjs` and upload the `.glb.json` files it writes to `assets/`. The game falls back to them by itself.

## Credits

- [three.js](https://threejs.org) (MIT), copied into `vendor/`
- [Blender](https://www.blender.org) for the models
- Rock surface from [ambientCG](https://ambientcg.com/view?id=Rock058) (CC0)
- [Saira](https://github.com/Omnibus-Type/Saira) typeface (SIL Open Font License)
