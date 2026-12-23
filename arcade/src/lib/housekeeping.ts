import type { Platform } from '../platform/types.ts'
import { now, today } from './util.ts'

/** Daily tidy-up: expired logins, old rate-limit rows, and files from uploads nobody finished. */
export async function housekeeping(p: Platform) {
  const t = now()
  await p.db.batch([
    p.db.prepare('DELETE FROM limits WHERE reset_at < ?').bind(t),
    p.db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(t),
    p.db.prepare('DELETE FROM resets WHERE expires_at < ?').bind(t),
    p.db.prepare('DELETE FROM plays_daily WHERE day < ?').bind(today(-400)),
  ])
  const { results } = await p.db
    .prepare(
      `SELECT v.id FROM versions v LEFT JOIN games g ON g.id = v.game_id
       WHERE v.created_at < ?1 AND (g.id IS NULL OR (COALESCE(g.live_version, '') != v.id AND COALESCE(g.next_version, '') != v.id)
         OR (v.status = 'uploading' AND g.live_version IS NOT v.id)) LIMIT 100`,
    )
    .bind(t - 86400)
    .all<{ id: string }>()
  for (const { id } of results) {
    await p.files.deletePrefix(`v/${id}/`)
    await p.db.batch([
      p.db.prepare('DELETE FROM files WHERE version_id = ?').bind(id),
      p.db.prepare('DELETE FROM versions WHERE id = ?').bind(id),
      p.db.prepare('UPDATE games SET next_version = NULL WHERE next_version = ?').bind(id),
    ])
  }
  return results.length
}
