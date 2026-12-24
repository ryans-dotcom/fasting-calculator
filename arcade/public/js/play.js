// The game page: pre-roll, the sealed game frame, saves, votes, full screen.
import { fitFrame, makePad } from './fit.js'
import { prepare, runBreak } from './preroll.js'

const $ = (sel, root = document) => root.querySelector(sel)
const data = JSON.parse($('#game-data').textContent)
const cabinet = $('[data-cabinet]')
const stage = $('[data-stage]')
const cover = $('[data-cover]')
const playButton = $('[data-play]')
const saveKey = `save:${data.id}`
const touch = matchMedia('(pointer: coarse)')
let frame = null
let fit = null

const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage full or blocked */ } }

const post = async (path, body, method = 'POST') => {
  const res = await fetch(`/api${path}`, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const out = res.status === 204 ? {} : await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(out.error ?? 'That did not work. Please try again.')
  return out
}

function toast(text) {
  $('.toast')?.remove()
  const t = Object.assign(document.createElement('p'), { className: 'toast', textContent: text, role: 'status' })
  document.body.append(t)
  setTimeout(() => t.remove(), 3200)
}

/* ---------- starting the game ---------- */

function makeFrame(src) {
  const f = document.createElement('iframe')
  f.setAttribute('sandbox', data.sandbox)
  f.allow = data.allow
  f.title = data.title
  f.src = src
  return f
}

// Fetch the game's files quietly while the visitor reads or watches the break.
if (data.warm) {
  const warm = () => {
    const f = makeFrame(data.warm)
    f.hidden = true
    f.tabIndex = -1
    document.body.append(f)
  }
  addEventListener('load', () => (window.requestIdleCallback ?? setTimeout)(warm))
}
prepare(data.preroll)

function mount() {
  fit?.stop()
  $('.screen', stage)?.remove()
  $('.pad', stage)?.remove()
  const screen = Object.assign(document.createElement('div'), { className: 'screen' })
  frame = makeFrame(data.frame)
  frame.className = 'game'
  // Saves travel in the frame's name: it is the one thing a sealed page can read immediately.
  // "watch" names the number on the game's screen that counts for the leaderboard, if that is how it scores.
  frame.name = JSON.stringify({ ip: 1, save: data.isolated ? {} : read(saveKey, {}), watch: data.score?.key.startsWith('@') ? data.score.key.slice(1) : undefined })
  stage.classList.add('is-loading')
  screen.append(frame)
  stage.append(screen)
  stage.classList.toggle('has-pad', !!data.pad)
  if (data.pad) stage.append(makePad(data.pad, (code, down) => frame.contentWindow.postMessage({ t: 'ip:key', code, down }, '*')))
  fit = fitFrame(screen, frame)
  const ready = () => { stage.classList.remove('is-loading'); frame.focus() }
  frame.addEventListener('load', ready, { once: true })
  setTimeout(ready, 15000)
}

addEventListener('message', (e) => {
  if (!frame || e.source !== frame.contentWindow || typeof e.data !== 'object' || !e.data) return
  if (e.data.t === 'ip:ready') stage.classList.remove('is-loading')
  if (e.data.t === 'ip:size') {
    fit.size(e.data)
    if (e.data.w > e.data.h * 1.2) hintTurn('landscape')
  }
  if (e.data.t === 'ip:score') tookScore(e.data)
  if (e.data.t === 'ip:save' && e.data.data && typeof e.data.data === 'object') {
    const text = JSON.stringify(e.data.data)
    if (text.length < 1_500_000) { try { localStorage.setItem(saveKey, text) } catch { /* storage full */ } }
  }
})

/** Games rated 17+ ask once per browser before they start. */
const grownUp = () =>
  new Promise((resolve) => {
    if (!data.mature || read('is17', false)) return resolve(true)
    const box = document.createElement('div')
    box.className = 'gate'
    box.setAttribute('role', 'alertdialog')
    box.setAttribute('aria-label', 'Age check')
    box.innerHTML = '<p>This game is rated Mature 17+.</p><button type="button" class="btn btn--ticket">I am 17 or older</button><button type="button" class="btn">Go back</button>'
    const [yes, no] = box.querySelectorAll('button')
    yes.onclick = () => { write('is17', true); box.remove(); resolve(true) }
    no.onclick = () => { box.remove(); resolve(false) }
    stage.append(box)
    yes.focus()
  })

let playing = false
playButton.addEventListener('click', async () => {
  if (playing) return
  playing = true
  if (!(await grownUp())) return (playing = false)
  cover.classList.add('is-leaving')
  if (touch.matches) goFull()
  const breaks = await runBreak(data.preroll, stage, data.title)
  cover.remove()
  mount()
  if (data.orientation !== 'any') hintTurn(data.orientation)
  for (const b of document.querySelectorAll('[data-restart], [data-fullscreen]')) b.disabled = false
  write('recent', [{ slug: data.slug, title: data.title, cover: data.cover }, ...read('recent', []).filter((g) => g.slug !== data.slug)].slice(0, 12))
  if (data.live) {
    post('/play', { game: data.id, breaks }).catch(() => {})
    dispatchEvent(new CustomEvent('site:event', { detail: 'Play' }))
  }
})

$('[data-restart]').addEventListener('click', () => mount())

/** iPhones do not let a page turn the screen, so ask the player once. */
let hinted = false
function hintTurn(shape) {
  if (hinted || !touch.matches || matchMedia(`(orientation: ${shape})`).matches || Math.min(innerWidth, innerHeight) > 600) return
  hinted = true
  setTimeout(() => !matchMedia(`(orientation: ${shape})`).matches && toast(shape === 'landscape' ? 'Turn your phone sideways for a bigger picture' : 'Hold your phone upright for a bigger picture'), 900)
}

/* ---------- high scores ---------- */

// The game says "ip:score"; this page decides whether it is worth sending. Players without an
// account keep their best here, and it goes up by itself the first time they come back logged in.
const board = $('[data-board]')
const better = (a, b) => b === undefined || (data.score.low ? a < b : a > b)
let waiting
let sendTimer = 0
let sentBest
function tookScore({ score, key, old }) {
  if (!data.score || !data.live || !Number.isFinite(score) || (data.score.low ? score <= 0 : score === 0)) return
  // Scores read from a game's saved data only count when they come from the field its creator picked.
  if (key !== undefined && key !== data.score.key) return
  // A best from an earlier visit counts for the all-time board, not for this week.
  if (old) return void (data.loggedIn && post(`/games/${data.id}/score`, { score, old: true }).then(drawBoards).catch(() => {}))
  if (!better(score, waiting)) return
  waiting = score
  clearTimeout(sendTimer)
  sendTimer = setTimeout(settle, 1200)
}
async function settle() {
  const score = waiting
  waiting = undefined
  if (score === undefined || !better(score, sentBest)) return
  if (!data.loggedIn) return keepForLater(score)
  sentBest = score
  try {
    const now = await post(`/games/${data.id}/score`, { score })
    drawBoards(now)
    if (now.best) toast(now.week.me ? `New best: ${now.score}. You are number ${now.week.me.rank} this week.` : `New best: ${now.score}`)
  } catch (e) {
    sentBest = undefined
    toast(e.message)
  }
}
const showScore = (n) => {
  const { unit } = data.score
  if (/^(s|sec|secs|seconds?|time)$/i.test(unit)) {
    const m = Math.floor(n / 60)
    const s = Math.round((n - m * 60) * 10) / 10
    return m ? `${m}:${s < 10 ? '0' : ''}${s}` : `${s} s`
  }
  return `${n.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${unit}`.trim()
}
function keepForLater(score) {
  const kept = read('scores', {})
  if (!better(score, kept[data.id]?.score)) return
  write('scores', { ...kept, [data.id]: { score, slug: data.slug, title: data.title, at: Date.now() } })
  noteKept(score)
  toast(`Your score: ${showScore(score)}. Log in to put it on the leaderboard.`)
}
function noteKept(score) {
  const note = $('[data-board-note]')
  const link = (href, text) => Object.assign(document.createElement('a'), { href: `${href}?next=/game/${data.slug}`, textContent: text })
  note.replaceChildren(`Your score of ${showScore(score)} is waiting. `, link('/signup', 'Create a free account'), ' or ', link('/login', 'log in'), ' and it goes on the board.')
  note.classList.add('is-waiting')
}
if (data.score) {
  const kept = read('scores', {})
  const mine = kept[data.id]?.score
  if (mine !== undefined && !data.loggedIn) noteKept(mine)
  if (mine !== undefined && data.loggedIn) {
    const week = (t) => Math.floor((t / 1000 - 345600) / 604800)
    post(`/games/${data.id}/score`, { score: mine, old: week(kept[data.id].at) !== week(Date.now()) })
      .then((now) => {
        delete kept[data.id]
        write('scores', kept)
        drawBoards(now)
        toast(`Your score of ${now.score} is on the leaderboard.`)
      })
      .catch(() => {})
  }
  for (const b of board.querySelectorAll('[data-board-tab]')) {
    b.addEventListener('click', () => {
      for (const o of board.querySelectorAll('[data-board-tab]')) o.setAttribute('aria-pressed', String(o === b))
      for (const p of board.querySelectorAll('[data-board-panel]')) p.hidden = p.dataset.boardPanel !== b.dataset.boardTab
    })
  }
  board.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-remove-score]')
    if (!b) return
    if (b.textContent !== 'Remove it?') return (b.textContent = 'Remove it?')
    try { drawBoards(await post(`/games/${data.id}/score/${b.dataset.removeScore}`, undefined, 'DELETE')) } catch (err) { toast(err.message) }
  })
}
function drawBoards(now) {
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n }
  for (const k of ['week', 'all']) {
    const { top, me } = now[k]
    const list = el('ol', { className: 'board__list' }, ...top.map((l, i) => {
      const li = el('li', { className: l.mine ? 'is-me' : '' }, el('b', {}, String(i + 1)), el('a', { href: `/by/${l.name}` }, l.name), el('strong', {}, l.score))
      if (data.score.canRemove) { const b = el('button', { type: 'button', className: 'linklike' }, 'Remove'); b.dataset.removeScore = l.name; li.append(b) }
      return li
    }))
    const panel = $(`[data-board-panel="${k}"]`, board)
    panel.replaceChildren(top.length ? list : el('p', { className: 'board__empty' }, 'No scores yet. Be the first.'))
    if (me && !top.some((l) => l.mine)) panel.append(el('p', { className: 'board__me' }, `You are number ${me.rank} with ${me.score}.`))
  }
}

