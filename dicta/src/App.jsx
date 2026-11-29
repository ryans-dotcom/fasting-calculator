import { useCallback, useEffect, useMemo, useState } from 'react'
import { BANK } from './data/index.js'
import { dayNumber, promptsForDay, practicePrompts, PER_DAY } from './lib/daily.js'
import { scoreAnswers } from './lib/scoring.js'
import { useStore, setState } from './store.js'
import { useRoute, navigate } from './router.js'
import Game, { newSession } from './components/Game.jsx'
import Results from './components/Results.jsx'
import { Home, Stats, Chambers, Friends, SharedResult, Archive, Settings, Faq } from './components/pages.jsx'
import { Modal } from './components/ui.jsx'

function useToday() {
  const [today, setToday] = useState(dayNumber())
  useEffect(() => {
    const t = setInterval(() => setToday(dayNumber()), 15000)
    const vis = () => setToday(dayNumber())
    document.addEventListener('visibilitychange', vis)
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', vis) }
  }, [])
  return today
}

function makeRecord(day, answers) {
  return { day, answers, score: scoreAnswers(answers), completedAt: Date.now() }
}

// A ranked game left unfinished on a previous day is closed out: unanswered prompts count as misses.
function closeStaleGame(state, today) {
  const ip = state.inProgress
  if (!ip || ip.day >= today) return state
  if (ip.phase === 'intro' || state.days[ip.day]) return { ...state, inProgress: null }
  const answers = ip.answers.slice()
  for (let i = answers.length; i < ip.ids.length; i++) {
    answers.push({ pid: ip.ids[i], guess: null, idx: -1, tier: 0, points: 0, wrong: i === ip.qIndex ? ip.wrong : [], ms: 30000 })
  }
  return { ...state, inProgress: null, days: { ...state.days, [ip.day]: makeRecord(ip.day, answers) } }
}

function useTheme(theme) {
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', theme)
  }, [theme])
}

let lastPractice = null

export default function App() {
  const state = useStore()
  const route = useRoute()
  const today = useToday()
  useTheme(state.settings.theme)

  useEffect(() => {
    const next = closeStaleGame(state, today)
    if (next !== state) setState(next)
  }, [today])

  const [seg0, seg1, seg2] = route.split('/')
  let page
  if (seg0 === '' ) page = <Home state={state} today={today} />
  else if (seg0 === 'play') page = <DailyGame state={state} day={today} />
  else if (seg0 === 'results') {
    const n = Number(seg1)
    page = <Results state={state} kind="daily" day={n} record={state.days[n]} today={today} />
  } else if (seg0 === 'archive' && seg1 && seg2 === 'results') {
    const n = Number(seg1)
    page = <Results state={state} kind="archive" day={n} record={state.archive[n]?.last} today={today} />
  } else if (seg0 === 'archive' && seg1) page = <ArchiveGame key={seg1} state={state} day={Number(seg1)} today={today} />
  else if (seg0 === 'archive') page = <Archive state={state} today={today} />
  else if (seg0 === 'practice' && seg1 === 'results') page = <Results state={state} kind="practice" day={today} record={lastPractice} today={today} />
  else if (seg0 === 'practice') page = <PracticeGame key={route + (lastPractice?.completedAt || '')} state={state} today={today} />
  else if (seg0 === 'stats') page = <Stats state={state} today={today} />
  else if (seg0 === 'chambers' || seg0 === 'parliament') page = <Chambers state={state} />
  else if (seg0 === 'friends') page = <Friends state={state} today={today} />
  else if (seg0 === 'settings') page = <Settings state={state} />
  else if (seg0 === 'faq') page = <Faq />
  else if (seg0 === 'r' && seg1) page = <SharedResult state={state} payload={seg1} today={today} />
  else page = <section className="card center"><h1 className="display">Objection — not found</h1><button className="btn primary" onClick={() => navigate('')}>Home</button></section>

  const inGame = ['play', 'practice'].includes(seg0) && seg1 !== 'results' || (seg0 === 'archive' && seg1 && seg2 !== 'results')
  const closeIntro = useCallback(() => setState((s) => ({ ...s, settings: { ...s.settings, seenIntro: true } })), [])

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => navigate('')} aria-label="Dicta home">
          <span className="brand-mark" aria-hidden="true">§</span><span>Dicta</span>
        </button>
        <nav className="topnav" aria-label="Main">
          <NavLink to="stats" label="Stats" icon="📊" route={seg0} />
          <NavLink to="chambers" label="Chambers" icon="🏛️" route={seg0} />
          <NavLink to="friends" label="Friends" icon="🤝" route={seg0} />
          <NavLink to="faq" label="FAQ" icon="❓" route={seg0} />
          <NavLink to="settings" label="Settings" icon="⚙️" route={seg0} />
        </nav>
      </header>
      <main className={`main ${inGame ? 'in-game' : ''}`}>{page}</main>
      {!inGame && (
        <footer className="footer">
          <p><b>It’s a game, not legal advice.</b> Never enter confidential client information.</p>
          <p><a href="#/faq">How Dicta works</a> · <a href="#/archive">Archive</a> · <a href="#/settings">Settings</a></p>
        </footer>
      )}
      {!state.settings.seenIntro && seg0 === '' && (
        <Modal title="Welcome to Dicta" onClose={closeIntro}>
          <ol className="howto">
            <li><b>Seven prompts a day</b>, the same for everyone — like “Name an intentional tort”.</li>
            <li><b>Thirty seconds each.</b> Type any correct answer; wrong guesses are free.</li>
            <li><b>Rarer answers score more.</b> “Battery” is a 1L answer. “Alienation of affections” is a Justice answer.</li>
            <li><b>Earn a ruling</b> each day, from Summons to Landmark, and fill your chambers. 🏛️</li>
          </ol>
          <button className="btn primary big" onClick={() => { closeIntro(); navigate('play') }}>Play today’s Dicta</button>
          <button className="btn ghost" onClick={closeIntro}>Look around first</button>
        </Modal>
      )}
    </div>
  )
}

