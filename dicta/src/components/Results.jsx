import { useState } from 'react'
import { BY_ID } from '../data/index.js'
import { awardFor, nextAward, tierLabel } from '../lib/scoring.js'
import { prettyDate } from '../lib/daily.js'
import { encodeResult, shareText, shareOrCopy, appUrl } from '../lib/share.js'
import { setState } from '../store.js'
import { navigate } from '../router.js'
import { Award, Squares, TierChip, AnswerBoard, Countdown, Toast } from './ui.jsx'
import { FriendsBoard } from './pages.jsx'

export default function Results({ state, kind, day, record, today }) {
  const labels = state.settings.labels
  const [toast, setToast] = useState('')
  const [name, setName] = useState(state.profile.name)
  if (!record) {
    return (
      <section className="card center">
        <h1 className="display">No result yet</h1>
        <p>You haven’t played this one.</p>
        <button className="btn primary" onClick={() => navigate(kind === 'daily' ? 'play' : '')}>Play</button>
      </section>
    )
  }
  const { answers, score } = record
  const award = awardFor(score)
  const nb = nextAward(score)
  const found = answers.filter((a) => a.tier > 0).length
  const tiers = answers.map((a) => a.tier)

  function flash(m) { setToast(m); setTimeout(() => setToast(''), 2200) }

  async function share() {
    let n = name.trim().slice(0, 24)
    if (n !== state.profile.name) setState((s) => ({ ...s, profile: { ...s.profile, name: n } }))
    const payload = encodeResult({ day, score, tiers, uid: state.profile.id, name: n })
    const link = `${appUrl()}#/r/${payload}`
    const res = await shareOrCopy(shareText({ day, score, answers, link }))
    if (res === 'copied') flash('Result copied — paste it in the group chat')
    else if (res === 'failed') flash('Couldn’t copy. Long-press to select the text instead.')
  }

  return (
    <div className="results">
      <section className="card result-hero">
        <p className="eyebrow">
          {kind === 'practice' ? 'Practice round' : `Dicta #${day}`}{kind === 'archive' && ' · archive replay'}
          {kind !== 'practice' && <> · {prettyDate(day)}</>}
        </p>
        <div className="hero-award"><Award score={score} big /></div>
        <p className="award-blurb">{award.blurb}</p>
        <div className="hero-score"><b>{score}</b> quills · {found}/{answers.length} accepted</div>
        <Squares tiers={tiers} size="lg" />
        {nb && <p className="fine">{nb.min - score} more quills would have made it {/^[aeiou]/i.test(nb.name) ? 'an' : 'a'} {nb.name} {nb.emoji}</p>}

        {kind === 'daily' && (
          <div className="share-box">
            <label className="field">
              <span>Your name on friends’ boards</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} placeholder="e.g. Ada L." />
            </label>
            <button className="btn primary big" onClick={share}>Share result</button>
            <p className="fine">Friends see your score and squares — never your answers.</p>
          </div>
        )}
        {kind === 'daily' && day === today && (
          <p className="next-in">Next Dicta in <Countdown /></p>
        )}
      </section>

      <section className="card">
        <h2 className="section-title">Your answers</h2>
        <ol className="review">
          {answers.map((a, i) => {
            const p = BY_ID[a.pid]
            if (!p) return null
            const ans = a.idx >= 0 ? p.answers[a.idx] : null
            return (
              <li key={i}>
                <details>
                  <summary>
                    <span className="review-q">
                      <small>{p.subject}</small>
                      {p.prompt}
                    </span>
                    <span className="review-a">
                      <span className="review-ans">{ans ? ans.text : '—'}</span>
                      <TierChip tier={a.tier} labels={labels} />
                    </span>
                  </summary>
                  <p className="learn">{p.learn}</p>
                  <AnswerBoard prompt={p} highlight={a.idx} labels={labels} />
                </details>
              </li>
            )
          })}
        </ol>
      </section>

      {kind === 'daily' && <FriendsBoard state={state} day={day} compact />}

      <div className="row-actions">
        <button className="btn" onClick={() => navigate('practice')}>Practice round</button>
        <button className="btn" onClick={() => navigate('archive')}>Archive</button>
        <button className="btn ghost" onClick={() => navigate('')}>Home</button>
      </div>
      <Toast msg={toast} />
    </div>
  )
}

export function tierWord(t, labels) { return t ? tierLabel(t, labels) : 'Miss' }
