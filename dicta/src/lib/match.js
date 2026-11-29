// Answer matching: forgiving of case, punctuation, "v." vs "vs", ordinals,
// filler words ("doctrine", "rule", "act"...) and small typos — but strict
// enough that two different accepted answers in the same prompt never blur.

const CARDINALS = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
  seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30,
}
const ORDINALS = {
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8,
  ninth: 9, tenth: 10, eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14,
  fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18, nineteenth: 19,
  twentieth: 20, thirtieth: 30,
}
const UNITS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9 }

// Words that carry no meaning for matching. Removed from both the user's
// guess and the accepted answer before comparison.
export const GLOBAL_STOPWORDS = new Set([
  'the', 'a', 'an', 'of', 'and', 'doctrine', 'rule', 'test', 'act', 'case',
])

export function normalize(input) {
  let s = String(input ?? '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[‘’ʼ'`]/g, '')
    .replace(/&/g, ' and ')
    .replace(/§/g, ' section ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
  if (!s) return ''
  const tokens = s.split(/\s+/)
  const out = []
  for (let i = 0; i < tokens.length; i++) {
    let t = tokens[i]
    if (t === 'vs' || t === 'versus') t = 'v'
    const ord = t.match(/^(\d+)(st|nd|rd|th)$/)
    if (ord) t = ord[1]
    // "twenty first" / "twenty one" → 21
    if ((t === 'twenty' || t === 'thirty') && tokens[i + 1] && UNITS[tokens[i + 1]] != null) {
      out.push(String(CARDINALS[t] + UNITS[tokens[i + 1]]))
      i++
      continue
    }
    if (CARDINALS[t] != null) t = String(CARDINALS[t])
    else if (ORDINALS[t] != null) t = String(ORDINALS[t])
    out.push(t)
  }
  return out.join(' ')
}

export function keyOf(input, extraStop) {
  const toks = normalize(input).split(' ').filter(Boolean)
  const kept = toks.filter((t) => !GLOBAL_STOPWORDS.has(t) && !(extraStop && extraStop.has(t)))
  // If stripping removed everything (e.g. the answer is literally "Test"), keep the original.
  return (kept.length ? kept : toks).join('')
}

// Optimal string alignment distance (Levenshtein + adjacent transpositions).
export function distance(a, b, max = Infinity) {
  if (a === b) return 0
  const al = a.length, bl = b.length
  if (Math.abs(al - bl) > max) return max + 1
  let prev2 = null
  let prev = new Array(bl + 1)
  for (let j = 0; j <= bl; j++) prev[j] = j
  for (let i = 1; i <= al; i++) {
    const cur = new Array(bl + 1)
    cur[0] = i
    let rowMin = cur[0]
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost)
      if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, prev2[j - 2] + 1)
      }
      cur[j] = v
      if (v < rowMin) rowMin = v
    }
    if (rowMin > max) return max + 1
    prev2 = prev
    prev = cur
  }
  return prev[bl]
}

export function typoAllowance(len) {
  if (len <= 4) return 0
  if (len <= 8) return 1
  if (len <= 14) return 2
  return 3
}

const GENERIC_PARTIES = new Set([
  'united states', 'us', 'usa', 'state', 'people', 'commonwealth', 'r', 'regina', 'rex',
  'in re', 're', 'ex parte', 'board', 'city', 'county', 'secretary', 'director',
  'national', 'american', 'federal', 'company', 'inc', 'corp', 'corporation', 'education',
  'board of education', 'state of', 'commissioner', 'attorney general', 'ministry',
])

// Derive extra, unambiguous aliases: "Marbury v. Madison" → "Marbury", "Madison";
// "In re Polemis" → "Polemis"; "Intentional infliction of emotional distress" → "IIED".
export function autoAliases(canonical) {
  const out = []
  const n = normalize(canonical)
  const m = n.match(/^(.+?) v (.+)$/)
  if (m) {
    for (let party of [m[1], m[2]]) {
      party = party.replace(/^(in re|re|ex parte|ex rel)\s+/, '').trim()
      if (party.length >= 4 && !GENERIC_PARTIES.has(party)) out.push(party)
    }
  }
  const re = n.match(/^(in re|re|ex parte)\s+(.+)$/)
  if (re && re[2].length >= 4) out.push(re[2])
  const words = n.split(' ').filter((w) => !['of', 'the', 'and', 'for', 'to', 'in', 'on', 'a', 'an', 'v'].includes(w))
  if (words.length >= 3 && words.every((w) => /^[a-z]/.test(w))) {
    out.push(words.map((w) => w[0]).join(''))
  }
  return out
}

// Build a matching index for one prompt. Explicit aliases always win; auto
// aliases are dropped wherever they would collide with another answer.
export function buildIndex(prompt) {
  const stop = new Set((prompt.ignore || []).map((w) => normalize(w)).flatMap((w) => w.split(' ')))
  const entries = [] // { key, idx, auto }
  prompt.answers.forEach((ans, idx) => {
    for (const s of [ans.text, ...(ans.alt || [])]) {
      const key = keyOf(s, stop)
      if (key) entries.push({ key, idx, auto: false })
    }
  })
  const explicitKeys = new Map()
  for (const e of entries) {
    if (!explicitKeys.has(e.key)) explicitKeys.set(e.key, new Set())
    explicitKeys.get(e.key).add(e.idx)
  }
  const autoCandidates = []
  prompt.answers.forEach((ans, idx) => {
    for (const s of autoAliases(ans.text)) {
      const key = keyOf(s, stop)
      if (key && key.length >= 3) autoCandidates.push({ key, idx, auto: true })
    }
  })
  const autoCount = new Map()
  for (const c of autoCandidates) {
    if (!autoCount.has(c.key)) autoCount.set(c.key, new Set())
    autoCount.get(c.key).add(c.idx)
  }
  for (const c of autoCandidates) {
    const owners = autoCount.get(c.key)
    const explicit = explicitKeys.get(c.key)
    if (owners.size > 1) continue
    if (explicit && !explicit.has(c.idx)) continue
    // An auto alias must not sit within typo distance of a different answer's key.
    const clash = entries.some((e) => e.idx !== c.idx &&
      distance(e.key, c.key, typoAllowance(Math.min(e.key.length, c.key.length))) <= typoAllowance(Math.min(e.key.length, c.key.length)))
    if (clash) continue
    entries.push(c)
  }
  return { stop, entries }
}

const indexCache = new WeakMap()
function getIndex(prompt) {
  let idx = indexCache.get(prompt)
  if (!idx) { idx = buildIndex(prompt); indexCache.set(prompt, idx) }
  return idx
}

// Returns { idx, exact } for the best accepted answer, or null.
export function matchAnswer(guess, prompt) {
  const { stop, entries } = getIndex(prompt)
  const key = keyOf(guess, stop)
  if (!key) return null
  for (const e of entries) if (e.key === key) return { idx: e.idx, exact: true }
  if (key.length < 2) return null // single characters only ever match exactly
  if (/^\d+$/.test(key)) return null // numbers must be exact: 7 ≠ 9
  let best = null
  for (const e of entries) {
    if (/^\d+$/.test(e.key)) continue
    const allow = typoAllowance(e.key.length)
    if (!allow) continue
    const d = distance(key, e.key, allow)
    if (d <= allow) {
      // Digits carry meaning: "13amendment" must not fuzzy-match "14amendment".
      if (key.replace(/\D/g, '') !== e.key.replace(/\D/g, '')) continue
      if (!best || d < best.d || (d === best.d && !e.auto && best.auto)) best = { idx: e.idx, d, auto: e.auto }
    }
  }
  if (!best) return null
  // Refuse if a *different* answer is equally close — ambiguous guess.
  const tied = entries.some((e) => e.idx !== best.idx && !/^\d+$/.test(e.key) &&
    best.d <= typoAllowance(e.key.length) && distance(key, e.key, best.d) === best.d)
  if (tied) return null
  return { idx: best.idx, exact: false }
}

// Parse the compact answer DSL used in content files:
//   "<tier> Canonical | alias | alias :: optional note"
export function parseAnswers(block) {
  return block
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((line) => {
      const m = line.match(/^([1-5])\s+(.+)$/)
      if (!m) throw new Error(`Bad answer line: "${line}"`)
      const tier = Number(m[1])
      let [body, note] = m[2].split(' :: ')
      const [text, ...alt] = body.split('|').map((s) => s.trim()).filter(Boolean)
      return { text, alt, tier, note: note ? note.trim() : undefined }
    })
}
