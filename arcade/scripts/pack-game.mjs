// Packs a starter game into one HTML file with its scripts and font inside, ready for an upload page.
// Usage: node scripts/pack-game.mjs tannenboom
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const slug = process.argv[2]
if (!/^[a-z0-9-]+$/.test(slug ?? '')) throw new Error('Name a folder in public/starter, for example: node scripts/pack-game.mjs tannenboom')
const from = `public/starter/${slug}`, to = `ready-to-upload/${slug}`

let html = await readFile(`${from}/index.html`, 'utf8')
for (const [tag, file] of [...html.matchAll(/<script src="([\w.-]+)"><\/script>/g)]) {
  const code = (await readFile(`${from}/${file}`, 'utf8')).replaceAll('</script', '<\\/script')
  html = html.replace(tag, () => `<script>\n${code}</script>`)
}
for (const [all, file] of [...html.matchAll(/url\(([\w.-]+\.woff2)\)/g)]) {
  const font = (await readFile(`${from}/${file}`)).toString('base64')
  html = html.replace(all, () => `url(data:font/woff2;base64,${font})`)
}
await mkdir(to, { recursive: true })
await writeFile(`${to}/${slug}.html`, html)
console.log(`${to}/${slug}.html, ${Math.round(html.length / 1024)} KB`)
