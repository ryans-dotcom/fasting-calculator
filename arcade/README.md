# Insert Prompt

A games site where people publish the games they made with AI, and everyone else plays them free in the browser, on iPhone, Android, tablets and computers.

It is separate from the fasting calculator in this repository. Everything lives in this folder, plus one file that puts it online: `.github/workflows/deploy-arcade.yml`.

| I want to… | Read |
|---|---|
| Put the site online | [docs/HOSTING.md](docs/HOSTING.md) |
| Earn money from ads | [docs/ADS.md](docs/ADS.md) |
| Know the rules, reports and legal duties | [docs/SAFETY.md](docs/SAFETY.md) |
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
- **Games, People, Reports**: feature or remove a game, block a person, answer a complaint.
- **Reports** needs a look every day. The law sets a 48-hour limit for some of them ([docs/SAFETY.md](docs/SAFETY.md)).
- **Ads**: what plays before a game, and what fills the spots around the page.
- **Campaigns**: what each of your own adverts brought in, and what each result cost.
- **Settings**: site name, tagline, your contact email, and who can publish.

## Try every role without a server

`npm run sandbox` builds `dist/sandbox`: the real site inside one web page, with made-up people and games. Switch between visitor, player, creator and owner at the top. Nothing in it is saved or public.

## What is inside

- One codebase that runs on Cloudflare (Workers, D1, R2) or on any computer with Node.js. The database creates and updates itself.
- Uploaded games run in a sealed frame. They cannot read accounts, open pop-ups, send players to other sites or contact outside servers.
- Games fit any screen. Fixed-size games are scaled, keyboard games get on-screen buttons on phones, and a finger works as the mouse.
- Players with a free account get their best scores saved to weekly and all-time leaderboards.
- Age ratings, content rules, word checks, reports and takedowns are built in.
- Eight finished starter games in `public/starter`. Night Overpass is built from `starter-src`.
- `npm test` runs the tests. `BASE_URL=https://… npm test` runs most of them against a site that is already running. They create accounts and games, so never point them at your real site.
