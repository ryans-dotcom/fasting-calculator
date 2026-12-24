// Made-up people, games, scores and reports, so every part of the site has something in it.
import { playWeight } from '../src/lib/games.ts'
import { ALL_TIME, thisWeek } from '../src/lib/scores.ts'
import { today } from '../src/lib/util.ts'

export const PASSWORD = 'let me look around'
export const PEOPLE = {
  visitor: { label: 'Visitor' },
  player: { label: 'Player', name: 'SamPlays', email: 'sam@example.com' },
  creator: { label: 'Creator', name: 'MayaMakes', email: 'maya@example.com' },
  owner: { label: 'Owner', name: 'SiteOwner', email: 'owner@example.com' },
}
const OTHERS = ['noraplays', 'pixel_ash', 'JunoRay', 'bigfoot22', 'Lena-K', 'quietstorm', 'Dex_R', 'tofu_king']

const form = (o) => ({ method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(o).toString() })
const text = (data) => new TextDecoder().decode(data)

export async function seed(site, samples, step = () => {}) {
  const { db, visit } = site
  const api = async (who, method, path, body) => {
    const res = await visit(who, `/api${path}`, { method, headers: { 'content-type': 'application/json' }, body: typeof body === 'object' && !(body instanceof Uint8Array) ? JSON.stringify(body) : body })
    const out = res.body.length ? JSON.parse(text(res.body)) : {}
    if (res.status >= 400) throw new Error(`Sample data: ${path}: ${out.error}`)
    return out
  }
  const run = (sql, ...values) => db.prepare(sql).bind(...values).run()

  step('Opening the doors', 0.45)
  await visit('visitor', '/')
  await visit('owner', '/setup', form({ key: 'sandbox', username: PEOPLE.owner.name, email: PEOPLE.owner.email, password: PASSWORD }))
  for (const who of ['player', 'creator']) await visit(who, '/signup', form({ username: PEOPLE[who].name, email: PEOPLE[who].email, password: PASSWORD, age: 'yes' }))
  await visit('theo', '/signup', form({ username: 'TheoBuilds', email: 'theo@example.com', password: PASSWORD, age: 'yes' }))
  await run(`UPDATE users SET bio = 'I make small games with Claude on the train.' WHERE username = ?`, PEOPLE.creator.name)

  step('Hanging up the games', 0.6)
  const upload = async (who, file, details) => {
    const { id, version, slug } = await api(who, 'POST', '/games', details)
    await visit(who, `/api/versions/${version}/files/index.html`, { method: 'PUT', body: samples[file].html })
    await api(who, 'POST', `/versions/${version}/ready`, { entry: 'index.html' })
    await visit(who, `/api/games/${id}/cover`, { method: 'PUT', body: samples[file].cover })
    await api(who, 'POST', `/games/${id}/submit`, {})
    return { id, slug }
  }
  const approve = async (id) => {
    const page = await (await visit('owner', '/admin/review')).text()
    const seen = page.split(`action="/admin/review/${id}"`)[1].match(/name="seen" value="([^"]*)"/)[1]
    return visit('owner', `/admin/review/${id}`, form({ verdict: 'approve', seen }))
  }
  const pop = await upload('creator', 'pop-rush', {
    title: 'Pop Rush', category: 'arcade', tool: 'Claude', tags: 'bubbles, reflex, quick', controls: 'Tap or click a bubble to pop it.', age: 'everyone', score_mode: 'high', score_unit: 'points', score_key: 'popRushHighScore',
    description: 'Thirty seconds, a sky full of bubbles, and small ones pay better.', prompt: 'Make a bubble popping game where small bubbles are worth more and it speeds up.',
  })
  await approve(pop.id)
  const boss = await upload('creator', 'back-alley-boss', {
    title: 'Back Alley Boss', category: 'simulation', tool: 'Claude', tags: 'crime, business, clicker', controls: 'Click to sell. Buy help below. Stay under the police heat.', age: 'mature', has_drugs: '1', has_violence: '1', score_mode: 'high', score_unit: 'dollars',
    description: 'Build a crooked little empire in a town that does not exist, selling a powder that does not exist either.',
  })
  await approve(boss.id)
  await upload('creator', 'draculas-casino', {
    title: 'Dracula’s Casino', category: 'cards', tool: 'ChatGPT', tags: 'slots, vampires', controls: 'Press Spin.', age: 'teen', has_gambling: '1', score_mode: 'high', score_unit: 'chips',
    description: 'A slot machine in a castle. The chips are worth nothing, which is how the Count likes it.',
  })
  await upload('theo', 'meteor-dodge', {
    title: 'Meteor Dodge', category: 'action', tool: 'Gemini', tags: 'space, dodge', controls: 'Left and right arrows. Space to start.', age: 'everyone', mobile: 'pad', pad_move: 'sides', pad_keys: 'Space', score_mode: 'high', score_unit: 'seconds', score_key: 'bestTime',
    description: 'Steer between the rocks for as long as you can.',
  })

  step('Inviting some players', 0.75)
  const t = Math.floor(Date.now() / 1000)
  for (const [i, name] of OTHERS.entries()) await run(`INSERT INTO users (id, username, email, created_at) VALUES (?, ?, ?, ?)`, `sample${i}`, name, `${name}@example.com`, t - 86400 * (3 + i * 2))
  const people = [...OTHERS.map((_, i) => `sample${i}`)]
  const RESULTS = {
    'starter-skyline-stack': [41, 0.86], 'starter-night-overpass': [18450, 0.83], 'starter-thistle-keep': [23, 0.9], 'starter-lantern-keeper': [312, 0.84], 'starter-pocket-putt': [24, 1.09], 'starter-chimney-fox': [388, 0.8], [pop.id]: [745, 0.89], [boss.id]: [5210, 0.78],
  }
  for (const [g, [best, step]] of Object.entries(RESULTS)) {
    const order = people.map((p) => [Math.random(), p]).sort().map((x) => x[1])
    for (let i = 0; i < 7; i++) {
      const score = Math.max(1, Math.round(best * step ** i))
      await run('INSERT INTO scores VALUES (?, ?, ?, ?, ?)', g, ALL_TIME, order[i], score, t - 7000 * (i + 1))
      if (i > 1) await run('INSERT INTO scores VALUES (?, ?, ?, ?, ?)', g, thisWeek(), order[i], score, t - 7000 * (i + 1))
    }
  }

  step('Counting two weeks of visitors', 0.88)
  const games = (await db.prepare(`SELECT id, live_version FROM games WHERE status = 'published'`).all()).results
  for (const [i, g] of games.entries()) {
    const size = [46, 30, 38, 17, 12, 21, 9, 14, 26, 19][i % 10]
    let plays = 0
    let hot = 0
    for (let d = 13; d >= 0; d--) {
      const n = Math.round(size * (1.5 - d / 11) * (0.7 + Math.random() * 0.6) * (d % 7 < 2 ? 1.4 : 1))
      if (n < 1) continue
      plays += n
      hot += n * playWeight(t - d * 86400)
      await run('INSERT INTO plays_daily VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET plays = excluded.plays', today(-d), g.id, n)
    }
    const likes = Math.round(plays * (0.09 + Math.random() * 0.05))
    const dislikes = Math.round(likes * (0.06 + Math.random() * 0.16))
    await run('UPDATE games SET plays = ?, hot = hot + ?, likes = ?, dislikes = ?, rating = ? WHERE id = ?', plays, hot, likes, dislikes, (likes + 3) / (likes + dislikes + 6), g.id)
  }
  const TAGS = [['reddit/creators/how-it-works', 21, 5, 2, 1], ['reddit/creators/ad-a', 12, 3, 1, 0.4], ['reddit/players/night-overpass', 34, 26, 1, 0], ['reddit/players/thistle-keep', 25, 17, 0.6, 0]]
  for (let d = 13; d >= 0; d--) {
    const total = (await db.prepare('SELECT SUM(plays) AS n FROM plays_daily WHERE day = ?').bind(today(-d)).first()).n ?? 0
    await run('INSERT INTO breaks_daily VALUES (?, ?, ?, ?)', today(-d), 'house', 'shown', total)
    if (d < 6) for (const [src, visits, plays, signups, uploads] of TAGS) await run('INSERT INTO sources_daily VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING', today(-d), src, ...[visits, plays, signups, uploads].map((n) => Math.round(n * (0.6 + Math.random() * 0.8))))
  }

  step('Leaving you some work', 0.95)
  await api('worried parent', 'POST', `/games/${pop.id}/report`, { reason: 'sexual', detail: 'My son says a rude picture shows up at the end. (Practice report: play the game, see that it is fine, then dismiss this.)' })
  await api('bored visitor', 'POST', `/games/${boss.id}/report`, { reason: 'broken', detail: 'Nothing happens when I press Lookout. (Practice report.)' })
  await run('DELETE FROM limits')
}
