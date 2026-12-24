// The frame around the site: who you are, which page you see, what to try, and your notes.
import { dataUrl, forgetPictures, gamePage, picture, sitePage } from './pages.js'
import { PASSWORD, PEOPLE, seed } from './seed.js'
import { openSite, ORIGIN } from './site.js'
import { THINGS } from './things.js'

const $ = (id) => document.getElementById(id)
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e }
const text = (data) => new TextDecoder().decode(data)
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* only a convenience */ } }
const { SAMPLES, PASTE } = globalThis.IP_FILES
const START = { visitor: '/', player: '/leaderboards', creator: '/dashboard', owner: '/admin' }

let site
let who = 'visitor'
let size = 'computer'
let frame
let people
let trouble = [] // errors from the site or its pages, added to notes by themselves

/* ---------- starting ---------- */

const step = (say, part) => { $('wait-text').textContent = `${say}…`; $('wait-bar').style.width = `${part * 100}%`; return new Promise((r) => setTimeout(r, 20)) }
const shout = console.error
console.error = (...a) => { trouble.push(`Server: ${a.map((x) => x?.stack?.split('\n').slice(0, 2).join(' ') ?? x).join(' ')}`.slice(0, 400)); shout(...a) }

async function open() {
  $('wait').hidden = false
  await step('Loading the site’s own code', 0.2)
  people = Object.fromEntries(Object.keys(PEOPLE).map((k) => [k, { url: START[k], back: [], storage: {}, y: 0 }]))
  forgetPictures()
  site = await openSite()
  const samples = Object.fromEntries(Object.entries(SAMPLES).map(([k, v]) => [k, { html: v.html, cover: Uint8Array.from(atob(v.cover), (c) => c.charCodeAt(0)) }]))
  await seed(site, samples, step)
  $('wait').hidden = true
}

/* ---------- showing pages ---------- */

let trip = 0
async function show({ url, body, replace, y = 0, isBack } = {}) {
  const me = ++trip
  const role = who
  const p = people[role]
  $('stage').classList.add('is-going')
  quiet()
  const to = new URL(url ?? p.url, ORIGIN)
  let html
  let res
  if (to.pathname.startsWith('/g/')) {
    // A game's own file opened by itself, such as from the review page.
    html = `<!DOCTYPE html><head><style>html,body,iframe{margin:0;width:100%;height:100%;border:0;display:block;background:#1d1640}</style></head><body><iframe sandbox="allow-scripts allow-pointer-lock allow-forms"></iframe><script>document.querySelector("iframe").src=${JSON.stringify(to.pathname)}</script></body>`
    res = { url: to.href }
  } else {
    res = await site.visit(role, to.href, body === undefined ? {} : { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body })
    if (res.outside) return void ($('stage').classList.remove('is-going'), leave(res.url))
    html = text(res.body)
    if (!/^text\/html/.test(res.headers['content-type'] ?? '')) html = `<!DOCTYPE html><head></head><body><pre></pre></body>`
  }
  if (me !== trip) return
  if (!isBack && !replace && res.url !== p.url) p.back.push({ url: p.url, y: p.y })
  Object.assign(p, { url: res.url + (to.hash && !res.url.includes('#') ? to.hash : ''), y })
  const touch = size !== 'computer' || matchMedia('(pointer: coarse)').matches
  const page = await sitePage(site, role, html, { url: new URL(p.url, ORIGIN).href, storage: p.storage, cookie: site.cookiesFor(role), touch, pictured: size !== 'computer', y })
  if (me !== trip) return
  const next = el('iframe', { title: 'The site', srcdoc: page })
  next.setAttribute('sandbox', 'allow-scripts allow-forms allow-pointer-lock allow-modals')
  next.allow = 'autoplay; fullscreen; gamepad; clipboard-write'
  frame?.remove()
  frame = next
  $('device').append(frame)
  setTimeout(() => $('stage').classList.remove('is-going'), 1500)
  const { pathname, search } = new URL(p.url, ORIGIN)
  $('where').value = decodeURI(pathname + search)
  $('back').disabled = !p.back.length
  whoami(html)
}

function whoami(html) {
  const name = new DOMParser().parseFromString(html, 'text/html').querySelector('.top__account[href="/dashboard"] span')?.textContent
  const mine = PEOPLE[who]
  $('as').replaceChildren(name ? `Logged in as ${name}` : 'Not logged in')
  if (!name && mine.email) {
    const b = el('button', { type: 'button', textContent: `Log in as ${mine.name}` })
    b.onclick = () => show({ url: '/login', body: new URLSearchParams({ email: mine.email, password: PASSWORD }).toString() })
    $('as').append(' ', b)
  }
}

