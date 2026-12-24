// Everything on the glass: flight HUD, hangar, star chart, photo mode, settings.
import * as THREE from 'three'
import { store, save } from './store.js'
import { PARTS, EXTRAS, FINISH, PATTERNS, TRAILS, SLIDERS, SWATCHES, PRESETS, BASIC, randomDesign, fixDesign, Ship, mergeParts, paintMaterial, lightMaterial, glassMaterial } from './ship.js'
import { makeScape, rng } from './scapes.js'
import { host } from './host.js'

const $ = id => document.getElementById(id)
// el('button', { class, onclick, ... }, ...children): text is always set as text
const el = (tag, o = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(o)) { if (v == null) continue; if (k.startsWith('on')) e[k] = v; else if (k === 'text') e.textContent = v; else if (k in e && k !== 'list' && typeof v !== 'string') e[k] = v; else e.setAttribute(k, v) } e.append(...kids.filter(x => x != null)); return e }
const press = (b, on) => b.setAttribute('aria-pressed', String(!!on))
const svg = d => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('viewBox', '0 0 24 24'); p.setAttribute('d', d); s.append(p); return s }
const STAR = 'm12 3.6 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z', FINE = matchMedia('(pointer: fine)').matches
const TABS = [['ships', 'Ships'], ['cockpit', 'Cockpit'], ['hull', 'Hull'], ['wing', 'Wings'], ['engine', 'Engines'], ['tail', 'Tail'], ['extras', 'Extras'], ['shape', 'Shape'], ['paint', 'Paint'], ['lights', 'Lights'], ['number', 'Number']]
// where the camera swings to for each tab: [azimuth, elevation, distance]
const LOOK = { ships: [2.5, .28, 1], cockpit: [2.7, .3, .72], hull: [1.95, .22, .95], wing: [2.35, .62, 1], engine: [.55, .22, .74], tail: [.85, .3, .8], extras: [2.2, .5, .9], shape: [2.35, .7, 1.05], paint: [2.2, .5, .95], lights: [.7, .3, 1], number: [1.65, .22, .8] }
const nice = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : Math.round(n).toLocaleString()

