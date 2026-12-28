// Rebuilds the starter games that have a source folder, and copies the shared toolkit into the rest.
// Only needed if you change something in starter-src/.
import { copyFile, readdir, readFile } from 'node:fs/promises'
import { build } from 'esbuild'

for (const slug of ['night-overpass', 'hummingbird-hollow']) await build({ entryPoints: [`starter-src/${slug}/main.js`], outfile: `public/starter/${slug}/game.js`, bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'inline' })
for (const slug of await readdir('public/starter')) {
  const html = await readFile(`public/starter/${slug}/index.html`, 'utf8').catch(() => '')
  if (html.includes('src="kit.js"')) await copyFile('starter-src/kit.js', `public/starter/${slug}/kit.js`)
}
console.log('Starter games rebuilt')
