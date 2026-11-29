# Dicta — the daily law game

Seven law prompts a day, the same for everyone. Thirty seconds each. Name **any** correct
answer. The rarer your answer, the more quills it earns. Your day's score buys a bird for
your *parliament* (a group of owls is a parliament).

> “Name an intentional tort.” *Battery* is a 1L answer worth 10. *Alienation of affections* is a Justice answer worth 100.

It's a game, not legal advice.

## Features

- **Daily ranked game.** Seven prompts chosen deterministically from the bank, rolling over at midnight
  America/New_York. Everyone worldwide gets the same set. The first attempt is ranked. A game in
  progress survives a refresh, but the clock keeps running, so you can't pause to look things up.
- **Rarity scoring.** Five editorial tiers: 1L (10), 3L (25), Associate (45), Partner (70) and Justice (100).
  A UK label set (Trainee → Judge) can be switched on in Settings.
- **Birds and parliament.** Hatchling, Sparrow (100+), Parrot (200+), Eagle (300+), Owl (420+). The Parliament
  page also tracks your rare (tier 4–5) finds.
- **Forgiving answer matching** (`src/lib/match.js`). Ignores case, punctuation, “v.” vs “vs”, ordinals
  (“Fourteenth” = “14th”) and filler words, and tolerates typos in proportion to answer length.
  It auto-accepts either party of a case name (“Palsgraf”, “Baxendale”) and acronyms (“IIED”).
  Numbers must match exactly. A guess that sits equally close to two answers is rejected rather than guessed.
- **Learn as you play.** Each prompt reveals a short explainer and every accepted answer, grouped by tier.
- **Friends without a server.** A share link encodes your score and rarity squares, never your answers, with a checksum.
  When a friend opens it, you're added to their friends board for that day.
- **Practice mode** (unlimited, never serves today's prompts) and an **archive** of every past day (unranked replays).
- **Stats.** Streaks, averages, a 14-day chart, rarity distribution, and hit rate by subject.
- **No account.** All state lives in `localStorage`. Copy a backup code in Settings to move devices.
- **Installable PWA** that works offline after the first visit, with dark mode, and is mobile-first.

## Content

`src/data/*.js`: 83 prompts and about 2,750 accepted answers across torts, contracts, constitutional,
criminal, criminal procedure, evidence, civil procedure, property, wills and trusts, business, IP,
remedies, antitrust, employment, family, tax, international law, professional responsibility,
statutory interpretation, legal history, English law and Latin terms.

Answers use a compact format, one per line:

```
<tier 1-5> Canonical text | alias | alias :: optional note
```

`npm run validate` runs automatically before every build. It fails the build on duplicate IDs,
alias collisions between answers, or any alias that doesn't match its own answer. Run
`node scripts/validate-content.mjs --verbose` to also list near-miss pairs.

**Adding prompts reshuffles future and past schedules**, because each cycle is a seeded shuffle of the
whole bank. Add content in batches, ideally at the start of a new cycle.

## Develop

```bash
cd dicta
npm install
npm run dev        # local dev server
npm test           # matcher, schedule, share-link and streak tests
npm run build      # validate content + production build → dist/
```

## Deploy (Vercel)

Import the repo and set **Root Directory** to `dicta`. Vercel auto-detects Vite (build command
`npm run build`, output directory `dist`). The build uses relative paths, so Netlify, Cloudflare Pages or
GitHub Pages work too.
