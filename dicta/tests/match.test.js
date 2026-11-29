import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normalize, matchAnswer } from '../src/lib/match.js'
import { BY_ID } from '../src/data/index.js'

const text = (pid, guess) => {
  const p = BY_ID[pid]
  const m = matchAnswer(guess, p)
  return m ? p.answers[m.idx].text : null
}

test('normalize handles case, punctuation, v./vs, ordinals', () => {
  assert.equal(normalize("Marbury vs. Madison"), 'marbury v madison')
  assert.equal(normalize('Fourteenth Amendment'), '14 amendment')
  assert.equal(normalize('21st'), '21')
  assert.equal(normalize('twenty-first'), '21')
  assert.equal(normalize('Shelley’s Case'), 'shelleys case')
  assert.equal(normalize('Café  Résumé'), 'cafe resume')
})

test('exact and alias matches', () => {
  assert.equal(text('torts-intentional', 'battery'), 'Battery')
  assert.equal(text('torts-intentional', 'IIED'), 'Intentional infliction of emotional distress')
  assert.equal(text('con-landmark-scotus', 'marbury v madison'), 'Marbury v. Madison')
  assert.equal(text('con-landmark-scotus', 'Marbury'), 'Marbury v. Madison')
  assert.equal(text('con-landmark-scotus', 'brown v. board'), 'Brown v. Board of Education')
})

test('auto aliases from case names', () => {
  assert.equal(text('contracts-famous-cases', 'Baxendale'), 'Hadley v. Baxendale')
  assert.equal(text('torts-famous-cases', 'polemis'), 'In re Polemis')
})

test('typos are forgiven proportionally', () => {
  assert.equal(text('torts-intentional', 'batery'), 'Battery')
  assert.equal(text('con-landmark-scotus', 'Obergfell'), 'Obergefell v. Hodges')
  assert.equal(text('evidence-hearsay-exceptions', 'excited utterence'), 'Excited utterance')
  assert.equal(text('torts-famous-cases', 'palsgraff'), 'Palsgraf v. Long Island Railroad')
})

test('numbers must match exactly', () => {
  assert.equal(text('con-later-amendments', '13th amendment'), '13th — Abolition of slavery')
  assert.equal(text('con-later-amendments', 'thirteenth'), '13th — Abolition of slavery')
  assert.equal(text('con-later-amendments', '28th amendment'), null)
  assert.equal(text('bankruptcy-chapters', 'chapter 7'), 'Chapter 7 — Liquidation')
  assert.equal(text('bankruptcy-chapters', 'chapter 8'), null)
  assert.equal(text('courts-circuits', '9th circuit'), 'Ninth Circuit')
  assert.equal(text('courts-circuits', 'the Eleventh Circuit'), 'Eleventh Circuit')
  assert.equal(text('courts-circuits', '12th circuit'), null)
})

test('filler words are ignored', () => {
  assert.equal(text('statutes-federal', 'the sherman act'), 'Sherman Antitrust Act')
  assert.equal(text('doctrines-named', 'the chevron doctrine'), 'Chevron deference')
  assert.equal(text('ip-types', 'patents'), 'Patent')
})

test('wrong and near-miss answers are rejected', () => {
  assert.equal(text('torts-intentional', 'negligence'), null)
  assert.equal(text('torts-intentional', 'a'), null)
  assert.equal(text('torts-intentional', ''), null)
  assert.equal(text('con-chief-justices', 'Scalia'), null)
  assert.equal(text('crim-common-law-felonies', 'jaywalking'), null)
})

test('similar answers stay distinct', () => {
  assert.equal(text('trusts-types', 'irrevocable'), 'Irrevocable trust')
  assert.equal(text('trusts-types', 'revocable'), 'Revocable trust')
  assert.equal(text('crim-homicide', 'involuntary manslaughter'), 'Involuntary manslaughter')
  assert.equal(text('crim-homicide', 'voluntary manslaughter'), 'Voluntary manslaughter')
  assert.equal(text('con-clauses', 'privileges or immunities'), 'Privileges or Immunities Clause')
  assert.equal(text('con-clauses', 'privileges and immunities'), 'Privileges and Immunities Clause')
  assert.equal(text('biz-entities', 's corp'), 'S corporation')
  assert.equal(text('biz-entities', 'b corp'), 'Benefit corporation')
})
