import { Hono } from 'hono'
import type { Child } from 'hono/jsx'
import { type AppEnv, type Ctx, Problem } from '../context.ts'
import { createReset } from '../lib/auth.ts'
import { type Game, gameById, indexForSearch } from '../lib/games.ts'
import { categoryById } from '../lib/categories.ts'
import { ageOf, CONTENT, contentList } from '../lib/content.ts'
import { sendMail } from '../lib/mail.ts'
import { DEFAULT_SETTINGS, normalizeAdsenseClient, saveSettings, type Settings } from '../lib/settings.ts'
import { blockCopies, HIDDEN_NOTE, hold, LEGAL_HOURS, putBack, type Reason, reference, REPORT_REASONS, withdraw } from '../lib/takedown.ts'
import { cleanText, compact, now, plural, today } from '../lib/util.ts'
import { Page } from '../views/layout.tsx'
import { coverOf } from '../views/parts.tsx'
import { deleteUser } from './accounts.tsx'
import { deleteGame, dropVersion, goLive } from './api-creator.ts'
import { FRAME_ALLOW, gameFileUrl, isIsolated, sandboxFor } from './game-files.ts'

export const admin = new Hono<AppEnv>()

admin.use('*', async (c, next) => {
  if (!c.var.user) return c.redirect('/login?next=/admin')
  if (c.var.user.role !== 'admin') throw new Problem(403, 'This page is for the site owner.')
  await next()
})

/** New games and updates, plus covers and text that changed on a live game since the owner approved it. */
const QUEUE = `FROM games g JOIN users u ON u.id = g.owner_id LEFT JOIN versions v ON v.id = g.next_version AND v.status = 'submitted'
  WHERE (v.id IS NOT NULL AND g.status IN ('pending', 'published', 'rejected')) OR (g.status = 'published' AND (g.next_thumb != '' OR g.edited = 1))`

/** What exactly is being approved. If the creator changes anything after the owner opened the list, this no longer matches. */
const seenAs = (g: { updated_at: number; next_thumb: string }, version: string | null) => [version ?? '', g.next_thumb, g.updated_at].join('|')

const TABS = [
  ['/admin', 'Overview'], ['/admin/review', 'Review'], ['/admin/games', 'Games'], ['/admin/reports', 'Reports'],
  ['/admin/people', 'People'], ['/admin/ads', 'Ads'], ['/admin/campaigns', 'Campaigns'], ['/admin/settings', 'Settings'],
]

async function Shell({ c, title, lead, scripts, children }: { c: Ctx; title: string; lead?: Child; scripts?: string[]; children: Child }) {
  const { db } = c.var.p
  const n = await db.prepare(`SELECT (SELECT COUNT(*) ${QUEUE}) AS review, (SELECT COUNT(*) FROM reports WHERE status = 'open') AS reports`).first<{ review: number; reports: number }>()
  const path = new URL(c.req.url).pathname
  return (
    <Page c={c} title={`${title} | Admin`} hidden wide scripts={scripts}>
      <nav class="admintabs" aria-label="Admin">
        {TABS.map(([href, label]) => {
          const count = label === 'Review' ? n!.review : label === 'Reports' ? n!.reports : 0
          return <a href={href} aria-current={path === href ? 'page' : undefined}>{label}{count > 0 && <b>{count}</b>}</a>
        })}
      </nav>
      <div class="head"><h1>{title}</h1>{lead && <p>{lead}</p>}</div>
      {c.req.query('saved') && <p class="notice" role="status">Saved. Visitors see changes within a minute.</p>}
      {children}
    </Page>
  )
}

/** Daily plays as thin bars. Hover or focus shows the exact number; the table below has them all. */
const PlaysChart = ({ days }: { days: { day: string; plays: number }[] }) => {
  const max = Math.max(1, ...days.map((d) => d.plays))
  const label = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
  const top = days.reduce((a, b) => (b.plays > a.plays ? b : a), days[0])
  return (
    <figure class="bars">
      <div class="bars__plot">
        {days.map((d) => (
          <div class="bars__col" tabindex={0} aria-label={`${label(d.day)}: ${d.plays} plays`}>
            <span class="bars__tip">{label(d.day)}<b>{d.plays.toLocaleString('en-US')}</b></span>
            {d === top && d.plays > 0 && <span class="bars__max">{compact(d.plays)}</span>}
            <i style={`height:${(d.plays / max) * 100}%`}></i>
          </div>
        ))}
      </div>
      <div class="bars__axis"><span>{label(days[0].day)}</span><span>{label(days[days.length - 1].day)}</span></div>
      <details><summary>Show as a table</summary><table><thead><tr><th>Day</th><th>Plays</th></tr></thead><tbody>{days.map((d) => <tr><td>{label(d.day)}</td><td>{d.plays}</td></tr>)}</tbody></table></details>
    </figure>
  )
}

