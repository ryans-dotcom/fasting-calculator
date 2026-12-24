const ID_ALPHABET = 'abcdefghjkmnpqrstvwxyz0123456789' // 32 characters, none easily confused in speech

/** Unguessable lowercase id. Safe in URLs and as a subdomain, so it always starts with a letter. */
export function randomId(length = 14): string {
  const bytes = crypto.getRandomValues(new Uint8Array(length))
  return 'g' + Array.from(bytes, (b) => ID_ALPHABET[b & 31]).join('')
}

export const now = () => Math.floor(Date.now() / 1000)

export const today = (offsetDays = 0) => new Date(Date.now() + offsetDays * 864e5).toISOString().slice(0, 10)

export function slugify(text: string): string {
  return (
    text
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60)
      .replace(/-+$/, '') || 'game'
  )
}

/** Trims, removes control characters, and cuts to length. HTML escaping happens at render time. */
export function cleanText(value: unknown, max: number, multiline = false): string {
  if (typeof value !== 'string') return ''
  const stripped = multiline
    ? value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').replace(/\n{3,}/g, '\n\n')
    : value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ')
  return stripped.trim().slice(0, max)
}

export function parseTags(value: unknown): string[] {
  const raw = Array.isArray(value) ? value.join(',') : typeof value === 'string' ? value : ''
  const tags = raw.split(',').map((t) => slugify(cleanText(t, 24))).filter((t) => t && t !== 'game')
  return [...new Set(tags)].slice(0, 8)
}

/**
 * Normalises a path inside an uploaded game. Returns null for anything suspicious:
 * climbing out with "..", absolute paths, backslashes, control characters, hidden files.
 */
export function safePath(input: string): string | null {
  if (!input || input.length > 240) return null
  if (/[\u0000-\u001f\u007f\\]/.test(input)) return null
  const parts = input.split('/')
  if (parts.some((p) => !p || p === '.' || p === '..' || p.startsWith('.'))) return null
  return parts.join('/')
}

export const compact = (n: number) =>
  n < 1000 ? String(n) : n < 1e6 ? `${(n / 1000).toFixed(n < 1e4 ? 1 : 0).replace(/\.0$/, '')}K` : `${(n / 1e6).toFixed(1).replace(/\.0$/, '')}M`

export const plural = (n: number, word: string) => `${n === 1 ? '1' : compact(n)} ${word}${n === 1 ? '' : 's'}`

export function fileSize(bytes: number) {
  return bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1000))} KB` : `${(bytes / 1e6).toFixed(1)} MB`
}

export const jsonForScript = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '')

const hex = (buffer: ArrayBuffer) => Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('')

export const sha256 = async (text: string) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))
export const sha256Bytes = async (data: ArrayBuffer) => hex(await crypto.subtle.digest('SHA-256', data))
