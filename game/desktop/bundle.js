// Copies the game into app/ with its library and fonts beside it, so it runs offline.
const fs = require('fs'), path = require('path'), at = (...p) => path.join(__dirname, ...p);
fs.rmSync(at('app'), { recursive: true, force: true }); fs.mkdirSync(at('app/lib'), { recursive: true }); fs.mkdirSync(at('steamworks_sdk'), { recursive: true });
for (const f of ['sim.js', 'game.js', 'maps.js', 'race.js', 'leaderboard.js']) fs.copyFileSync(at('..', f), at('app', f));
const lib = (from, to) => fs.copyFileSync(at('node_modules', from), at('app/lib', to));
lib('three/build/three.min.js', 'three.min.js'); lib('three/LICENSE', 'three-LICENSE.txt');
let css = '';
for (const [pkg, family, weights] of [['lilita-one', 'Lilita One', [400]], ['nunito-sans', 'Nunito Sans', [500, 700, 800]]]) {
  lib(`@fontsource/${pkg}/LICENSE`, `${pkg}-LICENSE.txt`);
  for (const w of weights) { const f = `${pkg}-latin-${w}-normal.woff2`; lib(`@fontsource/${pkg}/files/${f}`, f); css += `@font-face{font-family:"${family}";font-weight:${w};src:url(${f}) format("woff2")}\n`; }
}
fs.writeFileSync(at('app/lib/fonts.css'), css);
let html = fs.readFileSync(at('../index.html'), 'utf8');
const swap = (re, to) => { if (!re.test(html)) throw new Error('index.html changed, cannot find ' + re); html = html.replace(re, to); };
swap(/https:\/\/cdnjs\.cloudflare\.com\/[^"]*three\.min\.js/, 'lib/three.min.js'); swap(/https:\/\/fonts\.googleapis\.com\/[^"]*/, 'lib/fonts.css');
swap(/<meta charset="utf-8">/, `<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:">`);
if (/(src|href)="https?:/.test(html)) throw new Error('something still loads from the internet');
fs.writeFileSync(at('app/index.html'), html); console.log('Bundled into app/');
