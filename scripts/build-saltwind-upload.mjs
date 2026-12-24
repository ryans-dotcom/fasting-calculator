// Packs Saltwind Flying Club into one self-contained page for games sites that host uploads.
//
//   npm install                                    (once; esbuild comes with Vite)
//   node scripts/build-saltwind-upload.mjs [folder]
//
// Writes <folder>/index.html, to paste, and <folder>/saltwind-flying-club.zip, to drop in. The folder is
// saltwind-upload unless you name another. Online rooms are left out, because such sites do not let a game
// contact other computers. Split screen and the computer pilots stay.
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { crc32, deflateRawSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../public/saltwind/', import.meta.url));
const out = path.resolve(process.argv[2] || 'saltwind-upload');

const pack = async (file, options = {}) => {
  const r = await build({ entryPoints: [path.join(src, file)], bundle: true, minify: true, write: false, target: 'es2022', charset: 'utf8', legalComments: 'inline', logLevel: 'warning', ...options });
  return r.outputFiles[0].text;
};
const solo = { name: 'solo', setup(b) { b.onResolve({ filter: /\/net\.js$/ }, () => ({ path: path.join(src, 'js/net-solo.js') })); } };
/** Make text safe to sit inside a <script> element. */
const inline = (js) => js.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
const swap = (page, from, to) => { if (!page.includes(from)) throw new Error(`index.html no longer holds: ${from}`); return page.replace(from, () => to); };

const worker = await pack('js/worker.js', { format: 'iife' });
const game = await pack('js/main.js', { format: 'esm', plugins: [solo], define: { 'window.claude': 'undefined' } });
const css = await pack('css/style.css');

let page = await readFile(path.join(src, 'index.html'), 'utf8');
page = page.replace(/<meta name="claude:search"[^>]*>\n/, '');
page = swap(page, '<link rel="stylesheet" href="./css/style.css">', `<style>\n${css}</style>`);
page = swap(page, '<script type="module" src="./js/main.js"></script>', `<script>self.SALTWIND_WORKER = ${inline(JSON.stringify(worker))};</script>\n<script type="module">\n${inline(game)}</script>`);

/** A ZIP that holds one file. */
function zip(name, data) {
  const n = Buffer.from(name), body = deflateRawSync(data, { level: 9 }), head = Buffer.alloc(26);
  head.writeUInt16LE(20, 0); head.writeUInt16LE(0x0800, 2); head.writeUInt16LE(8, 4); head.writeUInt16LE(0, 6); head.writeUInt16LE(0x5c21, 8);
  head.writeUInt32LE(crc32(data), 10); head.writeUInt32LE(body.length, 14); head.writeUInt32LE(data.length, 18); head.writeUInt16LE(n.length, 22);
  const local = Buffer.concat([Buffer.from('PK\x03\x04'), head, n, body]);
  const entry = Buffer.concat([Buffer.from('PK\x01\x02\x14\x00', 'latin1'), head, Buffer.alloc(14), n]);
  const end = Buffer.alloc(18); end.writeUInt16LE(1, 4); end.writeUInt16LE(1, 6); end.writeUInt32LE(entry.length, 8); end.writeUInt32LE(local.length, 12);
  return Buffer.concat([local, entry, Buffer.from('PK\x05\x06'), end]);
}

await mkdir(out, { recursive: true });
const data = Buffer.from(page), z = zip('index.html', data);
await writeFile(path.join(out, 'index.html'), data);
await writeFile(path.join(out, 'saltwind-flying-club.zip'), z);
console.log(`${path.join(out, 'index.html')}  ${(data.length / 1024).toFixed(0)} KB\n${path.join(out, 'saltwind-flying-club.zip')}  ${(z.length / 1024).toFixed(0)} KB`);
