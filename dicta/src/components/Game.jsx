import { useEffect, useMemo, useRef, useState } from 'react'
import { matchAnswer } from '../lib/match.js'
import { SECONDS_PER_PROMPT, isDebut } from '../lib/daily.js'
import { BANK } from '../data/index.js'
import { tierLabel, TIER_POINTS } from '../lib/scoring.js'
import { TierChip, AnswerBoard } from './ui.jsx'

const LIMIT = SECONDS_PER_PROMPT * 1000

export function newSession(kind, day, prompts) {
  return { kind, day, ids: prompts.map((p) => p.id), qIndex: 0, phase: 'intro', qStart: null, wrong: [], answers: [] }
}

// One component drives daily, archive and practice games. `session` is plain
// data so the ranked daily game can be persisted and resumed after a refresh.
export default function Game({ session, setSession, prompts, labels, title, onFinish, onQuit }) {
  const prompt = prompts[session.qIndex]
  const [now, setNow] = useState(Date.now())
  const [guess, setGuess] = useState('')
  const [shake, setShake] = useState(0)
  const [flash, setFlash] = useState(null)
  const inputRef = useRef(null)
  const nextRef = useRef(null)
  const sessionRef = useRef(session)
  sessionRef.current = session
  const resolvedRef = useRef(null)

  const remaining = session.phase === 'ask' ? Math.max(0, session.qStart + LIMIT - now) : LIMIT

  function resolve(result) {
    const s = sessionRef.current
    if (s.phase !== 'ask') return
    const token = `${s.qIndex}:${s.qStart}`
    if (resolvedRef.current === token) return
    resolvedRef.current = token
    const p = prompts[s.qIndex]
    const ans = result ? p.answers[result.idx] : null
    const record = {
      pid: p.id,
      guess: result ? result.guess : null,
      idx: result ? result.idx : -1,
      tier: ans ? ans.tier : 0,
      points: ans ? TIER_POINTS[ans.tier] : 0,
      wrong: s.wrong,
      ms: Math.min(LIMIT, Date.now() - s.qStart),
    }
    setSession({ ...s, phase: 'reveal', answers: [...s.answers, record], wrong: [] })
    if (ans) {
      setFlash({ tier: ans.tier, points: record.points })
      try { navigator.vibrate?.(ans.tier >= 4 ? [30, 40, 30] : 25) } catch { /* ignore */ }
    }
  }

  // Ticking clock; times out the question even if the tab was closed.
  useEffect(() => {
    if (session.phase !== 'ask') return
    const t = setInterval(() => setNow(Date.now()), 100)
    return () => clearInterval(t)
  }, [session.phase, session.qIndex])
  useEffect(() => {
    if (session.phase === 'ask' && remaining <= 0) resolve(null)
  })

  useEffect(() => {
    if (session.phase === 'ask') { setGuess(''); setTimeout(() => inputRef.current?.focus(), 30) }
    if (session.phase === 'reveal') setTimeout(() => nextRef.current?.focus(), 30)
  }, [session.phase, session.qIndex])

  useEffect(() => {
    if (!flash) return
    const t = setTimeout(() => setFlash(null), 1400)
    return () => clearTimeout(t)
  }, [flash])

  function start() {
    setSession({ ...session, phase: 'ask', qStart: Date.now(), wrong: [] })
    setNow(Date.now())
  }
  function submit(e) {
    e?.preventDefault()
    const g = guess.trim()
    if (!g || session.phase !== 'ask') return
    const m = matchAnswer(g, prompt)
    if (m) return resolve({ ...m, guess: g })
    const lower = g.toLowerCase()
    if (!session.wrong.some((w) => w.toLowerCase() === lower)) {
      setSession({ ...session, wrong: [...session.wrong, g].slice(-12) })
    }
    setGuess('')
    setShake((n) => n + 1)
  }
  function next() {
    if (session.qIndex + 1 >= prompts.length) return onFinish(session.answers)
    setSession({ ...session, qIndex: session.qIndex + 1, phase: 'ask', qStart: Date.now(), wrong: [] })
    setNow(Date.now())
  }

  const runningScore = session.answers.reduce((s, a) => s + a.points, 0)
  const last = session.answers[session.answers.length - 1]
  const secs = Math.ceil(remaining / 1000)
  const pct = remaining / LIMIT

  if (session.phase === 'intro') {
    return (
      <section className="card intro">
        <p className="eyebrow">{title}</p>
        <h1 className="display">Seven prompts. Thirty seconds each.</h1>
        <ul className="rules">
          <li>Type <b>any</b> correct answer. Rarer answers earn more quills.</li>
          <li>Wrong guesses don’t cost you. Keep trying until the clock runs out.</li>
          <li>Spelling is forgiven; numbers and names must be right.</li>
          {session.kind === 'daily' && <li>Your first attempt is ranked. The clock keeps running if you leave.</li>}
          {session.kind !== 'daily' && <li>This round is practice — it won’t touch your streak.</li>}
        </ul>
        <div className="tier-legend">
          {[1, 2, 3, 4, 5].map((t) => (
            <span key={t} className="legend-item"><TierChip tier={t} labels={labels} /> <small>{TIER_POINTS[t]}</small></span>
          ))}
        </div>
        <button className="btn primary big" onClick={start} autoFocus>Begin</button>
        {onQuit && <button className="btn ghost" onClick={onQuit}>Not now</button>}
      </section>
    )
  }

  const isReveal = session.phase === 'reveal'
  return (
    <section className="game">
      <div className="game-top">
        <div className="progress" aria-label={`Prompt ${session.qIndex + 1} of ${prompts.length}`}>
          {prompts.map((_, i) => {
            const a = session.answers[i]
            const cls = a ? (a.tier ? `t${a.tier}` : 'miss') : i === session.qIndex ? 'current' : ''
            return <span key={i} className={`pip ${cls}`} />
          })}
        </div>
        <div className="running">{runningScore} <small>quills</small></div>
      </div>

      <div className="card prompt-card">
        <div className="prompt-meta">
          <span className="subject">{prompt.subject}{session.kind !== 'practice' && isDebut(prompt.id, session.day, BANK) && <span className="new-badge" title="First time this prompt has appeared">New</span>}</span>
          <span className="count">{session.qIndex + 1}/{prompts.length}</span>
        </div>
        <h2 className="prompt">{prompt.prompt}</h2>

        {!isReveal && (
          <>
            <div className={`timer ${secs <= 5 ? 'urgent' : ''}`} role="timer" aria-live="off">
              <div className="timer-bar" style={{ transform: `scaleX(${pct})` }} />
              <span className="timer-num">{secs}s</span>
            </div>
            <form onSubmit={submit} className="guess-form" key={shake} data-shake={shake > 0 ? 'yes' : 'no'}>
              <input
                ref={inputRef}
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Type an answer…"
                autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
                enterKeyHint="send" maxLength={120}
                aria-label="Your answer"
              />
              <button className="btn primary" type="submit">Submit</button>
            </form>
            {session.wrong.length > 0 && (
              <div className="wrongs" aria-live="polite">
                {session.wrong.map((w, i) => <span key={i} className="wrong">{w}</span>)}
              </div>
            )}
            <button className="btn link pass" onClick={() => resolve(null)}>Pass</button>
          </>
        )}

        {isReveal && last && (
          <Reveal prompt={prompt} record={last} labels={labels} />
        )}
      </div>

      {isReveal && (
        <div className="next-row">
          <button ref={nextRef} className="btn primary big" onClick={next}>
            {session.qIndex + 1 >= prompts.length ? 'See results' : 'Next prompt'}
          </button>
        </div>
      )}

      {flash && (
        <div className={`flash t${flash.tier}`} aria-live="assertive">
          <span>{tierLabel(flash.tier, labels)}</span>
          <b>+{flash.points}</b>
        </div>
      )}
    </section>
  )
}

