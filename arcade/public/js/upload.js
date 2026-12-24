// The uploader. Everything heavy (unzipping, fixing paths, resizing covers) happens in the
// creator's own browser, so the server stays small and cheap however many games arrive.
import { unzip } from '../vendor/fflate.js'
import { fitFrame, guessPad, guessScore, keyLabel, makePad } from './fit.js'
import { sendCover } from './images.js'

const $ = (sel, root = document) => root.querySelector(sel)
const root = $('[data-uploader]')
const cfg = JSON.parse($('#upload-data').textContent)
let game = cfg.game // null until the first file set is sent
const isUpdate = !!cfg.game
let hasCover = isUpdate
let frame = null
let busy = false

const checks = $('[data-checks]')
const say = (kind, text) => {
  if ([...checks.children].some((li) => li.textContent === text) || checks.childElementCount > 12) return
  checks.append(Object.assign(document.createElement('li'), { className: `check check--${kind}`, textContent: text }))
}

const api = async (method, path, body) => {
  const res = await fetch(`/api${path}`, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body ?? {}) })
  const out = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(out.error ?? 'The server did not answer. Please try again.')
  return out
}

/* ---------- 1. collecting files ---------- */

for (const tab of root.querySelectorAll('[data-tab]')) {
  tab.addEventListener('click', () => {
    for (const t of root.querySelectorAll('[data-tab]')) {
      t.setAttribute('aria-selected', String(t === tab))
      $(`[data-panel="${t.dataset.tab}"]`).hidden = t !== tab
    }
  })
}

