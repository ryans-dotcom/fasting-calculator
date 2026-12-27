// Starts everything and keeps it running.
import { Game } from './game.js'
import { Screens } from './screens.js'
import { save } from './save.js'

const $ = (id) => document.getElementById(id), wipe = $('wipe')
const fail = (text) => { $('load').textContent = text; wipe.className = 'on' }

async function start() {
  await Promise.all(['400 20px Anton', '600 20px Barlow', 'italic 700 20px Barlow'].map((f) => document.fonts.load(f).catch(() => {})))
  let game
  try { game = new Game($('view'), $('hud'), $('touch')) } catch (e) { console.error(e); fail('This game needs 3D graphics (WebGL). Try another browser, or turn on hardware acceleration.'); return }
  const screens = new Screens(game)
  await new Promise((r) => setTimeout(r, 30))
  screens.home(true)
  let last = performance.now()
  const loop = (now) => { const dt = Math.min(0.1, Math.max(0.0005, (now - last) / 1000)); last = now; game.frame(dt); requestAnimationFrame(loop) }
  // A hidden tab stops drawing, but a friend may still be waiting on the other end.
  setInterval(() => { if (document.hidden && game.link && game.m) { const now = performance.now(), dt = Math.min(1.5, (now - last) / 1000); last = now; for (let t = dt; t > 0; t -= 0.05) game.frame(Math.min(t, 0.05)) } }, 250)
  document.addEventListener('visibilitychange', () => { if (document.hidden && !game.link) game.onpause() })
  game.frame(0.016); requestAnimationFrame(loop)
  screens.lift()
  const invite = /^#join-([A-Za-z0-9]{4})$/.exec(location.hash)
  if (invite) screens.online(invite[1])
  if (new URLSearchParams(location.search).has('debug')) Object.assign(window, { game, screens, save })
}
start()
