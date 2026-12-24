// One copy of the site for the sandbox: several people using it at once, each with their own cookies.
import { app } from '../src/app.tsx'
import { asset, assetsUnder, openPlatform } from './platform.js'

export const ORIGIN = 'https://insertprompt.test'

/** Browsers refuse to set these two headers on a request, but the site needs to read them. */
class SiteRequest extends Request {
  constructor(url, init, headers, bytes) {
    super(url, init)
    Object.defineProperty(this, 'headers', { value: new Headers(headers) })
    if (bytes) Object.defineProperty(this, 'body', { get: () => new globalThis.Response(bytes).body })
  }
}

export async function openSite() {
  const jars = new Map()
  const addresses = new WeakMap()
  const { platform, settle } = await openPlatform((r) => addresses.get(r) ?? '192.0.2.1')

  const jarOf = (who) => jars.get(who) ?? jars.set(who, new Map()).get(who)
  function keepCookie(who, line) {
    const [pair, ...rest] = line.split(';').map((x) => x.trim())
    const [name, value] = [pair.slice(0, pair.indexOf('=')), pair.slice(pair.indexOf('=') + 1)]
    const gone = rest.some((r) => /^max-age=(0|-\d+)$/i.test(r) || (/^expires=/i.test(r) && Date.parse(r.slice(8)) < Date.now()))
    if (gone) jarOf(who).delete(name)
    else jarOf(who).set(name, { value, hidden: rest.some((r) => /^httponly$/i.test(r)) })
  }

  /** One request, as `who`. Follows redirects the way a browser does. */
  async function visit(who, to, { method = 'GET', headers = {}, body = null } = {}) {
    let url = new URL(to, ORIGIN)
    for (let hop = 0; hop < 8; hop++) {
      const file = method === 'GET' && /^\/(js|css|fonts|img|vendor|starter)\//.test(url.pathname) && asset(url.pathname)
      if (file) return { url: url.href, status: 200, headers: { 'content-type': file.type }, body: file.data }
      const bytes = typeof body === 'string' ? new TextEncoder().encode(body) : body && new Uint8Array(body)
      const cookie = [...jarOf(who)].map(([k, v]) => `${k}=${v.value}`).join('; ')
      const all = { ...headers, ...(cookie && { cookie }), ...(method !== 'GET' && { origin: ORIGIN, 'content-length': String(bytes?.length ?? 0) }) }
      const request = new SiteRequest(url, { method, ...(bytes?.length && method !== 'GET' ? { body: bytes, headers: headers['content-type'] ? { 'content-type': headers['content-type'] } : {} } : {}) }, all, bytes)
      // Everyone gets an address of their own, because the site counts how many different people report a game.
      addresses.set(request, `198.51.100.${[...who].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 250, 7)}`)
      const res = await app.fetch(request, { platform })
      await settle()
      for (const line of res.headers.getSetCookie()) keepCookie(who, line)
      const next = res.headers.get('location')
      if (next && res.status >= 300 && res.status < 400) {
        url = new URL(next, url)
        if (url.origin !== ORIGIN) return { url: url.href, status: 200, headers: {}, body: new Uint8Array(), outside: true }
        if (res.status !== 307 && res.status !== 308) { method = 'GET'; body = null; headers = {} }
        continue
      }
      return { url: url.href, status: res.status, headers: Object.fromEntries([...res.headers].filter(([k]) => k !== 'set-cookie')), body: new Uint8Array(await res.arrayBuffer()) }
    }
    throw new Error('Too many redirects')
  }

  return {
    platform,
    db: platform.db,
    visit,
    keepCookie,
    cookiesFor: (who) => [...jarOf(who)].filter(([, v]) => !v.hidden).map(([k, v]) => `${k}=${v.value}`).join('; '),
    /** Every file of one uploaded or starter game. */
    async gameFiles(version) {
      if (version.startsWith('starter-')) return assetsUnder(`/starter/${version.slice(8)}/`).map((p) => p.split('/').slice(3).join('/'))
      return (await platform.db.prepare('SELECT path FROM files WHERE version_id = ?').bind(version).all()).results.map((r) => r.path)
    },
  }
}
