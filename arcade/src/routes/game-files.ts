import type { Ctx } from '../context.ts'
import type { Platform } from '../platform/types.ts'
import type { Settings } from '../lib/settings.ts'
import { contentTypeFor, isHtml } from '../lib/mime.ts'
import { SHIM } from '../lib/shim.ts'
import { everWithdrawn, isWithdrawn } from '../lib/takedown.ts'
import { jsonForScript, safePath } from '../lib/util.ts'

/**
 * Serves the uploaded games. Everything here is untrusted code written by strangers, so:
 *  - it runs in a sandboxed frame that cannot see the main site, its cookies or its accounts
 *  - it may only load files from its own upload and from well-known code libraries, which
 *    stops hidden trackers, crypto miners and unauthorised ads
 *  - only our own pages may put it in a frame
 */

/** Public code and font libraries that AI tools commonly link to. */
export const LIBRARY_HOSTS = [
  'cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'unpkg.com', 'esm.sh', 'esm.run', 'cdn.skypack.dev', 'ga.jspm.io',
  'ajax.googleapis.com', 'code.jquery.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'threejs.org', 'cdn.babylonjs.com',
  'cdn.tailwindcss.com', 'pixijs.download', 'aframe.io', 'code.createjs.com', 'cdn.phaserfiles.com', 'labs.phaser.io',
]

const SANDBOX = ['allow-scripts', 'allow-modals', 'allow-forms', 'allow-pointer-lock', 'allow-orientation-lock', 'allow-presentation']

export const isIsolated = (p: Platform) => p.config.gamesHost.startsWith('*.')
export const sandboxFor = (p: Platform) => (isIsolated(p) ? [...SANDBOX, 'allow-same-origin'] : SANDBOX).join(' ')
export const FRAME_ALLOW = 'autoplay; fullscreen; gamepad; accelerometer; gyroscope; magnetometer; screen-wake-lock; xr-spatial-tracking; clipboard-write; focus-without-user-activation'

const scheme = (p: Platform) => (p.config.siteUrl.startsWith('http:') ? 'http' : 'https')

/** Address of a file in a game, for use in our own pages. */
export function gameFileUrl(p: Platform, gameId: string, versionId: string, path: string) {
  const file = path.split('/').map(encodeURIComponent).join('/')
  return isIsolated(p)
    ? `${scheme(p)}://${p.config.gamesHost.replace('*', gameId)}/~/${versionId}/${file}`
    : `/g/${versionId}/${file}`
}

/** If this request came in on a game's own subdomain, returns that game's id. */
export function gameIdFromHost(p: Platform, host: string): string | null {
  if (!isIsolated(p)) return null
  const suffix = p.config.gamesHost.slice(1)
  const label = host.endsWith(suffix) ? host.slice(0, -suffix.length) : ''
  return /^(g[a-z0-9]{14}|starter-[a-z0-9-]+)$/.test(label) ? label : null
}

export const extraHosts = (s: Settings) =>
  s.extra_game_hosts.split(/[\s,]+/).filter((h) => /^(\*\.)?[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(h))

function contentPolicy(c: Ctx, isDocument: boolean) {
  const p = c.var.p
  // Addresses are written with their https:// because a sealed frame has no address of its own:
  // Safari then matches neither 'self' nor a bare host name, and the game's files would not load.
  const url = new URL(c.req.url)
  const own = `${c.var.origin.startsWith('https:') ? 'https' : 'http'}://${url.host}`
  const self = `'self' ${own} data: blob:`
  const hosts = [...LIBRARY_HOSTS, ...extraHosts(c.var.s)].map((h) => `https://${h}`).join(' ')
  return [
    `default-src ${self} ${hosts} 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval'`,
    `frame-src 'self' data: blob:`,
    `object-src 'none'`,
    `form-action 'none'`,
    `frame-ancestors 'self' ${c.var.origin}`,
    // Only a game's own subdomain may grant it an origin. On the main address it stays sealed,
    // or an uploaded page opened directly could act as the site itself.
    ...(isDocument ? [`sandbox ${(gameIdFromHost(p, new URL(c.req.url).host) ? [...SANDBOX, 'allow-same-origin'] : SANDBOX).join(' ')}`] : []),
  ].join('; ')
}

const missing = () => new Response('This game file does not exist.', { status: 404, headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' } })

function parseRange(header: string | undefined, size: number) {
  const m = header?.match(/^bytes=(\d*)-(\d*)$/)
  if (!m || (!m[1] && !m[2])) return null
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]))
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1
  return start > end || start >= size ? 'bad' : { offset: start, length: end - start + 1 }
}

