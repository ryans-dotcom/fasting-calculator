// Packs the whole game into one HTML file that needs no connection, for sites such as aigamesclub.com.
//   npm i -D esbuild   (or have it on NODE_PATH)
//   node scripts/racquetball/pack.mjs [out.html]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url)), src = resolve(here, '../../public/racquetball'), out = resolve(process.argv[2] || join(here, '../../aigamesclub/knockout-racquetball.html'))
const { build } = createRequire(import.meta.url)('esbuild')
const data = (file, type) => `data:${type};base64,${readFileSync(join(src, file)).toString('base64')}`

const { outputFiles: [js] } = await build({
  entryPoints: [join(src, 'js/main.js')], bundle: true, format: 'esm', write: false, minifySyntax: true, legalComments: 'none', target: 'es2022',
  alias: { three: join(src, 'vendor/three/three.module.min.js') },
  plugins: [{ name: 'offline', setup(b) {
    b.onLoad({ filter: /js[\\/]build\.js$/ }, () => ({ contents: 'export const ONLINE = false' }))
    // The online part is left out completely: there is nothing here that can reach another server.
    b.onLoad({ filter: /js[\\/]net\.js$/ }, () => ({ contents: 'const off = () => { throw new Error("offline") }; export const newCode = () => "", cleanCode = () => "", connect = off, wire = off, claudeRoom = async () => null' }))
  } }],
})
const faces = Object.fromEntries(['doug', 'wallace', 'nana', 'max', 'dj', 'penny', 'count', 'unit', 'zam', 'titania', 'shadow'].map((id) => [`img/${id}.webp`, data(`img/${id}.webp`, 'image/webp')]))
const css = readFileSync(join(src, 'style.css'), 'utf8').replace(/url\((fonts\/[^)]+)\)/g, (_, f) => `url(${data(f, 'font/woff2')})`)
const licence = 'Uses three.js (MIT, threejs.org), and the Anton and Barlow typefaces (SIL Open Font License).'
let html = readFileSync(join(src, 'index.html'), 'utf8')
  .replace(/<meta name="claude:search"[^>]*>\n/, '').replace(/, and two-player matches from two computers with a shared code/, '').replace('and online matches for two', 'and matches for two')
  .replace(/<script type="importmap">.*?<\/script>\n/s, '')
const put = (tag, text) => { if (!html.includes(tag)) throw new Error('missing ' + tag); html = html.replace(tag, () => text) }
put('<link rel="stylesheet" href="style.css">', `<!-- ${licence} -->\n<style>\n${css}\n</style>`)
put('<script type="module" src="js/main.js"></script>', `<script>window.FACES=${JSON.stringify(faces)}</script>\n<script type="module">\n${js.text.replace(/<\/script/gi, '<\\/script')}\n</script>`)
mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, html)
const left = html.replace(/data:[^"')]+/g, '').match(/https?:\/\/[^\s"'`)<]+/g) || []
console.log(`${out}\n${(html.length / 1e6).toFixed(2)} MB. Web addresses mentioned in it: ${[...new Set(left)].join(', ') || 'none'}`)
