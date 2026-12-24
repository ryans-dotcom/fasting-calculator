import { Hono } from 'hono'
import { getCookie } from 'hono/cookie'
import { type AppEnv, type Ctx, Problem } from './context.ts'
import { userFromSession } from './lib/auth.ts'
import { ensureSchema } from './lib/schema.ts'
import { getSettings, settingsRev } from './lib/settings.ts'
import { isWithdrawn } from './lib/takedown.ts'
import { sha256, today } from './lib/util.ts'
import type { Platform } from './platform/types.ts'
import { accounts, sessionCookie } from './routes/accounts.tsx'
import { admin } from './routes/admin.tsx'
import { api as creatorApi } from './routes/api-creator.ts'
import { api as playerApi } from './routes/api-player.ts'
import { creatorPages } from './routes/creator-pages.tsx'
import { gameIdFromHost, serveGameFile, serveGameHost } from './routes/game-files.ts'
import { infoPages } from './routes/info-pages.tsx'
import { pages } from './routes/pages.tsx'
import { policies } from './routes/policies.tsx'
import { scorePages } from './routes/score-pages.tsx'
import { Page } from './views/layout.tsx'
import { Empty } from './views/parts.tsx'

export const app = new Hono<AppEnv>()

const secrets = new WeakMap<object, Promise<string>>()
const siteSecret = (p: Platform) => {
  let s = secrets.get(p.db)
  if (!s) {
    s = p.db.prepare(`SELECT v FROM meta WHERE k = 'secret'`).first<{ v: string }>().then((r) => r!.v)
    // A failed read is not remembered, or one hiccup would break every later request.
    s.catch(() => secrets.delete(p.db))
    secrets.set(p.db, s)
  }
  return s
}

/** Pages that look the same for every signed-out visitor, so one copy can serve thousands. */
const SHARED = /^\/($|new$|trending$|most-played$|top-rated$|create$|guide$|guide\.txt$|about$|contact$|advertise$|parents$|guidelines$|terms$|privacy$|cookies$|play-safe$|copyright$|leaderboards$|sitemap\.xml$|search$|(c|tag|game|by|cover)\/)/
const SHARED_QUERY = ['page', 'q']
const SHARED_SECONDS = 60

app.use('*', async (c, next) => {
  const p = c.env.platform
  await ensureSchema(p.db)
  const url = new URL(c.req.url)
  c.set('p', p)
  c.set('s', await getSettings(p.db))
  c.set('user', null)
  const forwarded = p.config.trustProxy ? c.req.header('x-forwarded-proto') : undefined
  c.set('origin', p.config.siteUrl || `${forwarded === 'https' || url.protocol === 'https:' ? 'https' : 'http'}://${url.host}`)

  // Game subdomains only ever serve game files. No pages, no accounts, no API.
  const gameId = gameIdFromHost(p, url.hostname + (url.port ? `:${url.port}` : ''))
  if (gameId) return c.req.method === 'GET' || c.req.method === 'HEAD' ? serveGameHost(c, gameId) : c.text('Not allowed', 405)
  if (url.pathname.startsWith('/g/')) {
    const [, , version, ...rest] = url.pathname.split('/')
    return c.req.method === 'GET' || c.req.method === 'HEAD' ? serveGameFile(c, version, rest.join('/')) : c.text('Not allowed', 405)
  }

  // One address only: www, workers.dev and plain http all lead to the real domain.
  if (p.config.siteUrl && ['GET', 'HEAD'].includes(c.req.method) && url.pathname !== '/healthz') {
    const plain = p.kind === 'cloudflare' && url.protocol === 'http:' && p.config.siteUrl.startsWith('https:')
    if (plain || url.host !== new URL(p.config.siteUrl).host) return c.redirect(p.config.siteUrl + url.pathname + url.search, 301)
  }

  // Requests that change something must come from our own pages. Games send "null" or their
  // own subdomain here, so an uploaded game can never act as the person playing it.
  if (!['GET', 'HEAD', 'OPTIONS'].includes(c.req.method)) {
    const from = c.req.header('origin')
    const ok = !!from && (from === c.var.origin || (URL.canParse(from) && new URL(from).host === url.host))
    if (!ok) return c.json({ error: 'This request did not come from the site.' }, 403)
    // Address hashed with a secret and the date: enough to limit abuse today, useless tomorrow.
    c.set('visitor', (await sha256(`${await siteSecret(p)}|${today()}|${p.clientIp(c.req.raw)}`)).slice(0, 24))
  }

  const token = getCookie(c, sessionCookie(c.var.origin))
  if (token) c.set('user', await userFromSession(p.db, token))

  let cacheKey = ''
  if (c.req.method === 'GET' && !token && SHARED.test(url.pathname)) {
    const query = SHARED_QUERY.filter((k) => url.searchParams.has(k)).map((k) => `${k}=${encodeURIComponent(url.searchParams.get(k)!.slice(0, 100))}`)
    cacheKey = `${c.var.origin}/~page/${p.config.build}-${settingsRev(p.db)}${url.pathname}?${query.join('&')}`
    const hit = await p.cache.match(cacheKey)
    if (hit) {
      const res = new Response(hit.body, hit)
      if (!url.pathname.startsWith('/cover/')) res.headers.set('Cache-Control', 'no-cache')
      res.headers.set('X-Page-Cache', 'hit')
      return res
    }
  }

  await next()

  c.header('X-Content-Type-Options', 'nosniff')
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin')
  if (c.res.headers.get('Content-Type')?.startsWith('text/html')) {
    c.header('Content-Security-Policy', "frame-ancestors 'self'; base-uri 'self'; object-src 'none'")
    c.header('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()')
    if (c.var.origin.startsWith('https')) c.header('Strict-Transport-Security', 'max-age=31536000')
    if (!c.res.headers.has('Cache-Control')) c.header('Cache-Control', token ? 'private, no-store' : 'no-cache')
  }
  if (cacheKey && c.res.status === 200 && !c.res.headers.has('Set-Cookie')) p.waitUntil(p.cache.put(cacheKey, c.res.clone(), SHARED_SECONDS))
})