export async function serveGameFile(c: Ctx, versionId: string, rawPath: string, pinned = true): Promise<Response> {
  const { p } = c.var
  if (!/^(g[a-z0-9]{14}|starter-[a-z0-9-]+)$/.test(versionId)) return missing()
  // Uploaded pages only ever run inside a game page. Opened by themselves they could pose as this site.
  if (c.req.header('sec-fetch-dest') === 'document') return c.redirect(`${c.var.origin}/`)
  if (await isWithdrawn(p.db, versionId)) return missing()
  if (rawPath === '~warm') return warmPage(c, versionId)

  let decoded: string
  try {
    decoded = decodeURIComponent(rawPath)
  } catch {
    return missing()
  }
  const path = safePath(decoded === '' || decoded.endsWith('/') ? `${decoded}index.html` : decoded)
  if (!path) return missing()

  const { type, encoding } = contentTypeFor(path)
  const html = isHtml(path)
  const isDocument = html || /svg|xml/.test(type)
  const headers = new Headers({
    'Content-Type': type,
    // A version's files never change (a new upload gets a new version), so browsers can keep them.
    'Cache-Control': html || !pinned ? 'public, max-age=300' : 'public, max-age=31536000, immutable',
    'Access-Control-Allow-Origin': '*',
    'Cross-Origin-Resource-Policy': 'cross-origin',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Robots-Tag': 'noindex',
    'Accept-Ranges': 'bytes',
  })
  if (isDocument || /javascript/.test(type)) headers.set('Content-Security-Policy', contentPolicy(c, isDocument))
  if (encoding) headers.set('Content-Encoding', encoding)

  if (versionId.startsWith('starter-')) {
    const file = await p.asset(`/starter/${versionId.slice(8)}/${path}`)
    if (!file?.ok) return missing()
    return new Response((html ? withShim(await file.arrayBuffer()) : file.body) as BodyInit, { headers })
  }

  const key = `v/${versionId}/${path}`
  const useEdge = p.kind === 'cloudflare' && !encoding && !c.req.header('range')
  const edgeKey = `${new URL(c.req.url).origin}/~edge/${key}`
  if (useEdge) {
    const hit = await p.cache.match(edgeKey)
    if (hit) {
      headers.set('ETag', hit.headers.get('ETag') ?? '')
      if (c.req.header('if-none-match') === headers.get('ETag')) return new Response(null, { status: 304, headers })
      return new Response(hit.body, { headers })
    }
  }
  if (await everWithdrawn(p.db, versionId)) return missing()

  const rangeHeader = html ? undefined : c.req.header('range')
  if (rangeHeader || c.req.header('if-none-match')) {
    const meta = await p.files.head(key)
    if (!meta) return missing()
    headers.set('ETag', meta.etag)
    if (c.req.header('if-none-match') === meta.etag) return new Response(null, { status: 304, headers })
    const range = parseRange(rangeHeader, meta.size)
    if (range === 'bad') return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${meta.size}` } })
    if (range) {
      const part = await p.files.get(key, range)
      if (!part) return missing()
      headers.set('Content-Range', `bytes ${range.offset}-${range.offset + range.length - 1}/${meta.size}`)
      headers.set('Content-Length', String(range.length))
      return new Response(part.body, { status: 206, headers })
    }
  }

  const file = await p.files.get(key)
  if (!file) return missing()
  headers.set('ETag', file.etag)
  const body = html ? withShim(await new Response(file.body as BodyInit).arrayBuffer()) : file.body
  if (!html) headers.set('Content-Length', String(file.size))
  const response = new Response(body as BodyInit, { headers, ...(encoding && p.kind === 'cloudflare' ? { encodeBody: 'manual' } : {}) } as ResponseInit)
  // One day at the edge: fast for everyone. Removed games are refused above, before the cache is asked.
  if (useEdge) p.waitUntil(p.cache.put(edgeKey, response.clone(), 86400))
  return response
}

/** Stops phones from zooming, bouncing or selecting text mid-game. ":where" lets the game's own styles win. */
const TOUCH_CSS = ':where(html){-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}:where(canvas){touch-action:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}'

/** Puts our script ahead of the game's own markup without changing how the page is parsed. */
function withShim(html: ArrayBuffer): Uint8Array {
  let bytes = new Uint8Array(html)
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) bytes = bytes.subarray(3)
  const start = new TextDecoder().decode(bytes.subarray(0, 2048))
  const doctype = /^\s*(<!--[\s\S]*?-->\s*)*<!doctype/i.test(start) ? '<!DOCTYPE html>' : ''
  const prefix = new TextEncoder().encode(`${doctype}<meta charset="utf-8"><style>${TOUCH_CSS}</style><script>${SHIM}</script>`)
  const out = new Uint8Array(prefix.length + bytes.length)
  out.set(prefix)
  out.set(bytes, prefix.length)
  return out
}

/**
 * Downloads a game's files ahead of time, in the same browser cache the game will use.
 * The game page opens this in a hidden frame while the visitor is reading or watching the
 * pre-roll, so the game itself starts from cache.
 */
async function warmPage(c: Ctx, versionId: string) {
  let files: { path: string; bytes: number }[] = []
  if (!versionId.startsWith('starter-')) {
    files = (await c.var.p.db.prepare('SELECT path, bytes FROM files WHERE version_id = ? ORDER BY bytes DESC LIMIT 60').bind(versionId).all<{ path: string; bytes: number }>()).results
  }
  let budget = 40e6
  const list = files.filter((f) => !isHtml(f.path) && (budget -= f.bytes) > 0).map((f) => f.path.split('/').map(encodeURIComponent).join('/'))
  const script = `var q=${jsonForScript(list)};function n(){var f=q.shift();if(f)fetch(f,{priority:"low"}).then(function(r){return r.blob()}).catch(function(){}).then(n)}n();n();n();n();`
  return new Response(`<!DOCTYPE html><title>Loading</title><script>${script}</script>`, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'Content-Security-Policy': contentPolicy(c, true),
      'X-Robots-Tag': 'noindex',
    },
  })
}

/** Handles every request that arrives on a game's own subdomain. */
export async function serveGameHost(c: Ctx, gameId: string): Promise<Response> {
  const path = new URL(c.req.url).pathname
  const pinned = path.match(/^\/~\/([a-z0-9-]+)\/(.*)$/)
  if (pinned) {
    const [, version, file] = pinned
    // A page may only run on the subdomain of the game it belongs to. Otherwise one game could read another's saves.
    if (/(^|\/)$|\.(x?html?|svg|xml)$/i.test(file)) {
      const owner = version.startsWith('starter-') ? version : (await c.var.p.db.prepare('SELECT game_id FROM versions WHERE id = ?').bind(version).first<{ game_id: string }>())?.game_id
      if (owner !== gameId) return missing()
    }
    return serveGameFile(c, version, file)
  }
  // Some build tools hard-code "/assets/…" addresses. On its own subdomain those can still work.
  if (gameId.startsWith('starter-')) return serveGameFile(c, gameId, path.slice(1), false)
  const row = await c.var.p.db
    .prepare('SELECT COALESCE(live_version, next_version) AS v FROM games WHERE id = ?')
    .bind(gameId)
    .first<{ v: string | null }>()
  return row?.v ? serveGameFile(c, row.v, path.slice(1), false) : missing()
}
