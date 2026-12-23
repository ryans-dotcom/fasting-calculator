import { DatabaseSync, type SQLInputValue } from 'node:sqlite'
import type { DB, Stmt } from './types.ts'

const clean = (v: unknown): SQLInputValue =>
  v === undefined ? null : typeof v === 'boolean' ? (v ? 1 : 0) : (v as SQLInputValue)

class NodeStmt implements Stmt {
  constructor(
    private db: DatabaseSync,
    private sql: string,
    private values: SQLInputValue[] = [],
    private cache: Map<string, ReturnType<DatabaseSync['prepare']>>,
  ) {}
  private get prepared() {
    let s = this.cache.get(this.sql)
    if (!s) this.cache.set(this.sql, (s = this.db.prepare(this.sql)))
    return s
  }
  bind(...values: unknown[]) {
    return new NodeStmt(this.db, this.sql, values.map(clean), this.cache)
  }
  async first<T>() {
    return (this.prepared.get(...this.values) as T) ?? null
  }
  async all<T>() {
    return { results: this.prepared.all(...this.values) as T[] }
  }
  async run() {
    return this.runNow()
  }
  runNow() {
    return { meta: { changes: Number(this.prepared.run(...this.values).changes) } }
  }
}

/** Gives Node's built-in SQLite the same small API as Cloudflare D1. */
export function openSqlite(path: string): DB & { close(): void } {
  const db = new DatabaseSync(path)
  db.exec('PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL; PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;')
  const cache = new Map<string, ReturnType<DatabaseSync['prepare']>>()
  return {
    prepare: (sql) => new NodeStmt(db, sql, [], cache),
    async batch(statements) {
      db.exec('BEGIN IMMEDIATE')
      try {
        const out = statements.map((s) => (s as NodeStmt).runNow())
        db.exec('COMMIT')
        return out
      } catch (e) {
        db.exec('ROLLBACK')
        throw e
      }
    },
    close: () => db.close(),
  }
}
