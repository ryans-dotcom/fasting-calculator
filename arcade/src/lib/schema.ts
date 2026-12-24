import type { DB } from '../platform/types.ts'
import { STARTER_GAMES, STUDIO_ID, STUDIO_NAME } from '../starter-games.ts'
import { now, randomId } from './util.ts'

/**
 * The database creates and upgrades itself the first time the site runs, so there is no
 * separate "run migrations" step. Add new changes to the END of this list; never edit an
 * entry that has already shipped.
 */
const MIGRATIONS: string[][] = [
  [
    `CREATE TABLE users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      pass TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      trusted INTEGER NOT NULL DEFAULT 0,
      banned INTEGER NOT NULL DEFAULT 0,
      bio TEXT NOT NULL DEFAULT '',
      link TEXT NOT NULL DEFAULT '',
      src TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL
    )`,
    `CREATE TABLE sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL)`,
    `CREATE INDEX sessions_user ON sessions(user_id)`,
    `CREATE TABLE resets (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL)`,
    `CREATE TABLE games (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      owner_id TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      controls TEXT NOT NULL DEFAULT '',
      prompt TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      tags TEXT NOT NULL DEFAULT '',
      tool TEXT NOT NULL DEFAULT '',
      orientation TEXT NOT NULL DEFAULT 'any',
      mobile INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'draft',
      note TEXT NOT NULL DEFAULT '',
      thumb TEXT NOT NULL DEFAULT '',
      live_version TEXT,
      next_version TEXT,
      featured INTEGER NOT NULL DEFAULT 0,
      plays INTEGER NOT NULL DEFAULT 0,
      likes INTEGER NOT NULL DEFAULT 0,
      dislikes INTEGER NOT NULL DEFAULT 0,
      rating REAL NOT NULL DEFAULT 0,
      hot REAL NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      published_at INTEGER
    )`,
    `CREATE INDEX games_new ON games(status, published_at DESC)`,
    `CREATE INDEX games_hot ON games(status, hot DESC)`,
    `CREATE INDEX games_plays ON games(status, plays DESC)`,
    `CREATE INDEX games_rating ON games(status, rating DESC)`,
    `CREATE INDEX games_category ON games(category, status, hot DESC)`,
    `CREATE INDEX games_owner ON games(owner_id)`,
    `CREATE VIRTUAL TABLE games_search USING fts5(id UNINDEXED, title, tags, description, tokenize = 'porter unicode61')`,
    `CREATE TABLE versions (
      id TEXT PRIMARY KEY,
      game_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'uploading',
      entry TEXT NOT NULL DEFAULT 'index.html',
      file_count INTEGER NOT NULL DEFAULT 0,
      bytes INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    )`,
    `CREATE INDEX versions_game ON versions(game_id)`,
    `CREATE TABLE files (version_id TEXT NOT NULL, path TEXT NOT NULL, bytes INTEGER NOT NULL, PRIMARY KEY (version_id, path)) WITHOUT ROWID`,
    `CREATE TABLE votes (game_id TEXT NOT NULL, voter TEXT NOT NULL, value INTEGER NOT NULL, PRIMARY KEY (game_id, voter)) WITHOUT ROWID`,
    `CREATE TABLE favorites (user_id TEXT NOT NULL, game_id TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (user_id, game_id)) WITHOUT ROWID`,
    `CREATE TABLE reports (
      id TEXT PRIMARY KEY, game_id TEXT NOT NULL, reason TEXT NOT NULL, detail TEXT NOT NULL DEFAULT '',
      contact TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'open', created_at INTEGER NOT NULL
    )`,
    `CREATE INDEX reports_open ON reports(status, created_at DESC)`,
    `CREATE TABLE plays_daily (day TEXT NOT NULL, game_id TEXT NOT NULL, plays INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, game_id)) WITHOUT ROWID`,
    `CREATE TABLE breaks_daily (day TEXT NOT NULL, provider TEXT NOT NULL, outcome TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, provider, outcome)) WITHOUT ROWID`,
    `CREATE TABLE sources_daily (
      day TEXT NOT NULL, src TEXT NOT NULL, visits INTEGER NOT NULL DEFAULT 0, plays INTEGER NOT NULL DEFAULT 0,
      signups INTEGER NOT NULL DEFAULT 0, uploads INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, src)
    ) WITHOUT ROWID`,
    `CREATE TABLE limits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, reset_at INTEGER NOT NULL) WITHOUT ROWID`,
    `CREATE TABLE settings (k TEXT PRIMARY KEY, v TEXT NOT NULL) WITHOUT ROWID`,
  ],
  // On-screen buttons for keyboard games, written like "arrows:Space,KeyX". Empty when not needed.
  [`ALTER TABLE games ADD COLUMN pad TEXT NOT NULL DEFAULT ''`],
  // Age ratings, leaderboards, and takedowns that also stop exact copies.
  [
    `ALTER TABLE games ADD COLUMN age TEXT NOT NULL DEFAULT 'everyone'`,
    `ALTER TABLE games ADD COLUMN content TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE games ADD COLUMN score_mode TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE games ADD COLUMN score_unit TEXT NOT NULL DEFAULT ''`,
    // The name the game saves its best score under, when the site has to read it from there.
    `ALTER TABLE games ADD COLUMN score_key TEXT NOT NULL DEFAULT ''`,
    // 1 once the owner has looked at a reported game and found it fine, so it is not hidden automatically again.
    `ALTER TABLE games ADD COLUMN vetted INTEGER NOT NULL DEFAULT 0`,
    `ALTER TABLE games ADD COLUMN hold_until INTEGER NOT NULL DEFAULT 0`,
    `ALTER TABLE versions ADD COLUMN hits TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE files ADD COLUMN hash TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE reports ADD COLUMN url TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE reports ADD COLUMN name TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE reports ADD COLUMN visitor TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE reports ADD COLUMN urgent INTEGER NOT NULL DEFAULT 0`,
    `ALTER TABLE reports ADD COLUMN outcome TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE reports ADD COLUMN closed_at INTEGER NOT NULL DEFAULT 0`,
    `CREATE INDEX reports_game ON reports(game_id, status)`,
    `CREATE TABLE withdrawn (id TEXT PRIMARY KEY, at INTEGER NOT NULL) WITHOUT ROWID`,
    `CREATE TABLE blocked_files (hash TEXT PRIMARY KEY, reason TEXT NOT NULL, at INTEGER NOT NULL) WITHOUT ROWID`,
    `CREATE TABLE scores (
      game_id TEXT NOT NULL, week INTEGER NOT NULL, user_id TEXT NOT NULL, score REAL NOT NULL, at INTEGER NOT NULL,
      PRIMARY KEY (game_id, week, user_id)
    ) WITHOUT ROWID`,
    `CREATE INDEX scores_rank ON scores(game_id, week, score)`,
    `CREATE INDEX scores_user ON scores(user_id)`,
  ],
  // Changes a creator makes after approval wait for, or are shown to, the owner.
  [
    `ALTER TABLE games ADD COLUMN next_thumb TEXT NOT NULL DEFAULT ''`,
    `ALTER TABLE games ADD COLUMN edited INTEGER NOT NULL DEFAULT 0`,
    // One index per direction, each in exactly the order a board shows, so a top ten costs ten reads however many play.
    `DROP INDEX scores_rank`,
    `CREATE INDEX scores_high ON scores(game_id, week, score DESC, at)`,
    `CREATE INDEX scores_low ON scores(game_id, week, score, at)`,
    `CREATE INDEX games_featured ON games(hot DESC) WHERE status = 'published' AND featured = 1`,
  ],
]