function Reveal({ prompt, record, labels }) {
  const ans = record.idx >= 0 ? prompt.answers[record.idx] : null
  return (
    <div className="reveal">
      {ans ? (
        <div className={`verdict hit t${ans.tier}`}>
          <div>
            <div className="verdict-label">Accepted</div>
            <div className="verdict-answer">{ans.text}</div>
            {ans.note && <div className="verdict-note">{ans.note}</div>}
            {record.guess && record.guess.toLowerCase() !== ans.text.toLowerCase() && (
              <div className="verdict-note">You typed “{record.guess}”</div>
            )}
          </div>
          <div className="verdict-score"><TierChip tier={ans.tier} labels={labels} /><b>+{TIER_POINTS[ans.tier]}</b></div>
        </div>
      ) : (
        <div className="verdict miss">
          <div>
            <div className="verdict-label">{record.ms >= LIMIT - 50 ? 'Time’s up' : 'Passed'}</div>
            <div className="verdict-answer">No answer this time</div>
            {record.wrong.length > 0 && <div className="verdict-note">Tried: {record.wrong.join(', ')}</div>}
          </div>
          <div className="verdict-score"><b>+0</b></div>
        </div>
      )}
      <p className="learn">{prompt.learn}</p>
      <AnswerBoard prompt={prompt} highlight={record.idx} labels={labels} />
    </div>
  )
}
