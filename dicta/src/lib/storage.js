// Everything lives on the device. No account needed; export/import moves it.

const KEY = 'dicta:v1'
let memory = null

export function freshState() {
  return {
    version: 1,
    profile: { id: randomId(), name: '', createdAt: Date.now() },
    settings: { labels: 'us', theme: 'system', seenIntro: false },
    days: {}, // ranked daily results, keyed by day number
    archive: {}, // unranked replays of past days
    inProgress: null, // ranked game in flight (survives refresh)
    friends: {}, // uid → { name, results: { [day]: { s, t } } }
    practice: { rounds: 0, points: 0, best: 0 },
  }
}

export function randomId() {
  const bytes = new Uint8Array(6)
  try { crypto.getRandomValues(bytes) } catch { for (let i = 0; i < 6; i++) bytes[i] = Math.floor(Math.random() * 256) }
  return Array.from(bytes, (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 10)
}

export const STORAGE_KEY = KEY
export function reload() { memory = null; return load() }

export function load() {
  if (memory) return memory
  let state = null
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) state = JSON.parse(raw)
  } catch { /* private mode or blocked storage */ }
  memory = migrate(state)
  return memory
}

function migrate(state) {
  const base = freshState()
  if (!state || typeof state !== 'object') return base
  return {
    ...base,
    ...state,
    profile: { ...base.profile, ...(state.profile || {}) },
    settings: { ...base.settings, ...(state.settings || {}) },
    practice: { ...base.practice, ...(state.practice || {}) },
    days: state.days || {},
    archive: state.archive || {},
    friends: state.friends || {},
  }
}

export function save(state) {
  memory = state
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* ignore */ }
}

export function exportCode(state) {
  const json = JSON.stringify({ ...state, inProgress: null })
  return 'DICTA1.' + b64urlEncode(json)
}

export function importCode(code) {
  const trimmed = String(code || '').trim()
  if (!trimmed.startsWith('DICTA1.')) throw new Error('That doesn’t look like a Dicta backup code.')
  const state = JSON.parse(b64urlDecode(trimmed.slice(7)))
  if (!state || typeof state !== 'object' || !state.days) throw new Error('Backup code is damaged.')
  return migrate(state)
}

export function b64urlEncode(str) {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
export function b64urlDecode(s) {
  const pad = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)
  const bin = atob(pad)
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

// ---- derived stats ----
export function streaks(days, today) {
  const done = new Set(Object.keys(days).map(Number))
  let current = 0
  let d = done.has(today) ? today : today - 1
  while (done.has(d)) { current++; d-- }
  let max = 0, run = 0, prev = null
  for (const n of [...done].sort((a, b) => a - b)) {
    run = prev != null && n === prev + 1 ? run + 1 : 1
    max = Math.max(max, run)
    prev = n
  }
  return { current, max }
}
