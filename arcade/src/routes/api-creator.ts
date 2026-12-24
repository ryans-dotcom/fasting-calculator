import { Hono } from 'hono'
import { type AppEnv, type Ctx, Problem } from '../context.ts'
import { allow, type User } from '../lib/auth.ts'
import { categoryById, TOOLS } from '../lib/categories.ts'
import { type Game, gameById, indexForSearch } from '../lib/games.ts'
import { isAllowedGameFile, isHtml } from '../lib/mime.ts'
import { readContent } from '../lib/content.ts'
import { concerns, refusal } from '../lib/screen.ts'
import { refuseBlocked, worthChecking } from '../lib/takedown.ts'
import { cleanText, now, parseTags, randomId, safePath, sha256Bytes, slugify } from '../lib/util.ts'
import { gameFileUrl } from './game-files.ts'
import { countSource } from './api-player.ts'

/** Limits. Cloudflare's own ceiling is 100 MB per request, so 95 MB per file leaves headroom. */
export const LIMITS = {
  fileBytes: 95_000_000,
  /** Pages are held in memory while they are sent, so they are kept smaller. */
  pageBytes: 30_000_000,
  gameBytes: 400_000_000,
  files: 2000,
  thumbBytes: 3_000_000,
  gamesPerCreator: 100,
  /** Generous, because fixing a game with an AI means testing it again and again. */
  uploadsPerDay: 40,
}

export const api = new Hono<AppEnv>()

function requireUser(c: Ctx): User {
  if (!c.var.user) throw new Problem(401, 'Log in first.')
  return c.var.user
}

async function ownGame(c: Ctx, id: string): Promise<Game> {
  const user = requireUser(c)
  const game = await gameById(c.var.p.db, id)
  if (!game || (game.owner_id !== user.id && user.role !== 'admin')) throw new Problem(404, 'Game not found.')
  return game
}

/** "Space, X" and "arrows" become "arrows:Space,KeyX". */
function readPad(body: Record<string, unknown>) {
  const move = ['arrows', 'wasd', 'sides', 'none'].includes(String(body.pad_move)) ? String(body.pad_move) : 'arrows'
  const named: Record<string, string> = { space: 'Space', enter: 'Enter', return: 'Enter', shift: 'ShiftLeft', ctrl: 'ControlLeft', control: 'ControlLeft', esc: 'Escape', escape: 'Escape', tab: 'Tab' }
  const keys = String(body.pad_keys ?? '').split(/[\s,]+/).map((k) => named[k.toLowerCase()] ?? (/^[a-z]$/i.test(k) ? `Key${k.toUpperCase()}` : /^\d$/.test(k) ? `Digit${k}` : '')).filter(Boolean)
  const unique = [...new Set(keys)].slice(0, 4)
  return move === 'none' && !unique.length ? '' : `${move}:${unique.join(',')}`
}

function readDetails(body: Record<string, unknown>) {
  const title = cleanText(body.title, 60)
  if (title.length < 2) throw new Problem(400, 'Give your game a title.')
  const category = categoryById(String(body.category ?? ''))
  if (!category) throw new Problem(400, 'Pick a category.')
  const tool = String(body.tool ?? '')
  const text = {
    description: cleanText(body.description, 2000, true),
    controls: cleanText(body.controls, 800, true),
    prompt: cleanText(body.prompt, 6000, true),
    tags: parseTags(body.tags).join(','),
    score_unit: cleanText(body.score_unit, 14),
  }
  const refused = refusal(title, ...Object.values(text))
  if (refused) throw new Problem(400, `This site does not publish ${refused}. Please read the content rules.`)
  const score_mode = ['high', 'low'].includes(String(body.score_mode)) ? String(body.score_mode) : ''
  // "@score" means "the number shown as Score on the screen". It climbs during a round, so it only
  // makes sense when the highest wins: a half-finished round would beat every real one otherwise.
  const score_key = score_mode ? cleanText(body.score_key, 120) : ''
  return {
    title,
    category: category.id as string,
    ...text,
    ...readContent(body),
    score_mode,
    score_key: score_mode === 'low' && score_key.startsWith('@') ? '' : score_key,
    tool: (TOOLS as readonly string[]).includes(tool) ? tool : '',
    orientation: ['landscape', 'portrait'].includes(String(body.orientation)) ? String(body.orientation) : 'any',
    mobile: body.mobile === 'no' ? 0 : 1,
    pad: body.mobile === 'pad' ? readPad(body) : '',
  }
}

