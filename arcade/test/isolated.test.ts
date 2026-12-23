// The stronger setup, where every game has its own subdomain.
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { bytes, makeGame, openSite, PAGE, SETUP_KEY, type Site, Visitor } from './helpers.ts'

const skip = !!process.env.BASE_URL
let site: Site, owner: Visitor
before(async () => {
  if (skip) return
  site = await openSite({ siteUrl: 'http://site.test', gamesHost: '*.play.test' })
  owner = new Visitor(site)
  await owner.form('/setup', { username: 'Boss', email: 'boss@example.com', password: 'correct horse battery', key: SETUP_KEY })
})
after(() => site?.close())

test('each game runs on its own address', { skip }, async () => {
  const game = await makeGame(owner, 'Own Address', { 'index.html': PAGE, 'assets/app.js': '1' })
  assert.equal(game.url, `http://${game.id}.play.test/~/${game.version}/index.html`)
  const res = await owner.get(game.url)
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-security-policy')!, /allow-same-origin/)
  assert.equal((await owner.get(`http://${game.id}.play.test/assets/app.js`)).status, 200, 'absolute paths fall back to the game')
})

test('a game opened on the main address never gets the site’s permissions', { skip }, async () => {
  const game = await makeGame(owner, 'Sealed')
  const res = await owner.get(`/g/${game.version}/index.html`)
  assert.doesNotMatch(res.headers.get('content-security-policy')!, /allow-same-origin/)
})

test('one game cannot run its page on another game’s address', { skip }, async () => {
  const a = await makeGame(owner, 'Game A', { 'index.html': PAGE, 'pic.svg': '<svg xmlns="http://www.w3.org/2000/svg"/>' }), b = await makeGame(owner, 'Game B')
  for (const file of ['index.html', '', 'pic.svg']) assert.equal((await owner.get(`http://${b.id}.play.test/~/${a.version}/${file}`)).status, 404, file)
})

test('game addresses serve games only', { skip }, async () => {
  const game = await makeGame(owner, 'Only Games')
  for (const path of ['/admin', '/login', '/api/games', '/dashboard']) assert.equal((await owner.get(`http://${game.id}.play.test${path}`)).status, 404, path)
  assert.equal((await owner.go('POST', `http://${game.id}.play.test/api/games`, { title: 'x', category: 'puzzle' })).status, 405)
  assert.equal((await owner.go('PUT', `/api/versions/${game.version}/files/x.js`, bytes('x'), { Origin: `http://${game.id}.play.test` })).status, 403)
})

test('other addresses lead to the real one', { skip }, async () => {
  const res = await owner.get('http://www.site.test/game/bend-light?x=1')
  assert.equal(res.status, 301)
  assert.equal(res.headers.get('location'), 'http://site.test/game/bend-light?x=1')
})
