import type { DB } from '../platform/types.ts'
import { badName } from './screen.ts'
import { now, randomId, sha256 } from './util.ts'

export interface User {
  id: string
  email: string | null
  username: string
  role: 'user' | 'admin' | 'studio'
  trusted: number
  banned: number
  bio: string
  link: string
  created_at: number
}

export const SESSION_DAYS = 30

const b64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes))
const unb64 = (text: string) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0))

async function derive(password: string, salt: Uint8Array, rounds: number) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.normalize('NFKC')), 'PBKDF2', false, ['deriveBits'])
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: salt as BufferSource, iterations: rounds }, key, 256))
}

export async function hashPassword(password: string, rounds: number) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  return `pbkdf2$${rounds}$${b64(salt)}$${b64(await derive(password, salt, rounds))}`
}

export async function checkPassword(password: string, stored: string | null, rounds: number) {
  // Unknown accounts still do the same work, so response time does not reveal who has an account.
  const [, r, salt, hash] = (stored ?? `pbkdf2$${rounds}$${b64(new Uint8Array(16))}$${b64(new Uint8Array(32))}`).split('$')
  const actual = await derive(password, unb64(salt), Number(r))
  const expected = unb64(hash)
  let diff = actual.length ^ expected.length
  for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i]
  return diff === 0 && stored !== null
}

export async function createSession(db: DB, userId: string) {
  const token = randomId(40)
  await db
    .prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
    .bind(await sha256(token), userId, now() + SESSION_DAYS * 86400)
    .run()
  return token
}

export async function userFromSession(db: DB, token: string): Promise<User | null> {
  return db
    .prepare(
      `SELECT u.id, u.email, u.username, u.role, u.trusted, u.banned, u.bio, u.link, u.created_at
       FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ? AND u.banned = 0`,
    )
    .bind(await sha256(token), now())
    .first<User>()
}

export const endSession = async (db: DB, token: string) =>
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(token)).run()

export async function createReset(db: DB, userId: string) {
  const token = randomId(40)
  await db
    .prepare('INSERT INTO resets (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
    .bind(await sha256(token), userId, now() + 3600)
    .run()
  return token
}

/** Counts one hit against a limit. Returns false once the limit is spent. */
export async function allow(db: DB, key: string, max: number, seconds: number): Promise<boolean> {
  const t = now()
  const row = await db
    .prepare(
      `INSERT INTO limits (k, n, reset_at) VALUES (?1, 1, ?2)
       ON CONFLICT (k) DO UPDATE SET n = CASE WHEN reset_at <= ?3 THEN 1 ELSE n + 1 END,
         reset_at = CASE WHEN reset_at <= ?3 THEN ?2 ELSE reset_at END
       RETURNING n`,
    )
    .bind(key, t + seconds, t)
    .first<{ n: number }>()
  if (Math.random() < 0.0002) await db.prepare('DELETE FROM limits WHERE reset_at < ?').bind(t).run()
  return (row?.n ?? 1) <= max
}

const RESERVED = new Set(['admin', 'administrator', 'moderator', 'mod', 'staff', 'support', 'official', 'system', 'root', 'help', 'security', 'billing'])

export function usernameProblem(name: string): string | null {
  if (!/^[A-Za-z0-9][A-Za-z0-9_-]{2,23}$/.test(name)) return 'Pick a name with 3 to 24 letters, numbers, dashes or underscores.'
  if (RESERVED.has(name.toLowerCase())) return 'That name is reserved. Try another.'
  if (badName(name)) return 'That name is not allowed here. Try another.'
  return null
}

export function passwordProblem(password: string, email = ''): string | null {
  if (password.length < 10) return 'Use at least 10 characters. A short sentence works well.'
  if (password.length > 200) return 'That password is too long. Keep it under 200 characters.'
  if (/^(.)\1+$/.test(password) || /^(password|1234567890|qwertyuiop)/i.test(password) || (email && password.toLowerCase() === email.toLowerCase()))
    return 'That password is too easy to guess. Try a short sentence.'
  return null
}
