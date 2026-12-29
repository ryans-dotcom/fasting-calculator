// Runs inside the page before the game: a clock that only moves when told to, and sound that is written down in step with it.
(() => {
  const R = (window.__rig = { now: 1000 })
  const base = 1.7e12; performance.now = () => R.now; Date.now = () => base + R.now
  let s = window.__seed || 5; Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  let id = 1, raf = new Map(), T = new Map()
  window.requestAnimationFrame = (f) => (raf.set(id, f), id++); window.cancelAnimationFrame = (i) => raf.delete(i)
  window.setTimeout = (f, d = 0, ...a) => (T.set(id, { at: R.now + Math.max(1, +d || 0), f, a }), id++)
  window.setInterval = (f, d = 0, ...a) => (T.set(id, { at: R.now + Math.max(4, +d || 0), f, a, every: Math.max(4, +d || 0) }), id++)
  window.clearTimeout = window.clearInterval = (i) => T.delete(i)
  const anim = new WeakMap()
  R.each = null
  R.step = async (ms, until) => {
    for (let n = Math.round(ms / (1000 / 60)); n > 0; n--) {
      const goal = R.now + 1000 / 60
      for (let g = 0; g < 400; g++) { let q = null; for (const [i, t] of T) if (t.at <= goal && (!q || t.at < q.t.at)) q = { i, t }; if (!q) break; R.now = Math.max(R.now, q.t.at); if (q.t.every) q.t.at += q.t.every; else T.delete(q.i); q.t.f(...q.t.a); await 0; await 0; await 0 }
      R.now = goal
      R.each?.()
      const list = [...raf.values()]; raf.clear(); for (const f of list) f(R.now)
      await 0; await 0; await 0
      for (const a of document.getAnimations()) { const t = (anim.get(a) ?? 0) + 1000 / 60; anim.set(a, t); a.pause(); a.currentTime = t }
      if (until && until()) return R.now
    }
    return R.now
  }
  // sound
  const O = window.OfflineAudioContext, SR = 48000
  R.max = 200
  window.AudioContext = window.webkitAudioContext = function () {
    const c = new O(2, SR * R.max, SR); R.ac = c; R.t0 = R.now
    Object.defineProperty(c, 'currentTime', { get: () => (R.now - R.t0) / 1000 }); Object.defineProperty(c, 'state', { get: () => 'running' })
    c.resume = c.suspend = c.close = async () => {}
    return c
  }
  const d = Object.getOwnPropertyDescriptor(AudioParam.prototype, 'value')
  Object.defineProperty(AudioParam.prototype, 'value', { get: d.get, set(v) { if (R.ac && R.ac.currentTime > 0.01) { try { this.setValueAtTime(v, R.ac.currentTime); return } catch {} } d.set.call(this, v) } })
  R.sound = async (from, to) => {
    if (!R.ac) return null
    const o = await R.ac.startRendering(), a = Math.floor(((from - R.t0) / 1000) * SR), n = Math.floor(((to - from) / 1000) * SR), buf = new Int16Array(n * 2)
    for (let c = 0; c < 2; c++) { const q = o.getChannelData(Math.min(c, o.numberOfChannels - 1)); for (let i = 0; i < n; i++) buf[i * 2 + c] = Math.max(-1, Math.min(1, q[a + i] || 0)) * 32767 }
    const b = new Uint8Array(buf.buffer); let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return btoa(s)
  }
})()
