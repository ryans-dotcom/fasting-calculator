// Films real play: a bot holds the game's own controls, fast-forwards to a good moment, then records it frame by frame.
//   node film.cjs <take> <seconds>      the takes used so far are listed in README.md
const { open, film, sheet, serve } = require('./rig.cjs'), fs = require('fs'), path = require('path')
fs.mkdirSync('takes', { recursive: true })
const [name, secs = '9', every = String(Math.max(.1, secs / 12))] = process.argv.slice(2), URL0 = 'http://localhost:8099/', out = `takes/${name}.mp4`
const TOKYO_BOT = () => { const m = window.__m, g = m.g, mz = m.mz; if (g.state !== 'run') return
  const e = mz.edge.get(mz.key(...g.node, g.d)), flip = (l) => (g.d < 2 ? l : -l), opt = m.options()
  if (m.inWindow() && g.want === null && !g.arc) { const D = [[1, 0], [0, 1], [-1, 0], [0, -1]]; const n = [g.node[0] + D[g.d][0], g.node[1] + D[g.d][1]]; const best = mz.best(n[0], n[1], (g.d + 2) % 4); const t = best === (g.d + 1) % 4 ? 1 : best === (g.d + 3) % 4 ? -1 : 0; if (t && opt[t < 0 ? 'L' : 'R']) { m.key(t < 0 ? 'ArrowLeft' : 'ArrowRight'); return } }
  if (!e || g.arc) return
  const obs = e.ob.filter((o) => !o.gone && m.along(o.s) > g.s).sort((a, b) => m.along(a.s) - m.along(b.s)), n = obs[0], d = n ? m.along(n.s) - g.s : 999
  let goal = g.lane
  if (m.inWindow()) { }
  else if (n && d < 75 && n.l) { const bad = n.l.map(flip); if (n.t === 'train' && (g.charge >= 1 || g.boost > 0)) { goal = bad[0]; if (d < 38 && g.lane === goal && g.boost <= .2) m.key('Space') } else if (bad.includes(g.lane)) goal = [0, -1, 1].filter((l) => !bad.includes(l)).sort((a, b) => Math.abs(a - g.lane) - Math.abs(b - g.lane))[0] }
  else { const c = e.coin.filter((c) => !c.got && m.along(c.s) > g.s + 8).sort((a, b) => m.along(a.s) - m.along(b.s))[0]; if (c && m.along(c.s) - g.s < 30) goal = flip(c.l) }
  if (goal !== g.lane) m.key(goal < g.lane ? 'ArrowLeft' : 'ArrowRight')
  if (n && g.y < .05) { if (n.t === 'bar' && d < g.v * .27 + 1.5) m.key('ArrowUp'); if (n.t === 'pit' && d < g.v * .2 + 6) m.key('ArrowUp'); if (n.t === 'beam' && d < g.v * .3 && !(g.duck > .3)) m.key('ArrowDown') } }
