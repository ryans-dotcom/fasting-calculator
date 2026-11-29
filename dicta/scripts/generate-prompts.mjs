#!/usr/bin/env node
// Keeps Dicta's question bank growing.
//
// Tops up a "runway" of upcoming prompts: by default it makes sure there are
// enough unreleased prompts for FRESH_PER_DAY debuts a day over the next
// RUNWAY_DAYS days. If the runway is full it exits without calling the API,
// so it is cheap to run daily.
//
// Each new prompt is drafted by Claude, then fact-checked in a second pass,
// then mechanically cleaned (alias collisions, self-matching, minimum size)
// before being appended to src/data/generated.js with a future release date.
// Released days are never changed (see src/lib/daily.js).
//
// Usage:
//   ANTHROPIC_API_KEY=... node scripts/generate-prompts.mjs            # top up the runway
//   node scripts/generate-prompts.mjs --count 7                        # force N new prompts
//   node scripts/generate-prompts.mjs --dry-run                        # print, don't write
//   node scripts/generate-prompts.mjs --from-file draft.json           # skip the API: clean + add a draft
//
// Options: --runway-days N (default 14) --lead-days N (default 2) --model ID

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { BANK } from '../src/data/index.js'
import generated from '../src/data/generated.js'
import { keyOf, distance, matchAnswer, parseAnswers, normalize } from '../src/lib/match.js'
import { dayNumber, dayOfDate, ymdForDay, FRESH_PER_DAY } from '../src/lib/daily.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const GENERATED_FILE = path.join(here, '..', 'src', 'data', 'generated.js')

// ---------------------------------------------------------------- options
const args = process.argv.slice(2)
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`)
  if (i < 0) return def
  const v = args[i + 1]
  return v === undefined || v.startsWith('--') ? true : v
}
const DRY = !!opt('dry-run', false)
const FROM_FILE = opt('from-file', null)
const RUNWAY_DAYS = Number(opt('runway-days', 14))
const LEAD_DAYS = Number(opt('lead-days', 2))
const MODEL = opt('model', 'claude-opus-5-5')
const FORCE_COUNT = opt('count', null) == null ? null : Number(opt('count'))
const CHUNK = 7
const MAX_PER_RUN = 28
const MIN_ANSWERS = 12

// ---------------------------------------------------------------- runway
const today = dayNumber()
const firstRelease = today + LEAD_DAYS
const queued = generated.filter((p) => p.added && dayOfDate(p.added) >= firstRelease)
const target = FRESH_PER_DAY * RUNWAY_DAYS
let count = FORCE_COUNT ?? Math.max(0, target - queued.length)
count = Math.min(count, MAX_PER_RUN)

function log(...m) { console.log('[dicta]', ...m) }
function setOutput(k, v) {
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `${k}=${v}\n`)
}

// Release dates continue after the last queued prompt, FRESH_PER_DAY per day.
function releaseDates(n) {
  const lastQueuedDay = queued.reduce((m, p) => Math.max(m, dayOfDate(p.added)), firstRelease - 1)
  const perDayAlready = queued.filter((p) => dayOfDate(p.added) === lastQueuedDay).length
  let day = lastQueuedDay
  let used = lastQueuedDay >= firstRelease ? perDayAlready : FRESH_PER_DAY
  const out = []
  for (let i = 0; i < n; i++) {
    if (used >= FRESH_PER_DAY) { day = Math.max(day + 1, firstRelease); used = 0 }
    out.push(ymdForDay(day))
    used++
  }
  return out
}

// ---------------------------------------------------------------- prompting
const SUBJECT_IDEAS = [
  'Immigration Law', 'Environmental Law', 'Health Law', 'Admiralty & Maritime', 'Military Law', 'Federal Indian Law',
  'Privacy & Cyber Law', 'Sports & Entertainment Law', 'Election Law', 'Securities Regulation', 'Insurance Law',
  'Labor Law', 'Banking Law', 'Energy Law', 'Education Law', 'Juvenile Justice', 'Legal History', 'Comparative Law',
  'Roman Law', 'Canon Law', 'European Union Law', 'Human Rights', 'Space Law', 'Animal Law', 'Art & Cultural Property',
  'Conflict of Laws', 'Secured Transactions', 'Negotiable Instruments', 'Agency', 'Partnership', 'Torts', 'Contracts',
  'Constitutional Law', 'Criminal Law', 'Criminal Procedure', 'Evidence', 'Civil Procedure', 'Property', 'Wills & Trusts',
  'Remedies', 'Legal Practice', 'Courts & Judges', 'Legal Language', 'Statutory Interpretation', 'English Law',
]

const SYSTEM = `You write content for Dicta, a daily law trivia game. Players get open-answer prompts like "Name an intentional tort" and have 30 seconds to type any accepted answer. Rarer correct answers score more.

