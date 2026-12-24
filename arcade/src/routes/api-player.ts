import { Hono } from 'hono'
import { getCookie, setCookie } from 'hono/cookie'
import { type AppEnv, type Ctx, Problem } from '../context.ts'
import { allow } from '../lib/auth.ts'
import { gameById, playWeight } from '../lib/games.ts'
import { sendMail } from '../lib/mail.ts'
import { boards, saveScore, showScore } from '../lib/scores.ts'
import { hideIfManyAgree, LEGAL_HOURS, type Reason, reference, REPORT_REASONS, URGENT } from '../lib/takedown.ts'
import { cleanText, now, randomId, today } from '../lib/util.ts'

export const api = new Hono<AppEnv>()

/** "reddit/creators/video-a": which campaign and which ad brought this visitor. */
export const cleanSource = (v: unknown) =>
  typeof v === 'string' ? v.toLowerCase().replace(/[^a-z0-9_./-]+/g, '-').replace(/^[-/]+|[-/]+$/g, '').slice(0, 80) : ''

/** Adds one to a campaign's visits, plays, signups or uploads. Does nothing for ordinary visitors. */
export async function countSource(c: Ctx, field: 'visits' | 'plays' | 'signups' | 'uploads', source = getCookie(c, 'src')) {
  const src = cleanSource(source)
  if (!src) return
  const day = today()
  await c.var.p.db
    .prepare(
      `INSERT INTO sources_daily (day, src, ${field}) SELECT ?1, ?2, 1 WHERE (SELECT COUNT(*) FROM sources_daily WHERE day = ?1) < 300
         OR EXISTS (SELECT 1 FROM sources_daily WHERE day = ?1 AND src = ?2)
       ON CONFLICT (day, src) DO UPDATE SET ${field} = ${field} + 1`,
    )
    .bind(day, src)
    .run()
}

api.post('/visit', async (c) => {
  const src = cleanSource((await c.req.json<{ src?: string }>()).src)
  if (!src) return c.body(null, 204)
  setCookie(c, 'src', src, { path: '/', maxAge: 30 * 86400, sameSite: 'Lax', httpOnly: true, secure: c.var.origin.startsWith('https') })
  if (await allow(c.var.p.db, `visit:${c.var.visitor}:${src}`, 1, 1800)) await countSource(c, 'visits', src)
  return c.body(null, 204)
})

const OUTCOMES = new Set(['shown', 'empty', 'blocked', 'timeout', 'error', 'off'])
const PROVIDERS = new Set(['house', 'google', 'vast', 'off'])

/** Sent once each time a game starts, with what happened in the pre-roll slot. */
api.post('/play', async (c) => {
  const body = await c.req.json<{ game?: string; breaks?: { provider: string; outcome: string }[] }>()
  const { db } = c.var.p
  if (!(await allow(db, `play:${c.var.visitor}`, 60, 600))) return c.body(null, 204)
  const id = String(body.game ?? '')
  const day = today()
  const breaks = (Array.isArray(body.breaks) ? body.breaks : []).slice(0, 3).filter((b) => PROVIDERS.has(b?.provider) && OUTCOMES.has(b?.outcome))
  if (breaks.length) {
    await db.batch(
      breaks.map((b) =>
        db
          .prepare('INSERT INTO breaks_daily (day, provider, outcome, n) VALUES (?, ?, ?, 1) ON CONFLICT (day, provider, outcome) DO UPDATE SET n = n + 1')
          .bind(day, b.provider, b.outcome),
      ),
    )
  }
  // Reloading the same game does not inflate its play count.
  if (await allow(db, `play:${c.var.visitor}:${id}`, 1, 900)) {
    const t = now()
    const hit = await db.prepare(`UPDATE games SET plays = plays + 1, hot = hot + ? WHERE id = ? AND status = 'published'`).bind(playWeight(t), id).run()
    if (hit.meta.changes) {
      await db
        .prepare('INSERT INTO plays_daily (day, game_id, plays) VALUES (?, ?, 1) ON CONFLICT (day, game_id) DO UPDATE SET plays = plays + 1')
        .bind(day, id)
        .run()
      await countSource(c, 'plays')
    }
  }
  return c.body(null, 204)
})

