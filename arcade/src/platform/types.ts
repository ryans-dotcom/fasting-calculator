/**
 * The site runs in two places from one codebase: on Cloudflare (Workers + D1 + R2)
 * and on any computer or server (Node + SQLite + a folder on disk). Everything that
 * differs between them sits behind these interfaces.
 */

export interface Stmt {
  bind(...values: unknown[]): Stmt
  first<T = Record<string, unknown>>(): Promise<T | null>
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>
  run(): Promise<{ meta: { changes: number } }>
}

export interface DB {
  prepare(sql: string): Stmt
  batch(statements: Stmt[]): Promise<unknown>
}

export interface ByteRange {
  offset: number
  length: number
}

export interface StoredObject {
  body: ReadableStream<Uint8Array>
  /** Full size of the object, even when only a range was read. */
  size: number
  etag: string
}

export interface FileStore {
  put(key: string, body: ReadableStream<Uint8Array> | ArrayBuffer, size: number): Promise<void>
  head(key: string): Promise<{ size: number; etag: string } | null>
  get(key: string, range?: ByteRange): Promise<StoredObject | null>
  deletePrefix(prefix: string): Promise<void>
}

export interface PageCache {
  match(key: string): Promise<Response | null>
  put(key: string, response: Response, ttlSeconds: number): Promise<void>
}

export interface Config {
  /** Public address, e.g. https://insertprompt.games. Empty means "use the request's own host". */
  siteUrl: string
  /**
   * Host that serves the games themselves, with a star where the game id goes, e.g.
   * "*.insertprompt.games". Empty means games run sandboxed on the main host.
   */
  gamesHost: string
  /** Password that unlocks /setup, where the owner creates the first admin account. */
  setupKey: string
  /** Optional: Resend.com key, used only to email password reset links. */
  resendKey: string
  mailFrom: string
  /** True when a proxy we control (Caddy, Cloudflare Tunnel) sets the visitor's address. */
  trustProxy: boolean
  /** Changes on every deploy, so browsers fetch new CSS and JS immediately. */
  build: string
}

export interface Platform {
  kind: 'cloudflare' | 'node'
  db: DB
  files: FileStore
  cache: PageCache
  config: Config
  /** Reads a file from /public (used for the starter games). */
  asset(path: string): Promise<Response | null>
  clientIp(request: Request): string
  waitUntil(work: Promise<unknown>): void
  /** PBKDF2 rounds: Workers caps this at 100,000. */
  hashRounds: number
}
