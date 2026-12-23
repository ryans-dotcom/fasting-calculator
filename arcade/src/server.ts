/** Entry point on your own computer or server. */
import { randomBytes } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { Hono } from 'hono'
import { app } from './app.tsx'
import { housekeeping } from './lib/housekeeping.ts'
import { ensureSchema } from './lib/schema.ts'
import { nodePlatform, socketAddress } from './node-platform.ts'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
if (existsSync(join(root, '.env'))) process.loadEnvFile(join(root, '.env'))
const env = process.env
const port = Number(env.PORT ?? 3000)
const dataDir = resolve(env.DATA_DIR ?? join(root, 'data'))

const { platform, settle, close } = nodePlatform({
  dataDir,
  publicDir: join(root, 'public'),
  config: {
    siteUrl: (env.SITE_URL ?? '').replace(/\/+$/, ''),
    gamesHost: env.GAMES_HOST ?? '',
    resendKey: env.RESEND_API_KEY ?? '',
    mailFrom: env.MAIL_FROM ?? '',
    trustProxy: env.TRUST_PROXY === '1',
  },
})

// No setup key chosen? Make one, keep it next to the data, and print it below.
const keyFile = join(dataDir, 'setup-key.txt')
if (!env.SETUP_KEY && !existsSync(keyFile)) writeFileSync(keyFile, randomBytes(12).toString('hex') + '\n', { mode: 0o600 })
platform.config.setupKey = env.SETUP_KEY || readFileSync(keyFile, 'utf8').trim()

await ensureSchema(platform.db)

const statics = new Hono()
statics.use(
  '*',
  serveStatic({
    root: join(root, 'public'),
    onFound: (path, c) => {
      const pinned = c.req.query('v') === platform.config.build || /\/(fonts|starter|vendor)\//.test(path)
      c.header('Cache-Control', pinned ? 'public, max-age=31536000, immutable' : 'public, max-age=3600')
    },
  }),
)

const STATIC = /^\/(js|css|fonts|img|vendor|starter)\/|^\/favicon\.ico$/

const server = serve(
  {
    port,
    fetch: (request, bindings) => {
      const url = new URL(request.url)
      socketAddress.set(request, (bindings as { incoming: { socket: { remoteAddress?: string } } }).incoming.socket.remoteAddress ?? '')
      const isGameHost = platform.config.gamesHost.startsWith('*.') && url.host.endsWith(platform.config.gamesHost.slice(1))
      if (STATIC.test(url.pathname) && !isGameHost) return statics.fetch(request)
      return app.fetch(request, { platform })
    },
  },
  async () => {
    const at = platform.config.siteUrl || `http://localhost:${port}`
    console.log(`\n  The site is running at ${at}`)
    const owner = await platform.db.prepare(`SELECT 1 AS x FROM users WHERE role = 'admin' LIMIT 1`).first()
    if (!owner) console.log(`  Create your owner account at ${at}/setup\n  Setup key: ${platform.config.setupKey}`)
    console.log('')
  },
)

const tidy = () => housekeeping(platform).catch((e) => console.error('Housekeeping failed:', e))
setTimeout(tidy, 30_000).unref()
setInterval(tidy, 86_400_000).unref()

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    server.close(async () => {
      await settle()
      close()
      process.exit(0)
    })
    setTimeout(() => process.exit(0), 5000).unref()
  })
}
