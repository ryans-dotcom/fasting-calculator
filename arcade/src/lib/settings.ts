import type { DB } from '../platform/types.ts'

/** Everything the owner can change from the admin panel, with its starting value. */
export const DEFAULT_SETTINGS = {
  site_name: 'Insert Prompt',
  tagline: 'Free games people made with AI. Press play.',
  contact_email: '',
  operator_name: '',
  /** For example "the State of Ohio, United States". Named in the terms. */
  law_place: '',
  dmca_agent: '',

  // Who can publish: 'review' = an admin approves each new creator, 'open' = everyone publishes instantly.
  publishing: 'review' as 'review' | 'open',
  uploads_open: true,
  signups_open: true,
  extra_game_hosts: '',

  // Pre-roll: what plays between pressing Play and the game starting.
  preroll: 'house' as 'house' | 'google' | 'vast' | 'off',
  preroll_test: false,
  vast_url: '',
  house_seconds: 5,
  house_fallback: true,
  sponsor_image: '',
  sponsor_link: '',
  sponsor_text: '',

  // Display units around the page.
  banners: 'house' as 'house' | 'google' | 'custom' | 'off',
  adsense_client: '',
  unit_top: '',
  unit_side: '',
  unit_bottom: '',
  html_top: '',
  html_side: '',
  html_bottom: '',
  ads_txt: '',
  age_treatment: '' as '' | '0' | '1' | '2',

  // Measuring paid campaigns.
  reddit_pixel: '',
  meta_pixel: '',
  head_html: '',
  campaign_spend: {} as Record<string, number>,
}

export type Settings = typeof DEFAULT_SETTINGS

const memo = new WeakMap<DB, { at: number; value: Settings; rev: string }>()
const TTL = 30_000

export async function getSettings(db: DB): Promise<Settings> {
  const hit = memo.get(db)
  if (hit && Date.now() - hit.at < TTL) return hit.value
  const { results } = await db.prepare('SELECT k, v FROM settings').all<{ k: string; v: string }>()
  const value: Settings = { ...DEFAULT_SETTINGS }
  for (const row of results) {
    if (row.k in value) (value as Record<string, unknown>)[row.k] = JSON.parse(row.v)
  }
  // A short fingerprint of everything saved. Cached pages carry it, so a change shows at once.
  let h = 5381
  for (const ch of JSON.stringify(results)) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0
  memo.set(db, { at: Date.now(), value, rev: h.toString(36) })
  return value
}

export const settingsRev = (db: DB) => memo.get(db)?.rev ?? '0'

export async function saveSettings(db: DB, patch: Partial<Settings>) {
  const rows = Object.entries(patch).filter(([k]) => k in DEFAULT_SETTINGS)
  if (!rows.length) return
  await db.batch(
    rows.map(([k, v]) =>
      db.prepare('INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v').bind(k, JSON.stringify(v)),
    ),
  )
  memo.delete(db)
}

/** "ca-pub-123", "pub-123" or just the digits all become "ca-pub-123". */
export function normalizeAdsenseClient(input: string): string {
  const digits = input.match(/\d{10,20}/)?.[0]
  return digits ? `ca-pub-${digits}` : ''
}
