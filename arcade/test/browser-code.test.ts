// The uploader's guess at which on-screen buttons a keyboard game needs.
import assert from 'node:assert/strict'
import { test } from 'node:test'
// @ts-expect-error plain browser JavaScript, no types
import { guessPad } from '../public/js/fit.js'

const cases: [string, string | null][] = [
  [`addEventListener('keydown', e => { if (e.code === 'ArrowLeft') x--; if (e.code === 'ArrowRight') x++; if (e.code === 'Space') jump() })`, 'sides:Space'],
  [`if (keys['ArrowUp']) y--; if (keys['ArrowLeft']) x--; if (e.key === ' ') fire()`, 'arrows:Space'],
  [`onkeydown = e => { switch (e.keyCode) { case 37: l(); break; case 38: u(); break; case 32: f() } }`, 'arrows:Space'],
  [`document.addEventListener('keydown', e => k[e.keyCode] = 1); if (k[37]) x--; if (k[40]) y++; if (k[32]) f()`, 'arrows:Space'],
  [`if (down['KeyW']) y--; if (down['KeyA']) x--; if (down['KeyD']) x++; if (e.code === 'KeyE') open(); if (e.code === 'ShiftLeft') run()`, 'wasd:ShiftLeft,KeyE'],
  [`addEventListener('keydown', e => { if (e.key === 'w' || e.key === 'a' || e.key === 'd') move(e.key) })`, 'wasd:'],
  [`this.cursors = this.input.keyboard.createCursorKeys(); if (this.cursors.space.isDown) jump()`, 'arrows:Space'],
  [`addEventListener('keydown', e => { if (e.code === 'Space') flap() })`, 'none:Space'],
  [`c.addEventListener('pointerdown', go); if (e.code === 'ArrowLeft') x--`, null], // already takes touch
  [`button.onclick = () => score++`, null],
  [`const table = [37, 38]; draw(table[37])`, null],
]
for (const [code, want] of cases) test(`on-screen buttons for: ${code.slice(0, 60)}`, () => assert.equal(guessPad(code), want))