export class UI {
  constructor(g) {
    this.g = g; this.tab = 'ships'; this.undoS = []; this.thumbs = new Map(); this.idle = 0; this.marks = []; this.sheet = null; this.queue = []
    const on = (id, f) => $(id).onclick = e => { g.audio.start(); g.audio.tap(); f(e) }
    on('t-fly', () => { g.setState('fly'); g.setCruise(true); this.hint(FINE ? 'Steer any time with the mouse or W A S D. Press J to jump.' : 'Sit back, or tap Steer to take the controls. Tap Jump for somewhere new.', 6) })
    on('t-build', () => g.setState('hangar'))
    on('b-hangar', () => g.setState('hangar')); on('b-photo', () => g.setState('photo')); on('b-set', () => this.open('settings')); on('b-chart', () => this.open('chart')); on('b-jump', () => g.startJump())
    on('b-cruise', () => g.setCruise(true)); on('b-steer', () => { g.setCruise(false); this.hint(FINE ? 'Drag, or use W A S D. Hold Space to boost. Q and E roll.' : 'Drag anywhere to steer. Hold Boost to go faster.', 5) })
    const b = $('b-boost'); b.onpointerdown = e => { b.setPointerCapture?.(e.pointerId); g.input.boost = true; g.audio.start() }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => g.input.boost = false; b.oncontextmenu = e => e.preventDefault()
    $('throttle').oninput = e => g.throttle = e.target.value / 100
    on('ph-back', () => g.setState('fly')); on('ph-freeze', e => { g.freeze = !g.freeze; press(e.target, g.freeze); e.target.textContent = g.freeze ? 'Frozen' : 'Moving' }); $('ph-fov').oninput = e => g.photoFov = +e.target.value; $('ph-snap').onclick = () => this.photo()
    on('h-done', () => { g.setState('fly'); g.setCruise(true) }); on('h-undo', () => { const d = this.undoS.pop(); if (d) { g.setDesign(d); this.fill() } }); on('h-rand', () => this.change(() => ({ ...randomDesign() }))); on('h-save', () => { store.hangar = [structuredClone(g.design), ...store.hangar].slice(0, 30); save(); this.toast(g.design.name + ' saved', 'Find it under Ships.'); if (this.tab === 'ships') this.fill() })
    $('h-name').oninput = e => { g.design.name = e.target.value.slice(0, 22); store.design = g.design; save() }; $('h-name').onkeydown = e => { if (e.key === 'Enter') e.target.blur() }
    on('s-close', () => this.close())
    const wake = () => { this.idle = 0; document.body.classList.remove('quiet') }; for (const e of ['pointerdown', 'pointermove', 'keydown', 'focusin']) addEventListener(e, wake)
    $('tabs').append(...TABS.map(([k, n]) => el('button', { role: 'tab', id: 'tab-' + k, 'aria-controls': 'opts', text: n, onclick: e => { this.tab = k; this.fill(); e.target.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }) } })))
    Promise.resolve(host?.use?.('downloads')).then(d => this.dl = d).catch(() => {})
  }
  // ---- loading ----
  progress(p) { if ((p = Math.min(1, p)) < (this.p || 0)) return; this.p = p; $('bar').value = p; $('bootmsg').textContent = p < .5 ? 'Fuelling the ship' : p < .86 ? 'Unfolding the wings' : p < .98 ? 'Painting the sky' : 'Ready' }
  fail(a, b) { const B = $('boot'); B.hidden = false; B.style.opacity = 1; B.classList.add('bad'); $('bootmsg').textContent = a + ' ' + b; for (const i of ['title', 'hud']) $(i).hidden = true }

  // ---- modes ----
  state(s, was) {
    const G = this.g; this.close(); this.quiet(); $('hud').hidden = s !== 'fly'; $('photo').hidden = s !== 'photo'; $('hangar').hidden = s !== 'hangar'; $('title').hidden = s !== 'title'
    if (was === 'boot') { $('boot').style.opacity = 0; setTimeout(() => $('boot').hidden = true, 900); const d = G.design, basic = d.name === BASIC.name || !store.design; $('t-fly').textContent = basic ? 'Fly the Sparrow' : 'Keep flying ' + (d.name || 'your ship'); $('t-build').textContent = basic ? 'Design a ship' : 'Change the ship' }
    if (s === 'hangar') { this.undoS = []; this.fill() } else this.queue.length = 0
    if (s === 'photo') { $('ph-fov').value = 58; press($('ph-freeze'), true); $('ph-freeze').textContent = 'Frozen' }
    if (s === 'fly') this.cruise(G.cruise)
    document.body.classList.remove('quiet'); this.idle = 0
  }
  back() { if (this.sheet) this.close(); else if (this.g.state === 'hangar' || this.g.state === 'photo') this.g.setState('fly') }
  cruise(v) { press($('b-cruise'), v); press($('b-steer'), !v); document.body.classList.toggle('steer', !v); $('throttle').value = Math.round(this.g.throttle * 100); if (v && this.g.view === 3) { this.g.view = 0; this.g.ship.group.visible = true } }
  offset() { const s = this.g.state === 'hangar' ? $('hangar') : null; if (!s) return [0, 0]; const r = s.getBoundingClientRect(); return r.width >= innerWidth - 2 ? [0, r.height / 2] : [r.width / 2, 0] }
  // how much further back the hangar camera must stand to keep the ship clear of the panel
  get room() { const r = $('hangar').getBoundingClientRect(), h = innerHeight, full = r.width >= innerWidth - 2; return Math.max(h / (full ? h - r.height : h) * 1.02, h / (full ? innerWidth : innerWidth - r.width) * 1.06) }
  place(S) { document.documentElement.style.setProperty('--acc', S.accent); $('p-name').textContent = S.name; $('p-label').textContent = S.label }
  jumping(S, on) { document.body.classList.toggle('jumping', on); if (on) { this.close(); $('p-name').textContent = S.name; $('p-label').textContent = 'Jumping to ' + article(S.label) } else if (this.g.spec) { $('p-label').textContent = this.g.spec.label } }
  toast(a, b, n) { const t = $('toast'); t.replaceChildren(el('b', { text: a }), el('span', { text: b || '' })); t.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => t.classList.remove('on'), 1000 * (3.2 + (b || '').length * .045)) }
  hint(a, s = 1.4) { const t = $('toast'); t.replaceChildren(el('span', { text: a })); t.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => t.classList.remove('on'), s * 1000) }
  quiet() { clearTimeout(this.tt); $('toast').classList.remove('on') }
  stick(x, y, dx, dy) { const s = $('stick'); s.hidden = x == null; if (x != null) { s.style.left = x + 'px'; s.style.top = y + 'px'; s.firstElementChild.style.transform = `translate(${dx}px,${dy}px)` } }

  // ---- markers in space ----
  markers(T) { this.targets = T; this.marks = T.map((t, i) => { const d = el('small'), b = el('button', { tabIndex: -1, style: 'opacity:0', onclick: () => { this.g.setCruise(true, i); this.g.audio.tap(); this.hint('Heading for ' + t.name) } }, el('i'), el('span', { text: t.name }, d)); return { b, d, t } }); $('marks').replaceChildren(...this.marks.map(m => m.b)) }
  frame(dt) {
    const G = this.g; if (G.state === 'fly') {
      this.idle += dt; if (this.idle > 9 && G.cruise && !this.sheet && !document.querySelector('#hud :focus-visible')) document.body.classList.add('quiet')
      this.ft = (this.ft || 0) + dt; if (this.ft > .12) { this.ft = 0; const J = G.jump; $('spd').textContent = nice(G.speed * 3) + ' km/s' }
      if (!G.jump.on && !document.body.classList.contains('quiet')) {
        const v = this.v ||= new THREE.Vector3(), W = innerWidth, H = innerHeight, used = []
        const L = this.marks.map(m => { m.dist = m.t.pos.distanceTo(G.pos); return m }).sort((a, b) => (b.t === G.targets[G.targetI]) - (a.t === G.targets[G.targetI]) || a.dist - b.dist); let shown = 0
        for (const m of L) {
          v.copy(m.t.pos).project(G.cam); const x = (v.x * .5 + .5) * W, y = (-v.y * .5 + .5) * H, on = v.z < 1 && x > 24 && x < W - 60 && y > 100 && y < H - 130 && shown < (W < 600 ? 4 : 7) && !used.some(u => Math.abs(u[0] - x) < 150 && Math.abs(u[1] - y) < 40)
          m.b.style.opacity = on ? 1 : 0; m.b.style.pointerEvents = on ? 'auto' : 'none'; if (!on) continue; shown++; used.push([x, y]); const f = x > W - 170; m.b.style.flexDirection = f ? 'row-reverse' : ''; const X = f ? `calc(${(x + 22).toFixed(1)}px - 100%)` : (x - 22).toFixed(1) + 'px'; m.b.style.transform = `translate(${X},${(y - 22).toFixed(1)}px)`; m.b.style.setProperty('--at', m.b.style.transform)
          m.d.textContent = nice(Math.max(0, m.dist - m.t.r) * 3) + ' km'; m.b.className = m.t === G.targets[G.targetI] && G.cruise ? 'on' : m.t.done ? 'done' : ''
        }
      }
    }
    if (this.queue.length && G.state === 'hangar') this.queue.shift()()
  }

  // ---- photo ----
  async photo() {
    const blob = await this.g.snap(); if (!blob) return; const name = `slowlight-${this.g.spec.name}.jpg`.toLowerCase().replace(/[^a-z0-9.]+/g, '-')
    if (this.dl) { try { await this.dl.save({ filename: name, data: blob }); return } catch (e) { if (/declin|cancel|denied/i.test((e?.code || '') + (e?.message || ''))) return } }
    else if (!host && window === window.top) { // inside another site's frame downloads are often blocked, so show the picture instead
      const f = new File([blob], name, { type: 'image/jpeg' }); if (!FINE && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return } catch (e) { if (e.name === 'AbortError') return } } else { const u = URL.createObjectURL(blob), a = el('a', { href: u, download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(u), 5e3); this.toast('Photo saved', name); return } }
    const u = URL.createObjectURL(blob); this.openSheet('Your photo', [el('img', { id: 'shotview', src: u, alt: 'Your photo of ' + this.g.spec.name }), el('p', { class: 'note', text: 'Press and hold, or right click, to save the picture.' })])
  }

  // ---- sheets ----
  open(k) { if (k === 'chart') this.chart(); else this.settings() }
  openSheet(t, kids) { this.quiet(); document.body.classList.add('sheet'); this.sheet = t; $('s-title').textContent = t; $('s-body').replaceChildren(...kids); $('sheet').hidden = false; $('s-body').scrollTop = 0; $('s-close').focus({ preventScroll: true }) }
  close() { if (!this.sheet) return; this.sheet = null; document.body.classList.remove('sheet'); $('sheet').hidden = true; $('s-body').replaceChildren() }
  chart() {
    const G = this.g, go = S => { this.close(); G.setState('fly'); G.startJump(S) }
    const card = S => { const c = el('canvas', { width: 640, height: 250 }); drawPlace(c, S); return el('button', { onclick: () => go(S) }, c, el('span', { text: S.name }, el('small', { text: S.label }))) }
    const list = el('div', { class: 'logs' }), draw = () => { const L = [...store.log].sort((a, b) => !!b.fav - !!a.fav || b.t - a.t).filter(l => l.seed !== G.spec.seed); list.replaceChildren(...(L.length ? L.map(l => { const st = el('button', { class: 'st', 'aria-label': 'Keep ' + l.name, onclick: () => { const o = store.log.find(x => x.seed === l.seed); o.fav = !o.fav; save(); draw() } }, svg(STAR)); press(st, l.fav); return el('div', {}, el('button', { onclick: () => go(makeScape(l.seed, l.type)) }, el('span', { text: l.name }, el('small', { text: l.label }))), st) }) : [el('p', { class: 'note', text: 'Places you have been will be listed here, so you can go back.' })])) }
    draw(); const more = el('button', { class: 'soft', style: 'width:100%;margin-top:10px', text: 'Look further out', onclick: () => { G.next = null; this.chart() } })
    this.openSheet('Where to next', [el('div', { class: 'dest' }, ...G.candidates().map(card)), more, el('h3', { text: 'Your log' }), el('p', { class: 'note', style: 'margin:0 0 6px', text: `${store.found.length} ${store.found.length === 1 ? 'thing' : 'things'} found, ${store.jumps} ${store.jumps === 1 ? 'jump' : 'jumps'} made` }), list])
  }
  settings() {
    const G = this.g, S = store.set, vol = (k, n) => el('label', { class: 'sl' }, n, el('input', { type: 'range', id: 'set-' + k, min: '0', max: '1', step: '.05', value: String(S[k]), oninput: e => { S[k] = +e.target.value; G.audio.start(); G.audio.volume(S.music, S.sfx); save() } }))
    const chk = (k, n) => el('label', { class: 'check' }, n, el('input', { type: 'checkbox', id: 'set-' + k, checked: S[k], onchange: e => { S[k] = e.target.checked; save() } }))
    const Q = [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['ultra', 'Ultra']], q = el('div', { class: 'chips' }), dq = () => q.replaceChildren(...Q.map(([k, n]) => { const b = el('button', { text: n, onclick: () => { S.quality = k; save(); dq() } }); press(b, S.quality === k); return b })); dq()
    const views = el('div', { class: 'chips' }), dv = () => views.replaceChildren(...['Chase', 'Close', 'Wide', 'Nose'].map((n, i) => { const b = el('button', { text: n, onclick: () => { G.setCruise(false); G.view = i; G.ship.group.visible = i !== 3; dv() } }); press(b, !G.cruise && G.view === i); return b })); dv()
    this.openSheet('Settings', [el('h3', { text: 'Sound' }), vol('music', 'Music'), vol('sfx', 'Ship'), el('h3', { text: 'Detail' }), q, el('p', { class: 'note', text: 'A change here takes effect at your next jump. If things stutter, the picture sharpens or softens by itself to keep up.' }), el('h3', { text: 'View when steering' }), views, el('h3', { text: 'Flying' }), chk('autojump', 'On Cruise, jump on after a while'), chk('invert', 'Pull down to climb'),
      ...(FINE ? [el('h3', { text: 'Keys' }), el('dl', {}, ...[['W A S D', 'steer'], ['Q E', 'roll'], ['R F', 'throttle'], ['Space', 'boost'], ['J', 'jump'], ['V', 'cruise or steer'], ['C', 'change view'], ['M', 'star chart'], ['H', 'hangar'], ['P', 'photo mode']].flatMap(([a, b]) => [el('dt', { text: a }), el('dd', { text: b })]))] : []), ...(host ? [el('div', { class: 'row', style: 'margin-top:16px' }, el('claude-share'), el('claude-comment'))] : []), el('p', { class: 'note', text: 'Ships and structures modelled in Blender. Rock scans from ambientCG. Drawn with three.js. Type is Saira.' })])
  }

  // ---- hangar ----
  change(fn, light) { const G = this.g, d = structuredClone(G.design); if (!this.holding) { this.undoS.push(structuredClone(G.design)); if (this.undoS.length > 60) this.undoS.shift() } const n = fn(d) || d; if (light) { G.design = fixDesign(n); G.ship.recolor(G.design); store.design = G.design; save() } else G.setDesign(n); $('h-undo').disabled = !this.undoS.length; if (!this.holding) this.fill(true) }
  fill(keep) {
    const G = this.g, D = G.design, t = this.tab, O = $('opts'), top = O.scrollTop; for (const [k] of TABS) $('tab-' + k).setAttribute('aria-selected', String(k === t)); if (document.activeElement !== $('h-name')) $('h-name').value = D.name; $('h-undo').disabled = !this.undoS.length; $('h-undo').style.opacity = this.undoS.length ? 1 : .45
    if (!keep) { const L = LOOK[t]; G.orbit.taz = L[0]; G.orbit.tel = L[1]; G.orbit.d = L[2] } this.queue.length = 0
    const H = t => el('h3', { text: t })
    const tile = (name, on, fn, key, shot, cls) => { const c = el('canvas', { width: 200, height: 150 }), b = el('button', { class: 'tile', onclick: () => { G.audio.tap(); fn() } }, c, name); press(b, on); this.thumb(c, key, shot); return b }
    const parts = (slot, set = slot, k = slot) => el('div', { class: 'grid' }, ...PARTS[set].map(([id, n]) => tile(n, D[k] === id, () => this.change(d => { d[k] = id }), slot + id, () => this.shootPart(set, id))))
    const chips = (list, cur, fn, light) => el('div', { class: 'chips' }, ...list.map(([id, n]) => { const b = el('button', { text: n, onclick: () => { G.audio.tap(); this.change(d => fn(d, id), light) } }); press(b, cur === id); return b }))
    const slide = (n, v, a, b, fn, light) => el('label', { class: 'sl' }, n, el('input', { type: 'range', min: String(a), max: String(b), step: String((b - a) / 200), value: String(v), oninput: e => { if (!this.holding) { this.undoS.push(structuredClone(G.design)); this.holding = 1 } this.change(d => fn(d, +e.target.value), light) }, onchange: () => { this.holding = 0; $('h-undo').disabled = false; $('h-undo').style.opacity = 1 } }))
    const colours = (keys, state) => { const box = el('div'), draw = () => { const cur = this[state] ||= keys[0][0]; const seg = el('div', { class: 'seg' }, ...keys.map(([k, n]) => { const b = el('button', { text: n, onclick: () => { this[state] = k; draw() } }); press(b, k === cur); return b })); const set = c => this.change(d => { d[cur] = c }, true); const pick = el('input', { type: 'color', 'aria-label': 'Any colour', value: G.design[cur], oninput: e => { if (!this.holding) { this.undoS.push(structuredClone(G.design)); this.holding = 1 } set(e.target.value) }, onchange: () => { this.holding = 0; this.fill(true) } })
      box.replaceChildren(seg, el('div', { class: 'cols' }, ...SWATCHES.map(c => { const b = el('button', { style: 'background:' + c, 'aria-label': 'Colour ' + c, onclick: () => set(c) }); press(b, G.design[cur] === c); return b }), el('label', { text: 'Any colour' }, pick))) }; draw(); return box }
    let K = []
    if (t === 'ships') {
      const same = d => JSON.stringify({ ...d, name: 0 }) === JSON.stringify({ ...D, name: 0 }), ship = (d, x) => { const b = tile(d.name || 'No name', same(d), () => this.change(() => structuredClone(d)), 'ship' + JSON.stringify(d), () => this.shootShip(d)); return x ? el('div', { class: 'wrap' }, b, el('button', { class: 'x', 'aria-label': 'Remove ' + d.name, text: '×', onclick: () => { store.hangar = store.hangar.filter(q => q !== d); save(); this.fill(true) } })) : b }
      if (store.hangar.length) K = [H('Saved'), el('div', { class: 'grid two' }, ...store.hangar.map(d => ship(d, 1)))]; K.push(H('Ready to fly'), el('div', { class: 'grid two' }, ...PRESETS.map(d => ship(d))))
    }
    if (t === 'cockpit' || t === 'hull' || t === 'engine') K = [parts(t)]
    if (t === 'wing') K = [H('Main wings'), parts('wing'), H('Second pair'), parts('wing2', 'wing', 'wing2')]
    if (t === 'tail') { K = [parts('tail')]; if (D.tail !== 'none') K.push(el('label', { class: 'check', style: 'margin-top:10px' }, 'Mirror it underneath', el('input', { type: 'checkbox', checked: D.ventral, onchange: e => this.change(d => { d.ventral = e.target.checked }) }))) }
    if (t === 'extras') K = [el('p', { class: 'note', style: 'margin:0 0 10px', text: 'Fit as many as you like.' }), el('div', { class: 'grid' }, ...EXTRAS.map(([id, n]) => tile(n, D.extras.includes(id), () => this.change(d => { d.extras = d.extras.includes(id) ? d.extras.filter(e => e !== id) : [...d.extras, id] }), 'extra' + id, () => this.shootPart('extra', id))))]
    if (t === 'shape') K = [...SLIDERS.map(([k, n, a, b]) => slide(n, D.s[k], a, b, (d, v) => { d.s[k] = v })), el('button', { class: 'soft', style: 'margin-top:8px', text: 'Back to standard', onclick: () => this.change(d => { d.s = { ...BASIC.s } }) })]
    if (t === 'paint') K = [colours([['c1', 'Main'], ['c2', 'Second'], ['c3', 'Accent']], 'pc'), H('Finish'), chips(Object.entries(FINISH).map(([k, v]) => [k, v[0]]), D.finish, (d, v) => { d.finish = v }, true), H('Pattern'), chips(PATTERNS, D.pattern, (d, v) => { d.pattern = v }, true), el('div', { style: 'margin-top:8px' }, slide('Pattern size', D.pscale, .4, 2.4, (d, v) => { d.pscale = v }, true), slide('Wear and tear', D.wear, 0, 1, (d, v) => { d.wear = v }, true))]
    if (t === 'lights') K = [colours([['flame', 'Engines'], ['glow', 'Lamps'], ['glass', 'Glass']], 'lc'), H('Trail'), chips(TRAILS, D.trail, (d, v) => { d.trail = v }, true)]
    if (t === 'number') K = [H('Painted on the side'), el('input', { class: 'field', id: 'h-num', maxlength: '6', value: D.num, 'aria-label': 'Hull number', autocomplete: 'off', placeholder: 'Leave empty for none', oninput: e => { this.holding = 1; this.change(d => { d.num = e.target.value.slice(0, 6) }, true); this.holding = 0 } }), el('p', { class: 'note', text: 'Up to six letters or numbers.' })]
    O.replaceChildren(...K); O.scrollTop = keep ? top : 0
  }

  // little renders of each part, made one per frame and kept
  thumb(c, key, shoot) { const have = this.thumbs.get(key), put = im => c.getContext('2d').putImageData(im, 0, 0); if (have) return put(have); this.queue.push(() => { if (!c.isConnected) return; const im = shoot(); if (im) { if (this.thumbs.size > 260) this.thumbs.delete(this.thumbs.keys().next().value); this.thumbs.set(key, im); put(im) } }) }
  stage() {
    if (this.S) return this.S; const G = this.g, s = new THREE.Scene(), a = new THREE.DirectionalLight('#fff', 4.2), b = new THREE.DirectionalLight('#bcd4ff', 1.6), r = new THREE.DirectionalLight('#fff', 2.4); a.position.set(3, 5, -2); b.position.set(-4, 1, -4); r.position.set(-1, 3, 6); s.add(a, b, r)
    const paint = paintMaterial(G.tex), U = paint.userData.u;['#e9e6df', '#6d7583', '#ff8a3c', '#8a8f98', '#16181d', '#0a1a48'].forEach((c, i) => U.uC.value[i].set(c)); U.uFin.value.set(.45, .1, .4, 0); U.uWear.value = .15; const lamp = lightMaterial(); lamp.uniforms.uGlow.value.set('#9fe0ff'); lamp.uniforms.uFlame.value.set('#7fc8ff'); const glass = glassMaterial(); glass.color.set('#1c3c5c')
    return this.S = { s, mats: [paint, lamp, glass], cam: new THREE.PerspectiveCamera(24, 4 / 3, .1, 400), rt: new THREE.WebGLRenderTarget(200, 150, { samples: 4, type: THREE.HalfFloatType }), buf: new Uint16Array(200 * 150 * 4), ship: new Ship(G.parts, G.tex, { trail: false }) }
  }
  render(obj, box, dir) {
    const S = this.stage(), r = this.g.gfx.r, c = box.getCenter(new THREE.Vector3()), R = box.getSize(new THREE.Vector3()).length() / 2 || 1; S.s.environment = this.g.studio; S.s.environmentIntensity = 1; S.s.add(obj); S.cam.position.copy(c).addScaledVector(dir.normalize(), R * 4.1); S.cam.lookAt(c); S.cam.updateMatrixWorld()
    const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha(), sm = r.shadowMap.enabled; r.setClearColor(0, 0); r.setRenderTarget(S.rt); r.clear(); r.render(S.s, S.cam); r.readRenderTargetPixels(S.rt, 0, 0, 200, 150, S.buf); r.setRenderTarget(null); r.setClearColor(cc, ca); S.s.remove(obj)
    const im = new ImageData(200, 150), H = THREE.DataUtils.fromHalfFloat, B = S.buf; for (let y = 0; y < 150; y++) for (let x = 0; x < 200; x++) { const i = (y * 200 + x) * 4, o = ((149 - y) * 200 + x) * 4; if (!B[i + 3]) continue; for (let k = 0; k < 3; k++) { const v = H(B[i + k]) * .8, q = (v * (2.51 * v + .03)) / (v * (2.43 * v + .59) + .14); im.data[o + k] = 255 * Math.pow(Math.min(1, Math.max(0, q)), 1 / 2.2) } im.data[o + 3] = 255 * Math.min(1, H(B[i + 3])) } return im
  }
  shootPart(set, id) {
    const P = this.g.parts, p = P[set + '_' + id]; if (!p) return null; const S = this.stage(), items = [{ part: p, m: new THREE.Matrix4() }]; if (set === 'wing' && !p.sock.abs) items[0].m.makeTranslation(1, 0, 0); if (set === 'wing' || (set === 'extra' && p.sock.at === 'side')) items.push({ part: p, m: new THREE.Matrix4().makeScale(-1, 1, 1).multiply(items[0].m) })
    const G = mergeParts(items), g = new THREE.Group(), box = new THREE.Box3(); G.forEach((x, i) => { if (!x) return; x.computeBoundingBox(); box.union(x.boundingBox); g.add(new THREE.Mesh(x, S.mats[i])) }); const im = this.render(g, box, set === 'engine' ? new THREE.Vector3(.8, .5, 1) : set === 'tail' ? new THREE.Vector3(1, .35, .5) : new THREE.Vector3(.75, .55, -1)); G.forEach(x => x?.dispose()); return im
  }
  shootShip(d) { const s = this.stage().ship.build(fixDesign(d)); s.plume.visible = false; return this.render(s.group, s.box, new THREE.Vector3(.85, .5, -1)) }
}
const article = s => (/^[AEIOU]/.test(s) ? 'an ' : 'a ') + s[0].toLowerCase() + s.slice(1)

