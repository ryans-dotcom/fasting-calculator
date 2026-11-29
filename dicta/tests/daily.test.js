import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dayNumber, ymdForDay, promptsForDay, msUntilNextDay, practicePrompts, isDebut, PER_DAY, FRESH_PER_DAY } from '../src/lib/daily.js'
import { BANK } from '../src/data/index.js'
import { awardFor } from '../src/lib/scoring.js'
import { encodeResult, decodeResult } from '../src/lib/share.js'
import { streaks } from '../src/lib/storage.js'

test('day numbers roll over at midnight New York time', () => {
  assert.equal(dayNumber(new Date('2026-11-01T05:00:00Z')), 1) // 01:00 EDT Nov 1
  assert.equal(dayNumber(new Date('2026-11-02T04:59:00Z')), 1) // 23:59 EST Nov 1
  assert.equal(dayNumber(new Date('2026-11-02T05:00:00Z')), 2) // 00:00 EST Nov 2
  assert.equal(ymdForDay(29), '2026-11-29')
})

test('msUntilNextDay lands exactly on rollover', () => {
  const now = new Date('2026-11-29T20:00:00Z')
  const ms = msUntilNextDay(now)
  assert.equal(dayNumber(new Date(now.getTime() + ms)), dayNumber(now) + 1)
  assert.equal(dayNumber(new Date(now.getTime() + ms - 2000)), dayNumber(now))
})

test('every day has 7 distinct prompts; the launch bank is used before anything repeats', () => {
  const seen = new Set()
  const launchDays = Math.floor(BANK.filter((p) => !p.added).length / PER_DAY)
  for (let d = 1; d <= 200; d++) {
    const ps = promptsForDay(d, BANK)
    assert.equal(ps.length, PER_DAY)
    assert.equal(new Set(ps.map((p) => p.id)).size, PER_DAY)
    if (d <= launchDays) for (const p of ps) { assert.ok(!seen.has(p.id), `early repeat ${p.id} on day ${d}`); seen.add(p.id) }
  }
})

test('repeats are spaced out', () => {
  const last = new Map()
  let minGap = Infinity
  for (let d = 1; d <= 200; d++) {
    for (const p of promptsForDay(d, BANK)) {
      if (last.has(p.id)) minGap = Math.min(minGap, d - last.get(p.id))
      last.set(p.id, d)
    }
  }
  assert.ok(minGap >= Math.floor(BANK.filter((p) => !p.added).length / PER_DAY) - 2, `min gap ${minGap}`)
})

test('schedule is deterministic', () => {
  assert.deepEqual(promptsForDay(40, BANK).map((p) => p.id), promptsForDay(40, [...BANK]).map((p) => p.id))
})

const fake = (id, added, subject = 'Test') => ({ id, subject, prompt: id, learn: '', added, answers: [] })

test('adding prompts never changes days before their release', () => {
  const before = Array.from({ length: 60 }, (_, i) => promptsForDay(i + 1, BANK).map((p) => p.id))
  const extra = [fake('new-a', '2026-12-30'), fake('new-b', '2026-12-30'), fake('new-c', '2026-12-30'), fake('new-d', '2027-01-15')]
  const bigger = [...BANK, ...extra]
  for (let d = 1; d <= 59; d++) assert.deepEqual(promptsForDay(d, bigger).map((p) => p.id), before[d - 1], `day ${d} changed`)
  // Releases debut on their day, at most FRESH_PER_DAY at a time, in order.
  const day60 = promptsForDay(60, bigger).map((p) => p.id)
  assert.ok(day60.includes('new-a') && day60.includes('new-b'))
  assert.ok(!day60.includes('new-c'))
  assert.ok(promptsForDay(61, bigger).some((p) => p.id === 'new-c'))
  assert.ok(isDebut('new-a', 60, bigger))
  assert.equal(FRESH_PER_DAY, 2)
})

test('retired prompts stop appearing from their retirement date', () => {
  const victim = promptsForDay(30, BANK)[0]
  const bank = BANK.map((p) => (p.id === victim.id ? { ...p, retired: '2026-11-20' } : p))
  for (let d = 1; d <= 19; d++) assert.deepEqual(promptsForDay(d, bank).map((p) => p.id), promptsForDay(d, BANK).map((p) => p.id))
  for (let d = 20; d <= 120; d++) assert.ok(!promptsForDay(d, bank).some((p) => p.id === victim.id))
})

test('practice never serves today’s prompts', () => {
  const todays = new Set(promptsForDay(29, BANK).map((p) => p.id))
  for (let i = 0; i < 20; i++) for (const p of practicePrompts(BANK, 29, 7, i)) assert.ok(!todays.has(p.id))
})

test('rulings by score', () => {
  assert.equal(awardFor(0).id, 'dismissed')
  assert.equal(awardFor(10).id, 'summons')
  assert.equal(awardFor(200).id, 'gavel')
  assert.equal(awardFor(700).id, 'landmark')
})

test('result links round-trip and reject tampering', () => {
  const p = encodeResult({ day: 29, score: 315, tiers: [1, 3, 0, 5, 2, 2, 4], uid: 'abc', name: 'Ada' })
  assert.deepEqual(decodeResult(p), { day: 29, score: 315, tiers: [1, 3, 0, 5, 2, 2, 4], uid: 'abc', name: 'Ada' })
  const tampered = Buffer.from(JSON.stringify({ ...JSON.parse(Buffer.from(p, 'base64url').toString()), s: 700 })).toString('base64url')
  assert.equal(decodeResult(tampered), null)
  assert.equal(decodeResult('garbage'), null)
})

test('streaks', () => {
  assert.deepEqual(streaks({ 1: {}, 2: {}, 3: {}, 5: {}, 6: {} }, 6), { current: 2, max: 3 })
  assert.deepEqual(streaks({ 1: {}, 2: {} }, 3), { current: 2, max: 2 })
  assert.deepEqual(streaks({ 1: {} }, 3), { current: 0, max: 1 })
})