function launchList(c: Ctx, real: { games: number }) {
  const { s, origin, p } = c.var
  const host = new URL(origin).hostname
  const ownDomain = !/^(localhost|[\d.]+|\[.*)$/.test(host) && !host.endsWith('.workers.dev')
  return [
    [ownDomain, 'Connect your own domain', <>Ad networks only approve sites on their own domain. You are on <code>{host}</code>. See “Domain” in the hosting guide.</>],
    [!!s.contact_email && !!s.operator_name, 'Add your contact email and name', <>They appear on the contact, privacy and copyright pages. <a href="/admin/settings">Settings</a></>],
    [!!s.law_place, 'Say which law applies', <>One line for the terms, such as “the State of Ohio, United States”. <a href="/admin/settings">Settings</a></>],
    [!!s.dmca_agent, 'Register a copyright agent ($6)', <>US law only protects you from other people’s copying if you register at <a href="https://www.copyright.gov/dmca-directory/" rel="noopener">copyright.gov</a>. Then paste the same details under <a href="/admin/settings">Settings</a>.</>],
    [isIsolated(p), 'Give games their own address', 'Each game gets a private subdomain, so Unity games load faster and more engines work. See “Games address” in the hosting guide.'],
    [real.games >= 20, `Publish 20 or more games (${real.games} so far)`, 'Google turns down sites that look thin. Twenty good games is a sensible point to apply.'],
    [!!s.adsense_client, 'Add your AdSense publisher ID', <>Apply at adsense.google.com, then paste the ID under <a href="/admin/ads">Ads</a>.</>],
    [s.preroll === 'google' || s.preroll === 'vast', 'Switch the pre-roll to a paying network', <>Until then your own promos play before each game. <a href="/admin/ads">Ads</a></>],
  ] as [boolean, string, Child][]
}

admin.get('/', async (c) => {
  const { db } = c.var.p
  const since = today(-13)
  const [totals, rows, breaks, top] = await Promise.all([
    db
      .prepare(
        `SELECT (SELECT COUNT(*) FROM games WHERE status = 'published') AS games, (SELECT COUNT(*) FROM users WHERE role != 'studio') AS people,
           (SELECT COALESCE(SUM(plays), 0) FROM plays_daily WHERE day = ?1) AS today, (SELECT COALESCE(SUM(plays), 0) FROM plays_daily WHERE day >= ?2) AS week`,
      )
      .bind(today(), today(-6))
      .first<{ games: number; people: number; today: number; week: number }>(),
    db.prepare('SELECT day, SUM(plays) AS plays FROM plays_daily WHERE day >= ? GROUP BY day').bind(since).all<{ day: string; plays: number }>(),
    db.prepare(`SELECT provider, outcome, SUM(n) AS n FROM breaks_daily WHERE day >= ? GROUP BY provider, outcome`).bind(today(-6)).all<{ provider: string; outcome: string; n: number }>(),
    db
      .prepare(`SELECT g.title, g.slug, SUM(d.plays) AS plays FROM plays_daily d JOIN games g ON g.id = d.game_id WHERE d.day >= ? GROUP BY g.id ORDER BY plays DESC LIMIT 8`)
      .bind(today(-6))
      .all<{ title: string; slug: string; plays: number }>(),
  ])
  const byDay = new Map(rows.results.map((r) => [r.day, r.plays]))
  const days = Array.from({ length: 14 }, (_, i) => ({ day: today(i - 13), plays: byDay.get(today(i - 13)) ?? 0 }))
  const count = (provider: string, outcome?: string) => breaks.results.filter((b) => b.provider === provider && (!outcome || b.outcome === outcome)).reduce((n, b) => n + b.n, 0)
  const todo = launchList(c, totals!)
  const left = todo.filter(([done]) => !done).length
  return c.html(
    <Shell c={c} title="Overview">
      <div class="stats">
        <div><span>Plays today</span><strong>{compact(totals!.today)}</strong></div>
        <div><span>Plays, last 7 days</span><strong>{compact(totals!.week)}</strong></div>
        <div><span>Games live</span><strong>{compact(totals!.games)}</strong></div>
        <div><span>Accounts</span><strong>{compact(totals!.people)}</strong></div>
      </div>
      <div class="cols">
        <section class="panel"><h2>Plays per day</h2><PlaysChart days={days} /></section>
        <section class="panel">
          <h2>Launch list</h2>
          <p>{left === 0 ? 'Everything is in place.' : `${plural(left, 'step')} left.`}</p>
          <ul class="todo">{todo.map(([done, title, how]) => <li class={done ? 'done' : ''}><strong>{title}</strong>{!done && <p>{how}</p>}</li>)}</ul>
        </section>
        <section class="panel">
          <h2>Pre-rolls, last 7 days</h2>
          <table>
            <thead><tr><th>Source</th><th>Requested</th><th>Shown</th><th>No ad</th><th>Blocked</th></tr></thead>
            <tbody>
              {[['google', 'Google'], ['vast', 'Video tag'], ['house', 'Your promos']].map(([id, name]) => (
                <tr><td>{name}</td><td>{count(id)}</td><td>{count(id, 'shown')}</td><td>{count(id, 'empty') + count(id, 'timeout') + count(id, 'error')}</td><td>{count(id, 'blocked')}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
        <section class="panel">
          <h2>Top games, last 7 days</h2>
          {top.results.length ? <table><tbody>{top.results.map((g) => <tr><td><a href={`/game/${g.slug}`}>{g.title}</a></td><td>{compact(g.plays)}</td></tr>)}</tbody></table> : <p>No plays yet.</p>}
        </section>
      </div>
    </Shell>,
  )
})

admin.get('/review', async (c) => {
  const { db } = c.var.p
  const items = (
    await db
      .prepare(`SELECT g.*, u.username AS owner, u.created_at AS joined, v.id AS waiting, v.entry, v.bytes, v.file_count, v.hits, (SELECT COUNT(*) FROM games y WHERE y.owner_id = u.id AND y.status = 'removed') AS strikes, (SELECT COUNT(*) FROM games x WHERE x.owner_id = u.id AND x.status = 'published') AS live ${QUEUE} ORDER BY g.updated_at LIMIT 30`)
      .all<Game & { joined: number; waiting: string | null; entry: string; bytes: number; file_count: number; live: number; hits: string | null; strikes: number }>()
  ).results
  return c.html(
    <Shell c={c} title="Review" lead={items.length ? <>Play each game for a minute before it goes live. Look for nudity, hate, copied characters and a truthful age rating. <a href="/guidelines" target="_blank">Content rules</a></> : undefined} scripts={['/js/admin.js']}>
      {c.req.query('changed') && <p class="notice notice--bad" role="alert">That game changed while you were looking at it, so nothing was approved. Please check it again.</p>}
      {items.length === 0 && <p class="empty">Nothing is waiting. New uploads from people you have not approved before will appear here.</p>}
      {items.map((g) => (
        <section class="panel review">
          {g.waiting ? (
            <div class="review__play" data-review={gameFileUrl(c.var.p, g.id, g.waiting, g.entry)} data-sandbox={sandboxFor(c.var.p)} data-allow={FRAME_ALLOW}>
              <img src={g.next_thumb || coverOf(g)} alt="" /><button type="button" class="playbtn">Test play</button>
            </div>
          ) : (
            <div class="review__play"><img src={g.next_thumb || coverOf(g)} alt={g.next_thumb ? 'The new cover' : 'The cover'} /></div>
          )}
          <div>
            <h2>{g.title}{g.status === 'published' && (g.waiting ? ' (update)' : g.next_thumb ? ' (new cover)' : ' (new text)')}</h2>
            <p>By <a href={`/by/${g.owner}`}>{g.owner}</a>, {plural(g.live, 'game')} live. {categoryById(g.category)?.name}.{g.waiting && <> {plural(g.file_count, 'file')}, {g.bytes < 1e6 ? `${Math.ceil(g.bytes / 1e3)} KB` : `${(g.bytes / 1e6).toFixed(1)} MB`}.</>}</p>
            {g.next_thumb && <p class="notice">The picture shown here is new. Players still see the old one until you approve it.</p>}
            {g.edited === 1 && <p class="notice">The creator changed the text or age rating after you approved this game. It is already showing. <a href={`/game/${g.slug}`} target="_blank">See the page</a> or <a href={`/dashboard/game/${g.id}`} target="_blank">change it yourself</a>.</p>}
            <p><strong>{ageOf(g.age).label}.</strong> {contentList(g.content).map((k) => CONTENT[k].label).join(', ') || 'Nothing sensitive declared'}. {g.score_mode ? `Leaderboard: ${g.score_mode === 'low' ? 'lowest' : 'highest'} wins.` : 'No leaderboard.'}</p>
            {g.strikes > 0 && <p class="notice notice--bad">{g.owner} has had {plural(g.strikes, 'game')} taken down before.</p>}
            {g.hits && <div class="notice notice--bad"><strong>The word check found something to look at:</strong><ul>{g.hits.split('\n').map((h) => <li>{h}</li>)}</ul></div>}
            {g.description && <p class="pre">{g.description}</p>}
            {g.prompt && <details><summary>The prompt they published</summary><p class="pre">{g.prompt}</p></details>}
            <form method="post" action={`/admin/review/${g.id}`}>
              <input type="hidden" name="seen" value={seenAs(g, g.waiting)} />
              <label class="choice"><input type="checkbox" name="trust" value="1" />Trust {g.owner}: publish their future games without review</label>
              <label class="field"><span>Note to the creator (needed when sending back)</span><textarea name="note" rows={2} maxlength={400}></textarea></label>
              <button class="btn btn--ticket" name="verdict" value="approve">Approve</button>
              {(g.waiting || g.next_thumb) && <button class="btn" name="verdict" value="reject">Send back</button>}
              {g.status === 'published' && <button class="btn btn--danger" name="verdict" value="down">Take the game down</button>}
            </form>
          </div>
        </section>
      ))}
    </Shell>,
  )
})

admin.post('/review/:id', async (c) => {
  const f = await c.req.parseBody()
  const game = await gameById(c.var.p.db, c.req.param('id'))
  if (!game) return c.redirect('/admin/review')
  const { db, files } = c.var.p
  const waiting = game.next_version && (await db.prepare(`SELECT id FROM versions WHERE id = ? AND status = 'submitted'`).bind(game.next_version).first<{ id: string }>())
  // Only what the owner saw can be approved, never something uploaded a moment later.
  if (f.seen !== seenAs(game, waiting ? waiting.id : null)) return c.redirect('/admin/review?changed=1')
  const drop = (thumb: string) => { if (thumb.startsWith('/media/')) c.var.p.waitUntil(files.deletePrefix(thumb.slice(7))) }
  if (f.verdict === 'approve') {
    if (waiting) await goLive(c, game)
    if (game.next_thumb) {
      await db.prepare(`UPDATE games SET thumb = next_thumb, next_thumb = '' WHERE id = ?`).bind(game.id).run()
      drop(game.thumb)
    }
    await db.prepare(`UPDATE games SET edited = 0, note = '' WHERE id = ?`).bind(game.id).run()
    if (f.trust) await db.prepare('UPDATE users SET trusted = 1 WHERE id = ?').bind(game.owner_id).run()
  } else if (f.verdict === 'down') {
    await withdraw(c.var.p, game, cleanText(f.note, 400) || 'It broke the content rules.')
    await closeReports(c, `game_id = ?`, game.id, 'removed')
  } else {
    const note = cleanText(f.note, 400) || 'This version does not follow the content rules or did not load. Please fix it and upload again.'
    if (waiting) await dropVersion(c, waiting.id)
    drop(game.next_thumb)
    await db
      .prepare(`UPDATE games SET status = CASE WHEN live_version IS NULL THEN 'rejected' ELSE status END, next_version = CASE WHEN next_version = ? THEN NULL ELSE next_version END,
                  next_thumb = '', edited = 0, note = ?, updated_at = ? WHERE id = ?`)
      .bind(waiting ? waiting.id : '', note, now(), game.id)
      .run()
  }
  return c.redirect('/admin/review')
})

admin.get('/games', async (c) => {
  const q = cleanText(c.req.query('q'), 60)
  const rows = (
    await c.var.p.db
      .prepare(
        `SELECT g.*, u.username AS owner FROM games g JOIN users u ON u.id = g.owner_id
         WHERE g.status IN ('published', 'removed', 'rejected', 'pending') AND (?1 = '' OR g.title LIKE '%' || ?1 || '%' OR u.username LIKE '%' || ?1 || '%') ORDER BY g.featured DESC, g.created_at DESC LIMIT 200`,
      )
      .bind(q.replace(/[%_]/g, ''))
      .all<Game>()
  ).results
  return c.html(
    <Shell c={c} title="Games" lead="Featured games lead the home page. The one people are playing most gets the large spot.">
      <form class="inline"><input name="q" type="search" value={q} placeholder="Title or creator" aria-label="Find a game" /><button class="btn">Find</button></form>
      <div class="scroll"><table class="big">
        <thead><tr><th>Game</th><th>Creator</th><th>Status</th><th>Plays</th><th>Votes</th><th></th></tr></thead>
        <tbody>
          {rows.map((g) => (
            <tr>
              <td><a href={`/game/${g.slug}`}>{g.title}</a>{g.featured ? ' ★' : ''}</td>
              <td><a href={`/by/${g.owner}`}>{g.owner}</a></td>
              <td><span class={`status status--${g.status}`}>{g.status}</span></td>
              <td>{compact(g.plays)}</td>
              <td>{g.likes} / {g.dislikes}</td>
              <td>
                <form method="post" action={`/admin/games/${g.id}`} class="inline">
                  {g.status === 'published' && <button class="btn" name="do" value={g.featured ? 'unfeature' : 'feature'}>{g.featured ? 'Unfeature' : 'Feature'}</button>}
                  {g.status === 'published' && <a class="btn" href={`/dashboard/game/${g.id}`}>Edit</a>}
                  {g.status === 'published' && <button class="btn" name="do" value="remove">Take down</button>}
                  {g.status === 'removed' && g.live_version && <button class="btn" name="do" value="restore">Restore</button>}
                  {g.status !== 'published' && !g.id.startsWith('starter-') && <button class="btn btn--danger" name="do" value="delete">Delete files</button>}
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </Shell>,
  )
})

admin.post('/games/:id', async (c) => {
  const f = await c.req.parseBody()
  const { db } = c.var.p
  const game = await gameById(db, c.req.param('id'))
  if (!game) return c.redirect('/admin/games')
  const set = (sql: string, ...args: unknown[]) => db.prepare(`UPDATE games SET ${sql}, updated_at = ? WHERE id = ?`).bind(...args, now(), game.id).run()
  if (f.do === 'feature') await set('featured = 1')
  if (f.do === 'unfeature') await set('featured = 0')
  if (f.do === 'remove') await withdraw(c.var.p, game, cleanText(f.note, 400) || 'It broke the content rules.')
  if (f.do === 'restore' && game.live_version) await putBack(c.var.p, game)
  if (f.do === 'delete' && game.status !== 'published' && !game.id.startsWith('starter-')) await deleteGame(c, game)
  else await indexForSearch(db, game.id)
  if (f.do === 'remove') await closeReports(c, `game_id = ?`, game.id, 'removed')
  return c.redirect(typeof f.back === 'string' && f.back.startsWith('/admin') ? f.back : '/admin/games')
})

interface Report {
  id: string; game_id: string; reason: Reason; detail: string; contact: string; name: string; url: string; urgent: number; created_at: number
  title: string | null; slug: string; game_status: string; note: string; owner: string; strikes: number
}

/** Closes reports and writes to the people who left an address, when email is set up. */
async function closeReports(c: Ctx, where: string, value: string, outcome: 'removed' | 'kept' | 'handled') {
  const { p, s } = c.var
  const rows = (await p.db.prepare(`SELECT id, contact, reason FROM reports WHERE status = 'open' AND ${where}`).bind(value).all<{ id: string; contact: string; reason: Reason }>()).results
  await p.db.prepare(`UPDATE reports SET status = 'closed', outcome = ?, closed_at = ? WHERE status = 'open' AND ${where}`).bind(outcome, now(), value).run()
  for (const r of rows.filter((x) => x.contact).slice(0, 20)) p.waitUntil(sendMail(p, r.contact, `Your report ${reference(r.id)} to ${s.site_name}`, answer(c, r.id, outcome)))
}

const answer = (c: Ctx, id: string, outcome: string) =>
  `Hello,\n\nThank you for your report ${reference(id)}. ${
    outcome === 'removed' ? 'We have removed the content you told us about, and blocked exact copies of it.'
    : outcome === 'kept' ? 'We looked at it carefully and did not find that it breaks the law or our rules, so it stays online. If we missed something, please reply and tell us what to look at.'
    : 'We have dealt with it.'
  }\n\n${c.var.s.operator_name || c.var.s.site_name}`

admin.get('/reports', async (c) => {
  const rows = (
    await c.var.p.db
      .prepare(
        `SELECT r.*, g.title, g.slug, g.status AS game_status, g.note, u.username AS owner,
           (SELECT COUNT(*) FROM games x WHERE x.owner_id = g.owner_id AND x.status = 'removed' AND x.id != g.id) AS strikes
         FROM reports r LEFT JOIN games g ON g.id = r.game_id LEFT JOIN users u ON u.id = g.owner_id
         WHERE r.status = 'open' ORDER BY r.urgent DESC, r.created_at LIMIT 100`,
      )
      .all<Report>()
  ).results
  const mailReady = !!(c.var.p.config.resendKey && c.var.p.config.mailFrom)
  return c.html(
    <Shell c={c} title="Reports" lead="Serious reports come first. Check this page once a day: US law gives you 48 hours to remove intimate images after a valid request.">
      {rows.length === 0 && <p class="empty">No open reports.</p>}
      {rows.map((r) => {
        const left = Math.ceil(LEGAL_HOURS - (now() - r.created_at) / 3600)
        const hidden = r.game_status === 'removed'
        return (
          <section class={r.urgent ? 'panel report report--urgent' : 'panel report'}>
            <h2>{r.title ? hidden ? r.title : <a href={`/game/${r.slug}`}>{r.title}</a> : 'No matching game'}</h2>
            <p>
              <strong>{REPORT_REASONS[r.reason] ?? r.reason}</strong>. {reference(r.id)}, {new Date(r.created_at * 1000).toUTCString().slice(5, 22)}.
              {r.urgent === 1 && <b class="report__clock"> {left > 0 ? `Decide within ${plural(left, 'hour')}` : 'Past the 48 hours. Decide now.'}</b>}
            </p>
            {hidden && <p class="notice">{r.note === HIDDEN_NOTE ? 'The site hid this game by itself until you decide.' : 'This game is already down.'}</p>}
            {r.reason === 'child' && (
              <div class="notice notice--bad">
                <strong>If this shows sexual content with a child, do these three things:</strong>
                <ol>
                  <li>Do not download, copy, share or keep opening it. Press “Take it down”. The files are locked away for a year, as the law asks.</li>
                  <li>Report it at <a href="https://report.cybertip.org" rel="noopener" target="_blank">report.cybertip.org</a> as soon as you can. For site owners this is a legal duty.</li>
                  <li>Then close the creator’s account under <a href={`/admin/people?q=${r.owner ?? ''}`}>People</a>. Do not erase it.</li>
                </ol>
              </div>
            )}
            {r.detail && <p class="pre">{r.detail}</p>}
            {r.url && <p class="pre note">{r.url}</p>}
            {(r.name || r.contact) && <p>From {[r.name, r.contact].filter(Boolean).join(', ')}{r.contact && !mailReady && <>. <a href={`mailto:${r.contact}?subject=${encodeURIComponent(`Your report ${reference(r.id)}`)}&body=${encodeURIComponent(answer(c, r.id, hidden ? 'removed' : 'kept'))}`}>Write to them</a> with your decision</>}</p>}
            {r.strikes > 0 && <p class="notice notice--bad">{r.owner} has had {plural(r.strikes, 'other game')} taken down.</p>}
            <form method="post" action={`/admin/reports/${r.id}`} class="inline">
              {r.title && !hidden && <button class="btn btn--danger" name="do" value="down">Take it down</button>}
              {r.title && !hidden && <button class="btn" name="do" value="keep">Leave it online</button>}
              {r.title && hidden && <button class="btn btn--danger" name="do" value="down">Keep it down</button>}
              {r.title && hidden && <button class="btn" name="do" value="back">Put it back online</button>}
              {!r.title && <button class="btn" name="do" value="handled">Mark as handled</button>}
            </form>
          </section>
        )
      })}
    </Shell>,
  )
})

const REMOVAL_NOTE: Partial<Record<Reason, string>> = {
  sexual: 'Nudity and sexual content are not allowed here.',
  child: 'It broke the child safety rules.',
  intimate: 'It showed a real person’s intimate images without consent.',
  hate: 'It broke the rules on hate, bullying and threats.',
  violent: 'It broke the rules on real or extreme violence.',
  illegal: 'It broke the law or put players at risk.',
  copyright: 'The owner of the work it uses asked us to remove it. See the copyright page for how to answer.',
}

admin.post('/reports/:id', async (c) => {
  const f = await c.req.parseBody()
  const { p } = c.var
  const report = await p.db.prepare('SELECT id, game_id, reason FROM reports WHERE id = ?').bind(c.req.param('id')).first<{ id: string; game_id: string; reason: Reason }>()
  if (!report) return c.redirect('/admin/reports')
  const game = report.game_id ? await gameById(p.db, report.game_id) : null
  if (game && f.do === 'down') {
    await withdraw(p, game, REMOVAL_NOTE[report.reason] ?? 'It broke the content rules.')
    if (report.reason === 'child') await hold(p.db, game.id)
    if (['sexual', 'child', 'intimate', 'hate', 'copyright', 'illegal'].includes(report.reason)) await blockCopies(c, game, report.reason)
    await closeReports(c, 'game_id = ?', game.id, 'removed')
  } else if (game && f.do === 'back' && game.live_version) {
    await putBack(p, game)
    await closeReports(c, 'game_id = ?', game.id, 'kept')
  } else if (f.do === 'keep') {
    if (game) await p.db.prepare('UPDATE games SET vetted = 1 WHERE id = ?').bind(game.id).run()
    await closeReports(c, 'id = ?', report.id, 'kept')
  } else if (f.do === 'handled') await closeReports(c, 'id = ?', report.id, 'handled')
  return c.redirect('/admin/reports')
})

admin.get('/people', async (c) => {
  const q = cleanText(c.req.query('q'), 60)
  const rows = (
    await c.var.p.db
      .prepare(
        `SELECT u.*, (SELECT COUNT(*) FROM games g WHERE g.owner_id = u.id AND g.status = 'published') AS games FROM users u
         WHERE u.role != 'studio' AND (?1 = '' OR u.username LIKE '%' || ?1 || '%' OR u.email LIKE '%' || ?1 || '%') ORDER BY u.created_at DESC LIMIT 200`,
      )
      .bind(q.replace(/[%_]/g, ''))
      .all<{ id: string; username: string; email: string; role: string; trusted: number; banned: number; src: string; created_at: number; games: number }>()
  ).results
  const link = c.req.query('reset')
  return c.html(
    <Shell c={c} title="People">
      {link && <p class="notice">Send this link to them. It works once, for one hour: <code>{`${c.var.origin}/reset?token=${cleanText(link, 60)}`}</code></p>}
      <form class="inline"><input name="q" type="search" value={q} placeholder="Name or email" aria-label="Find a person" /><button class="btn">Find</button></form>
      <div class="scroll"><table class="big">
        <thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Came from</th><th>Games</th><th></th></tr></thead>
        <tbody>
          {rows.map((u) => (
            <tr>
              <td><a href={`/by/${u.username}`}>{u.username}</a>{u.role === 'admin' && ' (admin)'}{u.trusted && u.role !== 'admin' ? ' ✓' : ''}{u.banned ? ' (closed)' : ''}</td>
              <td>{u.email}</td>
              <td>{new Date(u.created_at * 1000).toISOString().slice(0, 10)}</td>
              <td>{u.src || 'direct'}</td>
              <td>{u.games}</td>
              <td>
                {u.id !== c.var.user!.id && (
                  <form method="post" action={`/admin/people/${u.id}`} class="inline">
                    <button class="btn" name="do" value={u.trusted ? 'untrust' : 'trust'}>{u.trusted ? 'Review their games' : 'Trust'}</button>
                    <button class="btn" name="do" value="reset">Password link</button>
                    {u.role !== 'admin' && <button class="btn btn--danger" name="do" value={u.banned ? 'unban' : 'ban'}>{u.banned ? 'Reopen account' : 'Close account'}</button>}
                    {u.banned === 1 && u.role !== 'admin' && <button class="btn btn--danger" name="do" value="erase">Erase everything</button>}
                  </form>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </Shell>,
  )
})

admin.post('/people/:id', async (c) => {
  const id = c.req.param('id')
  const f = await c.req.parseBody()
  const { db } = c.var.p
  if (id === c.var.user!.id) return c.redirect('/admin/people')
  if (f.do === 'reset') return c.redirect(`/admin/people?reset=${await createReset(db, id)}`)
  if (f.do === 'trust' || f.do === 'untrust') await db.prepare('UPDATE users SET trusted = ? WHERE id = ?').bind(f.do === 'trust' ? 1 : 0, id).run()
  if (f.do === 'ban') {
    const games = (await db.prepare(`SELECT id, live_version, next_version FROM games WHERE owner_id = ? AND status IN ('published', 'pending')`).bind(id).all<Game>()).results
    await db.batch([
      db.prepare(`UPDATE users SET banned = 1, trusted = 0 WHERE id = ? AND role != 'admin'`).bind(id),
      db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id),
    ])
    for (const g of games) await withdraw(c.var.p, g, 'Account closed.')
  }
  if (f.do === 'unban') await db.prepare('UPDATE users SET banned = 0 WHERE id = ?').bind(id).run()
  if (f.do === 'erase') {
    const u = await db.prepare(`SELECT banned, role FROM users WHERE id = ?`).bind(id).first<{ banned: number; role: string }>()
    if (u?.banned && u.role !== 'admin') await deleteUser(c, id)
  }
  return c.redirect('/admin/people')
})

type FieldDef = { k: keyof Settings; label: string; type?: 'text' | 'area' | 'check' | 'number' | 'select'; options?: [string, string][]; hint?: Child; placeholder?: string }

const SettingField = ({ s, d }: { s: Settings; d: FieldDef }) => {
  const value = s[d.k]
  if (d.type === 'check')
    return <label class="choice"><input type="checkbox" name={d.k} value="1" checked={!!value} />{d.label}{d.hint && <small>{d.hint}</small>}</label>
  return (
    <label class="field">
      <span>{d.label}</span>
      {d.type === 'area' ? <textarea name={d.k} rows={3} placeholder={d.placeholder} spellcheck={false}>{String(value)}</textarea>
        : d.type === 'select' ? <select name={d.k}>{d.options!.map(([v, l]) => <option value={v} selected={value === v}>{l}</option>)}</select>
        : <input name={d.k} type={d.type ?? 'text'} value={String(value)} placeholder={d.placeholder} min={d.type === 'number' ? 3 : undefined} max={d.type === 'number' ? 30 : undefined} />}
      {d.hint && <small>{d.hint}</small>}
    </label>
  )
}

const GENERAL: FieldDef[] = [
  { k: 'site_name', label: 'Site name' },
  { k: 'tagline', label: 'Tagline', hint: 'The headline on the home page and in search results.' },
  { k: 'operator_name', label: 'Your name or company', hint: 'Shown in the terms and privacy policy as the person who runs the site.' },
  { k: 'contact_email', label: 'Public contact email', hint: 'Copyright and support messages come here. Use an address you check.' },
  { k: 'law_place', label: 'Whose law applies', placeholder: 'the State of Ohio, United States', hint: 'Normally the state and country you live in. It completes the sentence “These terms follow the law of …”.' },
  { k: 'dmca_agent', label: 'Copyright agent', type: 'area', placeholder: 'Name\nAddress\nPhone\nEmail', hint: <>Register at <a href="https://www.copyright.gov/dmca-directory/" rel="noopener">copyright.gov</a> ($6 for three years), then paste the same details here. They are shown on the copyright page, so use a business address if you have one.</> },
  { k: 'publishing', label: 'Who can publish', type: 'select', options: [['review', 'I approve new creators first (recommended)'], ['open', 'Everyone publishes instantly']], hint: 'Keep this on “I approve new creators first”. No computer check can spot nudity in a picture, and both the law and Google hold you responsible.' },
  { k: 'uploads_open', label: 'Accept uploads', type: 'check' },
  { k: 'signups_open', label: 'Accept new accounts', type: 'check' },
  { k: 'extra_game_hosts', label: 'Extra servers games may contact', hint: 'Separated by spaces, for example api.example.com. Leave empty unless you trust the game that asked.' },
]

const PREROLL: FieldDef[] = [
  { k: 'preroll', label: 'What plays before a game', type: 'select', options: [['house', 'My own promos (works today)'], ['google', 'Google H5 Games Ads'], ['vast', 'Video ad tag (VAST) from another network'], ['off', 'Nothing']] },
  { k: 'preroll_test', label: 'Google test mode', type: 'check', hint: 'Shows sample ads that earn nothing. Always turn this on before you try your own site, and off when you are done. Clicking your own real ads can get your account closed.' },
  { k: 'vast_url', label: 'Video ad tag address', type: 'area', placeholder: 'https://…', hint: 'Only for “Video ad tag”. The network gives you this address. Some call it a VAST or VMAP tag.' },
  { k: 'house_fallback', label: 'If the network has no ad, show one of my promos instead', type: 'check' },
  { k: 'house_seconds', label: 'Length of my promos, in seconds', type: 'number' },
  { k: 'sponsor_image', label: 'Sponsor picture address', placeholder: 'https://…', hint: 'Sell this spot yourself: your sponsor’s picture and link replace the “play next” promo. 1280 × 720 works best.' },
  { k: 'sponsor_link', label: 'Sponsor link', placeholder: 'https://…' },
  { k: 'sponsor_text', label: 'Sponsor name' },
]

const BANNERS: FieldDef[] = [
  { k: 'banners', label: 'What fills the page spots', type: 'select', options: [['house', 'My own promos (works today)'], ['google', 'Google AdSense units'], ['custom', 'Code from another network'], ['off', 'Nothing']] },
  { k: 'unit_top', label: 'AdSense unit ID: home page', placeholder: '1234567890', hint: 'In AdSense: Ads, By ad unit, Display ads. Create three units and copy the number after data-ad-slot.' },
  { k: 'unit_side', label: 'AdSense unit ID: beside the description', placeholder: '1234567890' },
  { k: 'unit_bottom', label: 'AdSense unit ID: bottom of the page', placeholder: '1234567890' },
  { k: 'html_top', label: 'Other network’s code: home page', type: 'area' },
  { k: 'html_side', label: 'Other network’s code: beside the description', type: 'area' },
  { k: 'html_bottom', label: 'Other network’s code: bottom of the page', type: 'area' },
]

admin.get('/ads', (c) => {
  const { s } = c.var
  return c.html(
    <Shell c={c} title="Ads" lead="Everything about ads is set here. There is no code to edit.">
      <form method="post" action="/admin/ads" class="panel">
        <h2>Your Google account</h2>
        <SettingField s={s} d={{ k: 'adsense_client', label: 'AdSense publisher ID', placeholder: 'ca-pub-1234567890123456', hint: <>Saving this adds Google’s verification code to every page and creates your <a href="/ads.txt" target="_blank">ads.txt</a> file.</> }} />
        <SettingField s={s} d={{ k: 'age_treatment', label: 'Audience for page ads', type: 'select', options: [['', 'Let Google decide (general audience)'], ['1', 'Treat everyone as a child'], ['2', 'Treat everyone as a teenager']], hint: 'If you promote the site to children, choose “child”. It earns less but keeps you within children’s privacy law.' }} />
        <h2>Before a game starts</h2>
        {PREROLL.map((d) => <SettingField s={s} d={d} />)}
        <h2>Around the page</h2>
        {BANNERS.map((d) => <SettingField s={s} d={d} />)}
        <h2>For other networks</h2>
        <SettingField s={s} d={{ k: 'ads_txt', label: 'Extra ads.txt lines', type: 'area', hint: 'Paste what the network sends you. Google’s line is added for you.' }} />
        <SettingField s={s} d={{ k: 'head_html', label: 'Code for the page header', type: 'area', hint: 'For networks and consent tools that ask you to add a script to every page. Only paste code from companies you trust.' }} />
        <h2>Measuring your own advertising</h2>
        <SettingField s={s} d={{ k: 'reddit_pixel', label: 'Reddit pixel ID', placeholder: 'a2_xxxxxxxx', hint: 'Only loads for visitors who came from your Reddit ads.' }} />
        <SettingField s={s} d={{ k: 'meta_pixel', label: 'Meta pixel ID', placeholder: '1234567890', hint: 'Only loads for visitors who came from your Facebook or Instagram ads.' }} />
        <button class="btn btn--ticket btn--lg">Save</button>
      </form>
    </Shell>,
  )
})

/** Reads only the fields that belong to a form, so one page can never blank out another page's settings. */
async function saveForm(c: Ctx, defs: FieldDef[]) {
  const f = await c.req.parseBody()
  const patch: Record<string, unknown> = {}
  for (const { k } of defs) {
    const initial = DEFAULT_SETTINGS[k]
    if (typeof initial === 'boolean') patch[k] = f[k] === '1'
    else if (typeof initial === 'number') patch[k] = Math.min(30, Math.max(3, Math.round(Number(f[k])) || Number(initial)))
    else patch[k] = String(f[k] ?? '').trim().slice(0, 20000)
  }
  return patch as Partial<Settings>
}

admin.post('/ads', async (c) => {
  const keys = ['adsense_client', 'age_treatment', 'ads_txt', 'head_html', 'reddit_pixel', 'meta_pixel'] as const
  const patch = await saveForm(c, [...PREROLL, ...BANNERS, ...keys.map((k) => ({ k, label: '' }))])
  patch.adsense_client = normalizeAdsenseClient(patch.adsense_client ?? '')
  for (const k of ['unit_top', 'unit_side', 'unit_bottom'] as const) patch[k] = patch[k]?.match(/\d{6,}/)?.[0] ?? ''
  for (const k of ['vast_url', 'sponsor_image', 'sponsor_link'] as const) if (!/^(https:\/\/|\/)/.test(patch[k] ?? '')) patch[k] = ''
  patch.reddit_pixel = patch.reddit_pixel?.match(/^[a-z0-9_]{4,40}$/i)?.[0] ?? ''
  patch.meta_pixel = patch.meta_pixel?.match(/^\d{8,20}$/)?.[0] ?? ''
  await saveSettings(c.var.p.db, patch)
  return c.redirect('/admin/ads?saved=1')
})

admin.get('/settings', (c) =>
  c.html(
    <Shell c={c} title="Settings">
      <form method="post" action="/admin/settings" class="panel">
        {GENERAL.map((d) => <SettingField s={c.var.s} d={d} />)}
        <button class="btn btn--ticket btn--lg">Save</button>
      </form>
    </Shell>,
  ),
)

admin.post('/settings', async (c) => {
  const patch = await saveForm(c, GENERAL)
  patch.site_name ||= DEFAULT_SETTINGS.site_name
  patch.tagline ||= DEFAULT_SETTINGS.tagline
  if (patch.publishing !== 'open') patch.publishing = 'review'
  await saveSettings(c.var.p.db, patch)
  return c.redirect('/admin/settings?saved=1')
})

admin.get('/campaigns', async (c) => {
  const rows = (
    await c.var.p.db
      .prepare(`SELECT src, SUM(visits) AS visits, SUM(plays) AS plays, SUM(signups) AS signups, SUM(uploads) AS uploads FROM sources_daily WHERE day >= ? GROUP BY src ORDER BY visits DESC LIMIT 100`)
      .bind(today(-90))
      .all<{ src: string; visits: number; plays: number; signups: number; uploads: number }>()
  ).results
  const spend = c.var.s.campaign_spend
  const each = (src: string, n: number) => (spend[src] && n ? `$${(spend[src] / n).toFixed(2)}` : '')
  return c.html(
    <Shell c={c} title="Campaigns" lead="What each of your adverts brought in over the last 90 days. Type in what you spent to see the cost of each result.">
      {rows.length === 0 ? (
        <p class="empty">Nothing yet. Links with campaign tags show up here, for example <code>{c.var.origin}/create?utm_source=reddit&amp;utm_campaign=creators&amp;utm_content=ad-a</code></p>
      ) : (
        <form method="post" action="/admin/campaigns" class="panel scroll">
          <table class="big">
            <thead><tr><th>Advert</th><th>Spent ($)</th><th>Visits</th><th>Plays</th><th>Accounts</th><th>Uploads</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr>
                  <td>{r.src}</td>
                  <td><input name={`spend:${r.src}`} type="number" min={0} step="0.01" value={spend[r.src] ?? ''} aria-label={`Spent on ${r.src}`} /></td>
                  {[r.visits, r.plays, r.signups, r.uploads].map((n) => <td>{n}{each(r.src, n) && <small> {each(r.src, n)} each</small>}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <button class="btn btn--ticket">Save spend</button>
        </form>
      )}
    </Shell>,
  )
})

admin.post('/campaigns', async (c) => {
  const f = await c.req.parseBody()
  const spend: Record<string, number> = { ...c.var.s.campaign_spend }
  for (const [k, v] of Object.entries(f)) {
    if (!k.startsWith('spend:')) continue
    const amount = Number(v)
    if (amount > 0) spend[k.slice(6)] = Math.round(amount * 100) / 100
    else delete spend[k.slice(6)]
  }
  await saveSettings(c.var.p.db, { campaign_spend: spend })
  return c.redirect('/admin/campaigns?saved=1')
})
