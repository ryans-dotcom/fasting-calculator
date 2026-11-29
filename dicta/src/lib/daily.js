// The daily schedule. Everyone, everywhere, gets the same seven prompts.
// The day rolls over at midnight America/New_York.

export const TZ = 'America/New_York'
export const EPOCH = '2026-11-01' // Dicta #1
export const PER_DAY = 7
export const SECONDS_PER_PROMPT = 30

const DAY_MS = 86400000

export function ymdInTZ(date = new Date(), tz = TZ) {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)
}
function ymdToUTC(ymd) {
  const [y, m, d] = ymd.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}
export function dayNumber(date = new Date()) {
  return Math.round((ymdToUTC(ymdInTZ(date)) - ymdToUTC(EPOCH)) / DAY_MS) + 1
}
export function ymdForDay(n) {
  return new Date(ymdToUTC(EPOCH) + (n - 1) * DAY_MS).toISOString().slice(0, 10)
}
export function prettyDate(n) {
  const [y, m, d] = ymdForDay(n).split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(undefined, {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  })
}
export function shortDate(n) {
  const [y, m, d] = ymdForDay(n).split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' })
}

// Milliseconds until the next rollover, exact across DST changes.
export function msUntilNextDay(now = new Date()) {
  const today = dayNumber(now)
  let lo = now.getTime(), hi = lo + 26 * 3600 * 1000
  while (hi - lo > 1000) {
    const mid = Math.floor((lo + hi) / 2)
    if (dayNumber(new Date(mid)) > today) hi = mid
    else lo = mid
  }
  return Math.max(0, hi - now.getTime())
}

// ---- deterministic randomness ----
export function hashString(str) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (h2 >>> 0) * 4294967296 + (h1 >>> 0)
}
export function rng(seed) {
  let a = typeof seed === 'number' ? seed >>> 0 : hashString(String(seed)) >>> 0
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function shuffle(arr, rand) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Split one shuffled cycle into days of seven, spreading subjects so a day
// rarely has two prompts from the same area of law.
function buildCycle(bank, cycle) {
  const sorted = bank.slice().sort((a, b) => (a.id < b.id ? -1 : 1))
  const pool = shuffle(sorted, rng(`dicta-cycle-${cycle}`))
  const days = []
  const perCycle = Math.floor(pool.length / PER_DAY)
  for (let d = 0; d < perCycle; d++) {
    const day = []
    const subjects = new Set()
    for (let k = 0; k < PER_DAY; k++) {
      let pick = pool.findIndex((p) => !subjects.has(p.subject))
      if (pick < 0) pick = 0
      const [p] = pool.splice(pick, 1)
      subjects.add(p.subject)
      day.push(p)
    }
    days.push(day)
  }
  return days
}

const cycleCache = new Map()
export function promptsForDay(n, bank) {
  const perCycle = Math.floor(bank.length / PER_DAY)
  if (perCycle < 1) throw new Error('Question bank too small')
  const cycle = Math.floor((n - 1) / perCycle)
  const key = `${cycle}:${bank.length}`
  if (!cycleCache.has(key)) cycleCache.set(key, buildCycle(bank, cycle))
  return cycleCache.get(key)[(n - 1) % perCycle]
}

// Practice rounds: random prompts, never today's (so practice can't spoil the ranked game).
export function practicePrompts(bank, today, count = PER_DAY, seed = Date.now()) {
  const todays = new Set(promptsForDay(today, bank).map((p) => p.id))
  const pool = bank.filter((p) => !todays.has(p.id))
  return shuffle(pool, rng(seed)).slice(0, count)
}
