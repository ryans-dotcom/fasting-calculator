# Insert Prompt

A games site where people publish the games they made with AI, and everyone else plays them free in the browser, on iPhone, Android, tablets and computers.

It is separate from the fasting calculator in this repository. Everything lives in this folder, plus one file that puts it online: `.github/workflows/deploy-arcade.yml`.

| I want to… | Read |
|---|---|
| Put the site online | [docs/HOSTING.md](docs/HOSTING.md) |
| Earn money from ads | [docs/ADS.md](docs/ADS.md) |
| Advertise the site | [marketing/README.md](marketing/README.md) |

## Try it on your own computer

You need [Node.js](https://nodejs.org) 22.13 or newer.

```
cd arcade
npm install
npm run build
npm start
```

Open http://localhost:3000. The first start prints a setup key. Go to http://localhost:3000/setup, type the key, and create your owner account.

## Running the site day to day

Sign in and open **Admin**.

- **Overview**: plays per day, and a launch list that ticks itself off.
- **Review**: new creators wait here until you approve them. Play each game before you approve it.
- **Games, People, Reports, Messages**: feature or remove a game, block a person, answer a complaint.
- **Ads**: what plays before a game, and what fills the spots around the page.
- **Campaigns**: what each of your own adverts brought in, and what each result cost.
- **Settings**: site name, tagline, your contact email, and who can publish.

## What is inside

- One codebase that runs on Cloudflare (Workers, D1, R2) or on any computer with Node.js. The database creates and updates itself.
- Uploaded games run in a sealed frame. They cannot read accounts, open pop-ups, send players to other sites or contact outside servers.
- Games fit any screen. Fixed-size games are scaled, keyboard games get on-screen buttons on phones, and a finger works as the mouse.
- Twenty-seven finished starter games in `public/starter`. Night Overpass is built from `starter-src`.
- `node scripts/pack-game.mjs tannenboom` turns a starter game into one HTML file you can upload to any games site. The result is in `ready-to-upload`.
- `npm test` runs the tests. `BASE_URL=https://… npm test` runs most of them against a site that is already running. They create accounts and games, so never point them at your real site.

## Gameplay clips

`scripts/clips` films any of the nineteen newer games being played, with its own sound:

    node scripts/clips/film.cjs yak-attack tall        # 1080 x 1920, into scripts/clips/out
    node scripts/clips/film.cjs yak-attack wide        # 1920 x 1080
    node scripts/clips/film.cjs yak-attack tall test   # a dozen stills, in seconds

It needs Playwright and ffmpeg. What happens in each clip is in `scenes.cjs`, and the text to post with it is in `post-text.md`.