addEventListener('message', async (e) => {
  const m = e.data
  if (!frame || e.source !== frame.contentWindow || m?.ip !== 1) return
  const p = people[who]
  const reply = async (work) => {
    try { frame.contentWindow?.postMessage({ ipBack: m.id, value: await work }, '*') } catch (err) { e.source?.postMessage({ ipBack: m.id, error: String(err.message ?? err) }, '*') }
  }
  if (m.do === 'go') { p.y = m.y ?? 0; show({ url: m.url, body: m.body, replace: m.replace }) }
  if (m.do === 'fetch') reply(site.visit(who, m.url, { method: m.method, headers: m.headers, body: m.body }))
  if (m.do === 'picture') reply(picture(site, who, m.url))
  if (m.do === 'game') reply(gamePage(site, who, m.url))
  if (m.do === 'store') m.value === null ? delete p.storage[m.key] : (p.storage[m.key] = m.value)
  if (m.do === 'cookie') site.keepCookie(who, m.value)
  if (m.do === 'leave') leave(m.url)
  if (m.do === 'shown') $('stage').classList.remove('is-going')
  if (m.do === 'error' && !/ResizeObserver/.test(m.text)) trouble.push(`Page: ${m.text}`.slice(0, 300))
})

let sayTimer
function say(...parts) {
  quiet()
  $('stage').append(el('p', { className: 'say', role: 'status' }, ...parts))
  sayTimer = setTimeout(quiet, 7000)
}
function quiet() { clearTimeout(sayTimer); $('stage').querySelector('.say')?.remove() }
function leave(url) {
  const safe = /^https?:/.test(url)
  say('That link goes to another website: ', safe ? el('a', { href: url, target: '_blank', rel: 'noopener', textContent: new URL(url).host }) : el('b', { textContent: url }))
}

/* ---------- the bar ---------- */

function become(next) {
  who = next
  document.documentElement.dataset.who = who
  for (const b of $('roles').children) b.setAttribute('aria-pressed', String(b.dataset.who === who))
  side()
  return show({ url: people[who].url, isBack: true, y: people[who].y })
}
for (const [k, v] of Object.entries(PEOPLE)) {
  const b = el('button', { type: 'button', textContent: v.label })
  b.dataset.who = k
  b.onclick = () => k !== who && become(k)
  $('roles').append(b)
}
$('back').onclick = () => { const last = people[who].back.pop(); if (last) show({ ...last, isBack: true }) }
$('home').onclick = () => show({ url: '/' })
$('address').onsubmit = (e) => {
  e.preventDefault()
  const v = $('where').value.trim().replace(/^https?:\/\/[^/]+/, '')
  $('where').blur()
  show({ url: v.startsWith('/') ? v : `/${v}` })
}
function fit() {
  const [w, h] = size === 'phone' ? [410, 800] : size === 'tablet' ? [840, 1120] : [0, 0]
  const box = $('stage')
  $('device').style.transform = w ? `scale(${Math.min(1, (box.clientWidth - 24) / w, (box.clientHeight - 24) / h)})` : ''
}
const watching = new ResizeObserver(fit)
watching.observe($('stage'))
for (const b of $('sizes').children) b.onclick = () => {
  size = b.dataset.size
  for (const o of $('sizes').children) o.setAttribute('aria-pressed', String(o === b))
  $('stage').dataset.size = size
  fit()
  show({ replace: true })
}

/* ---------- things to try ---------- */

const COPY = { sample: 'Copy a sample game', react: 'Copy a React game', broken: 'Copy a broken game' }
const done = new Set(read('ip-sandbox-done', []))
function side() {
  const { title, intro, list } = THINGS[who]
  const items = list.map(([name, detail, path, extra], i) => {
    const id = `${who}-${i}`
    const box = el('input', { type: 'checkbox', id, checked: done.has(name) })
    const row = el('li', { className: done.has(name) ? 'done' : '' }, box, el('label', { htmlFor: id, textContent: name }), el('p', { textContent: detail }))
    box.onchange = () => { box.checked ? done.add(name) : done.delete(name); row.className = box.checked ? 'done' : ''; write('ip-sandbox-done', [...done]) }
    const buttons = el('div')
    if (path) buttons.append(Object.assign(el('button', { type: 'button', className: 'go', textContent: 'Go there' }), { onclick: () => { $('side').classList.remove('open'); show({ url: path }) } }))
    if (extra?.copy) {
      const b = el('button', { type: 'button', className: 'go quiet', textContent: COPY[extra.copy] })
      b.onclick = async () => { b.textContent = (await copy(PASTE[extra.copy])) ? 'Copied' : 'Could not copy' }
      buttons.append(b)
    }
    if (extra?.as) buttons.append(Object.assign(el('button', { type: 'button', className: 'go quiet', textContent: `Switch to ${PEOPLE[extra.as].label}` }), { onclick: () => { $('side').classList.remove('open'); become(extra.as) } }))
    row.append(buttons)
    return row
  })
  const again = el('button', { type: 'button', className: 'go quiet', textContent: 'Start over' })
  again.onclick = async () => {
    if (again.textContent === 'Start over') return (again.textContent = 'Yes, clear everything and start over')
    const role = who
    await open()
    become(role)
  }
  const mine = PEOPLE[who]
  $('side').replaceChildren(
    Object.assign(el('button', { type: 'button', className: 'go quiet only-small', textContent: 'Close' }), { onclick: () => $('side').classList.remove('open') }),
    el('h2', { textContent: title }), el('p', { textContent: intro }), el('ul', {}, ...items),
    el('div', { className: 'about' },
      ...(mine.email ? [el('p', {}, 'This person’s login is ', el('b', { textContent: mine.email }), ' with the password ', el('b', { textContent: PASSWORD }), '.')] : []),
      el('p', { textContent: 'This is the site’s real code, running inside this page with made-up people, plays and scores. It forgets everything when you close or reload it. Your notes are kept.' }),
      el('p', { textContent: 'Three things differ from the live site. Paid ads and emails are switched off. Games made of many files may not all run here. And games cannot load extra code from the internet here, such as Tailwind styling or icon packs, so the test may complain about that.' }), again),
  )
  $('side').scrollTop = 0
}
$('open-side').onclick = () => $('side').classList.toggle('open')

