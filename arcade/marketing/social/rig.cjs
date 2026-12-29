// Shared rig: opens a game on a virtual clock, so every frame is exact however slowly it renders.
const { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process')
const CLOCK = () => {
  let t = 0, q = [], id = 0, timers = [], virt = false
  const realRAF = window.requestAnimationFrame.bind(window), sT = window.setTimeout.bind(window), cT = window.clearTimeout.bind(window), sI = window.setInterval.bind(window), cI = window.clearInterval.bind(window), base = Date.now()
  const real = performance.now.bind(performance)
  performance.now = () => virt ? t : real(); Date.now = () => virt ? base + t : base + real()
  window.requestAnimationFrame = (f) => { const n = ++id; q.push([n, f]); if (!virt) realRAF(() => { if (virt) return; const i = q.findIndex((e) => e[0] === n); if (i >= 0) { q.splice(i, 1); f(real()) } }); return n }
  window.cancelAnimationFrame = (n) => { q = q.filter((e) => e[0] !== n) }
  window.setTimeout = (f, ms = 0, ...a) => { if (!virt || ms <= 0 || typeof f !== 'function') return sT(f, ms, ...a); const n = 1e9 + ++id; timers.push({ n, at: t + ms, f: () => f(...a) }); return n }
  window.setInterval = (f, ms = 0, ...a) => { if (!virt) return sI(f, ms, ...a); const n = 1e9 + ++id; timers.push({ n, at: t + ms, every: Math.max(ms, 4), f: () => f(...a) }); return n }
  window.clearTimeout = window.clearInterval = (n) => { if (n > 1e9) timers = timers.filter((e) => e.n !== n); else { cT(n); cI(n) } }
  window.__virt = () => { t = real(); virt = true }
  window.__step = (ms, n = 1) => { for (let i = 0; i < n; i++) {
    t += ms; for (const e of [...timers]) if (e.at <= t && timers.includes(e)) { if (e.every) e.at += e.every; else timers = timers.filter((x) => x !== e); e.f() }
    try { window.__bot?.() } catch (e) { window.__boterr = String(e.stack || e) }
    for (const a of document.getAnimations()) { if (a.playState === 'running') a.pause(); if (a.playState === 'paused') { try { const end = a.effect?.getComputedTiming().endTime ?? Infinity; const c = (a.currentTime || 0) + ms; if (c >= end && end !== Infinity) a.finish(); else a.currentTime = c } catch { } } }
    const r = q; q = []; for (const [, f] of r) f(t) } }
}
async function open(url, { w = 540, h = 960, dsf = 4 / 3, init } = {}) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio'] })
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dsf })
  p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('CON', m.text().slice(0, 200)))
  await p.addInitScript(CLOCK); if (init) await p.addInitScript(init)
  await p.goto(url); return { b, p }
}
async function film(p, file, secs, fps = 30) {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', file], { stdio: ['pipe', 'inherit', 'inherit'] })
  const t0 = Date.now(), n = Math.round(secs * fps)
  for (let i = 0; i < n; i++) { await p.evaluate((ms) => __step(ms), 1000 / fps); const s = await p.screenshot({ type: 'jpeg', quality: 95, animations: 'allow' }); if (!ff.stdin.write(s)) await new Promise((r) => ff.stdin.once('drain', r)) }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); const e = await p.evaluate(() => window.__boterr); if (e) console.log('BOT', e); console.log(file, n, 'frames', ((Date.now() - t0) / n).toFixed(0), 'ms each')
}
const sheet = (file, out, every = 1, cols = 6) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', file, '-vf', `fps=1/${every},scale=270:-1,tile=${cols}x2`, '-frames:v', '1', out])
// Serves public/starter so the games load exactly as they do on the site.
const SITE = process.env.SITE || require('path').resolve(__dirname, '../..'), MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2', json: 'application/json', svg: 'image/svg+xml' }
const serve = () => new Promise((ok) => { const fs = require('fs'), path = require('path'), root = path.join(SITE, 'public/starter')
  const s = require('http').createServer((q, a) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(root)) return a.writeHead(403).end(); if (f.endsWith('/')) f += 'index.html'
    fs.readFile(f, (e, d) => e ? a.writeHead(404).end() : a.writeHead(200, { 'content-type': MIME[path.extname(f).slice(1)] || 'application/octet-stream' }).end(d)) })
  s.on('error', () => ok(() => { })).listen(8099, () => ok(() => s.close())) })
module.exports = { serve, SITE, open, film, sheet }