/* ---------- full screen ---------- */

// The whole page goes full screen and the stage is stretched over it. That way a network's
// ad, which is drawn on the page and not inside the stage, stays visible too. It also works
// on iPhones, which do not allow real full screen.
const exit = Object.assign(document.createElement('button'), { className: 'exitfull', type: 'button', textContent: 'Exit' })
exit.addEventListener('click', leaveFull)
cabinet.append(exit)

function goFull() {
  document.body.classList.add('is-full')
  const root = document.documentElement
  const ask = root.requestFullscreen ?? root.webkitRequestFullscreen // older iPads only know the second name
  Promise.resolve()
    .then(() => (ask ? ask.call(root, { navigationUI: 'hide' }) : Promise.reject()))
    .then(() => data.orientation !== 'any' && screen.orientation?.lock?.(data.orientation))
    .catch(() => {})
  frame?.focus()
}
function leaveFull() {
  document.body.classList.remove('is-full')
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
  else if (document.webkitFullscreenElement) document.webkitExitFullscreen()
}
for (const t of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(t, () => { if (!document.fullscreenElement && !document.webkitFullscreenElement) document.body.classList.remove('is-full') })
$('[data-fullscreen]').addEventListener('click', goFull)

/* ---------- votes, favorites, sharing, reports ---------- */

const votes = [...document.querySelectorAll('[data-vote]')]
let mine = data.vote ?? read('votes', {})[data.id] ?? 0
const showVote = () => votes.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.vote) === mine)))
showVote()
for (const b of votes) {
  b.addEventListener('click', async () => {
    const before = mine
    mine = Number(b.dataset.vote) === mine ? 0 : Number(b.dataset.vote)
    showVote()
    try {
      const now = await post(`/games/${data.id}/vote`, { value: mine })
      $('[data-likes]').textContent = now.likes
      $('[data-dislikes]').textContent = now.dislikes
      write('votes', { ...read('votes', {}), [data.id]: mine })
    } catch (e) {
      mine = before
      showVote()
      toast(e.message)
    }
  })
}

