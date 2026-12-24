// The same small interface the site uses on Cloudflare and on Node, kept in this page's memory instead.
import sqlite3InitModule from '@sqlite.org/sqlite-wasm'
import { contentTypeFor } from '../src/lib/mime.ts'

const unbase64 = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0))
export const { ASSETS, WASM } = globalThis.IP_FILES

const files = new Map()
export function asset(path) {
  if (!files.has(path)) {
    const a = ASSETS[path]
    files.set(path, a === undefined ? null : typeof a === 'string' ? new TextEncoder().encode(a) : unbase64(a.b64))
  }
  const data = files.get(path)
  return data && { data, type: contentTypeFor(path).type }
}
export const assetsUnder = (folder) => Object.keys(ASSETS).filter((p) => p.startsWith(folder))

let engine
const start = () => (engine ??= sqlite3InitModule({
  instantiateWasm: (imports, done) => { WebAssembly.instantiate(unbase64(WASM), imports).then((r) => done(r.instance, r.module)); return {} },
}))

const clean = (v) => (v === undefined ? null : typeof v === 'boolean' ? Number(v) : v)

export async function openPlatform(addressOf) {
  const sqlite = await start()
  const db = new sqlite.oo1.DB(':memory:', 'c')
  const run = (sql, bind) => {
    const rows = db.exec({ sql, bind: bind.length ? bind : undefined, rowMode: 'object', returnValue: 'resultRows' })
    return { rows, changes: db.changes() }
  }
  const stmt = (sql, bind = []) => ({
    now: () => run(sql, bind),
    bind: (...values) => stmt(sql, values.map(clean)),
    first: async () => run(sql, bind).rows[0] ?? null,
    all: async () => ({ results: run(sql, bind).rows }),
    run: async () => ({ meta: { changes: run(sql, bind).changes } }),
  })
  const store = new Map()
  const work = new Set()
  return {
    settle: async () => { while (work.size) await Promise.all(work) },
    platform: {
      kind: 'node',
      db: {
        prepare: (sql) => stmt(sql),
        async batch(list) {
          db.exec('BEGIN')
          try {
            const out = list.map((s) => s.now())
            db.exec('COMMIT')
            return out
          } catch (e) {
            db.exec('ROLLBACK')
            throw e
          }
        },
      },
      files: {
        put: async (key, body) => void store.set(key, new Uint8Array(await new Response(body).arrayBuffer())),
        head: async (key) => (store.has(key) ? { size: store.get(key).length, etag: `"${key.length}"` } : null),
        async get(key, range) {
          const all = store.get(key)
          if (!all) return null
          return { body: range ? all.slice(range.offset, range.offset + range.length) : all, size: all.length, etag: `"${key.length}"` }
        },
        deletePrefix: async (prefix) => { for (const k of [...store.keys()]) if (k.startsWith(prefix)) store.delete(k) },
      },
      cache: { match: async () => null, put: async () => {} },
      config: { siteUrl: '', gamesHost: '', setupKey: 'sandbox', resendKey: '', mailFrom: '', trustProxy: false, build: 'sandbox' },
      asset: async (path) => { const a = asset(path); return a && new Response(a.data, { headers: { 'content-type': a.type } }) },
      clientIp: addressOf,
      waitUntil(job) { const j = job.catch((e) => console.error('Background task failed:', e)).finally(() => work.delete(j)); work.add(j) },
      hashRounds: 1000,
    },
  }
}