const GO = {
  async tokyo(from = 3) { const { b, p } = await open(URL0 + 'last-train-tokyo/?dev', {}); await p.waitForFunction(() => window.__m && !document.getElementById('mzgo').disabled, null, { timeout: 90000 })
    await p.evaluate(() => __m.run(1, false)); await p.waitForFunction(() => __m.g.state === 'run', null, { timeout: 60000 }); await p.evaluate(() => __virt()); await p.evaluate(`window.__bot = ${TOKYO_BOT}`)
    console.log(await p.evaluate((from) => { let t = 0; const m = __m, g = m.g; // race ahead without drawing to the moment we want
      while (t < from && g.state === 'run') { __bot(); m.step(1 / 60); t += 1 / 60 } m.pipe.reset = true; return JSON.stringify({ t, hits: g.hits, state: g.state, coin: g.coin, dist: g.dist }) }, from))
    return { b, p } },
  async swell(level = 'cathedral', skip = 0) { const { b, p } = await open(URL0 + 'swell/', { init: () => { Math.random = ((s) => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296)(5) } })
    await p.waitForFunction(() => window.swell?.state === 'attract' && window.swell.pilot, null, { timeout: 90000 })
    await p.evaluate((lv) => { swell.change('all', true); swell.pilotA = swell.pilot; swell.act('breaks'); const i = ['palmera', 'temple', 'cathedral', 'aurora', 'moonglow', 'leviathan'].indexOf(lv); swell.act('go', i) }, level)
    await p.waitForFunction(() => swell.state === 'intro', null, { timeout: 150000 })
    await p.evaluate((skip) => { __virt(); swell.skipIntro(); const pilot = swell.pilotA; Object.assign(pilot, { d: -1, cut: 0, n: 0, calm: false })
      const I = swell.input, real = I.read.bind(I); I.read = (dt) => { const o = real(dt), c = pilot.read(swell.world.s), L = swell.def.flip ? 1 : -1; o.x = c.steer / L; o.pump = c.pump; o.stall = c.stall; o.trick = c.trick; o.trickPress = c.trickPress; return o }
      const R = swell.world.render; swell.world.render = () => { }; let n = 0; while (n++ < 30 * 40 && !(swell.world.s.mode === 'ride' && swell.world.s.popT > .5)) __step(33.33); if (typeof skip === 'number') __step(33.33, Math.round(skip * 30)); else { const s = swell.world.s; let k = 0; const hit = skip === 'tube' ? () => s.inBarrel > .55 : () => s.mode === 'air'; while (k++ < 30 * 60 && swell.state === 'wave' && !(k > 60 && hit())) __step(33.33) } swell.world.render = R; return n }, skip); await p.addStyleTag({ content: '#hint,.hint{display:none!important}' })
    console.log(await p.evaluate(() => swell.state + ' ' + swell.world.s.mode + ' tier ' + swell.tier + ' ' + window.__boterr)); return { b, p } },
  async dillo(lane = 'Dry Gulch', aim = 0, wind = .98) { const { b, p } = await open(URL0 + 'dustbowl-dillo/', { init: `Math.random = ((s) => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296)(${process.env.SEED || 11})` }); await p.waitForTimeout(2500)
    await p.evaluate((l) => { [...document.querySelectorAll('button')].find((x) => x.textContent.startsWith(l)).click() }, lane); await p.evaluate((n) => { __virt(); Math.random = ((s) => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296)(n); document.getElementById('go').click(); __step(33.333, 4) }, +(process.env.SEED || 6)); await p.addStyleTag({ content: '#sheet,#bar,#where,#mute,#pause,#hint,#act{visibility:hidden!important}' })
    await p.evaluate(({ aim, wind }) => { let t = 0; const K = (type, code) => dispatchEvent(new KeyboardEvent(type, { code })); window.__bot = () => { t += 1 / 30; const at = (x) => Math.abs(t - x) < .017
      if (at(.2) && aim) K('keydown', aim < 0 ? 'ArrowLeft' : 'ArrowRight'); if (at(.2 + Math.round(Math.abs(aim) / 6 * 30) / 30) && aim) K('keyup', aim < 0 ? 'ArrowLeft' : 'ArrowRight'); if (at(.9)) K('keydown', 'Space'); if (at(.9 + Math.round(wind * 30) / 30)) K('keyup', 'Space') } }, { aim, wind }); return { b, p } },
  async fold() { const { seed, tape } = JSON.parse(fs.readFileSync(path.join(__dirname, 'foldfall-route.json'))); const { b, p } = await open(URL0 + 'foldfall/', {}); await p.waitForTimeout(1500)
    await p.evaluate(({ seed, tape }) => { __virt(); let i = 0, on = false; const tick = Sim.tick
      Sim.tick = (all, inp) => { if (on) { while (typeof tape[i] === 'string') Sim.act(all[0], tape[i++]); if (i < tape.length) inp = [Sim.inputFrom(tape[i++])] } tick(all, inp) }
      __game.begin('climb', null, null, null); Object.assign(__game.players[0].S, { seed, wseed: seed }); on = true }, { seed, tape }); await p.addStyleTag({ content: '.say{display:none!important}' }); return { b, p } },
  async slow(type = 'ringed', seed = 301, to = '', toSeed = 0, jumpAt = 3.5) { const { b, p } = await open(URL0 + `slowlight/?quality=${process.env.Q || 'low'}&type=${type}&seed=${seed}`, { }); await p.waitForFunction(() => window.ready, null, { timeout: 240000 })
    await p.evaluate(async ({ to, toSeed, jumpAt }) => { const { makeScape } = await import('/slowlight/js/scapes.js'); __virt(); document.getElementById('t-fly').click(); __step(33, 2); game.ui.quiet?.(); let t = 0, done = !to; window.__bot = () => { t += 1 / 30; if (!done && t >= jumpAt) { done = true; game.startJump(makeScape(toSeed || 77, to)) } } }, { to, toSeed, jumpAt }); return { b, p } },
}

;(async () => { const stop = await serve(); const [k, ...a] = name.split('_'); const t = Date.now(), { b, p } = await GO[k](...a.map((x) => isNaN(x) ? x.replace(/-/g, ' ') : +x)); console.log('ready', Date.now() - t, 'ms'); await film(p, out, +secs); if (process.env.INFO) console.log(await p.evaluate(process.env.INFO)); await b.close(); sheet(out, `takes/${name}.png`, +every); stop() })()
