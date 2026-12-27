// Keyboard, mouse, gamepad and touch, all boiled down to the same few wishes.
import { clamp } from './physics.js'

export const BINDS = {
  KeyJ: 'drive', KeyK: 'lob', KeyL: 'kill', Space: 'dive', KeyE: 'star', KeyQ: 'item', KeyV: 'view', Escape: 'pause', KeyP: 'pause', Enter: 'ok', Numpad1: 'drive', Numpad2: 'lob', Numpad3: 'kill', KeyT: 'taunt',
}
// Two players at one computer: [player, action]
const SHARED = { KeyF: [0, 'drive'], KeyG: [0, 'lob'], KeyH: [0, 'kill'], Space: [0, 'dive'], KeyE: [0, 'star'], KeyQ: [0, 'item'], KeyT: [0, 'taunt'], Comma: [1, 'drive'], Period: [1, 'lob'], Slash: [1, 'kill'], ShiftRight: [1, 'dive'], Enter: [1, 'star'], NumpadEnter: [1, 'star'], Quote: [1, 'item'], Numpad1: [1, 'drive'], Numpad2: [1, 'lob'], Numpad3: [1, 'kill'], Numpad0: [1, 'dive'], Semicolon: [1, 'taunt'], Escape: [0, 'pause'], KeyP: [0, 'pause'] }
const SHOTS = ['drive', 'lob', 'kill']