async function copy(words) {
  try { await navigator.clipboard.writeText(words); return true } catch {
    const t = el('textarea', { value: words })
    ;(document.querySelector('dialog[open]') ?? document.body).append(t)
    t.select()
    const ok = document.execCommand('copy')
    t.remove()
    return ok
  }
}

/* ---------- notes ---------- */

let db = null
let notes = read('ip-sandbox-notes', [])
const saved = globalThis.claude?.use?.('db').catch(() => null)
saved?.then((d) => {
  db = d
  d?.collection('notes').onSnapshot((snap) => {
    const there = snap.docs.map((x) => ({ id: x.id, ...x.data() }))
    // Notes written before the connection answered are only in this browser, so send them on.
    for (const n of notes) if (n.unsent) { delete n.unsent; const { id, ...rest } = n; d.collection('notes').doc(id).set(rest).catch(() => (n.unsent = true)) }
    notes = [...there, ...notes.filter((n) => !there.some((x) => x.id === n.id) && (n.unsent !== undefined || Date.now() - n.at < 15000))].sort((a, b) => b.at - a.at)
    listNotes()
  }, () => {})
})
function listNotes() {
  write('ip-sandbox-notes', notes)
  $('open-report').textContent = notes.length ? `Report a problem (${notes.length})` : 'Report a problem'
  $('notes').replaceChildren(...notes.map((n) => {
    const b = el('button', { type: 'button', textContent: 'Delete' })
    b.onclick = () => { notes = notes.filter((x) => x.id !== n.id); db?.collection('notes').doc(n.id).delete().catch(() => {}); listNotes() }
    return el('li', {}, el('span', { textContent: n.text }), el('small', { textContent: `${n.who}, ${n.page}, ${n.size}` }), b)
  }))
}
$('note').value = read('ip-sandbox-draft', '')
$('note').oninput = () => write('ip-sandbox-draft', $('note').value)
$('open-report').onclick = () => { $('say-note').textContent = ''; listNotes(); $('report').showModal(); $('note').focus() }
$('close-report').onclick = () => $('report').close()
$('save-note').onclick = async () => {
  const words = $('note').value.trim()
  if (!words) return ($('say-note').textContent = 'Write a few words first.')
  const note = { id: `n${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, text: words.slice(0, 4000), who: PEOPLE[who].label, page: $('where').value, size: size === 'computer' ? `${innerWidth} wide` : size, errors: trouble.slice(-5), at: Date.now() }
  trouble = []
  notes = [{ ...note, unsent: !db }, ...notes]
  $('note').value = ''
  write('ip-sandbox-draft', '')
  listNotes()
  $('say-note').textContent = 'Saved.'
  if (!db) return ($('say-note').textContent = 'Saved in this browser. Use “Copy all notes” and paste them to Claude.')
  try {
    const { id, ...rest } = note
    await db.collection('notes').doc(id).set(rest)
    $('say-note').textContent = 'Saved. When you are done, tell Claude to read your sandbox notes.'
  } catch { $('say-note').textContent = 'This note is saved in this browser only. Use “Copy all notes” and paste them to Claude.' }
}
$('copy-notes').onclick = async () => {
  if (!notes.length) return ($('say-note').textContent = 'No notes yet.')
  const ok = await copy(notes.map((n) => `- ${n.text}\n  (${n.who}, ${n.page}, ${n.size}${n.errors?.length ? `; errors: ${n.errors.join(' | ')}` : ''})`).join('\n'))
  $('say-note').textContent = ok ? 'Copied. Paste them into the chat with Claude.' : 'Your browser did not allow copying.'
}

/* ---------- go ---------- */

globalThis.ipSandbox = { state: () => ({ who, url: people?.[who].url, trouble }), dataUrl }
const begin = async (before) => {
  side()
  try {
    await open()
    if (before?.who in PEOPLE) { people[before.who].url = before.url; await become(before.who) } else await become('visitor')
  } catch (e) {
    shout(e)
    $('wait').hidden = false
    $('wait').replaceChildren(el('h2', { textContent: 'The sandbox could not start' }), el('p', { textContent: `Reload the page to try again. If it keeps happening, tell Claude this: ${e.message}` }))
  }
}
// A newer version of this page keeps you as the same person on the same page.
const hot = globalThis.claude?.hot
hot?.snapshot?.(() => ({ who, url: people?.[who].url }))
if (hot?.ready) hot.ready(begin)
else begin(hot?.data)