Your job is to write new prompts with a complete, accurate list of accepted answers. Accuracy matters more than anything: lawyers and law students play this, and a wrong accepted answer or a missing obvious one ruins the round.

What makes a good prompt:
- Open-ended "Name a …" prompts with many valid answers: at least ${MIN_ANSWERS}, ideally 20–60. Avoid prompts with a tiny fixed set.
- Answers are objectively checkable from black-letter law, statutes, cases or well-documented history, not opinion.
- Mostly U.S. law, with common-law and international material welcome. Say "U.S." or "English" in the prompt when the jurisdiction matters.
- Avoid facts likely to change soon (current officeholders, pending cases) unless the prompt is framed historically ("…who has served on…").
- No near-duplicates of existing prompts (a list is provided).

Accepted answers:
- "text": the canonical answer as it should be displayed (full case names as "X v. Y").
- "alt": every common way a player might type the same answer: abbreviations (IIED, RICO), short case names ("Palsgraf"), alternative terms (English vs U.S. usage), and numbers vs words. Matching already ignores case, punctuation, "the/a/of/and", "act", "rule", "doctrine", "test", "case", and "v."/"vs", and forgives small typos. Either party of an "X v. Y" case name is accepted automatically, so only list aliases beyond that.
- Never use the same alias for two different answers. An alias must not itself be a different valid answer.
- "note": optional one-line clarification shown on hover (for example "Strictly a contracts case"). Use "" for none.
- "tier": editorial rarity, 1–5:
  1 = the first answers most people would say (2–6 per prompt)
  2 = well known to any law student
  3 = solid knowledge
  4 = deep cuts a practitioner or keen student might know
  5 = rare and impressive, but still clearly correct

Other fields:
- "id": lowercase-kebab-case, subject prefix plus topic, for example "immigration-visa-categories".
- "subject": a short subject name. Reuse an existing subject name when it fits.
- "learn": two or three plain sentences (under 70 words) teaching the core idea, shown after the round.
- "ignore": extra filler words specific to this prompt to strip before matching (for example ["amendment"] for amendment prompts, or ["clause"]). Usually [].`

const REVIEW = `You are the fact-checker for Dicta, a daily law trivia game. You will receive draft prompts with accepted-answer lists. Return the corrected prompts in the same JSON shape.

