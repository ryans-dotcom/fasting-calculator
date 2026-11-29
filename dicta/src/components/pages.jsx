import { useEffect, useMemo, useState } from 'react'
import { BANK, BY_ID, SUBJECTS } from '../data/index.js'
import { AWARDS, awardFor, tierLabel, TIER_POINTS } from '../lib/scoring.js'
import { prettyDate, shortDate, promptsForDay, isDebut, PER_DAY } from '../lib/daily.js'
import { streaks, exportCode, importCode, freshState } from '../lib/storage.js'
import { decodeResult } from '../lib/share.js'
import { setState, replaceState } from '../store.js'
import { navigate } from '../router.js'
import { Award, Squares, Countdown, TierChip, Toast } from './ui.jsx'

// ---------------------------------------------------------------- Home
export function Home({ state, today }) {
  const done = state.days[today]
  const ip = state.inProgress
  const inFlight = ip && ip.day === today && ip.phase !== 'intro'
  const { current } = streaks(state.days, today)
  const played = Object.keys(state.days).length
  const labels = state.settings.labels
  const debuts = promptsForDay(today, BANK).filter((p) => isDebut(p.id, today, BANK)).length

  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow">Dicta #{today} · {prettyDate(today)}</p>
        <h1 className="logo">Dicta</h1>
        <p className="tagline">The daily law game. Seven prompts, the same for everyone. Name any right answer — the rarer it is, the more it’s worth.</p>
      </section>

      <section className="card cta">
        {done ? (
          <>
            <div className="cta-result">
              <Award score={done.score} big />
              <div>
                <div className="cta-score"><b>{done.score}</b> quills</div>
                <Squares tiers={done.answers.map((a) => a.tier)} />
              </div>
            </div>
            <button className="btn primary big" onClick={() => navigate(`results/${today}`)}>See today’s result</button>
            <p className="next-in">Next Dicta in <Countdown /></p>
          </>
        ) : inFlight ? (
          <>
            <p>You’re on prompt {ip.qIndex + 1} of {PER_DAY}. The clock kept running while you were away.</p>
            <button className="btn primary big" onClick={() => navigate('play')}>Resume today’s Dicta</button>
          </>
        ) : (
          <>
            <button className="btn primary big" onClick={() => navigate('play')}>Play today’s Dicta</button>
            <p className="fine">About four minutes. No account needed.</p>
            {debuts > 0 && <p className="debut-note">✨ {debuts === 1 ? 'One brand-new prompt' : `${debuts} brand-new prompts`} today</p>}
          </>
        )}
        <div className="mini-stats">
          <div><b>{current}</b><small>day streak</small></div>
          <div><b>{played}</b><small>played</small></div>
          <div><b>{Object.values(state.days).filter((d) => awardFor(d.score).id === 'landmark').length}</b><small>landmarks</small></div>
        </div>
      </section>

      <section className="tiles">
        <button className="tile" onClick={() => navigate('practice')}>
          <span className="tile-icon">✏️</span><b>Practice</b><small>Unlimited unranked rounds</small>
        </button>
        <button className="tile" onClick={() => navigate('archive')}>
          <span className="tile-icon">📚</span><b>Archive</b><small>Replay past Dictas</small>
        </button>
        <button className="tile" onClick={() => navigate('chambers')}>
          <span className="tile-icon">🏛️</span><b>Chambers</b><small>Your rulings & rare finds</small>
        </button>
        <button className="tile" onClick={() => navigate('friends')}>
          <span className="tile-icon">🤝</span><b>Friends</b><small>Compare daily scores</small>
        </button>
      </section>

      <section className="card how">
        <h2 className="section-title">How scoring works</h2>
        <p>Every accepted answer carries an editorial rarity tier. Your day’s quills earn a ruling for your chambers.</p>
        <div className="tier-legend">
          {[1, 2, 3, 4, 5].map((t) => (
            <span key={t} className="legend-item"><TierChip tier={t} labels={labels} /> <small>{TIER_POINTS[t]}</small></span>
          ))}
        </div>
        <div className="award-ladder">
          {AWARDS.slice(1).map((b) => <span key={b.id} title={`${b.min}+ quills`}><span aria-hidden="true">{b.emoji}</span><small>{b.name}<br />{b.min}+</small></span>)}
        </div>
        <button className="btn link" onClick={() => navigate('faq')}>Read the full FAQ →</button>
      </section>
    </div>
  )
}