/** Votes work without an account; each browser gets one vote per game. */
api.post('/games/:id/vote', async (c) => {
  const { db } = c.var.p
  const value = Math.sign(Number((await c.req.json<{ value?: number }>()).value) || 0)
  if (!(await allow(db, `vote:${c.var.visitor}`, 200, 3600))) throw new Problem(429, 'That is a lot of votes. Take a break and try again in an hour.')
  let voter = c.var.user ? `u:${c.var.user.id}` : getCookie(c, 'did')
  if (!voter || !/^(u:|d:)?[a-z0-9:-]{10,60}$/.test(voter)) voter = ''
  if (!c.var.user) {
    voter = voter && voter.startsWith('d:') ? voter : `d:${randomId(24)}`
    setCookie(c, 'did', voter, { path: '/', maxAge: 400 * 86400, sameSite: 'Lax', httpOnly: true, secure: c.var.origin.startsWith('https') })
  }
  const id = c.req.param('id')
  if (!(await db.prepare(`SELECT 1 AS x FROM games WHERE id = ? AND status = 'published'`).bind(id).first())) throw new Problem(404, 'Game not found.')
  // A shared address, such as a school, still gets a classroom of votes per game. A script does not get thousands.
  if (!(await allow(db, `vote:${c.var.visitor}:${id}`, 30, 86400))) throw new Problem(429, 'This game already has many votes from your network today.')
  await db.batch([
    // Swaps this voter's old vote for the new one, so the work is the same for ten votes or a million.
    db
      .prepare(
        `UPDATE games SET
           likes = MAX(0, likes + (?2 = 1) - EXISTS (SELECT 1 FROM votes WHERE game_id = ?1 AND voter = ?3 AND value = 1)),
           dislikes = MAX(0, dislikes + (?2 = -1) - EXISTS (SELECT 1 FROM votes WHERE game_id = ?1 AND voter = ?3 AND value = -1)) WHERE id = ?1`,
      )
      .bind(id, value, voter),
    value
      ? db.prepare('INSERT INTO votes (game_id, voter, value) VALUES (?, ?, ?) ON CONFLICT (game_id, voter) DO UPDATE SET value = excluded.value').bind(id, voter, value)
      : db.prepare('DELETE FROM votes WHERE game_id = ? AND voter = ?').bind(id, voter),
    // Pulls games with few votes toward the middle, so one like does not beat a hundred.
    db.prepare('UPDATE games SET rating = CASE WHEN likes + dislikes = 0 THEN 0 ELSE (likes + 3.0) / (likes + dislikes + 6.0) END WHERE id = ?').bind(id),
  ])
  const row = await db.prepare('SELECT likes, dislikes FROM games WHERE id = ?').bind(id).first()
  return c.json({ ...row, value })
})

api.post('/games/:id/favorite', async (c) => {
  if (!c.var.user) throw new Problem(401, 'Log in to keep a favorites list.')
  const { on } = await c.req.json<{ on?: boolean }>()
  const { db } = c.var.p
  await (on
    ? db.prepare('INSERT OR IGNORE INTO favorites (user_id, game_id, created_at) SELECT ?, id, ? FROM games WHERE id = ?').bind(c.var.user.id, now(), c.req.param('id'))
    : db.prepare('DELETE FROM favorites WHERE user_id = ? AND game_id = ?').bind(c.var.user.id, c.req.param('id'))
  ).run()
  return c.json({ on: !!on })
})