async function freeSlug(c: Ctx, title: string) {
  const base = slugify(title)
  for (const candidate of [base, ...Array.from({ length: 8 }, (_, i) => `${base}-${i + 2}`)]) {
    if (!(await c.var.p.db.prepare('SELECT 1 AS x FROM games WHERE slug = ?').bind(candidate).first())) return candidate
  }
  return `${base}-${randomId(5)}`
}

const versionInsert = (c: Ctx, versionId: string, gameId: string) =>
  c.var.p.db.prepare('INSERT INTO versions (id, game_id, created_at) VALUES (?, ?, ?)').bind(versionId, gameId, now())

/** Creators whose work goes live without the owner looking first. */
const isTrusted = (c: Ctx, user: User) => user.role === 'admin' || user.trusted === 1 || c.var.s.publishing === 'open'

async function uploadAllowance(c: Ctx, user: User) {
  if (!c.var.s.uploads_open && user.role !== 'admin') throw new Problem(403, 'Uploads are paused right now. Please check back soon.')
  if (user.role !== 'admin' && !(await allow(c.var.p.db, `upload:${user.id}`, LIMITS.uploadsPerDay, 86400)))
    throw new Problem(429, `You can upload ${LIMITS.uploadsPerDay} times a day. Come back tomorrow.`)
}

