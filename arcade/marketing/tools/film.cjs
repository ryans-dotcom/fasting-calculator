// Films real play of a starter game (a small bot holds the controls), frame by frame, so it is perfectly smooth.
//   cd public/starter && python3 -m http.server 8099 &
//   node marketing/tools/film.cjs <out folder> thistle-keep 9 1080 900
//   node marketing/tools/film.cjs <out folder> night-overpass 9 1080 900
//   node marketing/tools/film.cjs <out folder> lantern-keeper 9 1080 900 105   (105 = seconds to play before filming)
// Then run film-upload.cjs for the upload pictures and compose.cjs to build the ads.
const { chromium } = require('playwright'); const { spawn } = require('child_process')
const CLOCK = () => { let t = 0, q = []; const base = Date.now(); performance.now = () => t; Date.now = () => base + t; window.requestAnimationFrame = (f) => (q.push(f), q.length); window.cancelAnimationFrame = () => {}
  window.__step = (ms, n = 1) => { for (let i = 0; i < n; i++) { t += ms; const r = q; q = []; window.__bot?.(); for (const f of r) f(t) } }; window.keepQuality = true }
const LANTERN = () => {
  window.__pickWait = 0
  window.__keep = () => {
    if (!G?.on) return
    if (G.choosing) { if (++window.__pickWait > 8) { window.__pickWait = 0; const order = ['Twin', 'Fire', 'Hot', 'Bright', 'Moth', 'Quick']; const b = [...document.querySelectorAll('#picks div button')]; (b.find((x) => /flame|spark|firefl|flare|faster|damage|light/i.test(x.textContent)) ?? b[0]).click() } return }
    // Lean away from nearby foes, toward embers.
    let vx = 0, vy = 0
    for (const f of foes) { const dx = G.x - f.x, dy = G.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < 190) { const k = (190 - d) / 190 / d * 2.2; vx += dx * k; vy += dy * k } }
    let e = null, ed = 1e9; for (const m of embers) { const d = Math.hypot(m.x - G.x, m.y - G.y); if (d < ed) { ed = d; e = m } }
    if (e) { vx += (e.x - G.x) / ed * .9; vy += (e.y - G.y) / ed * .9 } else { vx += Math.cos(G.t * .5) * .5; vy += Math.sin(G.t * .5) * .5 }
    window.__vx = (window.__vx ?? 0) * .85 + vx * .15; window.__vy = (window.__vy ?? 0) * .85 + vy * .15
    for (const k of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']) kit.keys.delete(k)
    if (window.__vx > .22) kit.keys.add('ArrowRight'); if (window.__vx < -.22) kit.keys.add('ArrowLeft'); if (window.__vy > .22) kit.keys.add('ArrowDown'); if (window.__vy < -.22) kit.keys.add('ArrowUp')
  }
}
const BOTS = {
  'night-overpass': { lead: 200, bot: () => { const g = window.game; if (!g.on) return; const T = g.traffic(), L = [-5.55, -1.85, 1.85, 5.55]; let best = 0, bs = -1e9; for (const l of L) { let d = 300; for (const t of T) if (Math.abs(t.m.position.x - l) < 2.4 && t.m.position.z < 6) d = Math.min(d, -t.m.position.z + 6); const s = Math.min(d, 130) - Math.abs(l - g.x) * 4; if (s > bs) { bs = s; best = l } } const dx = best - g.x; kit.keys.delete('ArrowLeft'); kit.keys.delete('ArrowRight'); if (dx > .3) kit.keys.add('ArrowRight'); if (dx < -.3) kit.keys.add('ArrowLeft') } },
  'thistle-keep': { boot: () => { const g = G, cells = []; for (let c = 0; c < 15; c++) for (let r = 0; r < 10; r++) if (free(c, r)) { let n = 0; for (let d = 0; d < LONG; d += 20) { const [a, q] = at(d); if (Math.hypot(a - (c + .5) * 60, q - (r + .5) * 60) < 140) n++ } cells.push([n + Math.random() * 3, c, r]) } cells.sort((a, b) => b[0] - a[0]); const plan = ['thistle', 'sun', 'sundew', 'puff', 'thistle', 'puff', 'sun', 'sundew', 'puff', 'sun']; let i = 0, t = 0
      const buy = () => { for (let k = 0; k < 9; k++) { const up = g.plants.length >= 8 && g.plants.filter((q) => q.lv < 3).sort((a, b) => upCost(a) - upCost(b))[0]; if (up && Math.random() < .55) { if (!upgrade(up)) return; continue } const cell = cells.find(([, c, r]) => free(c, r)); if (!cell || !plant(plan[i % plan.length], cell[1], cell[2])) return; i++ } }
      while (!g.over && t < 2000 && !(g.wave >= 11 && g.calling && g.bugs.length > 15)) { if (!g.calling) { buy(); sendWave() } step1(1 / 30); t += 1 / 30 } window.__buy = buy }, bot: () => { if (Math.random() < .02) window.__buy?.() } },
  'lantern-keeper': { lead: 0, boot: () => { }, bot: () => window.__keep?.() },
}
;(async () => {
  const [out, slug, secs = '10', w = '1080', h = '900', simSecs = '0'] = process.argv.slice(2), S = BOTS[slug], FPS = 30
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const p = await b.newPage({ viewport: { width: +w, height: +h } }); p.on('pageerror', (e) => console.log('ERR', e.message))
  await p.addInitScript(CLOCK); await p.goto(`http://localhost:8099/${slug}/`); await p.waitForTimeout(1500); await p.evaluate(() => __step(33, 15))
  await p.addStyleTag({ content: '.snd{visibility:hidden!important}' }); await p.evaluate(() => document.querySelector('.scr button').click()); await p.waitForTimeout(300); await p.evaluate(() => __step(33, 12))
  if (S.boot) await p.evaluate(`(${S.boot})()`); if (S.setup) await p.evaluate(S.setup); await p.evaluate(`window.__bot=${S.bot}`)
  if (slug === 'lantern-keeper') await p.evaluate(`(${LANTERN})()`)
  if (S.lead) await p.evaluate((n) => { for (let i = 0; i < n; i += 20) __step(33, 20) }, S.lead); if (+simSecs) await p.evaluate((n) => __step(33, n), Math.round(simSecs * 30))
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', `${out}/${slug}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] })
  const t0 = Date.now(); for (let i = 0; i < secs * FPS; i++) { await p.evaluate(() => __step(1000 / 30)); const shot = await p.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(shot)) await new Promise((r) => ff.stdin.once('drain', r)) }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log(slug, 'filmed in', ((Date.now() - t0) / 1000).toFixed(0), 's'); await b.close()
})()