const heart = $('[data-favorite]')
heart.addEventListener('click', async () => {
  if (!data.loggedIn) return (location.href = `/login?next=/game/${data.slug}`)
  const on = heart.getAttribute('aria-pressed') !== 'true'
  heart.setAttribute('aria-pressed', String(on))
  try {
    await post(`/games/${data.id}/favorite`, { on })
    toast(on ? 'Saved to your favorites' : 'Removed from your favorites')
  } catch (e) {
    heart.setAttribute('aria-pressed', String(!on))
    toast(e.message)
  }
})

$('[data-share]').addEventListener('click', async () => {
  const url = location.origin + location.pathname
  if (navigator.share && matchMedia('(pointer: coarse)').matches) return navigator.share({ title: data.title, url }).catch(() => {})
  await navigator.clipboard.writeText(url)
  toast('Link copied')
})

const dialog = $('[data-report]')
$('[data-report-open]').addEventListener('click', () => dialog.showModal())
$('form', dialog).addEventListener('submit', async (e) => {
  if (e.submitter?.value !== 'send') return
  e.preventDefault()
  const form = new FormData(e.target)
  try {
    await post(`/games/${data.id}/report`, { reason: form.get('reason'), detail: form.get('detail') })
    dialog.close()
    e.target.reset()
    toast('Thank you. A person will look at it.')
  } catch (err) {
    $('.dialog__msg', dialog).textContent = err.message
  }
})
