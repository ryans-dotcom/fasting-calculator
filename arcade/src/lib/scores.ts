import type { DB } from '../platform/types.ts'
import { now } from './util.ts'

/**
 * Leaderboards. Every player has at most two rows per game: their best this week and their
 * best ever (stored as week 0), so a board stays small however often people play.
 */

export const ALL_TIME = 0
/** Weeks start on Monday, UTC. */
export const thisWeek = (t = now()) => Math.floor((t - 345600) / 604800) + 1
const TOP = 10
/** Ranks past this are shown as "1000+", so a huge board never costs a huge query. */
export const RANK_LIMIT = 1000

export type ScoreMode = '' | 'high' | 'low'
export interface Scored { id: string; score_mode: ScoreMode; score_unit: string }
export interface Line { name: string; score: string; mine?: boolean }
export interface Board { top: Line[]; me: { rank: string; score: string } | null }
export interface Boards { week: Board; all: Board }

/** "seconds" becomes 1:23.4, everything else is a number with its unit. */
export function showScore(score: number, unit: string): string {
  if (/^(s|sec|secs|seconds?|time)$/i.test(unit)) {
    const m = Math.floor(score / 60)
    const s = Math.round((score - m * 60) * 10) / 10
    const text = Number.isInteger(s) ? String(s) : s.toFixed(1)
    return m ? `${m}:${s < 10 ? '0' : ''}${text}` : `${text} s`
  }
  const n = score.toLocaleString('en-US', { maximumFractionDigits: 2 })
  return unit ? `${n} ${score === 1 ? unit.replace(/([a-z]{2,})s$/i, '$1') : unit}` : n
}

const order = (mode: ScoreMode) => (mode === 'low' ? 'ASC' : 'DESC')

async function board(db: DB, g: Scored, week: number, userId?: string): Promise<Board> {
  const [top, mine] = await Promise.all([
    db
      .prepare(
        `SELECT s.user_id, u.username, s.score FROM scores s JOIN users u ON u.id = s.user_id
         WHERE s.game_id = ? AND s.week = ? AND u.banned = 0 ORDER BY s.score ${order(g.score_mode)}, s.at LIMIT ${TOP}`,
      )
      .bind(g.id, week)
      .all<{ user_id: string; username: string; score: number }>(),
    userId ? db.prepare('SELECT score, at FROM scores WHERE game_id = ? AND week = ? AND user_id = ?').bind(g.id, week, userId).first<{ score: number; at: number }>() : null,
  ])
  let me: Board['me'] = null
  if (mine) {
    const place = top.results.findIndex((r) => r.user_id === userId)
    let rank = place + 1
    if (place < 0) {
      const better = g.score_mode === 'low' ? '<' : '>'
      rank = 1 + (await db
        .prepare(`SELECT COUNT(*) AS n FROM (SELECT 1 FROM scores WHERE game_id = ?1 AND week = ?2 AND (score ${better} ?3 OR (score = ?3 AND at < ?4)) LIMIT ${RANK_LIMIT})`)
        .bind(g.id, week, mine.score, mine.at)
        .first<{ n: number }>())!.n
    }
    me = { rank: rank > RANK_LIMIT ? `${RANK_LIMIT}+` : String(rank), score: showScore(mine.score, g.score_unit) }
  }
  return { top: top.results.map((r) => ({ name: r.username, score: showScore(r.score, g.score_unit), ...(r.user_id === userId && { mine: true }) })), me }
}

export async function boards(db: DB, g: Scored, userId?: string): Promise<Boards> {
  const [week, all] = await Promise.all([board(db, g, thisWeek(), userId), board(db, g, ALL_TIME, userId)])
  return { week, all }
}

/** Keeps a score if it beats the player's own. Returns whether it set a new personal best, ever or this week. */
export async function saveScore(db: DB, g: Scored, userId: string, score: number, fresh = true): Promise<boolean> {
  const better = g.score_mode === 'low' ? '<' : '>'
  const results = await Promise.all(
    (fresh ? [ALL_TIME, thisWeek()] : [ALL_TIME]).map((week) =>
      db
        .prepare(
          `INSERT INTO scores (game_id, week, user_id, score, at) VALUES (?, ?, ?, ?, ?)
           ON CONFLICT (game_id, week, user_id) DO UPDATE SET score = excluded.score, at = excluded.at WHERE excluded.score ${better} scores.score`,
        )
        .bind(g.id, week, userId, score, now())
        .run(),
    ),
  )
  return results.some((r) => r.meta.changes > 0)
}

export interface MyScore { id: string; slug: string; title: string; thumb: string; score: number; score_unit: string; at: number }

export const scoresOf = async (db: DB, userId: string, limit = 60) =>
  (
    await db
      .prepare(
        `SELECT g.id, g.slug, g.title, g.thumb, g.score_unit, s.score, s.at FROM scores s JOIN games g ON g.id = s.game_id
         WHERE s.user_id = ? AND s.week = 0 AND g.status = 'published' AND g.score_mode != '' ORDER BY s.at DESC LIMIT ?`,
      )
      .bind(userId, limit)
      .all<MyScore>()
  ).results

export interface Leader { id: string; slug: string; title: string; thumb: string; score_unit: string; best: string | null }

/** The player on top of each popular game's board, for the leaderboards page. */
export async function leaders(db: DB, week: number, limit = 24) {
  const best = (dir: 'ASC' | 'DESC') =>
    `(SELECT u.username || '|' || s.score FROM scores s JOIN users u ON u.id = s.user_id WHERE s.game_id = g.id AND s.week = ?1 AND u.banned = 0 ORDER BY s.score ${dir}, s.at LIMIT 1)`
  const { results } = await db
    .prepare(
      `SELECT g.id, g.slug, g.title, g.thumb, g.score_unit, CASE WHEN g.score_mode = 'low' THEN ${best('ASC')} ELSE ${best('DESC')} END AS best
       FROM games g WHERE g.status = 'published' AND g.score_mode != '' ORDER BY g.hot DESC LIMIT ?2`,
    )
    .bind(week, limit)
    .all<Leader>()
  return results.map((g) => {
    const [name, score] = g.best?.split('|') ?? []
    return { ...g, leader: name ? { name, score: showScore(Number(score), g.score_unit) } : null }
  })
}