api.post('/games/:id/report', async (c) => {
  const body = await c.req.json<{ reason?: string; detail?: string; contact?: string }>()
  if (!(body.reason && body.reason in REPORT_REASONS)) throw new Problem(400, 'Choose a reason.')
  const { p, visitor } = c.var
  if (!(await allow(p.db, `report:${visitor}`, 8, 3600))) throw new Problem(429, 'You have sent several reports. We are on it.')
  const game = await gameById(p.db, c.req.param('id'))
  if (!game) throw new Problem(404, 'Game not found.')
  const id = randomId()
  const urgent = URGENT.has(body.reason)
  await p.db
    .prepare('INSERT INTO reports (id, game_id, reason, detail, contact, visitor, urgent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, game.id, body.reason, cleanText(body.detail, 1000, true), cleanText(body.contact, 120), visitor, urgent ? 1 : 0, now())
    .run()
  if (urgent) {
    await hideIfManyAgree(p, game)
    p.waitUntil(alertOwner(c, body.reason as Reason, game.title, id))
  }
  return c.json({ ok: true, reference: reference(id) })
})

/** Tells the owner about a serious report by email, when email is set up. */
export async function alertOwner(c: Ctx, reason: Reason, what: string, id: string) {
  const { s, p, origin } = c.var
  if (!s.contact_email || !(await allow(p.db, 'alert:owner', 20, 3600))) return
  await sendMail(p, s.contact_email, `Urgent report ${reference(id)}: ${REPORT_REASONS[reason]}`,
    `Someone reported "${what}" for: ${REPORT_REASONS[reason]}.\n\nPlease look at it today. The deadline for intimate images is ${LEGAL_HOURS} hours.\n\n${origin}/admin/reports`)
}

/* ---------- leaderboards ---------- */

async function scoredGame(c: Ctx) {
  const game = await gameById(c.var.p.db, c.req.param('id') ?? '')
  if (!game || game.status !== 'published' || !game.score_mode) throw new Problem(404, 'This game has no leaderboard.')
  return game
}

/**
 * Saves a result for the player who is logged in. The page sends this on the game's behalf: the game
 * itself is sealed off and cannot reach the site. Scores come from the player's own device, so they
 * can never be fully cheat-proof. The game's creator and the site owner can remove any entry.
 */
api.post('/games/:id/score', async (c) => {
  const { user, p } = c.var
  if (!user) throw new Problem(401, 'Log in to put your score on the leaderboard.')
  const body = await c.req.json<{ score?: number; old?: boolean }>()
  const score = Math.round(Number(body.score) * 1000) / 1000
  if (!Number.isFinite(score) || Math.abs(score) > 1e12) throw new Problem(400, 'That is not a score.')
  const game = await scoredGame(c)
  if (!(await allow(p.db, `score:${user.id}:${game.id}`, 60, 600))) throw new Problem(429, 'That is a lot of scores at once. Try again in a few minutes.')
  // Zero means the round never really started. It would win every "lowest is best" board.
  const counts = game.score_mode === 'low' ? score > 0 : score !== 0
  const best = counts ? await saveScore(p.db, game, user.id, score, !body.old) : false
  return c.json({ best, score: showScore(score, game.score_unit), ...(await boards(p.db, game, user.id)) })
})

/** Players can take their own score down. Creators and the owner can remove anyone's from a game. */
api.delete('/games/:id/score/:name', async (c) => {
  const { user, p } = c.var
  if (!user) throw new Problem(401, 'Log in first.')
  const game = await scoredGame(c)
  const player = await p.db.prepare('SELECT id FROM users WHERE username = ?').bind(c.req.param('name')).first<{ id: string }>()
  if (!player || (player.id !== user.id && game.owner_id !== user.id && user.role !== 'admin')) throw new Problem(403, 'You cannot remove that score.')
  await p.db.prepare('DELETE FROM scores WHERE game_id = ? AND user_id = ?').bind(game.id, player.id).run()
  return c.json(await boards(p.db, game, user.id))
})
