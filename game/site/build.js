// Builds the public website into dist-web/. Vercel runs this; SITE_URL overrides the address.
const fs = require('fs'), path = require('path'), at = (...p) => path.join(__dirname, '..', ...p);
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'localhost:3000', url = (/^http/.test(host) ? host : (/^localhost/.test(host) ? 'http://' : 'https://') + host).replace(/\/$/, '');
fs.rmSync(at('dist-web'), { recursive: true, force: true }); fs.mkdirSync(at('dist-web'));
for (const f of ['sim.js', 'game.js', 'maps.js', 'race.js', 'leaderboard.js', 'thumb.jpg', 'icon.png']) fs.copyFileSync(at(f), at('dist-web', f));
fs.mkdirSync(at('dist-web/lib')); for (const f of fs.readdirSync(at('site/lib'))) fs.copyFileSync(at('site/lib', f), at('dist-web/lib', f)); fs.copyFileSync(at('site/boot.js'), at('dist-web/boot.js'));
fs.writeFileSync(at('dist-web/robots.txt'), 'User-agent: *\nAllow: /\n');
const text = 'A brutally hard climber. Flip between 2D and 3D, dodge the birds, throw your friend through a portal. Free in your browser.';
const head = `<meta name="foldfall-url" content="${url}/"><meta name="foldfall-api" content="/api/scores">
<link rel="canonical" href="${url}/"><link rel="icon" href="icon.png"><link rel="apple-touch-icon" href="icon.png"><link rel="manifest" href="manifest.json"><meta name="theme-color" content="#17848a">
<meta name="description" content="${text}"><meta property="og:type" content="website"><meta property="og:title" content="Foldfall: the climb that hates you"><meta property="og:description" content="${text}"><meta property="og:url" content="${url}/"><meta property="og:image" content="${url}/thumb.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image:alt" content="A small climber in a blue hat below floating ledges, half in 3D and half flat orange">`;
let html = fs.readFileSync(at('index.html'), 'utf8'); const re = /<meta name="foldfall-url"[^>]*>/;
if (!re.test(html)) throw new Error('index.html lost its foldfall-url tag');
const swap = (a, b) => { if (!a.test(html)) throw new Error('index.html changed, cannot find ' + a); html = html.replace(a, b); };
swap(/https:\/\/cdnjs\.cloudflare\.com\/[^"]*three\.min\.js/, 'lib/three.min.js'); swap(/https:\/\/fonts\.googleapis\.com\/[^"]*/, 'lib/fonts.css'); swap(/<script src="lib/, '<script src="boot.js"></script>\n<script src="lib');
html = html.replace(re, head).replace(/<link rel="artifact-thumbnail"[^>]*>\n?/, '');
fs.writeFileSync(at('dist-web/index.html'), html);
fs.writeFileSync(at('dist-web/manifest.json'), JSON.stringify({ name: 'Foldfall', short_name: 'Foldfall', start_url: '/', display: 'fullscreen', background_color: '#17848a', theme_color: '#17848a', icons: [{ src: 'icon.png', sizes: '512x512', type: 'image/png' }] }));
console.log('Built for ' + url);