For every prompt:
1. Check every accepted answer and alias. Remove anything wrong, doubtful, misnamed, misattributed, or that doesn't actually answer the prompt as worded. If you are not confident an answer is correct, remove it.
2. Fix case names, spellings, dates and statute names.
3. Add clearly correct answers that are missing, especially obvious tier-1 and tier-2 ones.
4. Re-check tiers: tier 1 must be what most people would say first; tier 5 must be rare but unquestionably right.
5. Make sure no alias is shared between two answers, and no alias is itself a different valid answer.
6. Tighten the "learn" text and make sure every fact in it is correct.
7. Drop a whole prompt (leave it out of the output) if it is ambiguous, too narrow (fewer than ${MIN_ANSWERS} solid answers), unfair, or duplicates an existing prompt.`

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['prompts'],
  properties: {
    prompts: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['id', 'subject', 'prompt', 'learn', 'ignore', 'answers'],
        properties: {
          id: { type: 'string' },
          subject: { type: 'string' },
          prompt: { type: 'string' },
          learn: { type: 'string' },
          ignore: { type: 'array', items: { type: 'string' } },
          answers: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['tier', 'text', 'alt', 'note'],
              properties: {
                tier: { type: 'integer', enum: [1, 2, 3, 4, 5] },
                text: { type: 'string' },
                alt: { type: 'array', items: { type: 'string' } },
                note: { type: 'string' },
              },
            },
          },
        },
      },
    },
  },
}

function bankContext() {
  const counts = {}
  for (const p of BANK) counts[p.subject] = (counts[p.subject] || 0) + 1
  const subjects = Object.entries(counts).sort((a, b) => a[1] - b[1]).map(([s, n]) => `${s} (${n})`).join(', ')
  const existing = BANK.map((p) => `- ${p.prompt}`).join('\n')
  const example = BANK.find((p) => p.id === 'evidence-privileges') || BANK[0]
  const exampleJson = JSON.stringify({
    id: example.id, subject: example.subject, prompt: example.prompt, learn: example.learn, ignore: example.ignore || [],
    answers: example.answers.slice(0, 8).map((a) => ({ tier: a.tier, text: a.text, alt: a.alt, note: a.note || '' })),
  }, null, 2)
  return { subjects, existing, exampleJson }
}

async function callClaude(client, system, user) {
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 64000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    thinking: { type: 'adaptive' },
    output_config: { effort: 'high', format: { type: 'json_schema', schema: SCHEMA } },
    system,
    messages: [{ role: 'user', content: user }],
  })
  const msg = await stream.finalMessage()
  if (msg.stop_reason === 'refusal') throw new Error(`Model declined: ${msg.stop_details?.category ?? 'unknown'}`)
  if (msg.stop_reason === 'max_tokens') throw new Error('Response hit max_tokens; try a smaller --count')
  const text = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('')
  const data = JSON.parse(text)
  log(`  ${msg.model}: ${msg.usage.input_tokens} in / ${msg.usage.output_tokens} out tokens`)
  return data.prompts || []
}

async function draftAndReview(n) {
  if (process.env.GITHUB_ACTIONS && !process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY is not set. Add it under Settings → Secrets and variables → Actions.')
  }
  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  const client = new Anthropic()
  const { subjects, existing, exampleJson } = bankContext()
  const out = []
  for (let done = 0; done < n; done += CHUNK) {
    const k = Math.min(CHUNK, n - done)
    const already = out.map((p) => `- ${p.prompt}`).join('\n')
    const ideas = SUBJECT_IDEAS.slice().sort(() => Math.random() - 0.5).slice(0, 12).join(', ')
    log(`Drafting ${k} prompt(s)…`)
    const draft = await callClaude(client, SYSTEM, `Write ${k} new Dicta prompts.

Spread them across different subjects. Favour subjects the bank has few prompts on, and new areas of law. Some ideas: ${ideas}.

Current subjects (prompt counts): ${subjects}

Existing prompts (do not duplicate or closely paraphrase):
${existing}
${already ? `\nAlso already written in this batch:\n${already}\n` : ''}
Example of the expected shape (answers truncated):
${exampleJson}`)
    log(`Fact-checking ${draft.length} draft(s)…`)
    const reviewed = await callClaude(client, REVIEW, `Existing prompts, for duplicate checks:
${existing}

