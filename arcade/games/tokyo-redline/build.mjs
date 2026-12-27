// Builds Tokyo Redline and packs it for upload. Run from the arcade folder: node games/tokyo-redline/build.mjs
import { copyFile, readdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'
import { zipSync } from 'fflate'

const here = new URL('./', import.meta.url), page = new URL('page/', here)
await copyFile(new URL('../../starter-src/kit.js', here), new URL('kit.js', page))
await build({ entryPoints: [new URL('src/main.js', here).pathname], outfile: new URL('game.js', page).pathname, bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'inline' })
const files = {}
for (const f of (await readdir(page)).sort()) files[f] = [new Uint8Array(await readFile(new URL(f, page))), { mtime: '2026-01-01' }]
const zip = zipSync(files, { level: 9 })
await writeFile(new URL('tokyo-redline.zip', here), zip)
console.log(`tokyo-redline.zip: ${Object.keys(files).join(', ')} (${Math.round(zip.length / 1024)} KB)`)