export class Input {
  constructor(el) {
    this.keys = new Set(); this.on = () => {}; this.on2 = () => {}; this.shared = false; this.pad2 = {}; this.el = el; this.enabled = false
    this.aim = 0; this.pointer = { x: 0, y: 0 }; this.mode = 'mouse'; this.stick = { x: 0, y: 0 }; this.touchAim = 0; this.pad = {}; this.touch = matchMedia('(pointer: coarse)').matches && !matchMedia('(pointer: fine)').matches
    addEventListener('keydown', (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return
      const two = this.shared && this.enabled ? SHARED[e.code] : null
      if (this.shared && this.enabled) { if (two || /Arrow/.test(e.code)) e.preventDefault(); if (e.repeat) return; this.keys.add(e.code); if (two) { if (SHOTS.includes(two[1]) && !two[0]) this.mode = 'keys'; (two[0] ? this.on2 : this.on)(two[1], true) } return }
      const b = BINDS[e.code]
      if (this.enabled && (b || /Arrow|Tab/.test(e.code)) && b !== 'ok') e.preventDefault()
      if (e.repeat) return
      this.keys.add(e.code)
      if (SHOTS.includes(b)) this.mode = 'keys'
      if (b) this.on(b, true)
    })
    addEventListener('keyup', (e) => { this.keys.delete(e.code); if (this.shared && SHARED[e.code]) { const [q, a] = SHARED[e.code]; if (SHOTS.includes(a)) (q ? this.on2 : this.on)(a, false); return } const b = BINDS[e.code]; if (SHOTS.includes(b)) this.on(b, false) })
    addEventListener('blur', () => { this.keys.clear(); for (const s of SHOTS) { this.on(s, false); this.on2(s, false) } })
    addEventListener('contextmenu', (e) => { if (this.enabled) e.preventDefault() })
    addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; this.pointer.x = e.clientX / innerWidth * 2 - 1; this.pointer.y = e.clientY / innerHeight * 2 - 1; if (Math.abs(e.movementX) + Math.abs(e.movementY) > 2) this.mode = 'mouse' })
    el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; this.mode = 'mouse'; this.held = this.shotFor(e); this.on(this.held, true) })
    addEventListener('pointerup', (e) => { if (e.pointerType === 'touch' || !this.held) return; this.on(this.held, false); this.held = null })
    el.addEventListener('wheel', (e) => { if (this.enabled) e.preventDefault() }, { passive: false })
  }
  shotFor(e) { return e.button === 2 ? 'lob' : e.button === 1 || e.shiftKey ? 'kill' : 'drive' }

  /** Where the feet want to go: x is right, z is toward the camera. */
  move2() { const k = this.keys, h = (c) => (k.has(c) ? 1 : 0), x = h('ArrowRight') - h('ArrowLeft') + (this.pad2.x || 0), z = h('ArrowDown') - h('ArrowUp') + (this.pad2.y || 0), n = Math.hypot(x, z); return n > 1 ? { x: x / n, z: z / n } : { x, z } }
  move() {
    if (this.shared) { const k = this.keys, h = (c) => (k.has(c) ? 1 : 0), x = h('KeyD') - h('KeyA') + (this.pad.x || 0), z = h('KeyS') - h('KeyW') + (this.pad.y || 0), n = Math.hypot(x, z); return n > 1 ? { x: x / n, z: z / n } : { x, z } }
    const k = this.keys, h = (...c) => c.some((q) => k.has(q))
    let x = (h('KeyD', 'ArrowRight') ? 1 : 0) - (h('KeyA', 'ArrowLeft') ? 1 : 0), z = (h('KeyS', 'ArrowDown') ? 1 : 0) - (h('KeyW', 'ArrowUp') ? 1 : 0)
    x += this.stick.x + (this.pad.x || 0); z += this.stick.y + (this.pad.y || 0)
    const n = Math.hypot(x, z)
    return n > 1 ? { x: x / n, z: z / n } : { x, z }
  }
  /** Where on the front wall the shot should go, from -1 (left) to 1 (right). */
  aimX(project) {
    if (this.mode === 'mouse') this.aim = clamp(project(this.pointer.x, this.pointer.y), -1, 1)
    else if (this.mode === 'touch') this.aim = clamp(this.stick.x * 1.2, -1, 1)
    else if (this.mode === 'pad') this.aim = clamp(Math.abs(this.pad.ax) > 0.15 ? this.pad.ax * 1.1 : this.pad.x, -1, 1)
    else this.aim = this.move().x
    return this.aim
  }

  poll() {
    const pads = [...(navigator.getGamepads?.() || [])].filter((g) => g?.connected && g.buttons.length >= 10)
    // With one gamepad and two players, the second player gets it.
    if (this.shared) { this.pad2 = this.read(pads[pads.length > 1 ? 1 : 0], this.pad2, this.on2); this.pad = this.read(pads.length > 1 ? pads[0] : null, this.pad, (k, d) => { this.mode = 'pad'; this.on(k, d) }) } else this.pad = this.read(pads[0], this.pad, (k, d) => { this.mode = 'pad'; this.on(k, d) })
  }
  read(p, old, on) {
    if (!p) return {}
    const dz = (v) => (Math.abs(v) < 0.18 ? 0 : v), was = old.b || [], b = p.buttons.map((q) => q.pressed)
    const now = { x: dz(p.axes[0]) + (b[15] ? 1 : 0) - (b[14] ? 1 : 0), y: dz(p.axes[1]) + (b[13] ? 1 : 0) - (b[12] ? 1 : 0), ax: dz(p.axes[2] || 0), b }
    const map = { 0: 'drive', 2: 'kill', 3: 'lob', 1: 'dive', 7: 'drive', 5: 'star', 4: 'item', 8: 'view', 9: 'pause' }
    for (const i in map) if (b[i] !== !!was[i]) { if (b[i] || SHOTS.includes(map[i])) on(map[i], b[i]); if (b[i] && +i === 0) on('ok', true) }
    return now
  }

  /** On-screen stick and buttons for phones and tablets. */
  buildTouch(root) {
    const zone = document.createElement('div'); zone.className = 'stick'; zone.innerHTML = '<i></i>'
    const pads = document.createElement('div'); pads.className = 'pads'
    pads.innerHTML = [['lob', 'Lob'], ['kill', 'Kill'], ['drive', 'Drive'], ['dive', 'Dive'], ['star', 'Star'], ['item', 'Item']].map(([a, b]) => `<button data-b="${a}" class="p-${a}" type="button">${b}</button>`).join('')
    root.append(zone, pads)
    let id = null, ox = 0, oy = 0
    const nub = zone.firstChild, R = 52
    zone.addEventListener('pointerdown', (e) => { id = e.pointerId; zone.setPointerCapture(id); const r = zone.getBoundingClientRect(); ox = e.clientX; oy = e.clientY; nub.style.cssText = `left:${ox - r.left}px;top:${oy - r.top}px;opacity:1`; this.mode = 'touch' })
    zone.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; let x = (e.clientX - ox) / R, y = (e.clientY - oy) / R; const n = Math.hypot(x, y); if (n > 1) { x /= n; y /= n } this.stick = { x, y }; nub.style.setProperty('--x', x * 26 + 'px'); nub.style.setProperty('--y', y * 26 + 'px') })
    const end = (e) => { if (e.pointerId !== id) return; id = null; this.stick = { x: 0, y: 0 }; nub.style.opacity = 0 }
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end)
    for (const b of pads.children) {
      const k = b.dataset.b
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('on'); this.mode = 'touch'; this.on(k, true) })
      const up = () => { b.classList.remove('on'); if (SHOTS.includes(k)) this.on(k, false) }
      b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up)
    }
  }
}
