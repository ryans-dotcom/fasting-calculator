// Keyboard, gamepad and touch, all boiled down to the same few numbers.
import { clamp, ease } from './math.js';

export const blank = () => ({ pitch: 0, roll: 0, yaw: 0, power: 0, ease: 0, act: false, smoke: false, look: false });
const ONE = { up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'], yl: ['KeyQ'], yr: ['KeyE'], power: ['Space'], ease: ['ShiftLeft', 'ShiftRight'], act: ['KeyF', 'Enter'], smoke: ['KeyX'], look: ['KeyV'], cam: ['KeyC'], again: ['KeyR'], emote: ['KeyG'] };
const LEFT = { up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'], yl: ['KeyQ'], yr: ['KeyE'], power: ['Space'], ease: ['ShiftLeft'], act: ['KeyF'], smoke: ['KeyX'], look: ['KeyV'], cam: ['KeyC'], again: ['KeyR'], emote: ['KeyG'] };
const RIGHT = { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], yl: ['Comma'], yr: ['Period'], power: ['Slash', 'Numpad0'], ease: ['ShiftRight', 'NumpadDecimal'], act: ['Enter', 'NumpadEnter'], smoke: ['Quote'], look: ['Semicolon'], cam: ['KeyL'], again: ['Backslash'], emote: ['KeyK'] };
export const KEYNAMES = { Space: 'Space', ShiftLeft: 'Shift', KeyF: 'F', KeyX: 'X', KeyC: 'C', KeyV: 'V', KeyR: 'R', KeyQ: 'Q', KeyE: 'E', KeyG: 'G' };

export class Input {
  constructor(el) {
    this.down = new Set(); this.hits = new Set(); this.taps = [new Set(), new Set()]; this.split = false; this.invert = false; this.device = matchMedia('(pointer: coarse)').matches ? 'touch' : 'keys'; this.menu = new Set(); this.state = [blank(), blank()]; this.touch = blank(); this.pads = []; this.last = []; this.onDevice = null; this.active = true;
    addEventListener('keydown', (e) => {
      if (e.target.closest?.('input,textarea,select') || e.metaKey || e.ctrlKey || e.altKey) return; if (this.active && (/^(Arrow|Space|Slash|Quote)/.test(e.code) || (e.code === 'Enter' && !e.target.closest?.('button')))) e.preventDefault(); if (!e.repeat) { this.down.add(e.code); this.hits.add(e.code); } this.use('keys');
    });
    addEventListener('keyup', (e) => this.down.delete(e.code)); addEventListener('blur', () => { this.down.clear(); }); document.addEventListener('visibilitychange', () => this.down.clear());
    if (el) this.sticks(el);
  }
  use(d) { if (this.device !== d) { this.device = d; this.onDevice?.(d); } }

  /** Touch controls: a stick that appears under the left thumb and buttons under the right. */
  sticks(root) {
    this.root = root; const zone = root.querySelector('.stick-zone'), base = root.querySelector('.stick'), nub = root.querySelector('.nub'); let id = null, ox = 0, oy = 0; const R = 56; const move = (e) => { if (e.pointerId !== id) return; let x = (e.clientX - ox) / R, y = (e.clientY - oy) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } nub.style.transform = `translate(${x * R}px, ${y * R}px)`; const c = (v) => Math.sign(v) * Math.max(0, Math.abs(v) - 0.1) / 0.9; this.touch.roll = c(x); this.touch.pitch = c(y); }; const end = (e) => { if (e.pointerId !== id) return; id = null; this.touch.roll = this.touch.pitch = 0; nub.style.transform = ''; base.classList.remove('on'); base.style.left = base.style.top = ''; };
    zone.addEventListener('pointerdown', (e) => { if (id !== null) return; id = e.pointerId; const b = root.getBoundingClientRect(); ox = e.clientX; oy = e.clientY; base.style.left = `${ox - b.left}px`; base.style.top = `${oy - b.top}px`; base.classList.add('on'); zone.setPointerCapture(id); this.use('touch'); e.preventDefault(); }); zone.addEventListener('pointermove', move); zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
    for (const b of root.querySelectorAll('[data-hold]')) { const k = b.dataset.hold, set = (v) => (e) => { e.preventDefault(); b.classList.toggle('on', v); if (k === 'power' || k === 'ease') this.touch[k] = v ? 1 : 0; else if (k === 'yl' || k === 'yr') this.touch.yaw = v ? (k === 'yl' ? -1 : 1) : 0; else this.touch[k] = v; this.use('touch'); if (v) b.setPointerCapture?.(e.pointerId); }; b.addEventListener('pointerdown', set(true)); b.addEventListener('pointerup', set(false)); b.addEventListener('pointercancel', set(false)); b.addEventListener('contextmenu', (e) => e.preventDefault()); }
    for (const b of root.querySelectorAll('[data-tap]')) b.addEventListener('click', () => { this.taps[0].add(b.dataset.tap); });
  }

  poll(dt) {
    const pads = [...(navigator.getGamepads?.() || [])].filter((p) => p && p.connected && p.axes.length >= 2); const taps = this.taps; const press = (codes) => codes.some((c) => this.hits.has(c)), held = (codes) => codes.some((c) => this.down.has(c)); this.menu.clear();
    for (let i = 0; i < 2; i++) {
      const s = this.state[i], M = this.split ? (i ? RIGHT : LEFT) : i ? null : ONE; let p = 0, r = 0, y = 0, pw = 0, es = 0, act = false, sm = false, lk = false;
      if (M) { p = (held(M.down) ? 1 : 0) - (held(M.up) ? 1 : 0); r = (held(M.right) ? 1 : 0) - (held(M.left) ? 1 : 0); y = (held(M.yr) ? 1 : 0) - (held(M.yl) ? 1 : 0); pw = held(M.power) ? 1 : 0; es = held(M.ease) ? 1 : 0; act = held(M.act); sm = held(M.smoke); lk = held(M.look); for (const k of ['act', 'smoke', 'cam', 'again', 'emote', 'yl', 'yr']) if (press(M[k])) taps[i].add(k); const k = ease(9, dt); s.kp = (s.kp || 0) + (p - (s.kp || 0)) * k; s.kr = (s.kr || 0) + (r - (s.kr || 0)) * k; p = Math.abs(s.kp) < 0.01 ? 0 : s.kp; r = Math.abs(s.kr) < 0.01 ? 0 : s.kr; }
      const g = this.split && pads.length === 1 ? (i === 1 ? pads[0] : null) : pads[i]; if (g) {
        const dz = (v) => (Math.abs(v) < 0.14 ? 0 : (v - Math.sign(v) * 0.14) / 0.86), B = (n) => g.buttons[n]?.pressed || false, V = (n) => g.buttons[n]?.value || 0, L = this.last[i] || [], gx = dz(g.axes[0] || 0), gy = dz(g.axes[1] || 0); if (Math.abs(gx) + Math.abs(gy) > 0.3 || g.buttons.some((b) => b.pressed)) this.use('pad');
        p = clamp(p + gy, -1, 1); r = clamp(r + gx, -1, 1); y = clamp(y + (B(5) ? 1 : 0) - (B(4) ? 1 : 0), -1, 1); pw = Math.max(pw, V(7), B(0) ? 1 : 0); es = Math.max(es, V(6), B(1) ? 1 : 0); act = act || B(2); sm = sm || B(3); lk = lk || B(11); const tap = (n, k) => { if (B(n) && !L[n]) taps[i].add(k); }; tap(2, 'act'); tap(3, 'smoke'); tap(8, 'cam'); tap(4, 'yl'); tap(5, 'yr'); tap(12, 'emote'); if (B(9) && !L[9]) this.menu.add('pause'); if (B(0) && !L[0]) this.menu.add('ok'); if (B(1) && !L[1]) this.menu.add('back'); for (const [n, k] of [[12, 'up'], [13, 'down'], [14, 'left'], [15, 'right']]) if (B(n) && !L[n]) this.menu.add(k); const ax = [gy < -0.6, gy > 0.6, gx < -0.6, gx > 0.6]; ['up', 'down', 'left', 'right'].forEach((k, n) => { if (ax[n] && !L['a' + n]) this.menu.add(k); }); const N = g.buttons.map((b) => b.pressed); ax.forEach((v, n) => (N['a' + n] = v)); this.last[i] = N;
      }
      if (i === 0) { const t = this.touch; p = clamp(p + t.pitch, -1, 1); r = clamp(r + t.roll, -1, 1); y = clamp(y + t.yaw, -1, 1); pw = Math.max(pw, t.power); es = Math.max(es, t.ease); act = act || !!t.act; sm = sm || !!t.smoke; }
      s.pitch = this.invert ? -p : p; s.roll = r; s.yaw = y; s.power = pw; s.ease = es; s.act = act; s.smoke = sm; s.look = lk;
    }
    if (this.hits.has('Escape') || this.hits.has('KeyP')) this.menu.add('pause'); if (this.hits.has('KeyM')) this.menu.add('map'); if (this.hits.has('KeyT')) this.menu.add('chat'); if (this.hits.has('KeyH')) this.menu.add('hud'); if (this.hits.has('KeyO')) this.menu.add('photo'); this.hits.clear();
  }
  tapped(i, k) { return this.taps[i].delete(k); }
  flush() { this.taps.forEach((t) => t.clear()); this.hits.clear(); this.menu.clear(); }
}
