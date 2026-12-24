import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { housekeeping } from '../src/lib/housekeeping.ts'
import { badName, concerns, refusal } from '../src/lib/screen.ts'
import { showScore } from '../src/lib/scores.ts'
import { decide, makeGame, openSite, PAGE, SETUP_KEY, type Site, Visitor } from './helpers.ts'

const run = Math.random().toString(36).slice(2, 7)
const local = !process.env.BASE_URL
let site: Site, owner: Visitor, maker: Visitor, ana: Visitor, ben: Visitor
type Made = Awaited<ReturnType<typeof makeGame>>
const json = async <T>(r: Response | Promise<Response>) => (await (await r).json()) as T
const text = async (r: Response | Promise<Response>) => (await r).text()
const details = (title: string, extra: Record<string, string> = {}) => ({ title, category: 'arcade', ...extra })

before(async () => {
  site = await openSite()
  owner = new Visitor(site)
  await owner.form('/setup', { username: 'Boss', email: 'owner@example.com', password: 'correct horse battery', key: SETUP_KEY })
  // Against a running site, the other test file has already made the owner.
  if (!owner.cookies.size) await owner.form('/login', { email: 'boss@example.com', password: 'correct horse battery' })
  maker = await new Visitor(site).signUp(`Rmaker${run}`)
  ana = await new Visitor(site).signUp(`Ana${run}`)
  ben = await new Visitor(site).signUp(`Ben${run}`)
})
after(() => site.close())

/** A game by the ordinary creator, approved and live. */
async function live(title: string, extra: Record<string, string> = {}, files?: Record<string, string | Uint8Array>): Promise<Made> {
  const game = await makeGame(maker, title, files)
  assert.equal((await maker.go('PUT', `/api/games/${game.id}`, details(title, extra))).status, 200)
  await maker.go('POST', `/api/games/${game.id}/submit`)
  await decide(owner, game.id, 'approve')
  return game
}
const reportId = async (title: string) => (await text(owner.get('/admin/reports'))).split('<section class="panel report').find((s) => s.includes(title))?.match(/\/admin\/reports\/([a-z0-9-]+)/)?.[1]

test('sexual words are refused, violence and drugs are not', () => {
  for (const bad of ['Hentai Puzzle', 'P0rn Tycoon', 'strip poker night', 'Free XXX clicker', 'loli dress up', 'sex simulator']) assert.ok(refusal(bad), bad)
  for (const fine of ['Drug Lord Tycoon', 'Blood and Bullets', 'Essex Racer', 'Cockpit Hero', 'Zombie Massacre', 'Weed Farm Idle', 'Analytics Quest', 'Grape Therapist', 'Assassin']) assert.equal(refusal(fine), null, fine)
  assert.deepEqual(concerns('Drug Lord Tycoon with guns and blood'), [])
  assert.equal(concerns('A naked mole rat digs').length, 1)
  assert.equal(concerns(`<img src="data:image/png;base64,${'sex/'.repeat(50)}">`).length, 0)
  for (const n of ['PornKing', 'xXhitlerXx', 'F_u_c_k']) assert.ok(badName(n), n)
  for (const n of ['Dickens', 'Anacondas', 'Therapist9']) assert.ok(!badName(n), n)
})

test('banned titles and player names are turned away', async () => {
  const no = await maker.go('POST', '/api/games', details('Hentai Quest'))
  assert.equal(no.status, 400)
  assert.match((await json<{ error: string }>(no)).error, /does not publish sexual content/)
  await assert.rejects(new Visitor(site).signUp('Pornlord'), /not allowed/)
})

test('blood or drugs lift the age rating, and players see what is inside', async () => {
  const game = await live(`Cartel ${run}`, { age: 'everyone', has_drugs: '1', has_violence: '1' })
  const page = await text(owner.get(`/game/${game.slug}`))
  assert.match(page, /Teen 13\+/)
  assert.match(page, /Drugs, alcohol or tobacco/)
  await maker.go('PUT', `/api/games/${game.id}`, details(`Cartel ${run}`, { age: 'mature', has_blood: '1' }))
  assert.match(await text(owner.get(`/game/${game.slug}`)), /"mature":true/)
})

