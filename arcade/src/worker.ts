/** Entry point on Cloudflare. */
import type { D1Database, ExecutionContext, Fetcher, R2Bucket } from '@cloudflare/workers-types'
import { app } from './app.tsx'
import { housekeeping } from './lib/housekeeping.ts'
import { ensureSchema } from './lib/schema.ts'
import { edgeCache, r2Store } from './platform/r2.ts'
import type { DB, Platform } from './platform/types.ts'

interface Env {
  DB: D1Database
  GAMES: R2Bucket
  ASSETS: Fetcher
  VERSION?: { id: string }
  SITE_URL?: string
  GAMES_HOST?: string
  SETUP_KEY?: string
  RESEND_API_KEY?: string
  MAIL_FROM?: string
}

function platform(env: Env, ctx: ExecutionContext): Platform {
  return {
    kind: 'cloudflare',
    db: env.DB as unknown as DB,
    files: r2Store(env.GAMES),
    cache: edgeCache(),
    config: {
      siteUrl: (env.SITE_URL ?? '').replace(/\/+$/, ''),
      gamesHost: env.GAMES_HOST ?? '',
      setupKey: env.SETUP_KEY ?? '',
      resendKey: env.RESEND_API_KEY ?? '',
      mailFrom: env.MAIL_FROM ?? '',
      trustProxy: false,
      build: (env.VERSION?.id ?? 'dev').slice(0, 8),
    },
    asset: async (path) => (await env.ASSETS.fetch(new URL(path, 'https://assets.local').href)) as unknown as Response,
    clientIp: (req) => req.headers.get('cf-connecting-ip') ?? '0.0.0.0',
    waitUntil: (work) => ctx.waitUntil(work),
    hashRounds: 100_000,
  }
}

export default {
  fetch: (request: Request, env: Env, ctx: ExecutionContext) => app.fetch(request, { platform: platform(env, ctx) }),
  async scheduled(_event: unknown, env: Env, ctx: ExecutionContext) {
    const p = platform(env, ctx)
    await ensureSchema(p.db)
    await housekeeping(p)
  },
}
