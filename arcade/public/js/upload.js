// The uploader. Everything heavy (unzipping, fixing paths, resizing covers) happens in the
// creator's own browser, so the server stays small and cheap however many games arrive.
import { unzip } from '../vendor/fflate.js'
import { fixMessage, inspect, list } from './compat.js'
import { fromText, isSource, refuse } from './convert.js'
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

/* ---------- the report: is this game ready for the site? ---------- */

const report = $('[data-report]')
const notes = $('[data-notes]')
// The last three only appear when there is something to say.
const NAMES_OF = { starts: 'Starts', files: 'Complete', phones: 'Phones', score: 'Leaderboard', safe: 'Safe to share', net: 'Connections', saves: 'Saving', links: 'Links' }
/** What is known about each row: { kind: good | wait | none | warn | bad, text, ask }. "ask" is what to tell the AI. */
let rows = {}
const WORST = ['good', 'wait', 'none', 'warn', 'bad']

function draw() {
  const wrong = Object.values(rows).filter((r) => r.kind === 'bad' || r.kind === 'warn')
  const waiting = Object.values(rows).some((r) => r.kind === 'wait')
  const asks = Object.values(rows).filter((r) => r.ask && r.kind !== 'good').map((r) => r.ask)
  report.hidden = !Object.keys(rows).length
  $('[data-verdict]').textContent = wrong.length ? `${wrong.length === 1 ? 'One thing' : `${wrong.length} things`} to fix` : rows.starts?.kind === 'wait' ? 'Checking your game…' : waiting ? 'Looking good. Finish one round to check the score' : 'Ready for players'
  report.dataset.kind = wrong.length ? 'warn' : waiting ? 'wait' : 'good'
  $('[data-rows]').replaceChildren(...Object.entries(NAMES_OF).filter(([k]) => rows[k]).map(([k, name]) => {
    const li = Object.assign(document.createElement('li'), { className: `check check--${rows[k].kind}` })
    li.append(Object.assign(document.createElement('strong'), { textContent: name }), ` ${rows[k].text}`)
    return li
  }))
  $('[data-fix]').hidden = !asks.length
  $('[data-fix-copy]').textContent = wrong.length ? 'Copy the fix for your AI' : 'Copy: add a leaderboard'
  $('[data-fix-text]').textContent = wrong.length ? 'Paste it into the chat that made your game. Then paste the new code in step 1.' : 'Want one? Paste this into the chat that made your game, then paste the new code in step 1.'
  report.dataset.message = asks.length ? fixMessage(asks) : ''
}
/** Fills in a row. A worse finding is not overwritten by a better one unless `force` is set. */
function row(name, kind, text, ask, force = false) {
  const was = rows[name]
  if (was && !force && WORST.indexOf(kind) < WORST.indexOf(was.kind) && was.kind !== 'wait' && was.kind !== 'none') return
  rows[name] = { kind, text, ask }
  draw()
}

const copyButton = (button, text) =>
  button.addEventListener('click', async () => {
    const before = button.textContent
    try {
      await navigator.clipboard.writeText(text())
      button.textContent = 'Copied'
      setTimeout(() => (button.textContent = before), 1800)
    } catch {
      // No clipboard access: show the words so they can be copied by hand.
      const box = Object.assign(document.createElement('textarea'), { className: 'code', rows: 8, readOnly: true, value: text() })
      button.after(box)
      box.select()
    }
  })
copyButton($('[data-fix-copy]'), () => report.dataset.message)

const say = (kind, text) => {
  if ([...notes.children].some((li) => li.textContent === text) || notes.childElementCount > 8) return
  notes.append(Object.assign(document.createElement('li'), { className: `check check--${kind}`, textContent: text }))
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

$('[data-use-code]').addEventListener('click', () => convert($('[data-code]').value))

/** Pasted text, or a single source file, becomes a web page first. */
async function convert(text) {
  try {
    const { files, title, note } = await fromText(text)
    await begin(files, { title, note })
  } catch (e) {
    fail(e.message, e.ask)
  }
}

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
      } else if (isSource(name) && list.length === 1) {
        return convert(await file.text())
      } else if (/\.(rar|7z|tar|gz)$/i.test(name) && list.length === 1) {
        throw new Error('Please use a ZIP. On most computers: right-click the folder, then Compress.')
      } else files.set(name.replace(/^\/+/, ''), file)
    }
    await begin(files)
  } catch (e) {
    fail(e.message, e.ask)
  }
}