$('[data-use-code]').addEventListener('click', () => {
  let code = $('[data-code]').value.trim()
  // People often copy the chat's ``` fences too.
  code = code.replace(/^```[a-z]*\s*\n/i, '').replace(/\n```\s*$/, '')
  if (code.length < 40) return fail('Paste the whole HTML file first.')
  const isPage = /<(!doctype|html|head|body|script)\b/i.test(code)
  if (!isPage && /\b(import React|from ['"]react|useState|export default|className=)/.test(code)) {
    return fail('This is a React component, not a web page yet. Ask your AI: “Turn this into one standalone HTML file with everything inside”, then paste the result.')
  }
  if (!isPage && !/<(canvas|div|svg)\b/i.test(code)) {
    return fail('This does not look like HTML. It should start with <!DOCTYPE html>. Ask your AI for “one complete HTML file”.')
  }
  begin(new Map([['index.html', new Blob([code], { type: 'text/html' })]]))
})

const drop = $('[data-drop]')
$('[data-files]').addEventListener('change', async (e) => {
  await take([...e.target.files].map((f) => [f.webkitRelativePath || f.name, f]))
  e.target.value = ''
})
for (const type of ['dragover', 'dragenter']) drop.addEventListener(type, (e) => { e.preventDefault(); drop.classList.add('is-over') })
drop.addEventListener('dragleave', () => drop.classList.remove('is-over'))
drop.addEventListener('drop', async (e) => {
  e.preventDefault()
  drop.classList.remove('is-over')
  const entries = [...e.dataTransfer.items].map((i) => i.webkitGetAsEntry?.()).filter(Boolean)
  const found = []
  const walk = async (entry, path) => {
    if (entry.isFile) found.push([path + entry.name, await new Promise((ok, no) => entry.file(ok, no))])
    else {
      const reader = entry.createReader()
      for (;;) {
        const batch = await new Promise((ok, no) => reader.readEntries(ok, no))
        if (!batch.length) break
        for (const child of batch) await walk(child, `${path}${entry.name}/`)
      }
    }
  }
  for (const entry of entries) await walk(entry, '')
  await take(found.length ? found : [...e.dataTransfer.files].map((f) => [f.name, f]))
})

async function take(list) {
  if (!list.length) return
  try {
    const files = new Map()
    for (const [name, file] of list) {
      if (/\.zip$/i.test(name) && list.length === 1) {
        status('Unpacking…', 0)
        const bytes = new Uint8Array(await file.arrayBuffer())
        const inside = await new Promise((ok, no) => unzip(bytes, (err, data) => (err ? no(new Error('That ZIP could not be opened. Try making it again.')) : ok(data))))
        for (const [path, data] of Object.entries(inside)) if (!path.endsWith('/')) files.set(path.replace(/\\/g, '/'), new Blob([data]))
      } else if (/\.(rar|7z|tar|gz)$/i.test(name) && list.length === 1) {
        throw new Error('Please use a ZIP. On most computers: right-click the folder, then Compress.')
      } else files.set(name.replace(/^\/+/, ''), file)
    }
    await begin(files)
  } catch (e) {
    fail(e.message)
  }
}

/* ---------- 2. checking, repairing and sending ---------- */

const JUNK = /(^|\/)(__MACOSX|node_modules|\.[^/]+)(\/|$)|(^|\/)(Thumbs\.db|desktop\.ini|LICENSE|README(\.\w+)?|package(-lock)?\.json)$/i
const depth = (p) => p.split('/').length
const isHtml = (p) => /\.html?$/i.test(p)

/** Finds the starting page, drops everything outside its folder, and makes paths relative. */
async function arrange(raw) {
  const paths = [...raw.keys()].filter((p) => !JUNK.test(p))
  const pages = paths.filter(isHtml).sort((a, b) => depth(a) - depth(b) || a.length - b.length)
  const looksLikeSource = [...raw.keys()].some((p) => /(^|\/)package\.json$/.test(p))
  const built = pages.find((p) => /(^|\/)(dist|build|out)\/index\.html$/i.test(p))
  const entry = (looksLikeSource && built) || pages.find((p) => /(^|\/)index\.html?$/i.test(p)) || pages[0]
  if (!entry) throw new Error(looksLikeSource ? 'This is source code, not a finished build. Ask your AI how to build it, then ZIP the “dist” folder.' : 'There is no HTML page in there. A web game needs an index.html file.')
  const base = entry.slice(0, entry.lastIndexOf('/') + 1)
  const files = new Map()
  for (const p of paths) if (p.startsWith(base)) files.set(p.slice(base.length), raw.get(p))
  let start = entry.slice(base.length)
  if (start !== 'index.html' && !files.has('index.html')) {
    files.set('index.html', files.get(start))
    files.delete(start)
    start = 'index.html'
  }
  const page = await files.get(start).text()
  if (/src=["']\/?src\/(main|index)\.(jsx?|tsx?)["']/.test(page)) throw new Error('This is source code, not a finished build. Ask your AI to “run the production build”, then ZIP the “dist” folder.')

  // "/assets/x.js" only works at the root of a site. Point such paths at the files that are really there.
  let repaired = 0
  for (const [path, blob] of files) {
    if (!/\.(html?|m?js|css|json|webmanifest)$/i.test(path) || blob.size > 8e6) continue
    const before = await blob.text()
    const up = /\.css$/i.test(path) ? '../'.repeat(depth(path) - 1) : ''
    const after = before
      .replace(/(["'`(=])\/([\w@%.\-/ ]+\.\w{2,12})(?=["'`)?#\s>])/g, (all, q, target) => (files.has(target) ? `${q}${up || (isHtml(path) ? './' : '')}${target}` : all))
      .replace(/return\s*(["'`])\/\1\s*\+\s*(\w)/g, (_, q, v) => `return${q}./${q}+${v}`)
    if (after !== before) {
      files.set(path, new Blob([after]))
      repaired++
    }
  }
  return { files, start, repaired, title: page.match(/<title>([^<]{2,60})/i)?.[1].trim() }
}

const status = (text, fraction) => {
  const bar = $('[data-progress]')
  $('[data-step="test"]').hidden = false
  bar.hidden = fraction === null
  bar.firstElementChild.style.width = `${Math.round((fraction ?? 0) * 100)}%`
  bar.lastElementChild.textContent = text
}

function fail(message) {
  busy = false
  status('', null)
  checks.replaceChildren()
  say('bad', message)
  checks.scrollIntoView({ block: 'center', behavior: 'smooth' })
}

const put = (url, blob, onProgress) =>
  new Promise((ok, no) => {
    const x = new XMLHttpRequest()
    x.open('PUT', url)
    x.upload.onprogress = (e) => onProgress(e.loaded)
    x.onload = () => (x.status < 300 ? ok() : no(Object.assign(new Error(JSON.parse(x.responseText || '{}').error ?? 'Upload failed.'), { final: x.status < 500 && x.status !== 429 })))
    x.onerror = () => no(new Error('The connection dropped. Check your internet and try again.'))
    x.send(blob)
  })

async function begin(raw) {
  if (busy) return
  busy = true
  checks.replaceChildren()
  $('[data-testbed]').replaceChildren()
  status('Checking your files…', 0.02)
  $('[data-step="test"]').scrollIntoView({ behavior: 'smooth', block: 'start' })
  try {
    const { files, start, repaired, title } = await arrange(raw)
    const total = [...files.values()].reduce((n, b) => n + b.size, 0)
    if (total > cfg.limits.gameBytes) throw new Error(`This game is ${(total / 1e6).toFixed(0)} MB. The limit is ${cfg.limits.gameBytes / 1e6} MB.`)
    if (files.size > cfg.limits.files) throw new Error(`This game has ${files.size} files. The limit is ${cfg.limits.files}.`)
    const big = [...files].find(([, b]) => b.size > cfg.limits.fileBytes)
    if (big) throw new Error(`“${big[0]}” is over the ${cfg.limits.fileBytes / 1e6} MB limit for one file.`)

    const draft = game
      ? await api('POST', `/games/${game.id}/versions`)
      : await api('POST', '/games', { title: title ?? 'Untitled game', category: 'arcade' })
    game = { ...game, id: draft.id, slug: draft.slug }

    const sent = new Map()
    const progress = () => status(`Uploading ${files.size === 1 ? 'your game' : `${files.size} files`}…`, [...sent.values()].reduce((a, b) => a + b, 0) / Math.max(1, total))
    const queue = [...files].sort((a, b) => b[1].size - a[1].size)
    const skipped = []
    const worker = async () => {
      for (let next; (next = queue.shift()); ) {
        const [path, blob] = next
        const url = `/api/versions/${draft.version}/files/${path.split('/').map(encodeURIComponent).join('/')}`
        for (let attempt = 1; ; attempt++) {
          try {
            await put(url, blob, (n) => { sent.set(path, Math.min(n, blob.size)); progress() })
            sent.set(path, blob.size)
            break
          } catch (e) {
            if (/cannot be part|not allowed/.test(e.message)) { skipped.push(path); break }
            if (e.final || attempt === 3) throw e
            await new Promise((r) => setTimeout(r, attempt * 1500))
          }
        }
      }
    }
    await Promise.all(Array.from({ length: 6 }, worker))
    const { url } = await api('POST', `/versions/${draft.version}/ready`, { entry: start })
    status('', null)
    say('good', `${files.size - skipped.length} ${files.size - skipped.length === 1 ? 'file' : 'files'} uploaded, ${total < 1e6 ? `${Math.ceil(total / 1e3)} KB` : `${(total / 1e6).toFixed(1)} MB`}. Only you can see it so far.`)
    if (repaired) say('good', 'Fixed file paths that would not have worked online.')
    if (skipped.length) say('warn', `Left out ${skipped.length} file${skipped.length === 1 ? '' : 's'} that a web game cannot use: ${skipped.slice(0, 3).join(', ')}`)
    const titleInput = $('[data-details] [name="title"]')
    if (!titleInput.value && title) titleInput.value = title
    await suggestPad(files)
    test(url)
    $('[data-step="details"]').hidden = false
    busy = false
  } catch (e) {
    fail(e.message)
  }
}

/* ---------- 3. private test run and cover ---------- */

// Try the game at phone size right here, with the same scaling and buttons players get.
const bed = $('[data-testbed]')
const field = (name) => $(`[data-details] [name="${name}"]`)
const NAMES = { space: 'Space', enter: 'Enter', shift: 'ShiftLeft', ctrl: 'ControlLeft', esc: 'Escape', tab: 'Tab' }
const padLayout = () => field('mobile').value !== 'pad' ? '' : `${field('pad_move').value}:${field('pad_keys').value.split(/[\s,]+/).map((k) => NAMES[k.toLowerCase()] ?? (/^[a-z]$/i.test(k) ? `Key${k.toUpperCase()}` : /^\d$/.test(k) ? `Digit${k}` : '')).filter(Boolean).slice(0, 4).join(',')}`
let fit = null
function showPad() {
  $('[data-pad-fields]').hidden = field('mobile').value !== 'pad'
  $('.pad', bed)?.remove()
  const layout = padLayout()
  bed.classList.toggle('has-pad', !!layout)
  if (layout && frame) bed.append(makePad(layout, (code, down) => frame.contentWindow.postMessage({ t: 'ip:key', code, down }, '*')))
}
for (const name of ['mobile', 'pad_move', 'pad_keys']) field(name).addEventListener('change', showPad)
for (const b of root.querySelectorAll('[data-size]:not([data-testbed])')) {
  b.addEventListener('click', () => {
    for (const o of root.querySelectorAll('[data-size]:not([data-testbed])')) o.setAttribute('aria-pressed', String(o === b))
    bed.dataset.size = b.dataset.size
    frame?.focus()
  })
}

/** Keyboard games get matching on-screen buttons without the creator doing anything. */
async function suggestPad(files) {
  if (isUpdate) return
  let code = ''
  for (const [path, blob] of files) if (/\.(html?|m?js)$/i.test(path) && blob.size < 400_000 && code.length < 2e6) code += `${await blob.text()}\n`
  const score = guessScore(code)
  if (score) foundScore(score.key)
  const layout = guessPad(code)
  if (!layout) return
  const [move, keys] = layout.split(':')
  field('mobile').value = 'pad'
  field('pad_move').value = move
  field('pad_keys').value = keys.split(',').filter(Boolean).map((k) => keyLabel(k)).join(', ')
  say('good', 'This game uses the keyboard, so players on phones will get on-screen buttons. Try “Phone, upright” above.')
}

/* The leaderboard switches itself on when the game turns out to keep score. */
const scoreMode = field('score_mode')
let scoreTouched = isUpdate
let scoreFrom = ''
const showScoreFields = () => ($('[data-score-fields]').hidden = !scoreMode.value)
scoreMode.addEventListener('change', () => { scoreTouched = true; showScoreFields() })
function foundScore(key) {
  const from = key === undefined ? 'game' : 'save'
  // A game that reports its own score beats anything read from its saved data.
  if (scoreFrom === 'game' || scoreFrom === from) return
  scoreFrom = from
  field('score_key').value = key ?? ''
  if (!scoreTouched) scoreMode.value = 'high'
  showScoreFields()
  $('[data-score-note]').textContent = key ? `Reads the best score your game saves as “${key}”.` : 'Your game reports its own scores. Nothing else to set up.'
  if (scoreMode.value) say('good', key ? `Found a saved high score (“${key}”), so players get a leaderboard. You can change that below.` : 'This game reports its scores, so players get a leaderboard.')
}

function test(url) {
  frame = document.createElement('iframe')
  frame.setAttribute('sandbox', cfg.sandbox)
  frame.allow = cfg.allow
  frame.title = 'Test run'
  frame.name = JSON.stringify({ ip: 1, preview: true, save: {} })
  frame.src = url
  fit?.stop()
  const screen = Object.assign(document.createElement('div'), { className: 'screen' })
  screen.append(frame)
  bed.replaceChildren(screen)
  $('[data-sizes]').hidden = false
  fit = fitFrame(screen, frame)
  showPad()
  frame.addEventListener('load', () => {
    frame.focus()
    if (!hasCover) setTimeout(() => !hasCover && snap(true), 5000)
  })
}

let quiet = false
const snap = (silent = false) => {
  quiet = silent
  if (!frame) return coverSay('Add your game first.')
  frame.contentWindow.postMessage({ t: 'ip:snap' }, '*')
}
const coverSay = (text) => ($('[data-cover-msg]').textContent = text)
$('[data-snap]').addEventListener('click', () => snap())

async function useCover(source, text) {
  try {
    const { thumb } = await sendCover(game.id, source)
    $('[data-cover-img]').src = thumb
    hasCover = true
    coverSay(text)
  } catch (e) {
    if (!quiet) coverSay(e.message || 'That picture could not be read. Try a PNG or JPG.')
  }
}
$('[data-cover-file]').addEventListener('change', (e) => {
  quiet = false
  if (!game) return coverSay('Add your game first.')
  if (e.target.files[0]) useCover(e.target.files[0], 'Cover saved.')
})

addEventListener('message', async (e) => {
  if (!frame || e.source !== frame.contentWindow || !e.data) return
  const { t } = e.data
  if (t === 'ip:ready') say('good', 'The game loaded.')
  if (t === 'ip:size') fit.size(e.data)
  if (t === 'ip:score') foundScore(typeof e.data.key === 'string' ? e.data.key.slice(0, 120) : undefined)
  if (t === 'ip:error') say('bad', `The game reported an error: ${String(e.data.message).slice(0, 160)}`)
  if (t === 'ip:blocked') {
    let host = String(e.data.url)
    try { host = new URL(host).host } catch { /* keep as is */ }
    say('warn', `Blocked a connection to ${host.slice(0, 80)}. Games can only load from their own files and the libraries listed in the guide.`)
  }
  if (t === 'ip:snap') {
    if (typeof e.data.image !== 'string' || !e.data.image.startsWith('data:image/')) {
      coverSay(`This game cannot be photographed from here. Take a screenshot and use “Choose an image”.${hasCover ? '' : ' Without one, we draw a simple cover with its name.'}`)
      return
    }
    useCover(await (await fetch(e.data.image)).blob(), quiet ? 'We grabbed this one for now. Take a better one any time.' : 'Cover saved.')
  }
})

/* ---------- 4. publishing ---------- */

$('[data-details]').addEventListener('submit', async (e) => {
  e.preventDefault()
  const button = $('[data-publish]')
  const msg = $('[data-publish-msg]')
  if (!game) return (msg.textContent = 'Add your game files first.')
  button.disabled = true
  msg.textContent = 'Publishing…'
  try {
    const { slug } = await api('PUT', `/games/${game.id}`, Object.fromEntries(new FormData(e.target)))
    const done = await api('POST', `/games/${game.id}/submit`)
    if (!isUpdate) dispatchEvent(new CustomEvent('site:event', { detail: 'Upload' }))
    msg.textContent = done.status === 'published' ? 'Published. Taking you there…' : 'Sent for review. You will see it on your dashboard.'
    setTimeout(() => (location.href = done.status === 'published' ? `/game/${slug}` : '/dashboard'), 900)
  } catch (err) {
    button.disabled = false
    msg.textContent = err.message
  }
})

addEventListener('beforeunload', (e) => { if (busy) e.preventDefault() })
