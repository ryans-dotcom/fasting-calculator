// The game page: pre-roll, the sealed game frame, saves, votes, full screen.
import { prepare, runBreak } from './preroll.js'

const $ = (sel, root = document) => root.querySelector(sel)
const data = JSON.parse($('#game-data').textContent)
const cabinet = $('[data-cabinet]')
const stage = $('[data-stage]')
const cover = $('[data-cover]')
const playButton = $('[data-play]')
const saveKey = `save:${data.id}`
let frame = null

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
  frame?.remove()
  frame = makeFrame(data.frame)
  frame.className = 'game'
  // Saves travel in the frame's name: it is the one thing a sealed page can read immediately.
  frame.name = JSON.stringify({ ip: 1, save: data.isolated ? {} : read(saveKey, {}) })
  stage.classList.add('is-loading')
  stage.append(frame)
  const ready = () => { stage.classList.remove('is-loading'); frame.focus() }
  frame.addEventListener('load', ready, { once: true })
  setTimeout(ready, 15000)
}

addEventListener('message', (e) => {
  if (!frame || e.source !== frame.contentWindow || typeof e.data !== 'object' || !e.data) return
  if (e.data.t === 'ip:ready') stage.classList.remove('is-loading')
  if (e.data.t === 'ip:save' && e.data.data && typeof e.data.data === 'object') {
    const text = JSON.stringify(e.data.data)
    if (text.length < 1_500_000) { try { localStorage.setItem(saveKey, text) } catch { /* storage full */ } }
  }
})

let playing = false
playButton.addEventListener('click', async () => {
  if (playing) return
  playing = true
  cover.classList.add('is-leaving')
  if (matchMedia('(pointer: coarse) and (max-width: 1023px)').matches) goFull()
  const breaks = await runBreak(data.preroll, stage, data.title)
  cover.remove()
  mount()
  for (const b of document.querySelectorAll('[data-restart], [data-fullscreen]')) b.disabled = false
  write('recent', [{ slug: data.slug, title: data.title, cover: data.cover }, ...read('recent', []).filter((g) => g.slug !== data.slug)].slice(0, 12))
  if (data.live) {
    post('/play', { game: data.id, breaks }).catch(() => {})
    dispatchEvent(new CustomEvent('site:event', { detail: 'Play' }))
  }
})

$('[data-restart]').addEventListener('click', () => mount())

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
  ;(root.requestFullscreen?.({ navigationUI: 'hide' }) ?? Promise.reject())
    .then(() => data.orientation !== 'any' && screen.orientation?.lock?.(data.orientation))
    .catch(() => {})
  frame?.focus()
}
function leaveFull() {
  document.body.classList.remove('is-full')
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
}
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) document.body.classList.remove('is-full') })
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
    toast('Thank you. We will look at it.')
  } catch (err) {
    $('.dialog__msg', dialog).textContent = err.message
  }
})