test('a trusted creator still goes to review when the word check finds something', async () => {
  const trusted = await new Visitor(site).signUp(`Trusty${run}`)
  const id = (await text(owner.get(`/admin/people?q=Trusty${run}`))).match(/\/admin\/people\/(g[a-z0-9]+)/)![1]
  await owner.form(`/admin/people/${id}`, { do: 'trust' })
  const clean = await makeGame(trusted, `Clean ${run}`)
  assert.equal((await json<{ status: string }>(trusted.go('POST', `/api/games/${clean.id}/submit`))).status, 'published')
  const odd = await makeGame(trusted, `Odd ${run}`, { 'index.html': `${PAGE}<p>see her naked</p>` })
  assert.equal((await json<{ status: string }>(trusted.go('POST', `/api/games/${odd.id}/submit`))).status, 'pending')
  assert.match(await text(owner.get('/admin/review')), /possible sexual content/)
})

interface Boards { best: boolean; score: string; week: { top: { name: string; score: string }[]; me: { rank: string } }; all: { top: { name: string }[] } }

test('scores need an account, keep the best, and rank players', async () => {
  const game = await live(`Ranked ${run}`, { score_mode: 'high', score_unit: 'points' })
  const send = (who: Visitor, score: unknown, old = false) => who.go('POST', `/api/games/${game.id}/score`, { score, old })
  assert.equal((await send(new Visitor(site), 50)).status, 401)
  assert.equal((await send(ana, 'lots')).status, 400)
  assert.equal((await json<Boards>(send(ana, 1200))).best, true)
  assert.equal((await json<Boards>(send(ana, 900))).best, false)
  const after = await json<Boards>(send(ben, 3400))
  assert.deepEqual(after.week.top.map((l) => `${l.name} ${l.score}`), [`Ben${run} 3,400 points`, `Ana${run} 1,200 points`])
  assert.equal((await json<Boards>(send(ana, 1000))).week.me.rank, '2')
  const page = await text(owner.get(`/game/${game.slug}`))
  assert.match(page, new RegExp(`Ben${run}</a><strong>3,400 points`))
  assert.match(await text(owner.get('/leaderboards')), new RegExp(`Ben${run}</b><strong>3,400 points`))
  assert.match(await text(ana.get('/leaderboards')), /1,200 points/)
  assert.match(await text(owner.get(`/by/Ana${run}`)), new RegExp(`Ranked ${run}`))
  // A best from an earlier visit goes on the all-time board only.
  const cleo = await new Visitor(site).signUp(`Cleo${run}`)
  const late = await json<Boards>(send(cleo, 9000, true))
  assert.equal(late.all.top[0].name, `Cleo${run}`)
  assert.ok(!late.week.top.some((l) => l.name === `Cleo${run}`))
})

test('lowest-wins boards, removals, and games without a board', async () => {
  const game = await live(`Golf ${run}`, { score_mode: 'low', score_unit: 'strokes' })
  const send = (who: Visitor, score: number) => json<Boards>(who.go('POST', `/api/games/${game.id}/score`, { score }))
  await send(ana, 31); await send(ben, 27)
  assert.equal((await send(ana, 24)).week.me.rank, '1')
  assert.equal((await send(ben, 0)).best, false)
  assert.equal((await ana.go('DELETE', `/api/games/${game.id}/score/Ben${run}`)).status, 403)
  assert.equal((await maker.go('DELETE', `/api/games/${game.id}/score/Ben${run}`)).status, 200)
  assert.ok(!(await text(owner.get(`/game/${game.slug}`))).includes(`Ben${run}`))
  await ana.form('/leaderboards/remove', { game: game.id })
  assert.ok(!(await text(owner.get(`/game/${game.slug}`))).includes(`Ana${run}`))
  const plainGame = await live(`Plain ${run}`)
  assert.equal((await ana.go('POST', `/api/games/${plainGame.id}/score`, { score: 5 })).status, 404)
  // A made-up score cannot be posted from inside a game.
  assert.equal((await ana.go('POST', `/api/games/${game.id}/score`, { score: 1 }, { Origin: 'null' })).status, 403)
})

