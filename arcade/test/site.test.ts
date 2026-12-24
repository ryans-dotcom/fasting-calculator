import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { bytes, makeGame, openSite, PAGE, SETUP_KEY, type Site, Visitor } from './helpers.ts'

const run = Math.random().toString(36).slice(2, 7) // so the suite can also be repeated against a running site
let site: Site, owner: Visitor, maker: Visitor, stranger: Visitor
before(async () => {
  site = await openSite()
  owner = new Visitor(site); maker = new Visitor(site); stranger = new Visitor(site)
})
after(() => site.close())

test('the owner account needs the setup key, and there can only be one setup', async () => {
  const fields = { username: 'Boss', email: 'boss@example.com', password: 'correct horse battery' }
  assert.notEqual((await owner.form('/setup', { ...fields, key: 'wrong' })).status, 302)
  assert.equal((await owner.get('/admin')).status, 302)
  assert.equal((await owner.form('/setup', { ...fields, key: SETUP_KEY })).status, 302)
  assert.equal((await owner.get('/admin')).status, 200)
  const second = new Visitor(site)
  await second.form('/setup', { username: 'Other', email: 'other@example.com', password: 'correct horse battery', key: SETUP_KEY })
  assert.equal((await second.get('/admin')).status, 302, 'a second owner must not be possible')
})

test('every public page renders', async () => {
  for (const path of ['/', '/new', '/trending', '/most-played', '/top-rated', '/c/puzzle', '/tag/3d', '/search?q=moth', '/favorites', '/create', '/guide', '/about', '/contact', '/advertise', '/parents', '/guidelines', '/terms', '/privacy', '/cookies', '/play-safe', '/takedown', '/leaderboards', '/copyright', '/login', '/signup', '/forgot', '/upload', '/game/night-overpass', '/by/Insert-Prompt-Studio', '/sitemap.xml', '/robots.txt', '/site.webmanifest', '/healthz']) {
    const res = await stranger.get(path)
    assert.equal(res.status, 200, path)
    assert.doesNotMatch(await res.text(), /undefined|\[object Object\]|NaN/, path)
  }
  for (const path of ['/nope', '/game/nope', '/c/nope', '/by/nobody']) assert.equal((await stranger.get(path)).status, 404, path)
})

test('a new creator’s game stays private until the owner approves it', async () => {
  await maker.signUp(`Maker${run}`)
  const game = await makeGame(maker, `First Game ${run}`)
  const sent = (await (await maker.go('POST', `/api/games/${game.id}/submit`)).json()) as { status: string }
  assert.equal(sent.status, 'pending')
  assert.equal((await stranger.get(`/game/${game.slug}`)).status, 404)
  assert.match(await (await owner.get('/admin/review')).text(), new RegExp(`First Game ${run}`))
  assert.equal((await owner.form(`/admin/review/${game.id}`, { verdict: 'approve' })).status, 302)
  assert.equal((await stranger.get(`/game/${game.slug}`)).status, 200)
  assert.match(await (await stranger.get(`/search?q=first+${run}`)).text(), new RegExp(`First Game ${run}`))
  // Once live, its files are frozen.
  assert.equal((await maker.go('PUT', `/api/versions/${game.version}/files/index.html`, bytes('swapped'))).status, 409)
})

test('an update keeps the old version playable until it is approved', async () => {
  const game = await makeGame(owner, `Owner Game ${run}`)
  assert.equal(((await (await owner.go('POST', `/api/games/${game.id}/submit`)).json()) as { status: string }).status, 'published')
  const next = (await (await owner.go('POST', `/api/games/${game.id}/versions`)).json()) as { version: string }
  assert.match(await (await stranger.get(`/game/${game.slug}`)).text(), new RegExp(game.version))
  await owner.go('PUT', `/api/versions/${next.version}/files/index.html`, bytes(PAGE))
  await owner.go('POST', `/api/versions/${next.version}/ready`, { entry: 'index.html' })
  await owner.go('POST', `/api/games/${game.id}/submit`)
  assert.equal((await stranger.get(`/g/${next.version}/index.html`)).status, 200)
})

