// Runs the real site in memory, or against a running one: BASE_URL=http://localhost:8787 npm test
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { app } from '../src/app.tsx'
import { ensureSchema } from '../src/lib/schema.ts'
import { nodePlatform, socketAddress } from '../src/node-platform.ts'
import type { Config } from '../src/platform/types.ts'

export const SETUP_KEY = process.env.SETUP_KEY ?? 'test-setup-key'
const remote = process.env.BASE_URL

export async function openSite(config: Partial<Config> = {}) {
  const base = remote ?? 'http://site.test'
  if (remote) return { base, send: (r: Request) => fetch(r), close: async () => {}, platform: null }
  const dir = mkdtempSync(join(tmpdir(), 'arcade-'))
  const { platform, settle, close } = nodePlatform({ dataDir: dir, publicDir: 'public', hashRounds: 1000, config: { setupKey: SETUP_KEY, build: 'test', ...config } })
  await ensureSchema(platform.db)
  let caller = '10.0.0.1'
  return {
    base, platform,
    setIp: (ip: string) => (caller = ip),
    send: async (r: Request) => { socketAddress.set(r, caller); return app.fetch(r, { platform }) },
    settle,
    close: async () => { await settle(); close(); rmSync(dir, { recursive: true, force: true }) },
  }
}
export type Site = Awaited<ReturnType<typeof openSite>>

/** One person's browser: keeps cookies, sends the Origin header like a real page would. */
export class Visitor {
  cookies = new Map<string, string>()
  constructor(private site: Site) {}
  async go(method: string, path: string, body?: unknown, headers: Record<string, string> = {}) {
    const url = path.startsWith('http') ? path : this.site.base + path
    const h = new Headers({ ...(method !== 'GET' && { Origin: this.site.base }), ...(this.cookies.size && { Cookie: [...this.cookies].map(([k, v]) => `${k}=${v}`).join('; ') }), ...headers })
    for (const [k, v] of [...h]) if (v === '') h.delete(k)
    let payload: BodyInit | undefined
    if (body instanceof URLSearchParams) { payload = body.toString(); h.set('Content-Type', 'application/x-www-form-urlencoded') }
    else if (body instanceof Uint8Array) { payload = body as unknown as BodyInit; h.set('Content-Length', String(body.byteLength)) }
    else if (body !== undefined) { payload = JSON.stringify(body); h.set('Content-Type', 'application/json') }
    const res = await this.site.send(new Request(url, { method, headers: h, body: payload, redirect: 'manual' }))
    for (const line of res.headers.getSetCookie()) { const [, k, v] = line.match(/^([^=]+)=([^;]*)/)!; if (v && !/max-age=0/i.test(line)) this.cookies.set(k, v); else this.cookies.delete(k) }
    return res
  }
  get = (path: string, headers?: Record<string, string>) => this.go('GET', path, undefined, headers)
  form = (path: string, fields: Record<string, string>, headers?: Record<string, string>) => this.go('POST', path, new URLSearchParams(fields), headers)
  async signUp(name: string) {
    const res = await this.form('/signup', { username: name, email: `${name.toLowerCase()}@example.com`, password: 'long enough password', age: 'yes', next: '/upload' })
    if (res.status !== 302) throw new Error(`Sign-up failed: ${res.status} ${(await res.text()).match(/role="alert">([^<]*)/)?.[1]}`)
    return this
  }
}

export const PAGE = '<!doctype html><title>T</title><canvas></canvas><script>1</script>'
export const bytes = (text: string) => new TextEncoder().encode(text)

/** Uploads a game up to the point where it can be published. */
export async function makeGame(who: Visitor, title: string, files: Record<string, string | Uint8Array> = { 'index.html': PAGE }) {
  const made = (await (await who.go('POST', '/api/games', { title, category: 'puzzle', tags: 'One, two' })).json()) as { id: string; slug: string; version: string }
  for (const [path, data] of Object.entries(files)) {
    const res = await who.go('PUT', `/api/versions/${made.version}/files/${path}`, typeof data === 'string' ? bytes(data) : data)
    if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`)
  }
  const ready = await who.go('POST', `/api/versions/${made.version}/ready`, { entry: 'index.html' })
  if (!ready.ok) throw new Error(await ready.text())
  return { ...made, url: ((await ready.json()) as { url: string }).url }
}

/** The owner opens the review list and presses a button on one game, as the page would send it. */
export async function decide(owner: Visitor, gameId: string, verdict: 'approve' | 'reject' | 'down', extra: Record<string, string> = {}) {
  const page = await (await owner.get('/admin/review')).text()
  const seen = page.split(`action="/admin/review/${gameId}"`)[1]?.match(/name="seen" value="([^"]*)"/)?.[1] ?? ''
  return owner.form(`/admin/review/${gameId}`, { verdict, seen, ...extra })
}
