# Dicta — the daily law game

Seven law prompts a day, the same for everyone. Thirty seconds each. Name **any** correct
answer. The rarer your answer, the more quills it earns. Your day's score earns a ruling for
your *chambers*: 🚫 Dismissed → 📜 Summons → 📚 Casebook → 🔨 Gavel → ⚖️ Scales of Justice → 🏛️ Landmark.
New prompts are added continually, a couple of debuts a day.

> “Name an intentional tort.” *Battery* is a 1L answer worth 10. *Alienation of affections* is a Justice answer worth 100.

It's a game, not legal advice.

## Features

- **Daily ranked game.** Seven prompts chosen deterministically from the bank, rolling over at midnight
  America/New_York. Most days include brand-new prompts, marked “New”. Everyone worldwide gets the same set. The first attempt is ranked. A game in
  progress survives a refresh, but the clock keeps running, so you can't pause to look things up.
- **Rarity scoring.** Five editorial tiers: 1L (10), 3L (25), Associate (45), Partner (70) and Justice (100).
  A UK label set (Trainee → Judge) can be switched on in Settings.
- **Rulings and chambers.** Summons (any score), Casebook (100+), Gavel (200+), Scales of Justice (300+),
  Landmark (420+). The Chambers page shows your shelf, every day's ruling, and your rare (tier 4–5) finds.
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

Hand-written launch bank in `src/data/*.js`: 83 prompts and about 2,750 accepted answers across torts,
contracts, constitutional, criminal, criminal procedure, evidence, civil procedure, property, wills and
trusts, business, IP, remedies, antitrust, employment, family, tax, international law, professional
responsibility, statutory interpretation, legal history, English law and Latin terms.
Added prompts live in `src/data/generated.js`.

Answers use a compact format, one per line:

```
<tier 1-5> Canonical text | alias | alias :: optional note
```

`npm run validate` runs automatically before every build. It fails the build on duplicate IDs or
prompts, alias collisions between answers, any alias that doesn't match its own answer, or a bad
release date. Run `node scripts/validate-content.mjs --verbose` to also list near-miss pairs.

### The schedule never rewrites history

Each prompt can carry an `added: 'YYYY-MM-DD'` release date (launch prompts have none). The schedule
for day N depends only on prompts released on or before day N. Each day, up to **2** never-seen prompts
debut (in release order); the remaining slots go to the prompts that have rested longest, with subjects
spread out. So:

- New prompts can be added at any time with a future date, and no day already played changes.
- To pull a bad prompt, add `retired: 'YYYY-MM-DD'`. Never delete or reorder entries, and never change an
  existing prompt's `subject`; both would alter past days.

### New prompts are added automatically

`scripts/generate-prompts.mjs` keeps a **runway** of unreleased prompts (2 a day for the next 14 days).
When the runway runs low, it:

1. asks Claude (`claude-opus-5-5`, structured JSON output) to draft prompts in under-represented or new
   areas of law, given the full list of existing prompts to avoid duplicates;
2. sends the drafts back to Claude for a separate fact-checking pass, which removes doubtful answers,
   adds missing obvious ones, fixes tiers, and drops weak prompts;
3. cleans the result: drops colliding or ambiguous aliases, rejects duplicates and prompts with fewer
   than 12 answers, no tier-1 answer or fewer than 3 tiers;
4. appends the survivors to `src/data/generated.js` with release dates starting 2 days out.

The **Dicta new prompts** GitHub Action (`.github/workflows/dicta-new-prompts.yml`) runs this daily, then
validates, tests and builds, and commits to `main`. Vercel redeploys on the push. When the runway is full,
the run exits without calling the API.

**Setup:** add the repository secret `ANTHROPIC_API_KEY` (Settings → Secrets and variables → Actions).
That's all.

- **Review before publishing:** set the repository variable `DICTA_PUBLISH_MODE` to `pr`. Each batch then
  arrives as a pull request with 7 days' lead time, and no new batch is generated while one is open.
  Merge before the earliest release date.
- **Run it now:** Actions → Dicta new prompts → Run workflow (optionally with a count).
- **Locally:** `ANTHROPIC_API_KEY=… npm run generate` (add `-- --dry-run` to preview).
- **Add your own:** write prompts as JSON in the same shape the model returns (see `SCHEMA` in the
  script), then run `node scripts/generate-prompts.mjs --from-file my-prompts.json`. They get the same
  cleaning and scheduling.
- **Cost:** two Claude calls per 7 prompts. At steady state that's about 14 prompts a week, roughly a
  dollar or two a week depending on length.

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