app.route('/api', playerApi)
app.route('/api', creatorApi)
app.route('/', pages)
app.route('/', accounts)
app.route('/', creatorPages)
app.route('/', infoPages)
app.route('/', policies)
app.route('/', scorePages)
app.route('/admin', admin)

app.get('/healthz', (c) => c.text('ok'))

app.get('/media/*', async (c) => {
  const key = new URL(c.req.url).pathname.slice('/media/'.length)
  if (!/^t\/g[a-z0-9]{14}\/g[a-z0-9]+\.(png|jpg|webp)$/.test(key)) return c.notFound()
  const { p, user, origin } = c.var
  const id = key.split('/')[1]
  if (await isWithdrawn(p.db, id)) return c.notFound()
  const edgeKey = `${origin}/~edge/${key}`
  const hit = p.kind === 'cloudflare' ? await p.cache.match(edgeKey) : null
  const headers = { 'Content-Type': key.endsWith('png') ? 'image/png' : key.endsWith('jpg') ? 'image/jpeg' : 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' }
  if (hit) return new Response(hit.body, { headers })
  // Until a cover is on a live game, only its creator and the owner can open it.
  const game = await p.db.prepare('SELECT status, owner_id, thumb FROM games WHERE id = ?').bind(id).first<{ status: string; owner_id: string; thumb: string }>()
  const open = game?.status === 'published' && game.thumb === `/media/${key}`
  const file = game && (open || user?.id === game.owner_id || user?.role === 'admin') ? await p.files.get(key) : null
  // Pages and link previews made before a cover changed still ask for the old one. They get the new one.
  if (!file && !open && game?.status === 'published' && game.thumb) return c.redirect(game.thumb)
  if (!file) return c.notFound()
  if (!open) headers['Cache-Control'] = 'private, no-store'
  const res = new Response(file.body as BodyInit, { headers })
  if (open && p.kind === 'cloudflare') p.waitUntil(p.cache.put(edgeKey, res.clone(), 86400))
  return res
})

const wantsJson = (c: Ctx) => new URL(c.req.url).pathname.startsWith('/api/')

app.notFound((c) =>
  wantsJson(c)
    ? c.json({ error: 'Not found.' }, 404)
    : c.html(
        <Page c={c} title="Not found" hidden>
          <Empty title="That game left the building" text="The page you followed does not exist, or the game was taken down by its creator." href="/" action="Back to the games" />
        </Page>,
        404,
      ),
)

app.onError((e, c) => {
  const known = e instanceof Problem ? e : null
  if (!known) console.error(c.req.method, new URL(c.req.url).pathname, e)
  const status = known?.status ?? 500
  const message = known?.message ?? 'Something went wrong on our side. Please try again.'
  // If the failure happened before the page context existed, a plain answer is all we can give.
  if (wantsJson(c) || !c.var.s) return c.json({ error: message }, status)
  return c.html(
    <Page c={c} title="Something went wrong" hidden>
      <Empty title={status === 500 ? 'Something broke' : 'You cannot open this'} text={message} href="/" action="Back to the games" />
    </Page>,
    status,
  )
})
