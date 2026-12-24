// Builds the sandbox: the whole site in one web page, for trying it out without a server.
//   npm run sandbox   then open dist/sandbox/index.html through any web server
import { build } from 'esbuild'
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { extname, join, relative } from 'node:path'

const out = process.argv[2] ?? 'dist/sandbox'
mkdirSync(out, { recursive: true })
const TEXT = new Set(['.css', '.js', '.svg', '.html', '.json', '.txt', '.webmanifest'])
const ASSETS = { 'inside.js': readFileSync('sandbox/inside.js', 'utf8') }

// The site's own page scripts, with one change: a sealed frame has no address, so "location" is lent to it.
const scripts = await build({
  entryPoints: readdirSync('public/js').map((f) => `public/js/${f}`), outdir: out, bundle: true, write: false, format: 'iife', target: 'es2022', charset: 'utf8',
  define: { location: '__ip.location', 'window.location': '__ip.location' },
})
for (const f of scripts.outputFiles) ASSETS[`/js/${f.path.split('/').pop()}`] = f.text

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))
for (const file of walk('public')) {
  const path = `/${relative('public', file)}`
  if ((/^\/(js|vendor)\//.test(path) && path !== '/vendor/react.js') || path === '/img/share.jpg') continue
  ASSETS[path] = TEXT.has(extname(file)) ? readFileSync(file, 'utf8') : { b64: readFileSync(file, 'base64') }
}
const SAMPLES = { sample: { html: readFileSync('sandbox/samples/sample.html', 'utf8'), cover: '' } }
for (const f of readdirSync('sandbox/samples').filter((f) => f.endsWith('.jpg'))) {
  const name = f.slice(0, -4)
  SAMPLES[name] = { html: readFileSync(`sandbox/samples/${name}.html`, 'utf8'), cover: readFileSync(`sandbox/samples/${f}`, 'base64') }
}
// Only for pasting into the uploader.
const PASTE = { sample: SAMPLES.sample.html, react: readFileSync('sandbox/samples/react.txt', 'utf8'), broken: readFileSync('sandbox/samples/broken.html', 'utf8') }
const WASM = readFileSync('node_modules/@sqlite.org/sqlite-wasm/dist/sqlite3.wasm', 'base64')
writeFileSync(join(out, 'files.js'), `globalThis.IP_FILES = ${JSON.stringify({ ASSETS, SAMPLES, PASTE, WASM })}`)

await build({
  entryPoints: ['sandbox/host.js'], outfile: join(out, 'sandbox.js'), bundle: true, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'none',
  jsx: 'automatic', jsxImportSource: 'hono/jsx', inject: ['sandbox/response.js'], conditions: ['browser'],
  define: { 'import.meta.url': '"https://aigames.test/"', localStorage: '__kept', 'globalThis.localStorage': '__kept', sessionStorage: '__brief', 'globalThis.sessionStorage': '__brief' },
  // Some viewers refuse storage outright, and only asking for it would then stop everything.
  banner: { js: 'var __kept, __brief; try { __kept = window.localStorage; __brief = window.sessionStorage } catch {}' },
})
cpSync('sandbox/index.html', join(out, 'index.html'))
console.log(`Built ${out}`)
