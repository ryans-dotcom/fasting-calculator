// Rebuilds the starter games that have a source folder, and copies the shared toolkit into the rest.
// Only needed if you change something in starter-src/.
import { copyFile, readdir, readFile } from 'node:fs/promises'
import { build } from 'esbuild'

await build({ entryPoints: ['starter-src/night-overpass/main.js'], outfile: 'public/starter/night-overpass/game.js', bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'inline' })
for (const slug of await readdir('public/starter')) {
  const html = await readFile(`public/starter/${slug}/index.html`, 'utf8').catch(() => '')
  if (html.includes('src="kit.js"')) await copyFile('starter-src/kit.js', `public/starter/${slug}/kit.js`)
  if (html.includes('src="fx.js"')) await copyFile('starter-src/fx.js', `public/starter/${slug}/fx.js`)
}
console.log('Starter games rebuilt')
