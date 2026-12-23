import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises'
import { randomBytes } from 'node:crypto'
import { dirname, join, resolve, sep } from 'node:path'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import type { FileStore, PageCache } from './types.ts'
import { contentTypeFor } from '../lib/mime.ts'

/** Resolves a key inside root, refusing anything that would climb out of it. */
function inside(root: string, key: string) {
  const full = resolve(root, key)
  if (full !== root && !full.startsWith(root + sep)) throw new Error('Path escapes storage root')
  return full
}

export function diskStore(dir: string): FileStore {
  const root = resolve(dir)
  const info = async (key: string) => {
    try {
      const s = await stat(inside(root, key))
      return s.isFile() ? { size: s.size, etag: `"${s.size.toString(36)}-${Math.floor(s.mtimeMs).toString(36)}"` } : null
    } catch {
      return null
    }
  }
  return {
    async put(key, body) {
      const target = inside(root, key)
      await mkdir(dirname(target), { recursive: true })
      const tmp = `${target}.${randomBytes(6).toString('hex')}.part`
      try {
        if (body instanceof ArrayBuffer) await writeFile(tmp, Buffer.from(body))
        else await pipeline(Readable.fromWeb(body as never), createWriteStream(tmp))
        await rename(tmp, target)
      } catch (e) {
        await rm(tmp, { force: true })
        throw e
      }
    },
    head: info,
    async get(key, range) {
      const meta = await info(key)
      if (!meta) return null
      const stream = createReadStream(
        inside(root, key),
        range ? { start: range.offset, end: range.offset + range.length - 1 } : undefined,
      )
      return { ...meta, body: Readable.toWeb(stream) as unknown as ReadableStream<Uint8Array> }
    },
    async deletePrefix(prefix) {
      if (!prefix || prefix === '/') throw new Error('Refusing to delete everything')
      await rm(inside(root, prefix), { recursive: true, force: true })
    },
  }
}

export function diskAssets(dir: string) {
  const root = resolve(dir)
  return async (path: string): Promise<Response | null> => {
    try {
      const file = inside(root, path.replace(/^\/+/, ''))
      const data = await readFile(file)
      return new Response(data, { headers: { 'Content-Type': contentTypeFor(path).type } })
    } catch {
      return null
    }
  }
}

/** Small in-memory page cache. One popular page is rendered once a minute, not once a visitor. */
export function memoryCache(max = 500): PageCache {
  const map = new Map<string, { expires: number; status: number; headers: [string, string][]; body: ArrayBuffer }>()
  return {
    async match(key) {
      const hit = map.get(key)
      if (!hit) return null
      if (hit.expires < Date.now()) {
        map.delete(key)
        return null
      }
      return new Response(hit.body, { status: hit.status, headers: hit.headers })
    },
    async put(key, response, ttl) {
      const body = await response.arrayBuffer()
      if (body.byteLength > 1_000_000) return
      if (map.size >= max) map.delete(map.keys().next().value!)
      map.set(key, { expires: Date.now() + ttl * 1000, status: response.status, headers: [...response.headers], body })
    },
  }
}