/** Step 1: create the listing. The game stays a private draft until step 3. */
api.post('/games', async (c) => {
  const user = requireUser(c)
  const db = c.var.p.db
  const details = readDetails(await c.req.json())
  await uploadAllowance(c, user)
  const owned = await db.prepare(`SELECT COUNT(*) AS n FROM games WHERE owner_id = ? AND status != 'removed'`).bind(user.id).first<{ n: number }>()
  if (owned!.n >= LIMITS.gamesPerCreator && user.role !== 'admin') throw new Problem(403, `You have reached ${LIMITS.gamesPerCreator} games. Delete one to add another.`)
  const id = randomId()
  const version = randomId()
  const slug = await freeSlug(c, details.title)
  const t = now()
  await db.batch([
    db
      .prepare(
        `INSERT INTO games (id, slug, owner_id, title, description, controls, prompt, category, tags, tool, orientation, mobile, pad,
           age, content, score_mode, score_unit, score_key, next_version, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(id, slug, user.id, details.title, details.description, details.controls, details.prompt, details.category, details.tags, details.tool, details.orientation, details.mobile, details.pad,
        details.age, details.content, details.score_mode, details.score_unit, details.score_key, version, t, t),
    versionInsert(c, version, id),
  ])
  return c.json({ id, slug, version }, 201)
})

api.put('/games/:id', async (c) => {
  const game = await ownGame(c, c.req.param('id'))
  const d = readDetails(await c.req.json())
  // Shown to the owner in the review list, so a game cannot turn into something else after approval.
  const changed = game.status === 'published' && !isTrusted(c, requireUser(c)) && (['title', 'description', 'controls', 'prompt', 'tags', 'age', 'content'] as const).some((k) => game[k] !== d[k])
  // The address follows the title until the game is first published. After that it never changes, so links keep working.
  const slug = game.published_at || game.title === d.title ? game.slug : await freeSlug(c, d.title)
  await c.var.p.db
    .prepare(
      `UPDATE games SET slug = ?, title = ?, description = ?, controls = ?, prompt = ?, category = ?, tags = ?, tool = ?, orientation = ?, mobile = ?, pad = ?,
         age = ?, content = ?, score_mode = ?, score_unit = ?, score_key = ?, updated_at = ?, edited = ? WHERE id = ?`,
    )
    .bind(slug, d.title, d.description, d.controls, d.prompt, d.category, d.tags, d.tool, d.orientation, d.mobile, d.pad, d.age, d.content, d.score_mode, d.score_unit, d.score_key, now(), changed ? 1 : game.edited, game.id)
    .run()
  // Old results mean nothing once the winning direction changes.
  if (game.score_mode && game.score_mode !== d.score_mode) await c.var.p.db.prepare('DELETE FROM scores WHERE game_id = ?').bind(game.id).run()
  await indexForSearch(c.var.p.db, game.id)
  return c.json({ ok: true, slug })
})

/** Starts a new version of an existing game. The current one stays live until this is finished. */
api.post('/games/:id/versions', async (c) => {
  const user = requireUser(c)
  const game = await ownGame(c, c.req.param('id'))
  if (game.status === 'removed') throw new Problem(403, 'This game was removed and cannot be updated.')
  await uploadAllowance(c, user)
  const version = randomId()
  const db = c.var.p.db
  await db.batch([versionInsert(c, version, game.id), db.prepare('UPDATE games SET next_version = ? WHERE id = ?').bind(version, game.id)])
  if (game.next_version) c.var.p.waitUntil(dropVersion(c, game.next_version))
  return c.json({ id: game.id, slug: game.slug, version }, 201)
})

interface Version {
  id: string
  game_id: string
  status: string
  file_count: number
  bytes: number
}

async function openVersion(c: Ctx, id: string) {
  const version = await c.var.p.db.prepare('SELECT * FROM versions WHERE id = ?').bind(id).first<Version>()
  if (!version) throw new Problem(404, 'Upload not found.')
  const game = await ownGame(c, version.game_id)
  if (version.status !== 'uploading') throw new Problem(409, 'This upload is already finished.')
  return { version, game }
}

/** Step 2: the browser unpacks the ZIP and sends each file on its own, several at a time. */
api.put('/versions/:id/files/*', async (c) => {
  const { version } = await openVersion(c, c.req.param('id'))
  const raw = new URL(c.req.url).pathname.split('/files/').slice(1).join('/files/')
  const path = safePath(decodeURIComponent(raw))
  if (!path) throw new Problem(400, 'That file name is not allowed.')
  if (!isAllowedGameFile(path)) throw new Problem(400, `Files like "${path.split('/').pop()}" cannot be part of a web game.`)
  const size = Number(c.req.header('content-length'))
  if (!Number.isInteger(size) || size < 0) throw new Problem(400, 'The upload did not say how large the file is.')
  if (size > LIMITS.fileBytes) throw new Problem(413, `"${path}" is over the 95 MB limit for a single file.`)
  if (isHtml(path) && size > LIMITS.pageBytes) throw new Problem(413, `"${path}" is over the 30 MB limit for a page. Ask your AI to move the pictures and sounds into separate files.`)
  if (version.file_count >= LIMITS.files) throw new Problem(413, `A game can have up to ${LIMITS.files} files.`)
  if (version.bytes + size > LIMITS.gameBytes) throw new Problem(413, 'A game can be up to 400 MB in total.')
  const { db, files } = c.var.p
  let data: ArrayBuffer | ReadableStream<Uint8Array> = size === 0 ? new ArrayBuffer(0) : c.req.raw.body!
  let hash = ''
  if (worthChecking(path, size)) {
    data = await c.req.arrayBuffer()
    hash = await sha256Bytes(data)
    if (await refuseBlocked(db, hash)) throw new Problem(403, `"${path}" was removed from this site before and cannot be uploaded again.`)
  }
  await files.put(`v/${version.id}/${path}`, data, size)
  const fresh = await db.prepare('INSERT OR IGNORE INTO files (version_id, path, bytes, hash) VALUES (?, ?, ?, ?)').bind(version.id, path, size, hash).run()
  if (!fresh.meta.changes) await db.prepare('UPDATE files SET hash = ? WHERE version_id = ? AND path = ?').bind(hash, version.id, path).run()
  else await db.prepare('UPDATE versions SET file_count = file_count + 1, bytes = bytes + ? WHERE id = ?').bind(size, version.id).run()
  return c.json({ ok: true })
})

/** Step 3a: files are all in. Returns an address where the creator can test the game privately. */
api.post('/versions/:id/ready', async (c) => {
  const { version, game } = await openVersion(c, c.req.param('id'))
  const { entry } = await c.req.json<{ entry?: string }>()
  const path = safePath(String(entry ?? 'index.html'))
  const db = c.var.p.db
  const exists = path && isHtml(path) && (await db.prepare('SELECT 1 AS x FROM files WHERE version_id = ? AND path = ?').bind(version.id, path).first())
  if (!exists) throw new Problem(400, 'The upload has no HTML page to start from. It needs an index.html file.')
  await db.prepare(`UPDATE versions SET status = 'ready', entry = ? WHERE id = ?`).bind(path, version.id).run()
  return c.json({ url: gameFileUrl(c.var.p, game.id, version.id, path) })
})

/** The start of the game's main page, which for AI-made games is usually the whole game. */
async function gameCode(c: Ctx, version: Version & { entry?: string }) {
  const path = version.entry ?? 'index.html'
  const row = await c.var.p.db.prepare('SELECT bytes FROM files WHERE version_id = ? AND path = ?').bind(version.id, path).first<{ bytes: number }>()
  if (!row?.bytes) return ''
  const file = await c.var.p.files.get(`v/${version.id}/${path}`, { offset: 0, length: Math.min(row.bytes, 300_000) })
  return file ? new Response(file.body as BodyInit).text() : ''
}

/** Step 3b: publish, or send to the owner for review. */
api.post('/games/:id/submit', async (c) => {
  const user = requireUser(c)
  const game = await ownGame(c, c.req.param('id'))
  if (game.status === 'removed') throw new Problem(403, 'This game was removed and cannot be published again.')
  const db = c.var.p.db
  const version = game.next_version && (await db.prepare(`SELECT * FROM versions WHERE id = ? AND status IN ('ready', 'submitted')`).bind(game.next_version).first<Version>())
  if (!version) throw new Problem(400, 'Upload the game files first.')
  // Even trusted creators go through review when the word check finds something.
  const hits = [...new Set([...concerns([game.title, game.description, game.controls, game.prompt, game.tags].join('\n')), ...concerns(await gameCode(c, version))])].slice(0, 12)
  if (hits.length) await db.prepare('UPDATE versions SET hits = ? WHERE id = ?').bind(hits.join('\n'), version.id).run()
  const instant = user.role === 'admin' || (!hits.length && isTrusted(c, user))
  if (instant) await goLive(c, game)
  else {
    // An update to a live game waits in the same queue while the current version stays playable.
    await db.batch([
      db.prepare(`UPDATE versions SET status = 'submitted' WHERE id = ?`).bind(version.id),
      db.prepare(`UPDATE games SET status = CASE WHEN status = 'published' THEN status ELSE 'pending' END, note = '', updated_at = ? WHERE id = ?`).bind(now(), game.id),
    ])
  }
  if (!game.published_at) c.var.p.waitUntil(countSource(c, 'uploads'))
  return c.json({ status: instant ? 'published' : 'pending', slug: game.slug })
})

/** Makes the newest upload the one people play, and clears out the version it replaces. */
export async function goLive(c: Ctx, game: Game) {
  const { db } = c.var.p
  const t = now()
  await db
    .prepare(
      `UPDATE games SET live_version = COALESCE(next_version, live_version), next_version = NULL, status = 'published', note = '', vetted = 0,
         published_at = COALESCE(published_at, ?), updated_at = ? WHERE id = ?`,
    )
    .bind(t, t, game.id)
    .run()
  await indexForSearch(db, game.id)
  if (game.next_version && game.live_version) c.var.p.waitUntil(dropVersion(c, game.live_version))
}

export async function dropVersion(c: Ctx, versionId: string) {
  if (versionId.startsWith('starter-')) return
  const { db, files } = c.var.p
  await files.deletePrefix(`v/${versionId}/`)
  await db.batch([db.prepare('DELETE FROM files WHERE version_id = ?').bind(versionId), db.prepare('DELETE FROM versions WHERE id = ?').bind(versionId)])
}

function imageExtension(b: Uint8Array): 'png' | 'jpg' | 'webp' | null {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png'
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg'
  if (String.fromCharCode(...b.subarray(0, 4)) === 'RIFF' && String.fromCharCode(...b.subarray(8, 12)) === 'WEBP') return 'webp'
  return null
}

api.put('/games/:id/cover', async (c) => {
  const game = await ownGame(c, c.req.param('id'))
  if (Number(c.req.header('content-length') ?? 0) > LIMITS.thumbBytes) throw new Problem(413, 'Cover images can be up to 3 MB.')
  const data = await c.req.arrayBuffer()
  if (data.byteLength > LIMITS.thumbBytes) throw new Problem(413, 'Cover images can be up to 3 MB.')
  const ext = imageExtension(new Uint8Array(data))
  if (!ext) throw new Problem(400, 'Covers need to be a PNG, JPG or WebP image.')
  if (await refuseBlocked(c.var.p.db, await sha256Bytes(data))) throw new Problem(403, 'This picture was removed from the site before and cannot be used again.')
  const { db, files } = c.var.p
  const key = `t/${game.id}/${randomId(8)}.${ext}`
  await files.put(key, data, data.byteLength)
  // On a live game, a new creator's picture waits for the owner. No computer check can see what is in it.
  const waits = game.status === 'published' && !isTrusted(c, requireUser(c))
  const slot = waits ? 'next_thumb' : 'thumb'
  await db.prepare(`UPDATE games SET ${slot} = ?, updated_at = ? WHERE id = ?`).bind(`/media/${key}`, now(), game.id).run()
  if (game[slot].startsWith('/media/')) c.var.p.waitUntil(files.deletePrefix(game[slot].slice(7)))
  return c.json({ thumb: `/media/${key}`, waits })
})

/** Deletes everything about a game: files, cover, votes and listing. */
export async function deleteGame(c: Ctx, game: Game) {
  const { db, files } = c.var.p
  if (game.hold_until > now()) throw new Problem(403, 'This game is part of a safety report, so its files have to be kept for now.')
  const versions = (await db.prepare('SELECT id FROM versions WHERE game_id = ?').bind(game.id).all<{ id: string }>()).results
  for (const v of versions) await dropVersion(c, v.id)
  await files.deletePrefix(`t/${game.id}/`)
  await db.batch([
    ...['votes', 'favorites', 'plays_daily', 'reports', 'scores'].map((t) => db.prepare(`DELETE FROM ${t} WHERE game_id = ?`).bind(game.id)),
    db.prepare('DELETE FROM games_search WHERE id = ?').bind(game.id),
    db.prepare('DELETE FROM games WHERE id = ?').bind(game.id),
  ])
}

api.delete('/games/:id', async (c) => {
  const game = await ownGame(c, c.req.param('id'))
  if (game.id.startsWith('starter-')) throw new Problem(403, 'Starter games can be hidden from the admin panel instead.')
  await deleteGame(c, game)
  return c.json({ ok: true })
})