test('scores read well in every unit', () => {
  assert.equal(showScore(83.42, 'seconds'), '1:23.4')
  assert.equal(showScore(9, 'seconds'), '9 s')
  assert.equal(showScore(1234567, ''), '1,234,567')
  assert.equal(showScore(1, 'waves'), '1 wave')
  assert.equal(showScore(140, 'm'), '140 m')
})

test('an intimate-image request works without an account and removes the game, its files and exact copies', async () => {
  const photo = new Uint8Array(6000).map((_, i) => (i * 31 + run.charCodeAt(0)) % 251)
  const page = `${PAGE}<!-- ${run} -->`
  const game = await live(`Photo ${run}`, {}, { 'index.html': page, 'img/a.png': photo })
  const outsider = new Visitor(site)
  const form = { kind: 'intimate', links: `${site.base}/game/${game.slug}`, detail: 'The picture on level two', faith: 'yes' }
  assert.equal((await outsider.form('/takedown', form)).status, 400, 'needs a name and an address')
  const done = await text(outsider.form('/takedown', { ...form, name: 'Pat Doe', email: 'pat@example.com' }))
  const ref = done.match(/R-[A-Z0-9]{6}/)![0]
  const queue = await text(owner.get('/admin/reports'))
  assert.ok(queue.includes(ref) && queue.includes('Decide within') && queue.includes('pat@example.com'))
  assert.equal((await ana.form(`/admin/reports/${await reportId(`Photo ${run}`)}`, { do: 'down' })).status, 403)
  assert.equal((await owner.form(`/admin/reports/${await reportId(`Photo ${run}`)}`, { do: 'down' })).status, 302)
  assert.equal((await outsider.get(`/game/${game.slug}?x=${run}`)).status, 404)
  if (local) assert.equal((await outsider.get(`/g/${game.version}/img/a.png`)).status, 404)
  await assert.rejects(makeGame(maker, `Again ${run}`, { 'index.html': PAGE, 'other/name.png': photo }), /removed from this site before/)
  assert.ok(!(await text(owner.get('/admin/reports'))).includes(ref))
})

test('three people reporting nudity hides a game until the owner decides', { skip: !local }, async () => {
  const game = await live(`Trio ${run}`)
  const report = async (ip: string, reason = 'sexual') => {
    site.setIp!(ip)
    assert.equal((await new Visitor(site).go('POST', `/api/games/${game.id}/report`, { reason })).status, 200)
    site.setIp!('10.0.0.1')
  }
  await report('10.1.0.1'); await report('10.1.0.1'); await report('10.1.0.2')
  assert.equal((await ana.get(`/game/${game.slug}`)).status, 200)
  await report('10.1.0.3')
  assert.equal((await ana.get(`/game/${game.slug}`)).status, 404)
  assert.match(await text(owner.get('/admin/reports')), /hid this game by itself/)
  await owner.form(`/admin/reports/${await reportId(`Trio ${run}`)}`, { do: 'back' })
  assert.equal((await ana.get(`/game/${game.slug}`)).status, 200)
  for (const n of [4, 5, 6]) await report(`10.1.0.${n}`)
  assert.equal((await ana.get(`/game/${game.slug}`)).status, 200, 'the owner already checked it')
})

