import type { R2Bucket } from '@cloudflare/workers-types'
import type { FileStore, PageCache } from './types.ts'

export function r2Store(bucket: R2Bucket): FileStore {
  return {
    async put(key, body) {
      await bucket.put(key, body as never)
    },
    async head(key) {
      const o = await bucket.head(key)
      return o && { size: o.size, etag: o.httpEtag }
    },
    async get(key, range) {
      const o = await bucket.get(key, range ? { range } : undefined)
      return o && { body: o.body as unknown as ReadableStream<Uint8Array>, size: o.size, etag: o.httpEtag }
    },
    async deletePrefix(prefix) {
      if (!prefix || prefix === '/') throw new Error('Refusing to delete everything')
      let cursor: string | undefined
      do {
        const page = await bucket.list({ prefix, cursor })
        if (page.objects.length) await bucket.delete(page.objects.map((o) => o.key))
        cursor = page.truncated ? page.cursor : undefined
      } while (cursor)
    },
  }
}

/** Cloudflare's per-city cache. Works on a custom domain; quietly does nothing on workers.dev. */
export function edgeCache(): PageCache {
  const cache = () => (globalThis as unknown as { caches: { default: Cache } }).caches.default
  return {
    async match(key) {
      return (await cache().match(key)) ?? null
    },
    async put(key, response, ttl) {
      const copy = new Response(response.body, response)
      copy.headers.set('Cache-Control', `public, max-age=${ttl}`)
      await cache().put(key, copy)
    },
  }
}