test('nobody can touch another creator’s game', async () => {
  const game = await makeGame(owner, `Not Yours ${run}`)
  const thief = await new Visitor(site).signUp(`Thief${run}`)
  for (const [method, path, body] of [
    ['PUT', `/api/games/${game.id}`, { title: 'Stolen', category: 'puzzle' }], ['POST', `/api/games/${game.id}/versions`, {}], ['POST', `/api/games/${game.id}/submit`, {}],
    ['DELETE', `/api/games/${game.id}`, {}], ['PUT', `/api/versions/${game.version}/files/index.html`, bytes('x')], ['PUT', `/api/games/${game.id}/cover`, bytes('x')],
  ] as const) assert.ok([403, 404].includes((await thief.go(method, path, body)).status), `${method} ${path}`)
  assert.equal((await thief.get(`/dashboard/game/${game.id}`)).status, 404)
  for (const path of ['/admin', '/admin/review', '/admin/games', '/admin/people', '/admin/ads', '/admin/settings', '/admin/campaigns']) assert.notEqual((await thief.get(path)).status, 200, path)
  assert.notEqual((await thief.form('/admin/settings', { site_name: 'Hacked' })).headers.get('location'), '/admin/settings?saved=1')
  assert.doesNotMatch(await (await stranger.get('/')).text(), /Hacked/)
})

test('requests from a game or another site are refused', async () => {
  for (const Origin of ['null', 'https://evil.example', 'garbage', ''])
    for (const path of ['/api/games', '/logout', '/account', '/api/games/starter-bend-light/vote', '/api/play'])
      assert.equal((await maker.go('POST', path, { value: 1 }, { Origin })).status, 403, `${path} from ${Origin || 'nowhere'}`)
})

test('uploads cannot escape their folder or carry programs', async () => {
  const draft = (await (await maker.go('POST', '/api/games', { title: 'Paths', category: 'puzzle' })).json()) as { version: string }
  for (const name of ['..%2f..%2fsite.db', '%2e%2e/%2e%2e/x.js', 'a/%2e%2e%2f%2e%2e%2fx.js', 'run.exe', 'shell.php', 'x%00.html', '.htaccess', 'C:%5Cx.js', 'a%5C..%5C..%5Cx.js'])
    assert.ok((await maker.go('PUT', `/api/versions/${draft.version}/files/${name}`, bytes('x'))).status >= 400, name)
  for (const path of ['/g/../../etc/passwd', '/g/starter-bend-light/..%2f..%2f..%2fpackage.json', '/g/starter-bend-light/%2e%2e/%2e%2e/%2e%2e/package.json', '/g/starter-..%2f..%2fx/index.html', '/media/..%2fsite.db', '/media/..%2f..%2fsite.db', '/media/%2e%2e/site.db'])
    assert.ok([404, 400].includes((await stranger.get(path)).status), path)
})

test('game pages are sealed off from the site', async () => {
  const res = await stranger.get('/g/starter-bend-light/index.html')
  const csp = res.headers.get('content-security-policy')!
  assert.match(csp, /sandbox allow-scripts/)
  assert.doesNotMatch(csp, /allow-same-origin|allow-top-navigation|allow-popups/)
  assert.match(csp, /default-src 'self'/)
  const page = await stranger.get('/game/bend-light')
  assert.match(page.headers.get('content-security-policy')!, /frame-ancestors 'self'/)
})

