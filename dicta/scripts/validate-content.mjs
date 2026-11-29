// Content checks run before every build. Fails on errors; prints warnings.
import { BANK } from '../src/data/index.js'
import { keyOf, distance, typoAllowance, matchAnswer, buildIndex } from '../src/lib/match.js'
import { PER_DAY, EPOCH, dayOfDate } from '../src/lib/daily.js'

let errors = 0, warnings = 0
const err = (m) => { errors++; console.error('ERROR  ' + m) }
const warn = (m) => { warnings++; if (process.argv.includes('--verbose')) console.warn('warn   ' + m) }

const ids = new Set()
for (const p of BANK) {
  if (ids.has(p.id)) err(`duplicate prompt id ${p.id}`)
  ids.add(p.id)
  if (!p.subject || !p.prompt || !p.learn) err(`${p.id}: missing subject/prompt/learn`)
  for (const f of ['added', 'retired']) {
    if (p[f] != null && !/^\d{4}-\d{2}-\d{2}$/.test(p[f])) err(`${p.id}: ${f} must be YYYY-MM-DD`)
  }
  if (p.added && p.added < EPOCH) err(`${p.id}: added ${p.added} is before launch (${EPOCH})`)
  if (p.added && p.retired && p.retired <= p.added) err(`${p.id}: retired before it was added`)
  if (p.answers.length < 6) err(`${p.id}: only ${p.answers.length} answers (need ≥ 6)`)
  const tiers = new Set(p.answers.map((a) => a.tier))
  if (!tiers.has(1)) err(`${p.id}: no tier-1 answer`)
  if (tiers.size < 3) warn(`${p.id}: only ${tiers.size} distinct tiers`)

  const stop = buildIndex(p).stop
  const owner = new Map()
  p.answers.forEach((a, i) => {
    for (const s of [a.text, ...a.alt]) {
      const k = keyOf(s, stop)
      if (!k) err(`${p.id}: "${s}" normalizes to nothing`)
      if (owner.has(k) && owner.get(k) !== i) {
        err(`${p.id}: "${s}" (${a.text}) collides with "${p.answers[owner.get(k)].text}" → key "${k}"`)
      }
      owner.set(k, i)
    }
    // every canonical answer and alias must match itself
    for (const s of [a.text, ...a.alt]) {
      const m = matchAnswer(s, p)
      if (!m || m.idx !== i) err(`${p.id}: "${s}" does not match its own answer (${m ? p.answers[m.idx].text : 'no match'})`)
    }
  })
  // near-collisions: typo tolerance could confuse two answers
  const keys = [...owner.entries()]
  for (let x = 0; x < keys.length; x++) for (let y = x + 1; y < keys.length; y++) {
    const [ka, ia] = keys[x], [kb, ib] = keys[y]
    if (ia === ib) continue
    const allow = typoAllowance(Math.min(ka.length, kb.length))
    if (allow && distance(ka, kb, allow) <= allow) warn(`${p.id}: "${ka}" ~ "${kb}" are within typo distance`)
  }
}
// Duplicate prompt wording is confusing even with different ids.
const seenText = new Map()
for (const p of BANK) {
  const k = keyOf(p.prompt)
  if (seenText.has(k)) err(`${p.id}: same prompt text as ${seenText.get(k)}`)
  seenText.set(k, p.id)
}
const total = BANK.reduce((s, p) => s + p.answers.length, 0)
const upcoming = BANK.filter((p) => p.added && dayOfDate(p.added) > 0).length
console.log(`Dicta content: ${BANK.length} prompts (${upcoming} with release dates), ${total} accepted answers. ${errors} errors, ${warnings} warnings${warnings && !process.argv.includes('--verbose') ? ' (use --verbose)' : ''}.`)
if (errors) process.exit(1)
