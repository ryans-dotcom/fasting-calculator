import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dayNumber, ymdForDay, promptsForDay, msUntilNextDay, practicePrompts, PER_DAY } from '../src/lib/daily.js'
import { BANK } from '../src/data/index.js'
import { birdFor } from '../src/lib/scoring.js'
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

test('each day has 7 distinct prompts and a cycle never repeats one', () => {
  const perCycle = Math.floor(BANK.length / PER_DAY)
  const seen = new Set()
  for (let d = 1; d <= perCycle; d++) {
    const ps = promptsForDay(d, BANK)
    assert.equal(ps.length, PER_DAY)
    assert.equal(new Set(ps.map((p) => p.id)).size, PER_DAY)
    for (const p of ps) { assert.ok(!seen.has(p.id), `repeat ${p.id}`); seen.add(p.id) }
  }
})

test('schedule is deterministic', () => {
  assert.deepEqual(promptsForDay(40, BANK).map((p) => p.id), promptsForDay(40, BANK).map((p) => p.id))
})

test('practice never serves today’s prompts', () => {
  const todays = new Set(promptsForDay(29, BANK).map((p) => p.id))
  for (let i = 0; i < 20; i++) for (const p of practicePrompts(BANK, 29, 7, i)) assert.ok(!todays.has(p.id))
})

test('birds by score', () => {
  assert.equal(birdFor(0).id, 'egg')
  assert.equal(birdFor(10).id, 'hatchling')
  assert.equal(birdFor(200).id, 'parrot')
  assert.equal(birdFor(700).id, 'owl')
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
