// Packs public/shuden into one self-contained HTML file, for game sites that run uploads in a sandboxed frame.
// Usage: npx --yes -p esbuild node scripts/build-shuden.mjs <output folder>
import { createRequire } from 'module';
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
let esbuild; try { esbuild = createRequire(import.meta.url)('esbuild'); } catch { const bin = process.env.PATH.split(':').find(p => p.includes('_npx')); esbuild = createRequire(join(bin || '.', '..', 'x.js'))('esbuild'); }
const root = join(dirname(fileURLToPath(import.meta.url)), '../public/shuden'), out = resolve(process.argv[2] || 'dist-shuden');
const tex = Object.fromEntries(readdirSync(join(root, 'tex')).filter(f => f.endsWith('.webp')).map(f => [f.slice(0, -5), 'data:image/webp;base64,' + readFileSync(join(root, 'tex', f)).toString('base64')]));
const swap = { name: 'shuden', setup(b) {
  b.onResolve({ filter: /^three$/ }, () => ({ path: join(root, 'vendor/three.module.min.js') }));
  b.onResolve({ filter: /^three\/addons\// }, a => ({ path: join(root, 'vendor/addons', a.path.slice(13)) }));
  b.onLoad({ filter: /shuden\/js\/.*\.js$/ }, a => { const s = readFileSync(a.path, 'utf8').replace(/new URL\((['`])\.\.\/tex\/(.+?)\.webp\1, import\.meta\.url\)(\.href)?/g, (_, q, n) => `globalThis.SHUDEN_TEX[${q}${n}${q}]`); if (s.includes('import.meta')) throw Error('unhandled asset path in ' + a.path); return { contents: s, loader: 'js' }; });
} };
const r = await esbuild.build({ entryPoints: [join(root, 'js/boot.js')], bundle: true, minify: true, format: 'iife', target: 'es2022', write: false, legalComments: 'inline', charset: 'utf8', plugins: [swap] });
const safe = s => s.replace(/<\/(script|style)/gi, '<\\/$1'), put = (h, a, b) => { if (!h.includes(a)) throw Error('missing ' + a); return h.replace(a, () => b); };
let h = readFileSync(join(root, 'index.html'), 'utf8'); h = h.replace(/<script type="importmap">.*?<\/script>\n?/s, '');
h = put(h, '<link rel="stylesheet" href="style.css">', `<style>${readFileSync(join(root, 'style.css'), 'utf8')}</style>`);
h = put(h, '<script type="module" src="js/boot.js"></script>', `<script>globalThis.SHUDEN_TEX=${JSON.stringify(tex)}</script>\n<script>${safe(r.outputFiles[0].text)}</script>`);
mkdirSync(out, { recursive: true }); writeFileSync(join(out, 'index.html'), h); console.log(join(out, 'index.html'), (h.length / 1048576).toFixed(1) + ' MB');
