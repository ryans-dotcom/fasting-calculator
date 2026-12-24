// Packs the game for sites that host browser games: one index.html with every file inside it, zipped.
// Run in this folder:  npm install --no-save esbuild@0.28.2 && node pack.mjs
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = 'dist', b64 = (b) => b.toString('base64');
const code = (await build({ entryPoints: ['js/main.js'], bundle: true, format: 'iife', target: 'es2022', minifyWhitespace: true, minifySyntax: true, legalComments: 'inline', charset: 'utf8', write: false })).outputFiles[0].text;
const font = b64(readFileSync('assets/fonts/archivo-latin-standard-normal.woff2'));
const css = readFileSync('css/style.css', 'utf8').replace('url(../assets/fonts/archivo-latin-standard-normal.woff2)', `url(data:font/woff2;base64,${font})`);
if (css.includes('../assets')) throw new Error('style.css uses a file that is not packed');

// One small script per file, so the loading bar moves while the page downloads.
const names = ['sky', 'stills', 'surfers', 'tex'].flatMap((d) => readdirSync(join('assets', d)).map((f) => `assets/${d}/${f}`));
const files = names.map((n, i) => {
  const data = n.endsWith('.json') ? `data:application/octet-stream;base64,${JSON.parse(readFileSync(n, 'utf8')).rows.join('')}` : `data:image/webp;base64,${b64(readFileSync(n))}`;
  return `<script>SWELL_FILES[${JSON.stringify(n)}]="${data}";document.getElementById("boot-bar").style.width="${Math.round(100 * (i + 1) / names.length)}%"</script>`;
});
const credits = `<!--
Swell. Third-party parts and their licences:
three.js r180, MIT: ${readFileSync('vendor/three.LICENSE.txt', 'utf8').trim()}
Archivo typeface, SIL Open Font License 1.1 (https://openfontlicense.org): ${readFileSync('assets/fonts/LICENSE', 'utf8').split('\n')[0]}
Skies and ground textures: Poly Haven, CC0. Surfer bodies: MakeHuman community, CC0.
-->`.replace(/--(?!>|\n)/g, '- -').replace('<!- -', '<!--');

const swap = (html, from, to) => { if (html.split(from).length !== 2) throw new Error(`index.html changed: ${from}`); return html.split(from).join(to); };
let html = readFileSync('index.html', 'utf8').replace(/<meta name="claude:search"[^>]*>\n/, '');
html = swap(html, '<html lang="en">', `<html lang="en">\n${credits}`);
html = swap(html, '<link rel="stylesheet" href="css/style.css">', `<style>${css}</style>`);
html = swap(html, '<p id="boot-text">Checking your graphics</p>', '<p id="boot-text">Loading the ocean</p>');
html = swap(html, '<script type="module" src="js/main.js"></script>', `<script>var SWELL_FILES={}</script>\n${files.join('\n')}\n<script>${code}</script>`);

rmSync(out, { recursive: true, force: true }); mkdirSync(out);
writeFileSync(`${out}/index.html`, html);
writeFileSync(`${out}/licences.txt`, ['vendor/three.LICENSE.txt', 'assets/fonts/LICENSE'].map((f) => readFileSync(f, 'utf8').trim()).join('\n\n----------\n\n') + '\n');
execFileSync('zip', ['-q', '-9', 'swell-surfing.zip', 'index.html', 'licences.txt'], { cwd: out });
console.log(`${out}/index.html ${(html.length / 1048576).toFixed(1)} MB, ${names.length} files inside`);
