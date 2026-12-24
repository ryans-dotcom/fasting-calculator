// Makes any game work on any screen: scales fixed-size games to fit, and gives
// keyboard games on-screen buttons on phones and tablets.

/** Wraps a game frame so it always fills `screen`, whatever size the game was written for. */
export function fitFrame(screen, frame) {
  let k = 1, tries = 0, canvas = 0, state = 'natural', keepSmall = false
  const apply = (scale) => {
    k = scale
    const { clientWidth: w, clientHeight: h } = screen
    Object.assign(frame.style, { width: `${w / k}px`, height: `${h / k}px`, transform: k === 1 ? '' : `scale(${k})` })
  }
  const reset = () => { tries = 0; state = 'natural'; apply(1) }
  let last = ''
  const watch = new ResizeObserver(() => {
    const now = `${screen.clientWidth}x${screen.clientHeight}`
    if (now !== last && screen.clientWidth) { last = now; reset() }
  })
  watch.observe(screen)
  reset()
  return {
    stop: () => watch.disconnect(),
    /** The game reports the room it needs (see shim.ts). All numbers are in the game's own pixels. */
    size({ w, h, iw, ih, up, cw }) {
      if (![w, h, iw, ih].every((n) => n > 0) || Math.abs(iw - screen.clientWidth / k) > 3) return
      const tooBig = w > iw + 3 || h > ih + 3
      if (state === 'enlarged' && (tooBig || Math.abs(cw - canvas) > 3)) { keepSmall = true; return reset() }
      if (tooBig && tries < 4) { tries++; state = 'shrunk'; return apply(Math.max(0.2, k * Math.min(iw / w, ih / h))) }
      if (state === 'natural' && up > 1.1 && !keepSmall) { canvas = cw; state = 'enlarged'; apply(Math.min(up, 5)) }
    },
  }
}

const MOVES = {
  arrows: { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' },
  wasd: { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD' },
  sides: { left: 'ArrowLeft', right: 'ArrowRight' },
  none: {},
}
export const keyLabel = (code) => code.replace(/^(Key|Digit)/, '').replace(/(Left|Right)$/, '') || code

/** On-screen buttons for a layout like "arrows:Space,KeyX". `send(code, down)` passes presses to the game. */
export function makePad(layout, send) {
  const [move, keys = ''] = layout.split(':')
  const pad = Object.assign(document.createElement('div'), { className: 'pad' })
  // Without this, touching a button would take focus away from the game and pause it.
  for (const type of ['touchstart', 'mousedown', 'contextmenu']) pad.addEventListener(type, (e) => e.cancelable && e.preventDefault(), { passive: false })
  const dirs = MOVES[move] ?? {}
  const held = new Set()
  const press = (codes) => {
    for (const c of held) if (!codes.includes(c)) { held.delete(c); send(c, false) }
    for (const c of codes) if (!held.has(c)) { held.add(c); send(c, true) }
  }
  if (dirs.left) {
    const cross = Object.assign(document.createElement('div'), { className: `pad__move${dirs.up ? '' : ' pad__move--sides'}` })
    for (const d of Object.keys(dirs)) cross.append(Object.assign(document.createElement('i'), { className: `pad__${d}` }))
    let finger = null
    const read = (e) => {
      const r = cross.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      const on = []
      if (!dirs.up) on.push(x < 0 ? 'left' : 'right')
      else if (Math.hypot(x, y) > 0.09) {
        const a = Math.atan2(y, x) / (Math.PI / 8)
        if (Math.abs(a) < 3) on.push('right')
        if (Math.abs(a) > 5) on.push('left')
        if (a > 1 && a < 7) on.push('down')
        if (a < -1 && a > -7) on.push('up')
      }
      for (const i of cross.children) i.classList.toggle('is-on', on.includes(i.className.match(/pad__(\w+)/)[1]))
      press(on.map((d) => dirs[d]))
    }
    cross.addEventListener('pointerdown', (e) => { finger = e.pointerId; cross.setPointerCapture?.(finger); read(e) })
    cross.addEventListener('pointermove', (e) => e.pointerId === finger && read(e))
    for (const t of ['pointerup', 'pointercancel']) cross.addEventListener(t, (e) => {
      if (e.pointerId !== finger) return
      finger = null
      for (const i of cross.children) i.classList.remove('is-on')
      press([])
    })
    pad.append(cross)
  }
  const buttons = Object.assign(document.createElement('div'), { className: 'pad__keys' })
  for (const code of keys.split(',').filter(Boolean)) {
    const b = Object.assign(document.createElement('div'), { className: 'pad__key', textContent: keyLabel(code) })
    b.setAttribute('role', 'button')
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture?.(e.pointerId); b.classList.add('is-on'); send(code, true) })
    for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { if (b.classList.contains('is-on')) { b.classList.remove('is-on'); send(code, false) } })
    buttons.append(b)
  }
  pad.append(buttons)
  return pad
}

