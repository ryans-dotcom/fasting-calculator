// Keyboard, touch and gamepad folded into one small set of actions.
import { clamp, damp } from './util.js';

const KEYS = { KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', KeyW: 'pump', ArrowUp: 'pump', KeyS: 'stall', ArrowDown: 'stall', Space: 'trick', ShiftLeft: 'flow', ShiftRight: 'flow' };
const TAPS = { KeyC: 'camera', KeyP: 'photo', Escape: 'pause', KeyR: 'replay', KeyH: 'hide' };

export class Input {
  constructor(touchRoot) {
    this.down = {}; this.taps = new Set(); this.device = matchMedia('(pointer:coarse)').matches ? 'touch' : 'keys'; this.enabled = false; this.stick = null; this.touch = {}; this.pad = null; this.x = 0; this.last = {}; this.onDevice = null; this.drag = { x: 0, y: 0, z: 0 };
    addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return; this.setDevice('keys');
      const k = KEYS[e.code], t = TAPS[e.code]; if (!this.enabled) { if (t === 'pause' && !e.repeat) this.taps.add('pause'); return; }
      if (k) { if (!this.down[k] && k === 'trick') this.taps.add('trickPress'); this.down[k] = 1; e.preventDefault(); } if (t && !e.repeat) this.taps.add(t); if (!e.repeat) this.taps.add('any');
    });
    addEventListener('keyup', (e) => { const k = KEYS[e.code]; if (k) this.down[k] = 0; });
    addEventListener('blur', () => this.release());
    this.bindTouch(touchRoot);
  }
  setDevice(d) { if (this.device !== d) { this.device = d; this.onDevice?.(d); } }
  release() { this.down = {}; this.touch = {}; this.stick = null; this.knob?.style.removeProperty('transform'); }

  bindTouch(root) {
    this.root = root; const zone = root.querySelector('.stick'), knob = this.knob = root.querySelector('.knob'), ring = root.querySelector('.stick-ring');
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.setDevice('touch'); }, { capture: true });
    zone.addEventListener('pointerdown', (e) => { e.preventDefault(); this.stick = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, y: 0 }; const r = zone.getBoundingClientRect(); ring.style.left = `${e.clientX - r.left}px`; ring.style.top = `${e.clientY - r.top}px`; try { zone.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ } this.taps.add('any'); });
    zone.addEventListener('pointermove', (e) => { const s = this.stick; if (!s || s.id !== e.pointerId) return; const R = 56, dx = e.clientX - s.x0, dy = e.clientY - s.y0, l = Math.hypot(dx, dy) || 1, k = Math.min(1, R / l); s.x = clamp(dx / R, -1, 1); s.y = clamp(dy / R, -1, 1); knob.style.transform = `translate(${dx * k}px,${dy * k}px)`; });
    const end = (e) => { if (this.stick?.id === e.pointerId) { this.stick = null; knob.style.transform = ''; } }; zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
    for (const b of root.querySelectorAll('[data-hold]')) { const k = b.dataset.hold; b.addEventListener('pointerdown', (e) => { e.preventDefault(); this.touch[k] = 1; b.classList.add('on'); if (k === 'trick') this.taps.add('trickPress'); this.taps.add('any'); try { b.setPointerCapture(e.pointerId); } catch { /* same */ } }); const up = () => { this.touch[k] = 0; b.classList.remove('on'); }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); }
    for (const b of root.querySelectorAll('[data-tap]')) b.addEventListener('click', () => this.taps.add(b.dataset.tap));
  }

  /** mouse / one-finger drag for the photo camera */
  bindDrag(el) {
    const pts = new Map(); el.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, [e.clientX, e.clientY]); try { el.setPointerCapture(e.pointerId); } catch { /* same */ } });
    el.addEventListener('pointermove', (e) => { const p = pts.get(e.pointerId); if (!p) return; if (pts.size === 1) { this.drag.x += e.clientX - p[0]; this.drag.y += e.clientY - p[1]; } else { const o = [...pts.entries()].find(([i]) => i !== e.pointerId)[1], a = Math.hypot(p[0] - o[0], p[1] - o[1]), b = Math.hypot(e.clientX - o[0], e.clientY - o[1]); this.drag.z += (a - b) * .01; } pts.set(e.pointerId, [e.clientX, e.clientY]); });
    const up = (e) => pts.delete(e.pointerId); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('wheel', (e) => { this.drag.z += e.deltaY * .002; e.preventDefault(); }, { passive: false });
  }

  /** Call once per frame. x is in screen space: -1 left, +1 right. */
  read(dt) {
    const d = this.down, t = this.touch, s = this.stick, o = { x: 0, pump: 0, stall: 0, trick: 0, flow: 0 };
    let x = (d.right ? 1 : 0) - (d.left ? 1 : 0); o.pump = d.pump ? 1 : 0; o.stall = d.stall ? 1 : 0; o.trick = d.trick || t.trick ? 1 : 0; o.flow = d.flow || t.flow ? 1 : 0;
    if (s) { x = Math.abs(s.x) > .14 ? Math.sign(s.x) * (Math.abs(s.x) - .14) / .86 : 0; if (s.y < -.55) o.pump = 1; if (s.y > .6) o.stall = 1; }
    const g = navigator.getGamepads ? [...navigator.getGamepads()].find((p) => p?.connected) : null;
    if (g) {
      const b = g.buttons.map((q) => q.pressed || q.value > .4), gx = g.axes[0] || 0, was = this.last; if (b.some(Boolean) || Math.abs(gx) > .3) this.setDevice('pad'); if (Math.abs(gx) > .16) x = gx; if (b[14]) x = -1; if (b[15]) x = 1;
      if (b[7] || b[12]) o.pump = 1; if (b[6] || b[13]) o.stall = 1; if (b[0]) o.trick = 1; if (b[2] || b[5]) o.flow = 1;
      const edge = (i) => b[i] && !was[i]; if (edge(0)) { this.taps.add('trickPress'); this.taps.add('padA'); this.taps.add('any'); } if (edge(3)) this.taps.add('camera'); if (edge(9)) this.taps.add('pause'); if (edge(1)) this.taps.add('padB'); if (edge(12) || (g.axes[1] < -.6 && !(was.ay < -.6))) this.taps.add('padUp'); if (edge(13) || (g.axes[1] > .6 && !(was.ay > .6))) this.taps.add('padDown'); if (edge(14) || (gx < -.6 && !(was.ax < -.6))) this.taps.add('padLeft'); if (edge(15) || (gx > .6 && !(was.ax > .6))) this.taps.add('padRight');
      this.last = Object.assign([...b], { ax: gx, ay: g.axes[1] || 0 });
    }
    this.x = damp(this.x, x, Math.abs(x) > Math.abs(this.x) ? 16 : 22, dt); if (Math.abs(this.x) < .01) this.x = 0;
    o.x = clamp(this.x, -1, 1); o.taps = this.taps; o.trickPress = this.taps.has('trickPress') ? 1 : 0; this.taps = new Set(); return o;
  }
}
