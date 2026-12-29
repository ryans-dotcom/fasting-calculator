// Effects shared by the newer starter games: glows, particles, camera shake, menus, daily seeds, music. Needs kit.js.
(() => {
  const fx = (window.fx = {})
  const { TAU, clamp, rand } = kit, D = document
  fx.ease = (t) => t * t * (3 - 2 * t)
  fx.out = (t) => 1 - (1 - t) ** 3
  fx.pop = (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2

  /* ---------- color ---------- */
  const seen = new Map()
  fx.rgb = (h) => { let c = seen.get(h); if (!c) { const n = parseInt(h.slice(1), 16); c = h.length === 4 ? [((n >> 8) & 15) * 17, ((n >> 4) & 15) * 17, (n & 15) * 17] : [n >> 16, (n >> 8) & 255, n & 255]; seen.set(h, c) } return c }
  fx.mix = (a, b, t) => { const p = fx.rgb(a), q = fx.rgb(b); return '#' + [0, 1, 2].map((i) => Math.round(p[i] + (q[i] - p[i]) * clamp(t, 0, 1)).toString(16).padStart(2, '0')).join('') }
  fx.a = (h, a) => { const c = fx.rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})` }

  /* ---------- numbers that look random but never change ---------- */
  fx.hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) }
  fx.wave = (x, s = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return kit.lerp(fx.hash(i + s * 57), fx.hash(i + 1 + s * 57), u) * 2 - 1 }
  /** Today's number: the same for everyone in the world, all day. */
  fx.today = () => { const d = new Date(); return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate() }
  fx.dayName = () => new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })

  /* ---------- canvas that gives up a little sharpness before it gives up smoothness ---------- */
  fx.canvas = (onSize) => {
    let scale = 1, slow = 0, last = 0, n = 0
    const v = kit.canvas((q) => {
      if (scale < 1) { q.dpr *= scale; q.c.width = Math.round(q.w * q.dpr); q.c.height = Math.round(q.h * q.dpr); q.x.setTransform(q.dpr, 0, 0, q.dpr, 0, 0) }
      onSize?.(q)
    })
    v.pace = () => {
      const t = performance.now(), d = t - last; last = t
      if (d > 100 || D.hidden) return
      slow = slow * 0.97 + d * 0.03
      if (++n > 90 && slow > 22 && scale > 0.5) { scale *= 0.82; n = 0; slow = 16; dispatchEvent(new Event('resize')) }
    }
    return v
  }
  /** A spare drawing surface, for things worth drawing only once. */
  fx.sheet = (w, h, draw, dpr = 2) => { const c = D.createElement('canvas'); c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr); const x = c.getContext('2d'); x.scale(dpr, dpr); draw(x, w, h); c.w = w; c.h = h; return c }

  /* ---------- light ---------- */
  const glows = new Map()
  const orb = (c) => { let s = glows.get(c); if (!s) { s = fx.sheet(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, fx.a(c, 1)); g.addColorStop(0.25, fx.a(c, 0.55)); g.addColorStop(0.55, fx.a(c, 0.16)); g.addColorStop(1, fx.a(c, 0)); x.fillStyle = g; x.fillRect(0, 0, 64, 64) }); glows.set(c, s) } return s }
  /** Adds light of one color to whatever is underneath. */
  fx.glow = (x, c, px, py, r, a = 1) => { if (a <= 0.003 || r <= 0) return; const o = x.globalCompositeOperation, g = x.globalAlpha; x.globalCompositeOperation = 'lighter'; x.globalAlpha = g * Math.min(1, a); x.drawImage(orb(c), px - r, py - r, r * 2, r * 2); x.globalCompositeOperation = o; x.globalAlpha = g }
  /** The same soft blob, painted instead of added. */
  fx.blob = (x, c, px, py, r, a = 1) => { const g = x.globalAlpha; x.globalAlpha = g * a; x.drawImage(orb(c), px - r, py - r, r * 2, r * 2); x.globalAlpha = g }
  fx.star = (x, px, py, r, n = 5, rot = 0, inner = 0.45) => { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * inner : r; x.lineTo(px + Math.cos(a) * q, py + Math.sin(a) * q) } x.closePath() }
  fx.round = (x, px, py, w, h, r) => { x.beginPath(); x.roundRect(px, py, w, h, r) }
  fx.disc = (x, c, px, py, r) => { x.fillStyle = c; x.beginPath(); x.arc(px, py, Math.max(0, r), 0, TAU); x.fill() }
  fx.oval = (x, c, px, py, a, b, r = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(px, py, Math.max(0, a), Math.max(0, b), r, 0, TAU); x.fill() }
  fx.poly = (x, c, ...p) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.closePath(); x.fill() }
  fx.line = (x, c, w, ...p) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.stroke() }
  let shade = null
  /** Darkens the corners. */
  fx.vignette = (x, w, h, c = '#000000', a = 0.5) => {
    const k = `${w}|${h}|${c}|${a}`
    if (shade?.k !== k) { const g = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.56); g.addColorStop(0, fx.a(c, 0)); g.addColorStop(1, fx.a(c, a)); shade = { k, g } }
    x.fillStyle = shade.g; x.fillRect(0, 0, w, h)
  }

  /* ---------- particles ---------- */
  fx.parts = (cap = 420) => {
    const P = { list: [] }
    P.add = (p) => { if (P.list.length >= cap) P.list.splice(0, 1 + (P.list.length - cap)); p.t = 0; p.life ??= 0.8; p.r ??= 4; p.vx ??= 0; p.vy ??= 0; p.rot ??= rand(0, TAU); P.list.push(p); return p }
    P.burst = (n, x, y, o) => { for (let i = 0; i < n; i++) { const a = o.dir !== undefined ? o.dir + rand(-(o.arc ?? 0.6), o.arc ?? 0.6) : rand(0, TAU), v = rand(o.lo ?? 40, o.hi ?? 260); P.add({ ...o, x: x + rand(-(o.spread ?? 0), o.spread ?? 0), y: y + rand(-(o.spread ?? 0), o.spread ?? 0), vx: Math.cos(a) * v + (o.pushX ?? 0), vy: Math.sin(a) * v + (o.pushY ?? 0), r: (o.r ?? 4) * rand(0.6, 1.4), life: (o.life ?? 0.8) * rand(0.6, 1.3), spin: rand(-8, 8), c: Array.isArray(o.c) ? kit.pick(o.c) : o.c }) } }
    P.step = (dt) => {
      let n = 0
      for (const p of P.list) { p.t += dt; if (p.t >= p.life) continue; p.vy += (p.g ?? 0) * dt; if (p.drag) { const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy *= k } p.x += p.vx * dt; p.y += p.vy * dt; p.rot += (p.spin ?? 0) * dt; P.list[n++] = p }
      P.list.length = n
    }
    P.draw = (x, only) => {
      for (const p of P.list) {
        if (only !== undefined && p.layer !== only) continue
        const u = p.t / p.life, a = (p.a ?? 1) * (p.fade === 'in' ? Math.sin(u * Math.PI) : 1 - u * u)
        if (p.k === 'glow') fx.glow(x, p.c, p.x, p.y, p.r * (p.grow ? 1 + u * p.grow : 1), a)
        else if (p.k === 'spark') { x.globalAlpha = a; x.strokeStyle = p.c; x.lineWidth = p.w ?? 2; x.lineCap = 'round'; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * 0.04, p.y - p.vy * 0.04); x.stroke() }
        else if (p.k === 'ring') { x.globalAlpha = a; x.strokeStyle = p.c; x.lineWidth = (p.w ?? 4) * (1 - u); x.beginPath(); x.arc(p.x, p.y, kit.lerp(p.r, p.to, fx.out(u)), 0, TAU); x.stroke() }
        else if (p.k === 'bit') { x.globalAlpha = a; x.save(); x.translate(p.x, p.y); x.rotate(p.rot); x.fillStyle = p.c; x.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r); x.restore() }
        else if (p.k === 'puff') { x.globalAlpha = a * 0.8; fx.disc(x, p.c, p.x, p.y, p.r * (1 + u * (p.grow ?? 1.4))) }
        else if (p.k === 'text') { const s = p.r * (u < 0.15 ? fx.pop(u / 0.15) : 1); x.globalAlpha = Math.min(1, (1 - u) * 3); x.font = `${s}px GameFont, sans-serif`; x.textAlign = 'center'; x.lineJoin = 'round'; if (p.edge) { x.strokeStyle = p.edge; x.lineWidth = s * 0.24; x.strokeText(p.text, p.x, p.y) } x.fillStyle = p.c; x.fillText(p.text, p.x, p.y) }
        else if (p.draw) { x.globalAlpha = a; x.save(); x.translate(p.x, p.y); x.rotate(p.rot); p.draw(x, p, u); x.restore() }
        else { x.globalAlpha = a; fx.disc(x, p.c, p.x, p.y, p.r * (1 - u * 0.6)) }
      }
      x.globalAlpha = 1
    }
    return P
  }
  let kick = 0
  fx.kick = (n) => { kick = Math.min(1, Math.max(kick, n)) }
  fx.shake = (dt, size = 16) => { kick = Math.max(0, kick - dt * 2.2); const s = kick * kick * size, t = performance.now() / 1000; return [fx.wave(t * 24, 1) * s, fx.wave(t * 24, 2) * s] }

  /* ---------- menus ---------- */
  const css = D.createElement('style')
  css.textContent = `
    .scr .row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center}
    .scr button.alt{background:var(--alt,rgb(255 255 255/.14));color:var(--alt-fg,var(--fg,#fff));font-size:clamp(15px,2.5vmin,21px)}
    .scr.long{justify-content:safe center;overflow-y:auto}
    .hud{position:fixed;z-index:5;pointer-events:none;font:400 clamp(20px,4.4vmin,34px)/1.05 GameFont,sans-serif;font-variant-numeric:tabular-nums}
    .hud small{display:block;font:600 13px/1.3 system-ui,sans-serif;opacity:.85}
    .tip{position:fixed;z-index:6;left:50%;bottom:max(56px,9vh);transform:translateX(-50%);width:max-content;max-width:min(88vw,34em);box-sizing:border-box;padding:9px 16px;border-radius:12px;background:var(--tip,rgb(0 0 0/.6));color:#fff;font:600 15px/1.35 system-ui,sans-serif;text-align:center;pointer-events:none;transition:opacity .3s}
    .tip:empty{opacity:0}`
  D.head.append(css)
  /** A screen with as many buttons as it needs. The first button also answers to Space and Enter. */
  fx.menu = ({ title, big, lines = [], body, after, buttons, cls }) => {
    const s = kit.screen({ title, big, lines, button: buttons[0].text, go: buttons[0].go })
    if (cls) s.classList.add(...cls.split(' '))
    const first = s.lastChild
    if (body) { const b = D.createElement('div'); if (typeof body === 'string') b.innerHTML = body; else b.append(body); b.className = 'body'; s.insertBefore(b, first) }
    if (buttons.length > 1) {
      const row = D.createElement('div'); row.className = 'row'; s.append(row); row.append(first)
      buttons.slice(1).forEach((b) => { const e = D.createElement('button'); e.type = 'button'; e.className = 'alt'; e.textContent = b.text; if (b.id) e.id = b.id; e.addEventListener('keydown', (q) => { if (q.code === 'Space' || q.code === 'Enter') q.stopPropagation() }); e.addEventListener('click', () => { kit.tone({ f: 330, to: 520, d: 0.1, type: 'triangle', v: 0.16 }); if (b.stay) b.go(e); else fx.close(s, b.go) }); row.append(e) })
      first.focus({ preventScroll: true })
    }
    if (after) { after.classList.add('body'); s.append(after) }
    return s
  }
  /** Leaves a screen for another place than its main button leads to. */
  fx.close = (s, go) => { s.remove(); kit.shut(); go?.() }
  fx.el = (tag, cls, html = '') => { const e = D.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; D.body.append(e); return e }
  fx.touch = matchMedia('(pointer: coarse)').matches
  addEventListener('pointerdown', (e) => { fx.touch = e.pointerType !== 'mouse' }, true)
  fx.post = (n) => { try { window.postHighScore?.(Math.round(n)) } catch { /* not on a site with scores */ } }

  /* ---------- music: call beat(step, time, play) for every sixteenth note ---------- */
  fx.music = (bpm, beat) => {
    let step = 0, next = 0
    const play = ({ f, d = 0.2, type = 'triangle', v = 0.05, t, cut, soft = 0.008, slide }) => {
      const A = kit.audio(); if (!A || !f) return
      const o = A.ac.createOscillator(), g = A.ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d)
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + soft); g.gain.exponentialRampToValueAtTime(0.0001, t + d)
      if (cut) { const l = A.ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = cut; o.connect(l).connect(g) } else o.connect(g)
      g.connect(A.out); o.start(t); o.stop(t + d + 0.03)
    }
    const M = { bpm, on: true }
    setInterval(() => {
      const A = kit.audio(); if (!A || A.ac.state !== 'running' || D.hidden || !M.on) { next = 0; return }
      if (next < A.ac.currentTime) next = A.ac.currentTime + 0.06
      while (next < A.ac.currentTime + 0.3) { beat(step++, next, play); next += 15 / M.bpm }
    }, 90)
    return M
  }
  /** Note names to pitch: 0 is middle C, counted in half steps. */
  fx.hz = (n) => 261.63 * 2 ** (n / 12)
})()
