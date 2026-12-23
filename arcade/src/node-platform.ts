import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { diskAssets, diskStore, memoryCache } from './platform/disk.ts'
import { openSqlite } from './platform/sqlite.ts'
import type { Config, Platform } from './platform/types.ts'

/** The visitor's address as seen by the server socket, attached by server.ts. */
export const socketAddress = new WeakMap<Request, string>()

export function nodePlatform(options: { dataDir: string; publicDir: string; config?: Partial<Config>; hashRounds?: number }) {
  const data = resolve(options.dataDir)
  mkdirSync(join(data, 'files'), { recursive: true })
  const db = openSqlite(join(data, 'site.db'))
  const config: Config = {
    siteUrl: '', gamesHost: '', setupKey: '', resendKey: '', mailFrom: '', trustProxy: false, build: Date.now().toString(36), ...options.config,
  }
  const pending = new Set<Promise<unknown>>()
  const platform: Platform = {
    kind: 'node',
    db,
    files: diskStore(join(data, 'files')),
    cache: memoryCache(),
    config,
    asset: diskAssets(options.publicDir),
    clientIp: (req) =>
      (config.trustProxy ? (req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',').pop()?.trim()) : undefined) ??
      socketAddress.get(req) ?? '0.0.0.0',
    waitUntil(work) {
      const job = work.catch((e) => console.error('Background task failed:', e)).finally(() => pending.delete(job))
      pending.add(job)
    },
    hashRounds: options.hashRounds ?? 600_000,
  }
  return { platform, settle: async () => { while (pending.size) await Promise.all(pending) }, close: () => db.close() }
}