/* ---------- 2. checking, repairing and sending ---------- */

const JUNK = /(^|\/)(__MACOSX|node_modules|\.[^/]+)(\/|$)|(^|\/)(Thumbs\.db|desktop\.ini|LICENSE|README(\.\w+)?|package(-lock)?\.json)$/i
const BUILD_ASK = 'Run the production build of this game with relative paths (in Vite: base set to "./"), and give me the finished “dist” folder as a ZIP. If you cannot do that here, tell me step by step how to do it.'
const depth = (p) => p.split('/').length
const isHtml = (p) => /\.html?$/i.test(p)

/** Finds the starting page, drops everything outside its folder, and makes paths relative. */
async function arrange(raw) {
  const paths = [...raw.keys()].filter((p) => !JUNK.test(p))
  const pages = paths.filter(isHtml).sort((a, b) => depth(a) - depth(b) || a.length - b.length)
  const looksLikeSource = [...raw.keys()].some((p) => /(^|\/)package\.json$/.test(p))
  const built = pages.find((p) => /(^|\/)(dist|build|out)\/index\.html$/i.test(p))
  const entry = (looksLikeSource && built) || pages.find((p) => /(^|\/)index\.html?$/i.test(p)) || pages[0]
  if (!entry) throw looksLikeSource
    ? refuse('This is the project’s source code, not the finished game. It has to be built first.', BUILD_ASK)
    : refuse('There is no HTML page in there. A web game needs an index.html file.', 'Package this game for the web: put everything in one folder with index.html at the top level, and tell me how to ZIP it.')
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
  if (/src=["']\/?src\/(main|index)\.(jsx?|tsx?)["']/.test(page)) throw refuse('This is the project’s source code, not the finished game. It has to be built first.', BUILD_ASK)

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

function fail(message, ask) {
  busy = false
  status('', null)
  $('[data-coverpick]').hidden = true
  notes.replaceChildren()
  rows = {}
  draw()
  say('bad', message)
  if (ask) {
    const button = Object.assign(document.createElement('button'), { type: 'button', className: 'btn', textContent: 'Copy what to tell your AI' })
    copyButton(button, () => ask)
    const li = document.createElement('li')
    li.append(button)
    notes.append(li)
  }
  notes.scrollIntoView({ block: 'center', behavior: 'smooth' })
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

async function begin(raw, made = {}) {
  if (busy) return
  busy = true
  notes.replaceChildren()
  rows = {}
  draw()
  $('[data-testbed]').replaceChildren()
  status('Checking your files…', 0.02)
  $('[data-step="test"]').scrollIntoView({ behavior: 'smooth', block: 'start' })
  try {
    const { files, start, repaired, title: named } = await arrange(raw)
    const title = made.title ?? named
    const total = [...files.values()].reduce((n, b) => n + b.size, 0)
    if (total > cfg.limits.gameBytes) throw new Error(`This game is ${(total / 1e6).toFixed(0)} MB. The limit is ${cfg.limits.gameBytes / 1e6} MB.`)
    if (files.size > cfg.limits.files) throw new Error(`This game has ${files.size} files. The limit is ${cfg.limits.files}.`)
    const big = [...files].find(([, b]) => b.size > cfg.limits.fileBytes)
    if (big) throw new Error(`“${big[0]}” is over the ${cfg.limits.fileBytes / 1e6} MB limit for one file.`)

    const draft = game
      ? await api('POST', `/games/${game.id}/versions`)
      : await api('POST', '/games', { title: title || 'Untitled game', category: 'arcade' })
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
    if (made.note) say('good', made.note)
    if (repaired) say('good', 'Fixed file paths that would not have worked online.')
    if (skipped.length) say('warn', `Left out ${skipped.length} file${skipped.length === 1 ? '' : 's'} that a web game cannot use: ${skipped.slice(0, 3).join(', ')}`)
    const titleInput = $('[data-details] [name="title"]')
    if (!titleInput.value && title) titleInput.value = title
    await study(files)
    test(url)
    $('[data-coverpick]').hidden = false
    $('[data-step="details"]').hidden = false
    busy = false
  } catch (e) {
    fail(e.message, e.ask)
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

// Files the game asks for that were never uploaded: some show in the code, the rest while it runs.
const absent = new Set()
const lacks = (names) => {
  for (const name of names) absent.add(name)
  const all = [...absent]
  if (all.length) row('files', 'bad', `It asks for ${all.length === 1 ? 'a file that is' : 'files that are'} not here: ${list(all)}. Add everything together as a ZIP, or have your AI put it all in one file.`, `Put everything in one complete HTML file. Right now the page asks for ${list(all, 6)}, which the website does not have.`)
}

/** Reads the code for anything that would stop players, and fills in the settings it can work out. */
async function study(files) {
  const { code, missing, hosts, key, links, database, asksAi, touch, mouse } = await inspect(files, cfg.libraries)
  row('starts', 'wait', 'Starting it now…')
  row('files', 'good', 'Everything it needs is here.')
  if (hosts.length) blocked(hosts)
  if (asksAi) row('net', 'warn', 'It asks an AI for answers while people play. That does not work here.', 'The game must not call an AI service while it runs. Replace that part with normal game code.')
  if (database) row('saves', 'warn', 'It saves with IndexedDB, which does not work here.', 'Save progress with localStorage instead of IndexedDB.')
  absent.clear()
  lacks(missing)
  if (key) row('safe', 'bad', 'There is a private key in the code. Everyone who plays could read it and use it. Take it out, and cancel that key on the website that gave it to you.', 'Remove the API key from the code. The game has to work without any online service.')
  else row('safe', 'good', 'No private keys in the code.')
  if (links) row('links', 'warn', 'It links to other websites. Those links do nothing here.', 'Remove every link to other websites.')

  // Keyboard games get matching on-screen buttons without the creator doing anything.
  const layout = isUpdate ? padLayout() : guessPad(code)
  if (layout) {
    if (!isUpdate) {
      const [move, keys] = layout.split(':')
      field('mobile').value = 'pad'
      field('pad_move').value = move
      field('pad_keys').value = keys.split(',').filter(Boolean).map((k) => keyLabel(k)).join(', ')
    }
    row('phones', 'good', 'It uses the keyboard, so phones get on-screen buttons. Press “Phone, upright” to try them.')
  } else if (touch || mouse) row('phones', 'good', touch ? 'It works with touch.' : 'Taps work like mouse clicks.')
  else row('phones', 'none', 'Press “Phone, upright” above and check you can play it there.')

  received = undefined
  const guess = guessScore(code)
  if (guess) foundScore(guess.key ?? '')
  else showScore()
}
const blocked = (hosts) => row('net', 'warn', `It tries to reach ${list(hosts)}, which is blocked here. Check that it still plays well.`, `Remove every connection to other websites (${list(hosts, 6)}). The game has to work without them. Libraries may come from cdnjs.cloudflare.com, cdn.jsdelivr.net or unpkg.com.`)

/* The leaderboard switches itself on when the game turns out to keep score. There are three ways to
   get a score, best first: the game reports it (""), it stands on the screen ("@score"), or the game
   saves its best one ("highScore"). The creator can pick another in step 3. */
const scoreMode = field('score_mode')
const scoreFrom = field('score_key')
let scoreTouched = isUpdate
let received // the last score that really arrived from the chosen place
const rank = (key) => (key === '' ? 3 : /^@(score|points)$/.test(key) ? 2 : key.startsWith('@') ? 0 : 1)
const sourceName = (key) => (key === '' ? 'The game reports it' : key.startsWith('@') ? `“${key[1].toUpperCase()}${key.slice(2)}” on the game’s screen` : `The best score it saves as “${key}”`)
const heard = new Set()

function foundScore(key) {
  heard.add(key)
  if (![...scoreFrom.options].some((o) => o.value === key)) scoreFrom.append(new Option(sourceName(key), key))
  const best = [...heard].sort((a, b) => rank(b) - rank(a))[0]
  if (!scoreTouched && rank(best) > 0) {
    if (scoreFrom.value !== best || !scoreMode.value) received = undefined
    scoreFrom.value = best
    scoreMode.value = 'high'
  }
  showScore()
}
function gotScore(score, key) {
  foundScore(key)
  if (key === scoreFrom.value || key === '') received = score
  showScore()
}
function showScore() {
  for (const f of root.querySelectorAll('[data-score-fields]')) f.hidden = !scoreMode.value
  const key = scoreFrom.value
  const climbing = key.startsWith('@') && scoreMode.value === 'low'
  const found = heard.has(key)
  $('[data-score-note]').textContent = climbing
    ? 'A number on the screen changes all the time, so it cannot tell us the lowest final result. Have your AI add the one line from the report above.'
    : received !== undefined ? `Working. The last score we received was ${received.toLocaleString('en-US')}.` : 'Finish one round in the test window and the score shows up here.'
  if (!game) return
  if (!scoreMode.value) row('score', 'none', heard.size ? 'Off. You can switch it on in step 3.' : 'No score found yet. Finish one round in the test window and we look again. No score in your game? Then leave it.', heard.size ? undefined : `Only if the game keeps a score: ${cfg.scoreAsk[0].toLowerCase()}${cfg.scoreAsk.slice(1)}`, true)
  else if (climbing || (!found && !isUpdate)) row('score', 'warn', climbing ? 'For “lowest wins”, the game has to tell us the final result itself.' : 'It is switched on, but we have not seen a score yet.', cfg.scoreAsk, true)
  else if (received !== undefined) row('score', 'good', `It works. We received a score of ${received.toLocaleString('en-US')}.`, undefined, true)
  else row('score', 'wait', `${key === '' ? 'Your game reports its own score.' : key.startsWith('@') ? `We read “${key[1].toUpperCase()}${key.slice(2)}” from the game’s screen.` : 'We found the best score your game saves.'} Finish one round so we can check it arrives.`, undefined, true)
}
for (const f of [scoreMode, scoreFrom]) f.addEventListener('change', () => { scoreTouched = true; received = undefined; showScore() })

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
  const mine = frame
  setTimeout(() => frame === mine && rows.starts?.kind === 'wait' && row('starts', 'warn', 'It has not started yet. A very big game can take a while. If the window stays empty, something is wrong.', 'The game shows an empty screen when I open it on the website. Please find out why and fix it.'), 20000)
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
  if (t === 'ip:ready') row('starts', 'good', 'It starts without errors.')
  if (t === 'ip:size') fit.size(e.data)
  if (t === 'ip:see') foundScore(`@${String(e.data.name).slice(0, 30)}`)
  if (t === 'ip:score' && Number.isFinite(e.data.score)) {
    const key = typeof e.data.key === 'string' ? e.data.key.slice(0, 120) : ''
    e.data.score ? gotScore(e.data.score, key) : foundScore(key)
  }
  if (t === 'ip:error') {
    // A file that did not arrive belongs with the missing files, under the name its creator knows.
    const gone = /^Could not load (https?:\/\/.+)/.exec(e.data.message)?.[1]
    const near = !gone && /^Could not load (?!a file$)(?![a-z]+:)(.+)/i.exec(e.data.message)?.[1]
    if (near) return lacks([near.replace(/^(\.?\/)+/, '')])
    if (gone) {
      const at = new URL(gone), own = frame.src.startsWith(`${at.origin}/g/`) && /^\/g\/[^/]+\/(.+)/.exec(at.pathname)?.[1]
      if (own) lacks([decodeURIComponent(own)])
      else if (at.protocol === 'https:' && cfg.libraries.includes(at.host)) row('net', 'bad', `It could not load the code library at ${at.host}${/[a-z]/i.test(at.pathname) ? at.pathname.slice(0, 60) : ''}.`, `The page could not load ${gone.slice(0, 200)}. Use a link that exists, with a fixed version number, or put that code inside the file.`)
      return
    }
    if (e.data.message === 'Could not load a file') {
      row('starts', 'bad', 'Part of its code could not be loaded, so it does not start.', 'Some of the code the page imports could not be loaded. Check the address and version of every import, or put all the code in one file.')
      return
    }
    const message = String(e.data.message).slice(0, 160)
    row('starts', 'bad', `It reported an error: ${message}`, `When the game runs on the website, it reports this error: “${message}”. Please find the cause and fix it.`)
  }
  if (t === 'ip:blocked') {
    let host = String(e.data.url)
    try { host = new URL(host).host || host } catch { /* keep as is */ }
    blocked([host.slice(0, 80)])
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
  // Say once what will not work for players. A second press publishes anyway.
  const open = Object.entries(rows).filter(([k, r]) => r.kind === 'bad' || r.kind === 'warn' || (k === 'score' && r.kind === 'wait'))
  const problem = open.map(([k]) => k).join()
  if (problem && button.dataset.warned !== problem) {
    button.dataset.warned = problem
    button.textContent = 'Publish anyway'
    msg.textContent = `Before you publish: ${open.map(([, r]) => r.text).join(' ')}`
    return
  }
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