const ready = new WeakMap<DB, Promise<void>>()

/** Runs once per server start (or per Cloudflare instance). After that it costs nothing. */
export function ensureSchema(db: DB): Promise<void> {
  let p = ready.get(db)
  if (!p) {
    p = migrate(db).catch((e) => {
      ready.delete(db)
      throw e
    })
    ready.set(db, p)
  }
  return p
}

async function currentVersion(db: DB) {
  await db.prepare('CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT NOT NULL)').run()
  const row = await db.prepare(`SELECT v FROM meta WHERE k = 'schema'`).first<{ v: string }>()
  return Number(row?.v ?? 0)
}

async function migrate(db: DB) {
  // Fast path: a healthy database answers with a single small read.
  try {
    const rows = await db.prepare(`SELECT k, v FROM meta WHERE k IN ('schema', 'seed')`).all<{ k: string; v: string }>()
    const meta = Object.fromEntries(rows.results.map((r) => [r.k, r.v]))
    if (Number(meta.schema) === MIGRATIONS.length && meta.seed === seedVersion()) return
  } catch {
    // First run: the meta table does not exist yet.
  }
  let version = await currentVersion(db)
  while (version < MIGRATIONS.length) {
    try {
      await db.batch([
        ...MIGRATIONS[version].map((sql) => db.prepare(sql)),
        db.prepare(`INSERT INTO meta (k, v) VALUES ('schema', ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v`).bind(String(version + 1)),
      ])
      version++
    } catch (e) {
      // Two instances can start at the same moment. If the other one finished first, carry on.
      const latest = await currentVersion(db)
      if (latest <= version) throw e
      version = latest
    }
  }
  await seed(db)
}

const seedVersion = () => STARTER_GAMES.map((g) => [g.slug, g.age, g.content, g.score].join(':')).join(',')

/** Puts the starter games on the shelf so the site never opens empty. */
async function seed(db: DB) {
  const t = now()
  const statements = [
    db.prepare(`INSERT OR IGNORE INTO meta (k, v) VALUES ('secret', ?)`).bind(randomId(40)),
    db
      .prepare(`INSERT OR IGNORE INTO users (id, username, role, trusted, bio, created_at) VALUES (?, ?, 'studio', 1, ?, ?)`)
      .bind(STUDIO_ID, STUDIO_NAME, 'The house team. We built the starter games with AI to get the floor open.', t),
  ]
  STARTER_GAMES.forEach((g, i) => {
    const id = `starter-${g.slug}`
    // Staggered so "newest" has a stable order; featured games float to the top until real plays take over.
    const when = t - i * 60
    statements.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO games (id, slug, owner_id, title, description, controls, category, tags, tool, orientation, mobile,
             status, thumb, live_version, featured, hot, created_at, updated_at, published_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Claude', ?, ?, 'published', ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(id, g.slug, STUDIO_ID, g.title, g.description, g.controls, g.category, g.tags.join(','), g.orientation, g.mobile ? 1 : 0,
          `/starter/${g.slug}/cover.webp`, id, g.featured ? 1 : 0, (STARTER_GAMES.length - i) / 1000, when, when, when),
      db
        .prepare('UPDATE games SET age = ?, content = ?, score_mode = ?, score_unit = ? WHERE id = ?')
        .bind(g.age ?? 'everyone', g.content ?? '', ...(g.score ?? ['', '']), id),
      db
        .prepare(`INSERT INTO games_search (id, title, tags, description) SELECT ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM games_search WHERE id = ?)`)
        .bind(id, g.title, g.tags.join(' '), g.description, id),
    )
  })
  statements.push(db.prepare(`INSERT INTO meta (k, v) VALUES ('seed', ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v`).bind(seedVersion()))
  await db.batch(statements)
}