test('child safety reports lock the files, and unanswered ones hide the game', { skip: !local }, async () => {
  const { db } = site.platform!
  const game = await live(`Held ${run}`)
  await new Visitor(site).form('/takedown', { kind: 'child', links: `/game/${game.slug}`, faith: 'yes' })
  assert.match(await text(owner.get('/admin/reports')), /report\.cybertip\.org/)
  await owner.form(`/admin/reports/${await reportId(`Held ${run}`)}`, { do: 'down' })
  assert.equal((await maker.go('DELETE', `/api/games/${game.id}`)).status, 403)
  assert.equal((await owner.form(`/admin/games/${game.id}`, { do: 'delete' })).status, 403)
  assert.ok(await db.prepare('SELECT 1 AS x FROM files WHERE version_id = ?').bind(game.version).first())
  assert.equal((await maker.form('/account/delete', { current: 'long enough password' })).status, 403)

  const late = await live(`Late ${run}`)
  await new Visitor(site).form('/takedown', { kind: 'intimate', links: `/game/${late.slug}`, name: 'Pat', email: 'pat@example.com', faith: 'yes' })
  await housekeeping(site.platform!)
  assert.equal((await ana.get(`/game/${late.slug}`)).status, 200)
  await db.prepare('UPDATE reports SET created_at = created_at - 90000 WHERE game_id = ?').bind(late.id).run()
  await housekeeping(site.platform!)
  assert.equal((await ana.get(`/game/${late.slug}`)).status, 404)
})

test('deleting an account takes its scores with it', async () => {
  const game = await live(`Gone ${run}`, { score_mode: 'high' })
  const dee = await new Visitor(site).signUp(`Dee${run}`)
  await dee.go('POST', `/api/games/${game.id}/score`, { score: 77 })
  assert.match(await text(owner.get(`/game/${game.slug}`)), new RegExp(`Dee${run}`))
  assert.equal((await dee.form('/account/delete', { current: 'long enough password' })).status, 302)
  assert.ok(!(await text(owner.get(`/game/${game.slug}`))).includes(`Dee${run}`))
})

test('every policy page is there, and the removal link is on every page', async () => {
  const guest = new Visitor(site)
  assert.match(await text(guest.get('/')), /href="\/takedown\?kind=intimate"/)
  assert.match(await text(guest.get('/guidelines')), /Nudity, pornography and sexual content are banned completely/)
  assert.match(await text(guest.get('/takedown')), /within 48 hours/)
  assert.match(await text(guest.get('/privacy')), /Global Privacy Control/)
  await owner.form('/admin/settings', { site_name: 'AI Games', tagline: 'Free games people made with AI. Press play.', operator_name: 'Pat Example', law_place: 'the State of Ohio, United States', publishing: 'review', uploads_open: '1', signups_open: '1' })
  assert.match(await text(guest.get('/terms')), /law of the State of Ohio, United States/)
})

test('a score can be read off the screen, but only when the highest wins', async () => {
  const game = await live(`Screen ${run}`, { score_mode: 'high', score_key: '@score' })
  assert.match(await text(owner.get(`/game/${game.slug}`)), /"key":"@score"/)
  assert.match(await text(maker.get(`/dashboard/game/${game.id}`)), /<option value="@score" selected[^>]*>“Score” on the game’s screen</)
  // A number that counts up while you play says nothing about the lowest result.
  await maker.go('PUT', `/api/games/${game.id}`, details(`Screen ${run}`, { score_mode: 'low', score_key: '@score' }))
  assert.match(await text(owner.get(`/game/${game.slug}`)), /"low":true,"unit":"","key":""/)
})

test('creators find the rules before they upload, and their AI can read them too', async () => {
  const guest = new Visitor(site)
  for (const path of ['/create', '/guide']) assert.match(await text(guest.get(path)), /Will my game work here\?/)
  assert.match(await text(maker.get('/upload')), /Will my game work here\?/)
  const plain = await guest.get('/guide.txt')
  assert.match(plain.headers.get('content-type')!, /^text\/plain/)
  const words = await plain.text()
  assert.match(words, /window\.postHighScore/)
  assert.doesNotMatch(words, /&lt;|&quot;|undefined/)
})
