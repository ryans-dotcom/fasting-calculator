// What happens after the owner has said yes: nothing a creator changes later can slip past.
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { bytes, decide, makeGame, openSite, PAGE, SETUP_KEY, type Site, Visitor } from './helpers.ts'

const run = Math.random().toString(36).slice(2, 7)
const local = !process.env.BASE_URL
let site: Site, owner: Visitor, maker: Visitor, stranger: Visitor
const text = async (r: Response | Promise<Response>) => (await r).text()
const json = async <T>(r: Response | Promise<Response>) => (await (await r).json()) as T
const picture = (mark: string) => new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...bytes(mark + run)])
const setCover = (who: Visitor, id: string, mark: string) => json<{ thumb: string; waits: boolean }>(who.go('PUT', `/api/games/${id}/cover`, picture(mark)))
const live = async (title: string) => {
  const game = await makeGame(maker, title)
  await maker.go('POST', `/api/games/${game.id}/submit`)
  await decide(owner, game.id, 'approve')
  return game
}

before(async () => {
  site = await openSite()
  owner = new Visitor(site); stranger = new Visitor(site)
  await owner.form('/setup', { username: 'Boss', email: 'boss@example.com', password: 'correct horse battery', key: SETUP_KEY })
  if (!owner.cookies.size) await owner.form('/login', { email: 'boss@example.com', password: 'correct horse battery' })
  maker = await new Visitor(site).signUp(`Vmaker${run}`)
})
after(() => site.close())

test('a cover is private until its game is live, and a later one waits for the owner', async () => {
  const game = await makeGame(maker, `Covers ${run}`)
  const first = await setCover(maker, game.id, 'one')
  assert.equal(first.waits, false)
  assert.equal((await stranger.get(first.thumb)).status, 404, 'nobody sees the cover of a waiting game')
  assert.equal((await owner.get(first.thumb)).status, 200)
  assert.equal((await maker.get(first.thumb)).status, 200)
  await maker.go('POST', `/api/games/${game.id}/submit`)
  await decide(owner, game.id, 'approve')
  assert.equal((await stranger.get(first.thumb)).status, 200)

  const second = await setCover(maker, game.id, 'two')
  assert.equal(second.waits, true)
  const detour = await stranger.get(second.thumb)
  assert.deepEqual([detour.status, detour.headers.get('location')], [302, first.thumb], 'others get the approved cover instead')
  assert.ok((await text(owner.get(`/game/${game.slug}`))).includes(first.thumb), 'the old cover still shows')
  assert.ok((await text(owner.get('/admin/review'))).includes(second.thumb))
  await decide(owner, game.id, 'reject')
  if (site.settle) await site.settle()
  assert.equal((await owner.get(second.thumb)).status, 302, 'a refused cover is deleted')
  assert.equal((await stranger.get(`/game/${game.slug}?b=${run}`)).status, 200, 'the game itself stays up')

  const third = await setCover(maker, game.id, 'three')
  await decide(owner, game.id, 'approve')
  assert.equal((await stranger.get(third.thumb)).status, 200)
  assert.ok((await text(owner.get(`/game/${game.slug}`))).includes(third.thumb))
  const old = await stranger.get(first.thumb)
  assert.ok(old.status === 200 || old.headers.get('location') === third.thumb, 'pages made a moment ago still show a cover')
})

test('only what the owner looked at can be approved', async () => {
  const game = await makeGame(maker, `Swap ${run}`)
  await maker.go('POST', `/api/games/${game.id}/submit`)
  const page = await text(owner.get('/admin/review'))
  const seen = page.split(`action="/admin/review/${game.id}"`)[1].match(/name="seen" value="([^"]*)"/)![1]
  await setCover(maker, game.id, 'swapped')
  const next = await json<{ version: string }>(maker.go('POST', `/api/games/${game.id}/versions`))
  await maker.go('PUT', `/api/versions/${next.version}/files/index.html`, bytes(`${PAGE}<p>other</p>`))
  await maker.go('POST', `/api/versions/${next.version}/ready`, { entry: 'index.html' })
  await maker.go('POST', `/api/games/${game.id}/submit`)
  const res = await owner.form(`/admin/review/${game.id}`, { verdict: 'approve', seen })
  assert.match(res.headers.get('location')!, /changed=1/)
  assert.equal((await stranger.get(`/game/${game.slug}`)).status, 404)
})

