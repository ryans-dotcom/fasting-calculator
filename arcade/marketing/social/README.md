# Gameplay clips for X

Films real play of the site's own games and cuts it into vertical videos for phones: 720 x 1280, 10 to 15 seconds, gameplay only. The videos are silent.

Needs Playwright and ffmpeg, which Claude Code's cloud machine has. `SITE` is the folder with `public/starter` in it. Most of these games are only in the `ai-games` repository, so point it there.

```
export SITE=/path/to/ai-games
SEED=4 node film.cjs dillo_Dry-Gulch_1.4 12.4
node film.cjs fold 13
node film.cjs slow_ringed_301_blackhole_77 17
node film.cjs swell_cathedral_tube 3.4
node film.cjs swell_leviathan_29.2 6.5
node film.cjs swell_cathedral_44.7 3.8
node film.cjs tokyo_48.3 4.2
node film.cjs tokyo_5.3 3.8
node film.cjs tokyo_20 5
node cut.cjs takes clips
```

Each take also saves a contact sheet (`takes/<take>.png`). Look at it before cutting: small timing differences can change how a take plays out. `clips.json` says which seconds of which takes go into each video.

- `film.cjs`: one bot per game, playing with the game's own controls.
- `rig.cjs`: runs a game on a virtual clock, so the video is smooth however slowly it renders.
- `cut.cjs`: joins the takes.
