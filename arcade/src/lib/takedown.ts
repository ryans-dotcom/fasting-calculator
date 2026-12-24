import type { Ctx } from '../context.ts'
import type { DB, Platform } from '../platform/types.ts'
import { type Game, indexForSearch } from './games.ts'
import { now, sha256Bytes } from './util.ts'

/**
 * Taking games down so that they are really gone: the page, its files, its cover, and any
 * attempt to upload the same pictures again.
 */

export const REPORT_REASONS = {
  sexual: 'Nudity or sexual content',
  child: 'Harms or sexualises a child',
  intimate: 'Shows a real person’s intimate images without consent',
  hate: 'Hate, bullying or threats',
  violent: 'Real or extreme violence, or self-harm',
  illegal: 'Something illegal or a scam',
  copyright: 'Copies someone else’s work',
  rating: 'Wrong age rating',
  scores: 'Cheating or an offensive name on the leaderboard',
  broken: 'The game does not work',
  other: 'Something else',
} as const
export type Reason = keyof typeof REPORT_REASONS

/** Handled first, and hidden automatically when several people agree or nobody looks in time. */
export const URGENT: ReadonlySet<string> = new Set(['sexual', 'child', 'intimate'])
/** US law gives 48 hours for intimate images. The daily tidy-up hides anything older than this. */
export const URGENT_HOURS = 20
export const LEGAL_HOURS = 48
const AGREE = 3
const YEAR = 365 * 86400

const memo = new WeakMap<DB, { at: number; ids: Set<string> }>()

/**
 * Files of withdrawn games are refused even where a copy is still cached. Copies last a day, so
 * recent removals are enough here. Anything not in a cache is checked against the full list below.
 */
export async function isWithdrawn(db: DB, id: string): Promise<boolean> {
  let m = memo.get(db)
  if (!m || Date.now() - m.at > 30_000) {
    const { results } = await db.prepare('SELECT id FROM withdrawn WHERE at > ? ORDER BY at DESC LIMIT 5000').bind(now() - 3 * 86400).all<{ id: string }>()
    memo.set(db, (m = { at: Date.now(), ids: new Set(results.map((r) => r.id)) }))
  }
  return m.ids.has(id)
}

export const everWithdrawn = async (db: DB, id: string) => !!(await db.prepare('SELECT 1 AS x FROM withdrawn WHERE id = ?').bind(id).first())

export async function withdraw(p: Platform, game: Pick<Game, 'id' | 'live_version' | 'next_version'>, note: string) {
  const t = now()
  const ids = [game.id, game.live_version, game.next_version].filter((x): x is string => !!x)
  await p.db.batch([
    p.db.prepare(`UPDATE games SET status = 'removed', featured = 0, note = ?, updated_at = ? WHERE id = ?`).bind(note, t, game.id),
    p.db.prepare('DELETE FROM games_search WHERE id = ?').bind(game.id),
    ...ids.map((id) => p.db.prepare('INSERT OR REPLACE INTO withdrawn (id, at) VALUES (?, ?)').bind(id, t)),
  ])
  memo.delete(p.db)
}

export async function putBack(p: Platform, game: Game) {
  await p.db.batch([
    p.db.prepare(`UPDATE games SET status = 'published', note = '', vetted = 1, updated_at = ? WHERE id = ?`).bind(now(), game.id),
    ...[game.id, game.live_version, game.next_version].filter(Boolean).map((id) => p.db.prepare('DELETE FROM withdrawn WHERE id = ?').bind(id)),
  ])
  memo.delete(p.db)
  await indexForSearch(p.db, game.id)
}

const MEDIA = /\.(png|jpe?g|webp|gif|avif|bmp|svg|mp4|webm|mov|m4v|html?)$/i
/** Files this small are blank pixels and icons that thousands of innocent games share. */
export const worthChecking = (path: string, bytes: number) => MEDIA.test(path) && bytes > 3000 && bytes <= 8_000_000

export async function refuseBlocked(db: DB, hash: string) {
  return !!(await db.prepare('SELECT 1 AS x FROM blocked_files WHERE hash = ?').bind(hash).first())
}

/** Remembers the fingerprints of a removed game's pictures and pages, so exact copies cannot come back. */
export async function blockCopies(c: Ctx, game: Game, reason: string) {
  const { db, files } = c.var.p
  const versions = [game.live_version, game.next_version].filter((v): v is string => !!v && !v.startsWith('starter-'))
  const hashes = new Set<string>()
  for (const v of versions) {
    const rows = await db.prepare(`SELECT hash FROM files WHERE version_id = ? AND hash != '' LIMIT 500`).bind(v).all<{ hash: string }>()
    for (const r of rows.results) hashes.add(r.hash)
  }
  for (const thumb of [game.thumb, game.next_thumb]) {
    if (!thumb.startsWith('/media/')) continue
    const cover = await files.get(thumb.slice(7))
    if (cover) hashes.add(await sha256Bytes(await new Response(cover.body as BodyInit).arrayBuffer()))
  }
  if (hashes.size) await db.batch([...hashes].map((h) => db.prepare('INSERT OR IGNORE INTO blocked_files (hash, reason, at) VALUES (?, ?, ?)').bind(h, reason, now())))
}

/** The law asks sites to keep reported child abuse material for a year for investigators, out of public reach. */
export const hold = (db: DB, gameId: string) => db.prepare('UPDATE games SET hold_until = ? WHERE id = ?').bind(now() + YEAR, gameId).run()

/** Three different visitors reporting the same serious problem hides a game until the owner has looked. */
export async function hideIfManyAgree(p: Platform, game: Game) {
  if (game.status !== 'published' || game.vetted || game.owner_role === 'studio') return false
  const row = await p.db
    .prepare(`SELECT COUNT(DISTINCT visitor) AS n FROM reports WHERE game_id = ? AND status = 'open' AND urgent = 1 AND created_at > ?`)
    .bind(game.id, now() - 2 * 86400)
    .first<{ n: number }>()
  if (row!.n < AGREE) return false
  await withdraw(p, game, HIDDEN_NOTE)
  return true
}

export const HIDDEN_NOTE = 'Hidden while we look into a report.'

/** Part of the daily tidy-up: the reports with a legal deadline are settled on the side of caution when nobody answers. */
export async function hideOverdue(p: Platform) {
  const { results } = await p.db
    .prepare(
      `SELECT DISTINCT g.id, g.live_version, g.next_version FROM reports r JOIN games g ON g.id = r.game_id
       WHERE r.status = 'open' AND r.reason IN ('intimate', 'child') AND r.created_at < ? AND g.status = 'published' AND g.vetted = 0 AND g.id NOT LIKE 'starter-%' LIMIT 50`,
    )
    .bind(now() - URGENT_HOURS * 3600)
    .all<Game>()
  for (const game of results) await withdraw(p, game, HIDDEN_NOTE)
}

/** Short number a person can quote, such as R-7K2M9Q. */
export const reference = (id: string) => `R-${id.slice(1, 7).toUpperCase()}`