Drafts to fact-check:
${JSON.stringify({ prompts: draft }, null, 2)}`)
    out.push(...reviewed)
  }
  return out
}

// ---------------------------------------------------------------- cleaning
const clean = (s) => String(s ?? '').replace(/[|\n\r]/g, ' ').replace(/::/g, ':').replace(/\s+/g, ' ').trim()
const slug = (s) => normalize(s).replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').slice(0, 60) || 'prompt'

function toEntry(raw, takenIds, takenPrompts) {
  const problems = []
  const prompt = clean(raw.prompt).replace(/[.?]$/, '')
  if (!prompt) return { problems: ['empty prompt'] }
  const pk = keyOf(prompt)
  for (const k of takenPrompts) {
    if (k === pk || (pk.length > 12 && distance(pk, k, 4) <= 4)) return { problems: [`duplicates an existing prompt: "${prompt}"`] }
  }
  let id = slug(raw.id || prompt)
  if (takenIds.has(id)) { let i = 2; while (takenIds.has(`${id}-${i}`)) i++; id = `${id}-${i}` }

  const ignore = (raw.ignore || []).map(clean).filter(Boolean)
  const stop = new Set(ignore.map((w) => normalize(w)).flatMap((w) => w.split(' ')))
  const owner = new Map()
  const answers = []
  for (const a of raw.answers || []) {
    const tier = Number(a.tier)
    const text = clean(a.text)
    if (!text || !(tier >= 1 && tier <= 5)) continue
    const k = keyOf(text, stop)
    if (!k || owner.has(k)) { problems.push(`dropped duplicate answer "${text}"`); continue }
    const idx = answers.length
    owner.set(k, idx)
    const alt = []
    for (const s of a.alt || []) {
      const t = clean(s)
      const ak = keyOf(t, stop)
      if (!t || !ak) continue
      if (owner.has(ak)) { if (owner.get(ak) !== idx) problems.push(`dropped colliding alias "${t}"`); continue }
      owner.set(ak, idx)
      alt.push(t)
    }
    answers.push({ tier, text, alt, note: clean(a.note) || undefined })
  }
  // Every spelling must match its own answer (guards against typo-tolerance overlaps).
  const probe = { id, ignore, answers }
  for (const [i, a] of answers.entries()) {
    a.alt = a.alt.filter((s) => { const m = matchAnswer(s, probe); return m && m.idx === i })
  }
  const bad = answers.findIndex((a, i) => { const m = matchAnswer(a.text, probe); return !m || m.idx !== i })
  if (bad >= 0) return { problems: [...problems, `answer "${answers[bad].text}" is ambiguous`] }
  if (answers.length < MIN_ANSWERS) return { problems: [...problems, `only ${answers.length} answers`] }
  const tiers = new Set(answers.map((a) => a.tier))
  if (!tiers.has(1)) return { problems: [...problems, 'no tier-1 answer'] }
  if (tiers.size < 3) return { problems: [...problems, 'fewer than 3 tiers'] }

  answers.sort((a, b) => a.tier - b.tier)
  const dsl = '\n' + answers.map((a) => `${a.tier} ${[a.text, ...a.alt].join(' | ')}${a.note ? ` :: ${a.note}` : ''}`).join('\n') + '\n'
  parseAnswers(dsl) // sanity: must round-trip
  const entry = { id, subject: clean(raw.subject) || 'General', prompt, learn: clean(raw.learn), answers: dsl, source: 'claude' }
  if (ignore.length) entry.ignore = ignore
  return { entry, problems }
}

function writeGenerated(entries) {
  const header = `// Prompts added by scripts/generate-prompts.mjs (the "Dicta new prompts" GitHub Action).
// Append-only: never delete or reorder entries — retire one by adding \`retired: 'YYYY-MM-DD'\`.
// Each entry goes live on its \`added\` date (America/New_York).
`
  fs.writeFileSync(GENERATED_FILE, `${header}export default ${JSON.stringify(entries, null, 2)}\n`)
}

// ---------------------------------------------------------------- main
async function main() {
  log(`Today is Dicta #${today}. ${queued.length} prompt(s) queued for release; runway target ${target}.`)
  if (!FROM_FILE && count <= 0) {
    log('Runway is full, nothing to do.')
    setOutput('added', 0)
    return
  }
  let raws
  if (FROM_FILE) {
    const data = JSON.parse(fs.readFileSync(FROM_FILE, 'utf8'))
    raws = Array.isArray(data) ? data : data.prompts
    log(`Loaded ${raws.length} draft(s) from ${FROM_FILE}`)
  } else {
    log(`Generating ${count} new prompt(s) with ${MODEL}.`)
    raws = await draftAndReview(count)
  }

  const takenIds = new Set(BANK.map((p) => p.id))
  const takenPrompts = new Set(BANK.map((p) => keyOf(p.prompt)))
  const accepted = []
  for (const raw of raws) {
    const { entry, problems } = toEntry(raw, takenIds, takenPrompts)
    for (const pr of problems) log(`  ${entry ? '·' : '✗'} ${raw.id || raw.prompt}: ${pr}`)
    if (!entry) continue
    takenIds.add(entry.id)
    takenPrompts.add(keyOf(entry.prompt))
    accepted.push(entry)
  }
  const dates = releaseDates(accepted.length)
  accepted.forEach((e, i) => { e.added = dates[i] })
  for (const e of accepted) log(`  ✓ ${e.added}  ${e.subject}: ${e.prompt} (${parseAnswers(e.answers).length} answers)`)
  log(`${accepted.length} of ${raws.length} prompt(s) accepted.`)
  setOutput('added', accepted.length)
  if (!accepted.length) return
  if (DRY) { log('Dry run: not writing.'); return }
  writeGenerated([...generated, ...accepted])
  log(`Wrote ${path.relative(process.cwd(), GENERATED_FILE)}`)
}

main().catch((e) => {
  console.error('[dicta] Generation failed:', e?.message || e)
  process.exit(1)
})