test('new text on a live game goes back on the owner’s list', async () => {
  const game = await live(`Words ${run}`)
  const card = async () => (await text(owner.get('/admin/review'))).includes(`action="/admin/review/${game.id}"`)
  assert.equal(await card(), false)
  await maker.go('PUT', `/api/games/${game.id}`, { title: `Words ${run}`, category: 'puzzle', tags: 'One, two' })
  assert.equal(await card(), false, 'saving without changes is not news')
  await maker.go('PUT', `/api/games/${game.id}`, { title: `Words ${run}`, category: 'puzzle', tags: 'One, two', description: 'Something new' })
  assert.equal(await card(), true)
  await decide(owner, game.id, 'approve')
  assert.equal(await card(), false)
  await maker.go('PUT', `/api/games/${game.id}`, { title: `Words ${run}`, category: 'puzzle', description: 'Something rude' })
  await decide(owner, game.id, 'down')
  assert.equal((await stranger.get(`/game/${game.slug}?z=${run}`)).status, 404)
})

test('a game file opened by itself leads to the site, not to the uploaded page', async () => {
  const game = await live(`Alone ${run}`)
  const res = await stranger.get(`/g/${game.version}/index.html`, { 'Sec-Fetch-Dest': 'document' })
  assert.equal(res.status, 302)
  assert.equal((await stranger.get(`/g/${game.version}/index.html`, { 'Sec-Fetch-Dest': 'iframe' })).status, 200)
})

test('a game taken down long ago stays gone', { skip: !local }, async () => {
  const game = await live(`Old ${run}`)
  await owner.form(`/admin/games/${game.id}`, { do: 'remove' })
  await site.platform!.db.prepare('UPDATE withdrawn SET at = 1000').run()
  await new Promise((done) => setTimeout(done, 10))
  assert.equal((await stranger.get(`/g/${game.version}/index.html`)).status, 404)
})

test('votes add up when people change their minds, and one address cannot flood a game', async () => {
  const game = await live(`Votes ${run}`)
  const vote = (who: Visitor, value: number) => who.go('POST', `/api/games/${game.id}/vote`, { value })
  const tally = async (who: Visitor, value: number) => { const r = await json<{ likes: number; dislikes: number }>(vote(who, value)); return [r.likes, r.dislikes] }
  const [a, b] = [new Visitor(site), new Visitor(site)]
  assert.deepEqual(await tally(a, 1), [1, 0])
  assert.deepEqual(await tally(b, 1), [2, 0])
  assert.deepEqual(await tally(a, -1), [1, 1])
  assert.deepEqual(await tally(a, -1), [1, 1])
  assert.deepEqual(await tally(a, 0), [1, 0])
  assert.deepEqual(await tally(b, 0), [0, 0])
  let refused = 0
  for (let i = 0; i < 30; i++) if ((await vote(new Visitor(site), 1)).status === 429) refused++
  assert.ok(refused > 0)
})

test('pressing “create account” twice makes one account and logs in', async () => {
  const name = `Twice${run}`
  const fields = { username: name, email: `${name.toLowerCase()}@example.com`, password: 'long enough password', age: 'yes' }
  const answers = await Promise.all([1, 2, 3].map(() => new Visitor(site).form('/signup', fields)))
  assert.ok(answers.every((r) => r.status === 302), answers.map((r) => r.status).join())
  assert.equal((await new Visitor(site).form('/signup', { ...fields, password: 'somebody else trying' })).status, 409)
  const same = await Promise.all(['x', 'y'].map((k) => new Visitor(site).form('/signup', { ...fields, username: `Race${run}`, email: `${k}${run}@example.com` })))
  assert.deepEqual(same.map((r) => r.status).sort(), [302, 409])
})

test('a forgotten password is reset by an email link that works once', { skip: !local }, async () => {
  const mailSite = await openSite({ resendKey: 'key', mailFrom: 'AI Games <hello@example.com>' })
  const real = globalThis.fetch
  const sent: { to: string | string[]; text: string }[] = []
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    assert.equal(String(url), 'https://api.resend.com/emails')
    sent.push(JSON.parse(String(init.body)))
    return new Response('{}')
  }) as typeof fetch
  try {
    const pat = await new Visitor(mailSite).signUp(`Pat${run}`)
    const guest = new Visitor(mailSite)
    const email = `pat${run}@example.com`
    await guest.form('/forgot', { email: 'nobody@example.com' })
    await guest.form('/forgot', { email })
    await mailSite.settle!()
    assert.equal(sent.length, 1, 'only a real account gets an email')
    assert.ok([sent[0].to].flat().includes(email))
    const token = sent[0].text.match(/reset\?token=([a-z0-9]+)/i)![1]
    assert.equal((await guest.form('/reset', { token, password: 'a brand new password' })).status, 302)
    assert.notEqual((await new Visitor(mailSite).form('/reset', { token, password: 'someone else tries' })).status, 302, 'the link works once')
    assert.equal((await new Visitor(mailSite).form('/login', { email, password: 'long enough password' })).status, 401)
    assert.equal((await new Visitor(mailSite).form('/login', { email, password: 'a brand new password' })).status, 302)
    assert.equal((await pat.get('/dashboard')).status, 302, 'other devices are logged out')
  } finally {
    globalThis.fetch = real
    await mailSite.close()
  }
})