function NavLink({ to, label, icon, route }) {
  return (
    <a href={`#/${to}`} className={`navlink ${route === to ? 'on' : ''}`} aria-current={route === to ? 'page' : undefined}>
      <span aria-hidden="true">{icon}</span><span className="navlabel">{label}</span>
    </a>
  )
}

function DailyGame({ state, day }) {
  const prompts = useMemo(() => promptsForDay(day, BANK), [day])
  const fresh = useMemo(() => newSession('daily', day, prompts), [day, prompts])
  useEffect(() => { if (state.days[day]) navigate(`results/${day}`) }, [state.days[day]])
  if (state.days[day]) return null
  const session = state.inProgress && state.inProgress.day === day ? state.inProgress : fresh
  const setSession = (s) => setState((st) => ({ ...st, inProgress: s }))
  const onFinish = (answers) => {
    setState((st) => ({ ...st, inProgress: null, days: { ...st.days, [day]: makeRecord(day, answers) } }))
    navigate(`results/${day}`)
  }
  return <Game session={session} setSession={setSession} prompts={prompts} labels={state.settings.labels}
    title={`Dicta #${day} · ranked`} onFinish={onFinish} onQuit={() => navigate('')} />
}

function ArchiveGame({ state, day, today }) {
  const valid = Number.isInteger(day) && day >= 1 && day < today
  const prompts = useMemo(() => (valid ? promptsForDay(day, BANK) : []), [day, valid])
  const [session, setSession] = useState(() => newSession('archive', day, prompts))
  if (!valid) return <section className="card center"><h1 className="display">That day isn’t in the archive</h1><button className="btn primary" onClick={() => navigate('archive')}>Archive</button></section>
  const onFinish = (answers) => {
    const rec = makeRecord(day, answers)
    setState((st) => {
      const prev = st.archive[day]
      return { ...st, archive: { ...st.archive, [day]: { score: Math.max(prev?.score || 0, rec.score), last: rec } } }
    })
    navigate(`archive/${day}/results`)
  }
  return <Game session={session} setSession={setSession} prompts={prompts} labels={state.settings.labels}
    title={`Dicta #${day} · archive replay`} onFinish={onFinish} onQuit={() => navigate('archive')} />
}

function PracticeGame({ state, today }) {
  const [prompts] = useState(() => practicePrompts(BANK, today, PER_DAY, Date.now()))
  const [session, setSession] = useState(() => newSession('practice', today, prompts))
  const onFinish = (answers) => {
    lastPractice = makeRecord(today, answers)
    setState((st) => ({ ...st, practice: {
      rounds: st.practice.rounds + 1,
      points: st.practice.points + lastPractice.score,
      best: Math.max(st.practice.best, lastPractice.score),
    } }))
    navigate('practice/results')
  }
  return <Game session={session} setSession={setSession} prompts={prompts} labels={state.settings.labels}
    title="Practice round" onFinish={onFinish} onQuit={() => navigate('')} />
}

