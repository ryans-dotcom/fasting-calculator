// Small toolkit shared by the canvas starter games: sharp canvas, loop, input, sound, screens.
(() => {
  const kit = (window.kit = {})
  const D = document

  kit.load = (key, fallback) => { try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v) } catch { return fallback } }
  kit.store = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode */ } }

  kit.rand = (a, b) => a + Math.random() * (b - a)
  kit.pick = (list) => list[Math.floor(Math.random() * list.length)]
  kit.clamp = (v, a, b) => Math.max(a, Math.min(b, v))
  kit.lerp = (a, b, t) => a + (b - a) * t
  kit.TAU = Math.PI * 2
  /** Repeatable random numbers, for levels that look the same every time. */
  kit.seeded = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

  /** A canvas that always matches the window and the screen's real pixels. */
  kit.canvas = (onSize) => {
    const c = D.createElement('canvas')
    const v = { c, x: c.getContext('2d'), w: 0, h: 0, dpr: 1 }
    c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'
    D.body.prepend(c)
    const fit = () => {
      v.w = innerWidth; v.h = innerHeight
      // Sharp on phones, but never more pixels than an ordinary laptop can move.
      v.dpr = Math.min(window.devicePixelRatio || 1, 2.5, Math.max(1, Math.sqrt(7e6 / (v.w * v.h || 1))))
      c.width = Math.round(v.w * v.dpr); c.height = Math.round(v.h * v.dpr)
      v.x.setTransform(v.dpr, 0, 0, v.dpr, 0, 0)
      onSize?.(v)
    }
    addEventListener('resize', fit)
    fit()
    return v
  }

  /** Calls step(dt) then draw(). Speed never depends on the screen's refresh rate. */
  kit.loop = (step, draw) => {
    let last = performance.now()
    const tick = (now) => {
      const dt = Math.min(0.034, (now - last) / 1000)
      last = now
      step(dt)
      draw()
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  /* ---------- sound ---------- */
  let ac = null, out = null, muted = kit.load('muted', false)
  const wake = () => {
    if (!ac) {
      const A = window.AudioContext || window.webkitAudioContext
      if (!A) return
      ac = new A()
      out = ac.createGain()
      out.gain.value = muted ? 0 : 0.5
      const squash = ac.createDynamicsCompressor()
      out.connect(squash).connect(ac.destination)
    }
    if (ac.state !== 'running') ac.resume()
  }
  for (const t of ['pointerdown', 'keydown', 'touchend']) addEventListener(t, wake, { passive: true })
  D.addEventListener('visibilitychange', () => ac && (D.hidden ? ac.suspend() : ac.resume()))
  kit.audio = () => (ac ? { ac, out } : null)

  kit.tone = ({ f = 440, to = f, d = 0.15, type = 'sine', v = 0.3, at = 0, soft = 0.005 }) => {
    if (!ac || muted) return
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain()
    o.type = type
    o.frequency.setValueAtTime(f, t)
    if (to !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(v, t + soft)
    g.gain.exponentialRampToValueAtTime(0.0001, t + d)
    o.connect(g).connect(out)
    o.start(t); o.stop(t + d + 0.02)
  }
  let hiss = null
  kit.noise = ({ d = 0.2, v = 0.3, f = 1200, to = f, q = 1, type = 'lowpass', at = 0 }) => {
    if (!ac || muted) return
    if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const b = hiss.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1 }
    const t = ac.currentTime + at, s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain()
    s.buffer = hiss; s.loop = true
    l.type = type; l.Q.value = q
    l.frequency.setValueAtTime(f, t); l.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d)
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d)
    s.connect(l).connect(g).connect(out)
    s.start(t, Math.random()); s.stop(t + d + 0.02)
  }
  /** Notes of a pleasant scale, so combos rise in pitch without ever sounding wrong. */
  kit.note = (i, base = 261.63) => base * 2 ** ([0, 2, 4, 7, 9][((i % 5) + 5) % 5] / 12 + Math.floor(i / 5))

  /* ---------- input ---------- */
  kit.keys = new Set()
  addEventListener('keydown', (e) => {
    kit.keys.add(e.code)
    if (e.code === 'KeyM') kit.mute()
  })
  addEventListener('keyup', (e) => kit.keys.delete(e.code))
  addEventListener('blur', () => kit.keys.clear())
  kit.axis = () => ({
    x: (kit.keys.has('ArrowRight') || kit.keys.has('KeyD') ? 1 : 0) - (kit.keys.has('ArrowLeft') || kit.keys.has('KeyA') ? 1 : 0),
    y: (kit.keys.has('ArrowDown') || kit.keys.has('KeyS') ? 1 : 0) - (kit.keys.has('ArrowUp') || kit.keys.has('KeyW') ? 1 : 0),
  })

  /* ---------- screens ---------- */
  const css = D.createElement('style')
  css.textContent = `
    html,body{margin:0;height:100%;overflow:hidden;background:var(--bg,#111);color:var(--fg,#fff);font:500 17px/1.4 system-ui,sans-serif;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}
    .scr{position:fixed;inset:0;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:min(3vh,18px);text-align:center;padding:20px;box-sizing:border-box;background:var(--veil,rgb(0 0 0/.35));animation:in .25s}
    .scr h1{font:400 clamp(34px,9vmin,92px)/.98 GameFont,sans-serif;margin:0;color:var(--title,#fff);text-wrap:balance}
    .scr p{margin:0;max-width:34em;font-size:clamp(14px,2.4vmin,19px)}
    .scr .big{font:400 clamp(44px,13vmin,120px)/1 GameFont,sans-serif}
    .scr button{font:400 clamp(18px,3.4vmin,28px)/1 GameFont,sans-serif;color:var(--btn-fg,#111);background:var(--btn,#fff);border:0;border-radius:14px;padding:.75em 1.7em;cursor:pointer;margin-top:4px}
    .scr button:hover{filter:brightness(1.1)} .scr button:active{transform:translateY(2px)}
    .scr button:focus-visible{outline:4px solid var(--title,#fff);outline-offset:3px}
    .snd{position:fixed;right:10px;bottom:10px;z-index:20;border:0;background:rgb(0 0 0/.28);color:#fff;border-radius:9px;font:600 12px/1 system-ui;padding:9px 11px;cursor:pointer;opacity:.75}
    @keyframes in{from{opacity:0}}`
  D.head.append(css)
  let current = null
  kit.screen = ({ title, big, lines = [], button = 'Play', go }) => {
    current?.remove()
    const s = (current = D.createElement('div'))
    s.className = 'scr'
    if (title) s.append(Object.assign(D.createElement('h1'), { textContent: title }))
    if (big !== undefined) s.append(Object.assign(D.createElement('div'), { className: 'big', textContent: big }))
    for (const l of lines) s.append(Object.assign(D.createElement('p'), { textContent: l }))
    const b = Object.assign(D.createElement('button'), { textContent: button })
    const shown = performance.now()
    const start = () => { if (current !== s || performance.now() - shown < 350) return; current = null; s.remove(); wake(); kit.tone({ f: 330, to: 660, d: 0.12, type: 'triangle', v: 0.2 }); go() }
    b.addEventListener('click', start)
    s.append(b)
    D.body.append(s)
    s.start = start
    b.focus({ preventScroll: true })
    return s
  }
  addEventListener('keydown', (e) => { if (current && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); current.start() } })
  kit.open = () => !!current
  kit.shut = () => { current = null }

  const snd = Object.assign(D.createElement('button'), { className: 'snd', type: 'button', tabIndex: -1 })
  const label = () => (snd.textContent = muted ? 'Sound off' : 'Sound on')
  kit.mute = () => { muted = !muted; kit.store('muted', muted); if (out) out.gain.value = muted ? 0 : 0.5; label() }
  snd.addEventListener('click', (e) => { e.stopPropagation(); kit.mute(); snd.blur() })
  snd.addEventListener('pointerdown', (e) => e.stopPropagation())
  label()
  D.body.append(snd)
})()
