// Every sign and screen in the city is painted here, once, onto one big sheet.
import * as T from 'three'
import { SIGNS_V, SIGNS_H, GANTRY, GATES } from './data.js'
import { seeded } from './sim.js'

const S = 2048
export const cells = { v: [], h: [], screen: [], gantry: [], gate: [] }
const HUES = ['#ff2a8a', '#19d3ff', '#ffb01f', '#ff2233', '#2effa8', '#b44dff', '#fff2d0', '#ffe22e']

export function paintSheet(renderer) {
  const c = Object.assign(document.createElement('canvas'), { width: S, height: S }), x = c.getContext('2d'), rnd = seeded(77), any = (l) => l[Math.floor(rnd() * l.length)]
  x.fillStyle = '#000'; x.fillRect(0, 0, S, S); x.textAlign = 'center'; x.textBaseline = 'middle'
  const keep = (list, X, Y, W, H) => list.push([X / S, 1 - (Y + H) / S, W / S, H / S])
  const tube = (draw, hue, w) => { // a glass tube: wide glow, colour, hot core
    x.lineJoin = x.lineCap = 'round'; x.shadowColor = hue; x.shadowBlur = w * 5; x.strokeStyle = hue; x.lineWidth = w * 1.6; draw(); draw(); x.shadowBlur = w; x.lineWidth = w; draw(); x.shadowBlur = 0; x.strokeStyle = '#ffffffd0'; x.lineWidth = w * 0.38; draw()
  }
  const panel = (X, Y, W, H, i, letters, size, down) => {
    const style = i % 4, hue = HUES[(i * 5 + (i >> 3)) % HUES.length], alt = HUES[(i * 3 + 2) % HUES.length], f = i % 3 === 1 ? 'NeonTube' : 'GameFont'
    x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip()
    const text = (fn) => { const n = letters.length, step = down ? Math.min(size * 1.12, (H - 34) / n) : Math.min(size * 1.06, (W - 34) / n), fs = Math.min(size, step * 0.98); x.font = `400 ${fs}px ${f}, sans-serif`; letters.forEach((ch, q) => { const o = (q - (n - 1) / 2) * step; const lx = X + W / 2 + (down ? 0 : o), ly = Y + H / 2 + (down ? o : 0) + fs * 0.03; if (down && ch === 'ー') { x.save(); x.translate(lx, ly); x.rotate(Math.PI / 2); fn(ch, 0, 0); x.restore() } else fn(ch, lx, ly) }) }
    const rr = (p, r) => { x.beginPath(); x.roundRect(X + p, Y + p, W - p * 2, H - p * 2, r) }
    if (style === 0) { const g = x.createLinearGradient(X, Y, X + (down ? W : 0), Y + (down ? 0 : H)); g.addColorStop(0, hue); g.addColorStop(0.5, '#fff'); g.addColorStop(0.5, hue); g.addColorStop(1, hue); x.fillStyle = hue; x.fillRect(X, Y, W, H); x.globalAlpha = 0.16; x.fillStyle = g; x.fillRect(X, Y, W, H); x.globalAlpha = 1; x.fillStyle = hue === '#fff2d0' || hue === '#ffe22e' || hue === '#ffb01f' || hue === '#2effa8' ? '#1a0410' : '#fff'; text((t, a, b) => x.fillText(t, a, b)); rr(7, 8); x.strokeStyle = '#ffffffb0'; x.lineWidth = 3; x.stroke() }
    if (style === 1) { x.fillStyle = '#08060e'; x.fillRect(X, Y, W, H); tube(() => { rr(12, 14); x.stroke() }, alt, 4.5); text((t, a, b) => tube(() => x.strokeText(t, a, b), hue, 3.4)) }
    if (style === 2) { x.fillStyle = '#fbf4e4'; x.fillRect(X, Y, W, H); x.fillStyle = hue === '#fff2d0' || hue === '#ffe22e' ? '#d81030' : hue; const b = down ? 26 : 16; x.fillRect(X, Y, W, b); x.fillRect(X, Y + H - b, W, b); x.fillStyle = i % 8 > 3 ? '#c40824' : '#14101c'; text((t, a, q) => x.fillText(t, a, q)) }
    if (style === 3) { x.fillStyle = '#0a0410'; x.fillRect(X, Y, W, H); x.fillStyle = hue; x.shadowColor = hue; x.shadowBlur = 18; text((t, a, b) => x.fillText(t, a, b)); x.shadowBlur = 0; x.globalAlpha = 0.45; x.fillStyle = '#fff'; text((t, a, b) => x.fillText(t, a, b)); x.globalAlpha = 1; const n = down ? 22 : 24; for (let q = 0; q < n; q++) { x.fillStyle = q % 2 ? alt : '#fff'; const u = (q + 0.5) / n; for (const e of [0, 1]) { x.beginPath(); if (down) x.arc(X + 9 + e * (W - 18), Y + u * H, 4.2, 0, 7); else x.arc(X + u * W, Y + 9 + e * (H - 18), 4.2, 0, 7); x.fill() } } }
    x.restore()
  }
  for (let i = 0; i < 32; i++) { const X = (i % 16) * 128, Y = (i >> 4) * 512; panel(X, Y, 128, 512, i, [...SIGNS_V[i]], 96, true); keep(cells.v, X + 1, Y + 1, 126, 510) }
  for (let i = 0; i < 16; i++) { const X = (i % 2) * 512, Y = 1024 + (i >> 1) * 96; panel(X, Y, 512, 96, i + 1, [...SIGNS_H[i]], 74, false); keep(cells.h, X + 1, Y + 1, 510, 94) }
  GANTRY.forEach(([jp, en], i) => { const X = (i % 2) * 512, Y = 1792 + (i >> 1) * 128; x.fillStyle = i % 2 ? '#05512c' : '#063f8f'; x.fillRect(X, Y, 512, 128); x.strokeStyle = '#eafff2'; x.lineWidth = 5; x.beginPath(); x.roundRect(X + 8, Y + 8, 496, 112, 14); x.stroke(); x.fillStyle = '#f4fff8'; x.font = '400 56px GameFont, sans-serif'; x.fillText(jp, X + 205, Y + 48); x.font = '700 30px Dash, sans-serif'; x.fillText(en, X + 205, Y + 97); x.lineWidth = 14; x.strokeStyle = '#f4fff8'; x.beginPath(); x.moveTo(X + 430, Y + 102); x.lineTo(X + 430, Y + 34); x.moveTo(X + 402, Y + 60); x.lineTo(X + 430, Y + 30); x.lineTo(X + 458, Y + 60); x.stroke(); keep(cells.gantry, X + 1, Y + 1, 510, 126) })
  // Six big screens.
  const sc = [ramen, cat, wave, robot, sun, koi]
  sc.forEach((draw, i) => { const W = 336, X = 1028 + (i % 3) * 340, Y = 1026 + (i > 2 ? 340 : 0); x.save(); x.beginPath(); x.rect(X, Y, W, W); x.clip(); x.translate(X, Y); x.scale(W / 100, W / 100); draw(x); x.restore(); keep(cells.screen, X + 1, Y + 1, W - 2, W - 2) })
  GATES.forEach((t, i) => { const X = 1024 + (i % 2) * 512, Y = 1712 + (i >> 1) * 160; x.save(); x.beginPath(); x.rect(X, Y, 512, 160); x.clip(); x.fillStyle = '#12040a'; x.fillRect(X, Y, 512, 160); const hue = HUES[[3, 0, 1, 2][i]]; tube(() => { x.beginPath(); x.roundRect(X + 14, Y + 14, 484, 132, 20); x.stroke() }, hue, 6); x.font = `400 ${Math.min(84, 440 / [...t].length)}px GameFont, sans-serif`; x.fillStyle = '#fff'; x.shadowColor = hue; x.shadowBlur = 30; x.fillText(t, X + 256, Y + 84); x.fillText(t, X + 256, Y + 84); x.restore(); keep(cells.gate, X + 1, Y + 1, 510, 158) })
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter
  return tex
}
const fill = (x, a, b) => { const g = x.createLinearGradient(0, 0, 0, 100); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, 100, 100) }
const E = (x, c, X, Y, a, b = a, r = 0, s = 0, e = 7) => { x.fillStyle = c; x.beginPath(); x.ellipse(X, Y, a, b, r, s, e); x.fill() }
function ramen(x) {
  fill(x, '#ff1f4a', '#ff8a1a'); x.fillStyle = '#ffffff20'; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(50, 52); x.arc(50, 52, 90, i * 0.52, i * 0.52 + 0.26); x.fill() }
  E(x, '#10131f', 50, 55, 40, 40, 0, 0, Math.PI); E(x, '#1c2a6a', 50, 55, 37, 34, 0, 0, Math.PI); E(x, '#fff', 50, 55, 40, 12); E(x, '#e88a1e', 50, 55, 36, 9.5); x.strokeStyle = '#ffe9a0'; x.lineWidth = 2; for (let i = 0; i < 7; i++) { x.beginPath(); x.arc(30 + i * 5, 58, 9, 3.4, 6) ; x.stroke() }
  E(x, '#fff', 62, 52, 8, 5); E(x, '#ff9a1a', 62, 52, 4, 2.8); E(x, '#fff', 40, 51, 6, 4); E(x, '#ff5a9a', 40, 51, 2.5, 1.8); x.fillStyle = '#0d3a20'; x.fillRect(72, 34, 9, 18)
  x.strokeStyle = '#10131f'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(20, 20); x.lineTo(56, 52); x.moveTo(27, 16); x.lineTo(60, 50); x.stroke(); x.strokeStyle = '#ffffffc0'; x.lineWidth = 3; for (const o of [38, 52, 66]) { x.beginPath(); x.moveTo(o, 38); x.bezierCurveTo(o - 9, 28, o + 9, 22, o, 9); x.stroke() }
}
function cat(x) {
  fill(x, '#ffe22e', '#ff9a1a'); for (let i = 0; i < 40; i++) E(x, '#ffffff50', (i * 37) % 100, (i * 61) % 100, 1.4)
  E(x, '#fff', 50, 78, 32, 34); E(x, '#fff', 50, 44, 28, 24); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(24, 36); x.lineTo(24, 10); x.lineTo(44, 24); x.moveTo(76, 36); x.lineTo(76, 10); x.lineTo(56, 24); x.fill(); x.fillStyle = '#ff4a6a'; x.beginPath(); x.moveTo(28, 28); x.lineTo(28, 17); x.lineTo(37, 23); x.moveTo(72, 28); x.lineTo(72, 17); x.lineTo(63, 23); x.fill()
  x.strokeStyle = '#1a0a14'; x.lineWidth = 2.6; x.lineCap = 'round'; x.beginPath(); x.arc(38, 45, 5, 3.4, 6); x.moveTo(67, 43); x.arc(62, 45, 5, 3.4, 6); x.moveTo(50, 52); x.arc(46, 52, 4, 0, 2.8); x.moveTo(54, 52); x.arc(54, 52, 4, 0.3, 3.1); x.stroke(); x.fillStyle = '#d8102e'; x.fillRect(24, 65, 52, 6); E(x, '#ffc21a', 50, 72, 6); E(x, '#1a0a14', 50, 74, 1.6); E(x, '#fff', 84, 40, 9, 11); x.fillStyle = '#fff'; x.fillRect(76, 44, 14, 30); E(x, '#ff4a6a', 84, 40, 4)
}
function wave(x) {
  fill(x, '#04103a', '#0a5ac8'); E(x, '#ff2a4a', 68, 32, 17); const w = (y, c, a, p) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 100); for (let i = 0; i <= 100; i += 2) x.lineTo(i, y + Math.sin(i * 0.09 + p) * a + Math.abs(Math.sin(i * 0.045 + p)) * -a); x.lineTo(100, 100); x.fill() }
  w(66, '#1a8aff', 12, 1); w(76, '#fff', 11, 2.4); w(79, '#0a2a8a', 11, 2.4); w(90, '#19d3ff', 8, 0.4); for (let i = 0; i < 26; i++) E(x, '#ffffffd0', (i * 29) % 100, 46 + ((i * 17) % 26), 1 + (i % 3) * 0.5)
}
function robot(x) {
  fill(x, '#1a0a4a', '#ff2a8a'); x.strokeStyle = '#ffffff30'; x.lineWidth = 0.7; for (let i = 0; i < 100; i += 8) { x.beginPath(); x.moveTo(0, i); x.lineTo(100, i); x.moveTo(i, 0); x.lineTo(i, 100); x.stroke() }
  x.fillStyle = '#e8ecff'; x.beginPath(); x.roundRect(20, 26, 60, 46, 12); x.fill(); x.fillStyle = '#080a1e'; x.beginPath(); x.roundRect(27, 34, 46, 26, 8); x.fill(); E(x, '#19f0ff', 39, 47, 5.5, 7); E(x, '#19f0ff', 61, 47, 5.5, 7); E(x, '#fff', 41, 44, 1.8); E(x, '#fff', 63, 44, 1.8); x.strokeStyle = '#e8ecff'; x.lineWidth = 3; x.beginPath(); x.moveTo(50, 26); x.lineTo(50, 13); x.stroke(); E(x, '#ffe22e', 50, 11, 5); x.fillStyle = '#c8ceea'; x.beginPath(); x.roundRect(28, 76, 44, 30, 8); x.fill(); E(x, '#ff2a8a', 50, 87, 5)
}
function sun(x) {
  fill(x, '#ff5aa0', '#ffd02a'); x.save(); x.beginPath(); x.arc(50, 46, 30, 0, 7); x.clip(); x.fillStyle = '#fff6d8'; x.fillRect(0, 0, 100, 100); x.fillStyle = '#ff5a6a'; for (let i = 0; i < 6; i++) x.fillRect(0, 46 + i * 6, 100, 1.4 + i * 0.8); x.restore(); x.fillStyle = '#2a0a5a'; x.beginPath(); x.moveTo(0, 100); x.lineTo(0, 84); x.lineTo(34, 58); x.lineTo(40, 61); x.lineTo(50, 56); x.lineTo(58, 62); x.lineTo(66, 58); x.lineTo(100, 86); x.lineTo(100, 100); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(26, 64); x.lineTo(34, 58); x.lineTo(40, 61); x.lineTo(50, 56); x.lineTo(58, 62); x.lineTo(66, 58); x.lineTo(74, 65); x.lineTo(66, 66); x.lineTo(58, 70); x.lineTo(48, 65); x.lineTo(38, 70); x.fill()
}
function koi(x) {
  fill(x, '#021a2a', '#00707a'); for (let i = 0; i < 7; i++) { x.strokeStyle = '#5affe050'; x.lineWidth = 1; x.beginPath(); x.ellipse(30 + i * 9, 50 + ((i * 23) % 40) - 20, 12 + i, 5, 0, 0, 7); x.stroke() }
  const fish = (X, Y, r, c) => { x.save(); x.translate(X, Y); x.rotate(r); E(x, '#fff', 0, 0, 9, 25); E(x, c, 0, -14, 7.5, 9); E(x, c, 1, 8, 8, 7); x.fillStyle = '#ffffffe0'; x.beginPath(); x.moveTo(0, 20); x.quadraticCurveTo(-13, 32, -10, 42); x.quadraticCurveTo(0, 34, 0, 30); x.quadraticCurveTo(2, 36, 11, 41); x.quadraticCurveTo(12, 30, 0, 20); x.moveTo(-7, -4); x.lineTo(-19, 5); x.lineTo(-7, 6); x.moveTo(7, -4); x.lineTo(19, 5); x.lineTo(7, 6); x.fill(); E(x, '#100818', -4, -19, 1.4); E(x, '#100818', 4, -19, 1.4); x.restore() }
  fish(34, 42, 0.6, '#ff3a1a'); fish(70, 58, -2.4, '#ff8a1a')
}
