import type { DB } from '../platform/types.ts'

export interface GameCard {
  id: string
  slug: string
  title: string
  category: string
  thumb: string
  tool: string
  plays: number
  likes: number
  dislikes: number
  mobile: number
  age: string
  published_at: number | null
}

export interface Game extends GameCard {
  owner_id: string
  owner: string
  owner_role: string
  description: string
  controls: string
  prompt: string
  tags: string
  orientation: 'any' | 'landscape' | 'portrait'
  pad: string
  content: string
  score_mode: '' | 'high' | 'low'
  score_unit: string
  score_key: string
  vetted: number
  hold_until: number
  status: 'draft' | 'pending' | 'published' | 'rejected' | 'removed'
  note: string
  live_version: string | null
  next_version: string | null
  featured: number
  /** A new cover from a creator whose changes are reviewed. The old one stays until it is approved. */
  next_thumb: string
  /** 1 when such a creator changed the text or age rating of a live game. */
  edited: number
  rating: number
  created_at: number
  updated_at: number
}

export const CARD = 'g.id, g.slug, g.title, g.category, g.thumb, g.tool, g.plays, g.likes, g.dislikes, g.mobile, g.age, g.published_at'

const ORDER = {
  new: 'g.published_at DESC',
  hot: 'g.hot DESC, g.published_at DESC',
  plays: 'g.plays DESC, g.published_at DESC',
  rating: 'g.rating DESC, g.likes DESC, g.published_at DESC',
} as const

export type Sort = keyof typeof ORDER
export const PAGE_SIZE = 36

export interface ListOptions {
  sort: Sort
  limit?: number
  offset?: number
  category?: string
  tag?: string
  owner?: string
  featured?: boolean
}

export async function listGames(db: DB, o: ListOptions): Promise<GameCard[]> {
  const where = [`g.status = 'published'`]
  const args: unknown[] = []
  if (o.category) where.push('g.category = ?'), args.push(o.category)
  if (o.tag) where.push(`(',' || g.tags || ',') LIKE ?`), args.push(`%,${o.tag.replace(/[%_]/g, '')},%`)
  if (o.owner) where.push('g.owner_id = ?'), args.push(o.owner)
  if (o.featured) where.push('g.featured = 1')
  const { results } = await db
    .prepare(`SELECT ${CARD} FROM games g WHERE ${where.join(' AND ')} ORDER BY ${ORDER[o.sort]} LIMIT ? OFFSET ?`)
    .bind(...args, o.limit ?? PAGE_SIZE, o.offset ?? 0)
    .all<GameCard>()
  return results
}

export async function searchGames(db: DB, query: string, limit = PAGE_SIZE): Promise<GameCard[]> {
  const terms = query.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu)?.slice(0, 8)
  if (!terms) return []
  const match = terms.map((t) => `"${t}"*`).join(' ')
  const { results } = await db
    .prepare(
      `SELECT ${CARD} FROM games_search s JOIN games g ON g.id = s.id
       WHERE games_search MATCH ? AND g.status = 'published' ORDER BY bm25(games_search, 0, 10, 5, 1), g.hot DESC LIMIT ?`,
    )
    .bind(match, limit)
    .all<GameCard>()
  return results
}

const FULL = `SELECT g.*, u.username AS owner, u.role AS owner_role FROM games g JOIN users u ON u.id = g.owner_id`

export const gameBySlug = (db: DB, slug: string) => db.prepare(`${FULL} WHERE g.slug = ?`).bind(slug).first<Game>()
export const gameById = (db: DB, id: string) => db.prepare(`${FULL} WHERE g.id = ?`).bind(id).first<Game>()

/** Same category first, then whatever is popular, never the game you are already on. */
export async function relatedGames(db: DB, game: Game, limit = 12): Promise<GameCard[]> {
  const same = await listGames(db, { sort: 'hot', category: game.category, limit: limit + 1 })
  const picks = same.filter((g) => g.id !== game.id)
  if (picks.length < limit) {
    const seen = new Set([game.id, ...picks.map((g) => g.id)])
    for (const g of await listGames(db, { sort: 'hot', limit: limit * 2 })) if (!seen.has(g.id)) picks.push(g)
  }
  return picks.slice(0, limit)
}

export async function indexForSearch(db: DB, id: string) {
  await db.batch([
    db.prepare('DELETE FROM games_search WHERE id = ?').bind(id),
    db
      .prepare(
        `INSERT INTO games_search (id, title, tags, description)
         SELECT id, title, replace(tags, ',', ' ') || ' ' || category || ' ' || tool, description FROM games WHERE id = ? AND status = 'published'`,
      )
      .bind(id),
  ])
}

/**
 * Trending score that ages by itself. Each play is worth twice what it was a week earlier,
 * so recent plays outweigh old ones and nothing has to recalculate scores in the background.
 */
export const playWeight = (t: number) => 2 ** ((t - 1767225600) / (7 * 86400))

export const likePercent = (g: { likes: number; dislikes: number }) =>
  g.likes + g.dislikes === 0 ? null : Math.round((g.likes / (g.likes + g.dislikes)) * 100)
