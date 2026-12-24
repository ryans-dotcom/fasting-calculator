// The uploader's own code: which on-screen buttons a game needs, what was pasted, what is wrong with it.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
// @ts-expect-error plain browser JavaScript, no types
import { inspect } from '../public/js/compat.js'
// @ts-expect-error plain browser JavaScript, no types
import { fromText, recognise } from '../public/js/convert.js'
// @ts-expect-error plain browser JavaScript, no types
import { guessPad } from '../public/js/fit.js'
import { SHIM } from '../src/lib/shim.ts'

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

/* ---------- what creators paste ---------- */

const text = async (files: Map<string, Blob>, name: string) => (await files.get(name)!.text())
const page = '<!DOCTYPE html><html><head><title>Zip Zap</title></head><body><canvas></canvas></body></html>'

test('code is recognised for what it is', () => {
  assert.equal(recognise(page), 'page')
  assert.equal(recognise('<canvas id="c"></canvas><script>let a = 1</script>'), 'page')
  assert.equal(recognise(`import { useState } from 'react'\nexport default function App() { return <div className="p-2" /> }`), 'react')
  assert.equal(recognise('function setup() { createCanvas(400, 400) }\nfunction draw() {}'), 'p5')
  assert.equal(recognise('const game = new Phaser.Game({ width: 800 })'), 'phaser')
  assert.equal(recognise('import pygame\npygame.init()'), 'python')
  assert.equal(recognise('using UnityEngine;\npublic class Player : MonoBehaviour {}'), 'engine')
  assert.equal(recognise(`const canvas = document.createElement('canvas'); let x = 1;`), 'script')
})

test('a whole chat reply works, also when the game comes in three parts', async () => {
  const one = await fromText(`Sure, here is your game!\n\n\`\`\`html\n${page}\n\`\`\`\n\nWant more levels?`)
  assert.equal(await text(one.files, 'index.html'), page)
  assert.equal(one.title, 'Zip Zap')
  const three = await fromText('```html\n<!DOCTYPE html><html><head><link rel="stylesheet" href="style.css"></head><body><script src="./js/game.js"></script></body></html>\n```\n```css\nbody { margin: 0 }\n```\n```js\nconst score = 0\n```')
  assert.deepEqual([...three.files.keys()].sort(), ['index.html', 'js/game.js', 'style.css'])
  assert.equal(await text(three.files, 'js/game.js'), 'const score = 0')
})

test('a React component becomes a page that needs no other website for React', async () => {
  const real = globalThis.fetch
  globalThis.fetch = (async (url: string) => new Response(readFileSync(`public${url}`))) as typeof fetch
  try {
    const made = await fromText(`const { useState } = React;\nconst MAX: number = 3;\nfunction SnakeRush() { const [n] = useState<number>(MAX); return <div className="flex p-4">Score: {n}</div> }`)
    assert.equal(made.title, 'Snake Rush')
    const code = await text(made.files, 'game.js')
    assert.match(code, /import React from 'react'/)
    assert.match(code, /export default SnakeRush/)
    assert.doesNotMatch(code, /<div|: number/)
    assert.match(await text(made.files, 'index.html'), /"react":"\.\/react\.js"/)
    assert.ok(made.files.get('react.js')!.size > 50_000)
    await assert.rejects(fromText(`import { Button } from '@/components/ui/button'\nexport default function App() { return <Button /> }`), (e: Error & { ask: string }) => /another file/.test(e.message) && /one file/.test(e.ask))
  } finally {
    globalThis.fetch = real
  }
})

test('games that cannot run in a browser come with words for the AI', async () => {
  await assert.rejects(fromText('import pygame\npygame.init()\nscreen = pygame.display.set_mode((800, 600))'), (e: Error & { ask: string }) => /Python/.test(e.message) && /ONE complete HTML file/.test(e.ask))
})

test('problems are found in the code, and normal games raise none', async () => {
  const files = (html: string, more: Record<string, string> = {}) => new Map([['index.html', new Blob([html])], ...Object.entries(more).map(([k, v]) => [k, new Blob([v])] as [string, Blob])])
  const bad = await inspect(files(`<link rel="stylesheet" href="style.css"><script src="js/game.js"></script><script>fetch("https://api.openai.com/v1", { headers: { a: "${'sk'}-made-up-Ab12Cd34Ef56Gh78" } })</script><a href="https://example.net">me</a>`), ['unpkg.com'])
  assert.deepEqual(bad.missing, ['style.css', 'js/game.js'])
  assert.deepEqual(bad.hosts, ['api.openai.com'])
  assert.ok(bad.key && bad.links)
  const good = await inspect(files('<script src="https://unpkg.com/three"></script><script src="./a/b.js"></script><svg xmlns="http://www.w3.org/2000/svg"></svg><div class="sk-loading-indicator-animation"></div>', { 'a/b.js': 'let x = 1' }), ['unpkg.com'])
  assert.deepEqual([good.missing, good.hosts, good.key, good.links], [[], [], false, false])
  for (const slug of readdirSync('public/starter').filter((d) => existsSync(`public/starter/${d}/index.html`))) {
    const own = new Map(readdirSync(`public/starter/${slug}`).map((f) => [f, new Blob([readFileSync(`public/starter/${slug}/${f}`)])]))
    const r = await inspect(own, [])
    assert.deepEqual([r.hosts, r.key, r.links, r.missing.filter((m: string) => !/\.\.|kit|three/.test(m))], [[], false, false, []], slug)
  }
})

test('the script added to every game is valid and has no stray characters', () => {
  new Function(SHIM)
  assert.doesNotMatch(SHIM, /[\u0000-\u0009\u000b-\u001f]|\$\{/)
})