// ---------------------------------------------------------------- Stats
export function Stats({ state, today }) {
  const days = Object.values(state.days).sort((a, b) => a.day - b.day)
  const { current, max } = streaks(state.days, today)
  const scores = days.map((d) => d.score)
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0
  const best = scores.length ? Math.max(...scores) : 0
  const total = scores.reduce((a, b) => a + b, 0)
  const tierCounts = [0, 0, 0, 0, 0, 0]
  days.forEach((d) => d.answers.forEach((a) => tierCounts[a.tier]++))
  const tierMax = Math.max(1, ...tierCounts)
  const last = []
  for (let n = today - 13; n <= today; n++) if (n >= 1) last.push({ n, rec: state.days[n] })
  const subj = {}
  days.forEach((d) => d.answers.forEach((a) => {
    const p = BY_ID[a.pid]; if (!p) return
    subj[p.subject] = subj[p.subject] || { n: 0, hit: 0, pts: 0 }
    subj[p.subject].n++; if (a.tier) subj[p.subject].hit++; subj[p.subject].pts += a.points
  }))
  const subjRows = Object.entries(subj).sort((a, b) => b[1].pts / b[1].n - a[1].pts / a[1].n)

  return (
    <div>
      <h1 className="page-title">Statistics</h1>
      <section className="card stat-grid">
        <div><b>{days.length}</b><small>Played</small></div>
        <div><b>{current}</b><small>Current streak</small></div>
        <div><b>{max}</b><small>Best streak</small></div>
        <div><b>{avg}</b><small>Average</small></div>
        <div><b>{best}</b><small>Best day</small></div>
        <div><b>{total.toLocaleString()}</b><small>Lifetime quills</small></div>
      </section>

      <section className="card">
        <h2 className="section-title">Last 14 days</h2>
        <div className="spark">
          {last.map(({ n, rec }) => (
            <div key={n} className="spark-col" title={rec ? `#${n}: ${rec.score}` : `#${n}: not played`}>
              <div className="spark-bar" style={{ height: rec ? `${Math.max(4, (rec.score / 700) * 100)}%` : '2px', opacity: rec ? 1 : 0.25 }} />
              <small>{rec ? awardFor(rec.score).emoji : '·'}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="section-title">Answers by rarity</h2>
        {[1, 2, 3, 4, 5, 0].map((t) => (
          <div key={t} className="hbar">
            <span className="hbar-label"><TierChip tier={t} labels={state.settings.labels} /></span>
            <span className="hbar-track"><span className={`hbar-fill t${t}`} style={{ width: `${(tierCounts[t] / tierMax) * 100}%` }} /></span>
            <span className="hbar-num">{tierCounts[t]}</span>
          </div>
        ))}
      </section>

      {subjRows.length > 0 && (
        <section className="card">
          <h2 className="section-title">By subject</h2>
          <table className="table">
            <thead><tr><th>Subject</th><th>Hit rate</th><th>Avg quills</th></tr></thead>
            <tbody>
              {subjRows.map(([s, v]) => (
                <tr key={s}><td>{s}</td><td>{Math.round((v.hit / v.n) * 100)}%</td><td>{Math.round(v.pts / v.n)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="card">
        <h2 className="section-title">Practice</h2>
        <p>{state.practice.rounds} rounds · {state.practice.points.toLocaleString()} quills · best {state.practice.best}</p>
      </section>
    </div>
  )
}

// ---------------------------------------------------------------- Chambers
export function Chambers({ state }) {
  const days = Object.values(state.days).sort((a, b) => a.day - b.day)
  const counts = Object.fromEntries(AWARDS.map((b) => [b.id, 0]))
  days.forEach((d) => counts[awardFor(d.score).id]++)
  const rare = []
  days.forEach((d) => d.answers.forEach((a) => {
    const p = BY_ID[a.pid]
    if (p && a.tier >= 4) rare.push({ day: d.day, p, ans: p.answers[a.idx], tier: a.tier })
  }))
  rare.sort((a, b) => b.tier - a.tier || b.day - a.day)

  return (
    <div>
      <h1 className="page-title">Your chambers</h1>
      <p className="lede">Every ranked day adds one ruling to your shelf. Score 420 or more for a Landmark.</p>
      <section className="card shelf">
        {AWARDS.map((b) => (
          <div key={b.id} className={`plaque ${counts[b.id] ? '' : 'empty'}`}>
            <span className="plaque-emoji" aria-hidden="true">{b.emoji}</span>
            <b>{counts[b.id]}</b>
            <small>{b.name}</small>
          </div>
        ))}
      </section>
      {days.length > 0 ? (
        <section className="card">
          <h2 className="section-title">Every day</h2>
          <div className="docket">
            {days.map((d) => (
              <button key={d.day} className="docket-item" title={`#${d.day} · ${shortDate(d.day)} · ${d.score}`} onClick={() => navigate(`results/${d.day}`)}>
                {awardFor(d.score).emoji}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="card center"><p>Your shelf is empty. Play today’s Dicta to earn your first ruling.</p><button className="btn primary" onClick={() => navigate('play')}>Play</button></section>
      )}
      {rare.length > 0 && (
        <section className="card">
          <h2 className="section-title">Rare finds</h2>
          <ul className="rare">
            {rare.slice(0, 60).map((r, i) => (
              <li key={i}>
                <TierChip tier={r.tier} labels={state.settings.labels} />
                <span><b>{r.ans?.text}</b><small>{r.p.prompt} · #{r.day}</small></span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

// ---------------------------------------------------------------- Friends
export function FriendsBoard({ state, day, compact }) {
  const rows = []
  const me = state.days[day]
  if (me) rows.push({ uid: state.profile.id, name: state.profile.name || 'You', score: me.score, tiers: me.answers.map((a) => a.tier), you: true })
  for (const [uid, f] of Object.entries(state.friends)) {
    const r = f.results?.[day]
    if (r) rows.push({ uid, name: f.name || 'Friend', score: r.s, tiers: r.t })
  }
  rows.sort((a, b) => b.score - a.score)
  if (compact && rows.length <= 1) {
    return (
      <section className="card">
        <h2 className="section-title">Friends</h2>
        <p>Share your result. When friends open your link and share theirs back, you’ll see each other here.</p>
      </section>
    )
  }
  return (
    <section className="card">
      <h2 className="section-title">{compact ? 'Friends today' : `Dicta #${day}`}</h2>
      {rows.length === 0 ? <p>No results for this day yet.</p> : (
        <ol className="leader">
          {rows.map((r, i) => (
            <li key={r.uid} className={r.you ? 'you' : ''}>
              <span className="rank">{i + 1}</span>
              <span className="who">{r.name}{r.you && <small> (you)</small>}</span>
              <Squares tiers={r.tiers} size="sm" />
              <span className="pts">{awardFor(r.score).emoji} {r.score}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export function Friends({ state, today }) {
  const [day, setDay] = useState(today)
  const friends = Object.entries(state.friends)
  return (
    <div>
      <h1 className="page-title">Friends</h1>
      <p className="lede">No public leaderboard — just the people you play with. When a friend shares their result link and you open it, they’re added here. Share yours back so they can see you.</p>
      <div className="day-nav">
        <button className="btn ghost" disabled={day <= 1} onClick={() => setDay(day - 1)}>← Prev</button>
        <span>#{day} · {shortDate(day)}</span>
        <button className="btn ghost" disabled={day >= today} onClick={() => setDay(day + 1)}>Next →</button>
      </div>
      <FriendsBoard state={state} day={day} />
      {friends.length > 0 && (
        <section className="card">
          <h2 className="section-title">People</h2>
          <ul className="people">
            {friends.map(([uid, f]) => (
              <li key={uid}>
                <span><b>{f.name || 'Friend'}</b><small>{Object.keys(f.results || {}).length} shared results</small></span>
                <button className="btn ghost small" onClick={() => {
                  if (!confirm(`Remove ${f.name || 'this friend'}?`)) return
                  setState((s) => { const fr = { ...s.friends }; delete fr[uid]; return { ...s, friends: fr } })
                }}>Remove</button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

export function SharedResult({ state, payload, today }) {
  const r = useMemo(() => decodeResult(payload), [payload])
  const isMe = r && r.uid === state.profile.id
  useEffect(() => {
    // Record the friend's result when the link is opened.
    if (!r || isMe) return
    setState((s) => {
      const f = s.friends[r.uid] || { name: r.name, results: {} }
      return { ...s, friends: { ...s.friends, [r.uid]: { name: r.name || f.name, results: { ...f.results, [r.day]: { s: r.score, t: r.tiers } } } } }
    })
  }, [payload])
  if (!r) {
    return <section className="card center"><h1 className="display">That link looks broken</h1><p>Ask your friend to share it again.</p><button className="btn primary" onClick={() => navigate('')}>Go to Dicta</button></section>
  }
  const played = !!state.days[r.day]
  return (
    <div>
      <section className="card result-hero">
        <p className="eyebrow">Dicta #{r.day} · {prettyDate(r.day)}</p>
        <h1 className="display">{isMe ? 'Your result' : `${r.name || 'A friend'} played Dicta`}</h1>
        <div className="hero-award"><Award score={r.score} big /></div>
        <div className="hero-score"><b>{r.score}</b> quills</div>
        <Squares tiers={r.tiers} size="lg" />
        {!isMe && <p className="fine">Added to your friends board.</p>}
        {r.day === today && !played && <button className="btn primary big" onClick={() => navigate('play')}>Play today’s Dicta to compare</button>}
        {played && <button className="btn primary big" onClick={() => navigate(`results/${r.day}`)}>Compare with your result</button>}
        {r.day < today && !played && <button className="btn primary big" onClick={() => navigate(`archive/${r.day}`)}>Try this day in the archive</button>}
      </section>
    </div>
  )
}

// ---------------------------------------------------------------- Archive
export function Archive({ state, today }) {
  const list = []
  for (let n = today - 1; n >= 1; n--) list.push(n)
  return (
    <div>
      <h1 className="page-title">Archive</h1>
      <p className="lede">Every past Dicta. Replays are practice — they don’t change your score, streak or chambers.</p>
      {list.length === 0 && <section className="card"><p>No past days yet — today is #{today}.</p></section>}
      <ul className="archive">
        {list.map((n) => {
          const ranked = state.days[n]
          const replay = state.archive[n]
          return (
            <li key={n} className="card archive-row">
              <div>
                <b>#{n}</b> <span>{shortDate(n)}</span>
                <small>{promptsForDay(n, BANK).map((p) => p.subject).join(' · ')}</small>
              </div>
              <div className="archive-right">
                {ranked && <span className="pill" title="Ranked score">{awardFor(ranked.score).emoji} {ranked.score}</span>}
                {replay && <span className="pill ghost" title="Best replay">↻ {replay.score}</span>}
                {ranked && <button className="btn ghost small" onClick={() => navigate(`results/${n}`)}>Review</button>}
                <button className="btn small" onClick={() => navigate(`archive/${n}`)}>{ranked || replay ? 'Replay' : 'Play'}</button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// ---------------------------------------------------------------- Settings
export function Settings({ state }) {
  const [code, setCode] = useState('')
  const [toast, setToast] = useState('')
  const s = state.settings
  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 2500) }
  const set = (patch) => setState((st) => ({ ...st, settings: { ...st.settings, ...patch } }))

  async function doExport() {
    const c = exportCode(state)
    try { await navigator.clipboard.writeText(c); flash('Backup code copied') } catch { setCode(c); flash('Copy the code below') }
  }
  function doImport() {
    try {
      const next = importCode(code)
      if (!confirm('Replace everything on this device with the backup?')) return
      replaceState(next)
      setCode('')
      flash('Backup restored')
    } catch (e) { flash(e.message || 'Couldn’t read that code') }
  }
  function doReset() {
    if (!confirm('Erase all Dicta history, streaks, friends and settings on this device?')) return
    if (!confirm('Really erase? This cannot be undone.')) return
    replaceState(freshState())
    flash('Everything erased')
  }

  return (
    <div>
      <h1 className="page-title">Settings</h1>
      <section className="card form">
        <label className="field">
          <span>Display name</span>
          <input value={state.profile.name} maxLength={24} placeholder="Shown on friends’ boards"
            onChange={(e) => setState((st) => ({ ...st, profile: { ...st.profile, name: e.target.value.slice(0, 24) } }))} />
        </label>
        <div className="field">
          <span>Rarity labels</span>
          <div className="seg">
            <button className={s.labels === 'us' ? 'on' : ''} onClick={() => set({ labels: 'us' })}>US · 1L → Justice</button>
            <button className={s.labels === 'uk' ? 'on' : ''} onClick={() => set({ labels: 'uk' })}>UK · Trainee → Judge</button>
          </div>
          <small className="fine">Points and accepted answers are identical — only the names change.</small>
        </div>
        <div className="field">
          <span>Theme</span>
          <div className="seg">
            {['system', 'light', 'dark'].map((t) => <button key={t} className={s.theme === t ? 'on' : ''} onClick={() => set({ theme: t })}>{t[0].toUpperCase() + t.slice(1)}</button>)}
          </div>
        </div>
      </section>

      <section className="card form">
        <h2 className="section-title">Move to another device</h2>
        <p>Dicta keeps everything on this device — no account, no tracking. Copy a backup code here and paste it on your other device to bring your streak, chambers and friends along.</p>
        <button className="btn" onClick={doExport}>Copy backup code</button>
        <label className="field">
          <span>Restore from code</span>
          <textarea rows={3} value={code} onChange={(e) => setCode(e.target.value)} placeholder="DICTA1.…" />
        </label>
        <button className="btn" disabled={!code.trim()} onClick={doImport}>Restore</button>
      </section>

      <section className="card form danger">
        <h2 className="section-title">Danger zone</h2>
        <button className="btn danger" onClick={doReset}>Erase all data on this device</button>
      </section>

      <section className="card">
        <h2 className="section-title">About the question bank</h2>
        <p>{BANK.length} prompts and {BANK.reduce((n, p) => n + p.answers.length, 0).toLocaleString()} accepted answers across {SUBJECTS.length} subjects: {SUBJECTS.join(', ')}.</p>
      </section>
      <Toast msg={toast} />
    </div>
  )
}

// ---------------------------------------------------------------- FAQ
const FAQ = [
  ['What is Dicta?', 'A daily law game. Everyone gets the same seven open-answer prompts — “Name a hearsay exception”, “Name a landmark Supreme Court case” — with thirty seconds each. Any accepted answer scores; rarer ones score more.'],
  ['Who is it for?', 'Law students, lawyers, paralegals, judges, bar-exam survivors and anyone who watches too many courtroom dramas. The bank leans on U.S. law, with English common-law classics mixed in.'],
  ['How does scoring work?', 'Each accepted answer has an editorial rarity tier: 1L (10 quills), 3L (25), Associate (45), Partner (70) and Justice (100). UK players can switch the labels to Trainee → Judge; the points are identical. A perfect day is 700.'],
  ['What are the rulings?', 'Your day’s quills earn a ruling: Summons (any score), Casebook (100+), Gavel (200+), Scales of Justice (300+) or Landmark (420+). A score of zero is Dismissed. Every ranked day adds its ruling to your chambers.'],
  ['How forgiving is the answer box?', 'Capitalisation, punctuation, “v.” vs “vs”, filler like “the” or “doctrine”, and small typos are all forgiven. You can name a case by either party (“Palsgraf”, “Baxendale”) and use common abbreviations (IIED, RAP, FOIA). Numbers have to be exact: the 13th Amendment is not the 14th.'],
  ['When is a new Dicta released?', 'Every day at midnight New York time. The first attempt is ranked. Practice rounds and archive replays are unlimited and never touch your score or streak.'],
  ['Do new prompts get added?', 'Yes, continually. New prompts are written and fact-checked ahead of time and released a couple at a time, so most days include something you’ve never seen, marked “New”. Past days never change: the archive shows exactly what everyone played.'],
  ['What if I close the tab mid-game?', 'Your ranked game is saved, but the clock keeps running — so you can’t pause to look something up. Come back and pick up at the next prompt.'],
  ['Do I need an account?', 'No. Everything stays on your device. To move devices, copy a backup code in Settings and paste it on the other device.'],
  ['How do friends work?', 'Share your result link. When a friend opens it, you appear on their friends board for that day; when they share back, they appear on yours. Friends see scores and rarity squares, never your answers.'],
  ['I think an answer is wrong (or missing).', 'Every prompt shows the full list of accepted answers after you play. The bank is curated by hand; tiers are editorial judgments, not polls. If something is wrong, tell us — corrections make the game better.'],
  ['Is this legal advice?', 'No. Dicta is a game, not legal advice. Law varies by jurisdiction and changes over time, and the answers here are simplified for play. Don’t rely on them for anything real, and never type confidential client information into an answer box.'],
]
export function Faq() {
  return (
    <div>
      <h1 className="page-title">Questions from the bench</h1>
      <ol className="faq">
        {FAQ.map(([q, a], i) => (
          <li key={i} className="card">
            <span className="faq-n">{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{q}</h3><p>{a}</p></div>
          </li>
        ))}
      </ol>
      <div className="row-actions"><button className="btn primary big" onClick={() => navigate('play')}>Play today’s Dicta</button></div>
    </div>
  )
}