// a small painted preview of a destination, from the same numbers the real one is built from
function drawPlace(c, S) {
  const x = c.getContext('2d'), W = c.width, H = c.height, r = rng(S.seed), k = S.sky, C = v => new THREE.Color(v), css = (v, a = 1, m = 1) => { const q = C(v).multiplyScalar(m); q.r = Math.min(1, q.r); q.g = Math.min(1, q.g); q.b = Math.min(1, q.b); const [R, G, B] = q.getStyle().match(/\d+/g); return `rgba(${R},${G},${B},${a})` }
  x.fillStyle = css(k.cBg); x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 26; i++) { const t = i / 26, X = W * (r() * 1.2 - .1), Y = H * (.2 + .6 * r() + .25 * Math.sin(X / W * 5 + k.off[0])), R = H * r.r(.2, .8), g = x.createRadialGradient(X, Y, 0, X, Y, R), q = [k.cA, k.cA, k.cB, k.cC][i % 4]; g.addColorStop(0, css(q, .2)); g.addColorStop(1, css(q, 0)); x.fillStyle = g; x.fillRect(0, 0, W, H) }
  for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(255,255,255,${r() * .9})`; const s = r() * r() * 2.2 + .5; x.fillRect(r() * W, r() * H, s, s) }
  const at = p => { const L = Math.hypot(...p); return [W * .62 + Math.atan2(p[0], -p[2]) * W * .42, H * .52 - Math.asin(p[1] / L) * H * 1.1, L] }
  const sun = S.suns[0], [sx, sy] = at(sun.pos), sd = sun.pos[0] > 0 ? 1 : -1; { const g = x.createRadialGradient(sx, sy, 0, sx, sy, H * .8); g.addColorStop(0, css(sun.b, .9, 1.5)); g.addColorStop(.06, css(sun.b, .4)); g.addColorStop(1, css(sun.b, 0)); x.fillStyle = g; x.fillRect(0, 0, W, H) }
  x.globalCompositeOperation = 'source-over'
  const ball = (p, R, X, Y) => { const ring = p.ring, tilt = .28, seg = front => { x.save(); x.beginPath(); front ? x.rect(0, Y, W, H) : x.rect(0, 0, W, Y); x.clip(); x.translate(X, Y); x.rotate(-.22); for (let i = 0; i < 22; i++) { const f = i / 22, R2 = R * (ring.inner + (ring.outer - ring.inner) * f); x.strokeStyle = css(ring.cols[i % ring.cols.length], .25 + .5 * r()); x.lineWidth = R * .05; x.beginPath(); x.ellipse(0, 0, R2, R2 * tilt, 0, 0, 7); x.stroke() } x.restore() }; if (ring) seg(false)
    x.save(); x.beginPath(); x.arc(X, Y, R, 0, 7); x.clip(); x.fillStyle = css(p.pal[2]); x.fillRect(X - R, Y - R, 2 * R, 2 * R); x.translate(X, Y); x.rotate(-.22)
    if (p.kind === 'gas') for (let i = 0; i < 16; i++) { x.fillStyle = css(p.pal[(i * 3 + (p.seed[0] | 0) + 40) % p.pal.length], .7); x.fillRect(-R, -R + i / 16 * 2 * R, 2 * R, R * .16) } else for (let i = 0; i < 46; i++) { x.fillStyle = css(p.pal[i % p.pal.length], .55); x.beginPath(); x.ellipse(r.r(-R, R), r.r(-R, R), R * r.r(.06, .34), R * r.r(.03, .13), r.r(-.5, .5), 0, 7); x.fill() }
    x.rotate(.22); const g = x.createRadialGradient(sd * R * .75, -R * .45, R * .2, sd * R * .35, -R * .2, R * 1.75); g.addColorStop(0, 'rgba(255,245,225,.28)'); g.addColorStop(.35, 'rgba(0,0,0,.05)'); g.addColorStop(.78, 'rgba(0,0,8,.86)'); g.addColorStop(1, 'rgba(0,0,8,.96)'); x.fillStyle = g; x.fillRect(-R, -R, 2 * R, 2 * R); if (p.glow && p.night) { x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { x.fillStyle = css(p.glow, .7); x.fillRect(-sd * r() * R * .9, r.r(-R, R) * .8, 2, 2) } } if (p.crack) { x.globalCompositeOperation = 'lighter'; x.lineJoin = 'round'; for (let i = 0; i < 9; i++) { x.strokeStyle = css(p.crack, .9); x.lineWidth = r.r(1.5, 5); x.beginPath(); let a = r() * 6.3, px = 0, py = 0; x.moveTo(0, 0); for (let j = 0; j < 7; j++) { a += r.r(-.6, .6); px += Math.cos(a) * R * .2; py += Math.sin(a) * R * .2; x.lineTo(px, py) } x.stroke() } } x.restore()
    if (p.air) { x.strokeStyle = css(p.air.color, .75); x.lineWidth = 2.5; x.beginPath(); x.arc(X, Y, R + 1, sd > 0 ? -1.9 : 1.6, sd > 0 ? 1.5 : 5); x.stroke() } if (ring) seg(true) }
  const hole = S.feats.find(f => f.t === 'blackhole'), sh = S.feats.find(f => f.t === 'shattered'), P = [...(sh ? [{ ...sh.spec, pos: sh.pos, r: sh.r, glow: null, crack: sh.spec.glow }] : []), ...S.planets].reverse().slice(-4); for (const p of P) { const [X, Y, L] = at(p.pos), R = Math.min(H * .62, Math.max(3, p.r / L * H * 1.15)); ball(p, R, Math.min(W - 20, Math.max(W * .3, X)), Y) }
  if (hole) { const X = W * .66, Y = H * .5, R = H * .17; const disc = f => { x.save(); x.beginPath(); f ? x.rect(0, Y, W, H) : x.rect(0, 0, W, Y); x.clip(); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { x.strokeStyle = css(i < 9 ? hole.tint[0] : hole.tint[1], .5 - i * .016); x.lineWidth = 5; x.beginPath(); x.ellipse(X, Y, R * (1.3 + i * .09), R * (.16 + i * .013), -.12, 0, 7); x.stroke() } x.restore() }; disc(0); x.strokeStyle = css(hole.tint[0]); x.lineWidth = 7; x.fillStyle = '#000'; x.beginPath(); x.arc(X, Y, R, 0, 7); x.stroke(); x.fill(); disc(1) }
}