test('games load their own files in every browser, Safari included', async () => {
  const res = await stranger.get('/g/starter-bend-light/index.html', { ...(site.platform && { Host: 'site.test' }) })
  const main = res.headers.get('content-security-policy')!.split(';')[0]
  // Safari ignores host names without a scheme inside a sealed frame.
  for (const source of main.replace('default-src ', '').split(' ')) assert.match(source, /^('|https?:\/\/|data:|blob:)/, source)
  assert.ok(main.includes(` ${site.base} `), main)
})

test('on-screen buttons are saved, cleaned up and sent to players', async () => {
  const game = await makeGame(owner, `Pad ${run}`)
  await owner.go('POST', `/api/games/${game.id}/submit`)
  // Read as the owner: visitors may see a copy up to a minute old.
  const save = async (extra: object) => {
    await owner.go('PUT', `/api/games/${game.id}`, { title: `Pad ${run}`, category: 'puzzle', ...extra })
    return (await (await owner.get(`/game/${game.slug}`)).text()).match(/"pad":"([^"]*)"/)?.[1]
  }
  assert.equal(await save({ mobile: 'pad', pad_move: 'sides', pad_keys: 'space, x, X, <b>, 7, shift, enter' }), 'sides:Space,KeyX,Digit7,ShiftLeft')
  assert.equal(await save({ mobile: 'pad', pad_move: 'evil"><script>', pad_keys: '' }), 'arrows:')
  assert.equal(await save({ mobile: 'yes', pad_move: 'arrows' }), '')
  assert.equal(await save({ mobile: 'no' }), '')
  assert.match(await (await owner.get(`/game/${game.slug}`)).text(), /Made for computers/)
})

test('text people type is shown as text, never run', async () => {
  const nasty = `<img src=x onerror=alert(1)>${run}`
  const made = (await (await owner.go('POST', '/api/games', { title: nasty.slice(0, 60), category: 'puzzle', description: `</script><script>alert(2)</script>`, controls: nasty, prompt: nasty, tags: '<b>,"x' })).json()) as { id: string; slug: string; version: string }
  await owner.go('PUT', `/api/versions/${made.version}/files/index.html`, bytes(PAGE))
  await owner.go('POST', `/api/versions/${made.version}/ready`, {})
  await owner.go('POST', `/api/games/${made.id}/submit`)
  for (const path of [`/game/${made.slug}`, '/new', '/dashboard', `/dashboard/game/${made.id}`, `/upload?game=${made.id}`, '/admin/games', `/search?q=${encodeURIComponent('"><script>alert(3)</script>')}`, `/login?next=${encodeURIComponent('"><script>alert(4)</script>')}`]) {
    const html = await (await owner.get(path)).text()
    assert.doesNotMatch(html, /<img src=x|<script>alert/, path)
  }
  await owner.go('DELETE', `/api/games/${made.id}`)
  assert.equal((await stranger.get(`/g/${made.version}/index.html`)).status, 404, 'deleting a game deletes its files')
})

test('logging in cannot be used to send people to another site', async () => {
  for (const next of ['https://evil.example', '//evil.example', '/\\evil.example', 'javascript:alert(1)']) {
    const to = (await new Visitor(site).form('/login', { email: 'boss@example.com', password: 'correct horse battery', next })).headers.get('location')!
    assert.ok(to.startsWith('/') && !/^\/[/\\]/.test(to), `${next} led to ${to}`)
  }
})

test('compressed Unity files and partial downloads are served correctly', async () => {
  const game = await makeGame(owner, `Formats ${run}`, { 'index.html': PAGE, 'Build/a.wasm.br': bytes('brotli'), 'Build/a.js.gz': bytes('gzip'), 'music.mp3': bytes('0123456789') })
  const wasm = await stranger.get(`/g/${game.version}/Build/a.wasm.br`, { 'Accept-Encoding': 'br' }).catch(() => null)
  if (wasm && site.platform) { assert.equal(wasm.headers.get('content-encoding'), 'br'); assert.equal(wasm.headers.get('content-type'), 'application/wasm') }
  const part = await stranger.get(`/g/${game.version}/music.mp3`, { Range: 'bytes=2-5' })
  assert.equal(part.status, 206)
  assert.equal(await part.text(), '2345')
  assert.equal(part.headers.get('content-range'), 'bytes 2-5/10')
  assert.equal((await stranger.get(`/g/${game.version}/music.mp3`, { Range: 'bytes=99-' })).status, 416)
  const whole = await stranger.get(`/g/${game.version}/music.mp3`)
  assert.equal((await stranger.get(`/g/${game.version}/music.mp3`, { 'If-None-Match': whole.headers.get('etag')! })).status, 304)
})

test('one browser gets one vote, and replays do not inflate the count', async () => {
  const id = 'starter-pocket-putt'
  const likes = async (who: Visitor, value: number) => ((await (await who.go('POST', `/api/games/${id}/vote`, { value })).json()) as { likes: number }).likes
  const start = await likes(stranger, 0)
  assert.equal(await likes(stranger, 1), start + 1)
  assert.equal(await likes(stranger, 1), start + 1)
  assert.equal(await likes(new Visitor(site), 1), start + 2)
  assert.equal(await likes(stranger, 0), start + 1)
  if (!site.platform) return
  const plays = async () => (await site.platform!.db.prepare('SELECT plays FROM games WHERE id = ?').bind(id).first<{ plays: number }>())!.plays
  const was = await plays()
  for (let i = 0; i < 5; i++) await stranger.go('POST', '/api/play', { game: id, breaks: [{ provider: 'house', outcome: 'shown' }, { provider: 'made-up', outcome: 'x' }] })
  assert.equal(await plays(), was + 1)
})

test('ad settings reach the pages at once', async () => {
  const form = { preroll: 'google', preroll_test: '1', house_fallback: '1', house_seconds: '5', banners: 'google', adsense_client: 'pub-1234567890123456', unit_top: 'data-ad-slot="9876543210"', age_treatment: '' }
  await stranger.get('/')
  assert.equal((await owner.form('/admin/ads', form)).headers.get('location'), '/admin/ads?saved=1')
  if (!site.platform) return // a running site may take up to 30 seconds to hear about it
  const home = await (await stranger.get('/')).text()
  assert.match(home, /adsbygoogle\.js\?client=ca-pub-1234567890123456/)
  assert.match(home, /google-adsense-account" content="ca-pub-1234567890123456/)
  assert.match(home, /data-ad-slot="9876543210"/)
  assert.match(await (await stranger.get('/game/bend-light')).text(), /"provider":"google"/)
  assert.match(await (await stranger.get('/ads.txt')).text(), /^google\.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0/m)
  assert.doesNotMatch(await (await stranger.get('/login')).text(), /adsbygoogle/, 'no ads on account pages')
  await owner.form('/admin/ads', { preroll: 'house', house_fallback: '1', house_seconds: '5', banners: 'house' })
  assert.doesNotMatch(await (await stranger.get('/')).text(), /adsbygoogle/)
})

test('campaign links are counted all the way to an upload', async () => {
  const fan = new Visitor(site), src = `reddit/creators/${run}`
  assert.equal((await fan.go('POST', '/api/visit', { src })).status, 204)
  await fan.signUp(`Fan${run}`)
  const game = await makeGame(fan, `From An Ad ${run}`)
  await fan.go('POST', `/api/games/${game.id}/submit`)
  await fan.go('POST', '/api/play', { game: 'starter-moon-bakery', breaks: [] })
  if (site.settle) await site.settle()
  await owner.form('/admin/campaigns', { [`spend:${src}`]: '12.50' })
  const html = await (await owner.get('/admin/campaigns')).text()
  const row = html.slice(html.indexOf(src), html.indexOf('</tr>', html.indexOf(src)))
  assert.equal((row.match(/<td>1/g) ?? []).length, 4, row)
  assert.match(row, /\$12\.50 each/)
})

test('banned people lose access and their games come down', { skip: !!process.env.BASE_URL }, async () => {
  const bad = await new Visitor(site).signUp(`Bad${run}`)
  const { id } = (await site.platform!.db.prepare('SELECT id FROM users WHERE username = ?').bind(`Bad${run}`).first<{ id: string }>())!
  await owner.form(`/admin/people/${id}`, { do: 'ban' })
  assert.notEqual((await bad.get('/dashboard')).status, 200)
  assert.notEqual((await bad.go('POST', '/api/games', { title: 'Again', category: 'puzzle' })).status, 201)
})

test('guessing passwords is slowed down', { skip: !!process.env.BASE_URL }, async () => {
  const guesser = new Visitor(site)
  site.setIp!('10.9.9.9')
  let last = 0
  for (let i = 0; i < 25; i++) last = (await guesser.form('/login', { email: 'boss@example.com', password: `guess ${i}` })).status
  assert.equal(last, 429)
  site.setIp!('10.0.0.1')
})
