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

// ---- the schedule ----
// Append-only by design: every prompt carries an `added` date (YYYY-MM-DD) and
// the schedule for day N depends only on prompts added on or before day N.
// New prompts can be published at any time with a future `added` date without
// changing any day that has already been played.
//
// Each day: up to FRESH_PER_DAY never-seen prompts debut (oldest-added first),
// the rest are the prompts that have rested longest. Subjects are spread out.
export const FRESH_PER_DAY = 2
export const REST_DAYS = 21

export function dayOfDate(ymd) {
  return Math.round((ymdToUTC(ymd) - ymdToUTC(EPOCH)) / DAY_MS) + 1
}
function addedDay(p) { return p.added ? dayOfDate(p.added) : 1 }
function retiredDay(p) { return p.retired ? dayOfDate(p.retired) : Infinity }

const scheduleCache = new WeakMap()
function getSchedule(bank) {
  let sc = scheduleCache.get(bank)
  if (!sc) {
    // Launch prompts (no `added`) debut in a shuffled order; dated releases in file order.
    const items = bank.map((p, i) => ({ p, from: addedDay(p), to: retiredDay(p), h: p.added ? i : hashString(p.id) }))
      .sort((a, b) => a.from - b.from || (!!a.p.added - !!b.p.added) || a.h - b.h)
    sc = { items, days: [null], lastUsed: new Map(), firstUse: new Map() }
    scheduleCache.set(bank, sc)
  }
  return sc
}

function pickDay(sc, d) {
  const eligible = sc.items.filter((it) => it.from <= d && d < it.to)
  const fresh = [], rested = [], recent = []
  for (const it of eligible) {
    const lu = sc.lastUsed.get(it.p.id)
    if (lu == null) fresh.push(it)
    else if (d - lu >= REST_DAYS) rested.push(it)
    else recent.push(it)
  }
  // fresh is already in debut order (added date, then file order)
  const tie = (it) => hashString(`${it.p.id}:${d}`)
  const byAge = (a, b) => sc.lastUsed.get(a.p.id) - sc.lastUsed.get(b.p.id) || tie(a) - tie(b)
  rested.sort(byAge)
  recent.sort(byAge)
  const order = [
    ...fresh.slice(0, FRESH_PER_DAY), ...rested, ...fresh.slice(FRESH_PER_DAY), ...recent,
  ]
  // Debuts are guaranteed a slot.
  const chosen = fresh.slice(0, FRESH_PER_DAY)
  const taken = new Set(chosen.map((it) => it.p.id))
  const subjects = new Set(chosen.map((it) => it.p.subject))
  // Pass 1: best candidates with distinct subjects (look a little way down the list only).
  const window = Math.max(PER_DAY * 3, FRESH_PER_DAY + PER_DAY)
  for (const it of order.slice(0, window)) {
    if (chosen.length >= PER_DAY) break
    if (taken.has(it.p.id) || subjects.has(it.p.subject)) continue
    chosen.push(it); taken.add(it.p.id); subjects.add(it.p.subject)
  }
  // Pass 2: fill strictly by priority.
  for (const it of order) {
    if (chosen.length >= PER_DAY) break
    if (!taken.has(it.p.id)) { chosen.push(it); taken.add(it.p.id) }
  }
  // Show debuts first, then the rest in priority order.
  chosen.sort((a, b) => order.indexOf(a) - order.indexOf(b))
  for (const it of chosen) {
    sc.lastUsed.set(it.p.id, d)
    if (!sc.firstUse.has(it.p.id)) sc.firstUse.set(it.p.id, d)
  }
  return chosen.map((it) => it.p)
}

export function promptsForDay(n, bank) {
  if (n < 1) throw new Error('Day numbers start at 1')
  const sc = getSchedule(bank)
  while (sc.days.length <= n) sc.days.push(pickDay(sc, sc.days.length))
  if (sc.days[n].length < PER_DAY) throw new Error(`Not enough prompts available on day ${n}`)
  return sc.days[n]
}

// True when this is the first day a prompt has ever appeared.
export function isDebut(promptId, n, bank) {
  promptsForDay(n, bank)
  return getSchedule(bank).firstUse.get(promptId) === n
}

// Practice rounds: random prompts, never today's (so practice can't spoil the ranked game).
export function practicePrompts(bank, today, count = PER_DAY, seed = Date.now()) {
  const todays = new Set(promptsForDay(today, bank).map((p) => p.id))
  const pool = bank.filter((p) => !todays.has(p.id))
  return shuffle(pool, rng(seed)).slice(0, count)
}