/** Spots a game that keeps score: { key: undefined } when it reports scores itself, { key } when it saves a best one. */
export function guessScore(code) {
  if (/postHighScore\s*(\?\.)?\s*\(/.test(code)) return { key: undefined }
  if (!/localStorage/.test(code)) return null
  const best = /hi(gh)?(est)?[-_ ]?score|best|record|(top|max)[-_ ]?score/i
  const places = [
    /localStorage\s*\.\s*[sg]etItem\(\s*['"`]([\w.: -]+)['"`]/g,
    /localStorage\s*\[\s*['"`]([\w.: -]+)['"`]/g,
    /localStorage\.(?!setItem|getItem|removeItem|clear|length|key\b)(\w+)/g,
    /(?:const|let|var)\s+\w*(?:key|stor|best|score)\w*\s*=\s*['"`]([\w.: -]+)['"`]/gi,
  ]
  for (const re of places) for (const [, name] of code.matchAll(re)) if (best.test(name)) return { key: name }
  return null
}

/** Reads a game's own code and guesses which on-screen buttons it needs. Null when it already takes touch. */
export function guessPad(code) {
  if (/touchstart|touchend|ontouch|pointerdown|pointermove|onPointer|input\.on\(\s*["']pointer|touchStarted/.test(code)) return null
  const has = (re) => re.test(code)
  const cursors = has(/createCursorKeys/)
  // Older style: keys known by number, as in "keyCode === 37", "case 37:" or "keys[37]".
  const num = (n) => has(/keyCode|\.which\b/) && has(new RegExp(`(keyCode|which)\\s*===?\\s*${n}\\b|case\\s+${n}\\s*:|\\[\\s*${n}\\s*\\]`))
  const arrows = cursors || has(/Arrow(Left|Right)|LEFT_ARROW/) || num(37) || num(39)
  const tall = cursors || has(/Arrow(Up|Down)|UP_ARROW/) || num(38) || num(40)
  const wasd = has(/["']KeyA["']/) || (has(/["']a["']/i) && has(/["']d["']/i) && has(/keydown|\.key\b/)) || (num(65) && num(68))
  const keys = []
  if (has(/["']Space(bar)?["']|\.key\s*===?\s*["'] ["']|\[["'] ["']\]|\.SPACE\b|cursors\.space/) || num(32)) keys.push('Space')
  if (has(/["']Enter["']|\.ENTER\b/) || num(13)) keys.push('Enter')
  if (has(/["']Shift(Left)?["']|\.SHIFT\b/)) keys.push('ShiftLeft')
  for (const [, l] of code.matchAll(/["']Key([B-CE-RT-VX-Z])["']/g)) if (!keys.includes(`Key${l}`)) keys.push(`Key${l}`)
  if (!arrows && !tall && !wasd && !keys.length) return null
  const move = arrows ? (tall || has(/["']Key[WS]["']/) ? 'arrows' : 'sides') : tall ? 'arrows' : wasd ? 'wasd' : 'none'
  return `${move}:${keys.slice(0, 4).join(',')}`
}
