// Builds the aigamesclub.com edition into dist-club/ from the same game files. That site runs games in a
// sealed frame with no outside servers, pop-ups or links, so this edition leaves out online races, shared
// maps and Post on X, and sends its score with window.postHighScore.
//   foldfall-paste.html  one file to paste: library and fonts come from public hosts the site allows
//   zip/                 the same with everything inside, to be zipped with index.html at the top
const fs = require('fs'), path = require('path'), at = (...p) => path.join(__dirname, '..', ...p), read = f => fs.readFileSync(at(f), 'utf8');
const swap = (s, pairs) => { for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error('expected exactly one: ' + a); s = s.split(a).join(b); } return s; };
const game = swap(read('game.js'), [
  ["'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url)", "''"],
  ["  Board.post(mode + '_height', cm);", "  if (!map && players.length < 2) sendScore(cm, ms);\n  Board.post(mode + '_height', cm);"],
  ["let sentAt = 0;", `// 100 points a metre; reaching the flag adds 10,000 and a point for every second under 10,000
let sentAt = 0, sentRun = null, sentScore = 0;
function sendScore(cm, ms) {
  const run = players[0].run, score = cm + (ms ? 10000 + Math.max(0, 10000 - Math.round(ms / 1000)) : 0); if (sentRun !== run) { sentRun = run; sentScore = 0; }
  if (score < sentScore + 100) return; sentScore = score; try { if (window.postHighScore) window.postHighScore(score); } catch {}
}`],
  ["so that is the record to beat. Name it and post it for everyone.`; $('postmap').hidden = false;", "so that is the time to beat. It is saved under Your maps.`;"],
  ["'Reach the flag and you can post it.'", "'Reach the flag to prove it can be climbed.'"], ["'Practising from here. To post the map, climb it from the ground.'", "'Practising from here.'"], ["Climb it from the ground and you can post it.'", "Now climb it from the ground.'"],
]);
const maps = swap(read('maps.js'), [["let tab = 'new'", "let tab = 'mine'"], ["x.id ? 'Posted' : 'Not posted yet'", "'Saved on this device'"]]);
const noRace = 'window.FoldRace = () => ({ show() {}, pick() {}, open: () => false, can: () => false, invite() {} });';
let html = swap(read('index.html'), [
  ['<link rel="artifact-thumbnail" href="thumb.jpg">\n', ''], ['</head>', '<style>#ropen,#mtabs,.share,#postmap{display:none!important}</style>\n</head>'],
  ['Climb what other people built, or build your own.', 'Build your own climb, then beat it.'], ['>Player maps<small>', '>Your maps<small>'], ['<h2 id="mh">Player maps</h2>', '<h2 id="mh">Your maps</h2>'],
  ['<button id="bopen">Leaderboard</button>', '<button id="bopen">Your bests</button>'], ['<button id="scores">Leaderboard</button>', '<button id="scores">Your bests</button>'], ['Solo, race or player 1', 'Solo or player 1'],
]);
html = html.replace(/<meta name="claude:search"[^>]*>\n/, '').replace(/(<meta name="foldfall-url" content=")[^"]*/, '$1https://aigamesclub.com/');
const put = (s, a, b) => swap(s, [[a, b]]), script = js => { if (/<\/script/i.test(js)) throw new Error('script would close early'); return '<script>\n' + js + '\n</script>'; };
for (const [f, js] of [['sim.js', read('sim.js')], ['leaderboard.js', read('leaderboard.js')], ['maps.js', maps], ['race.js', noRace], ['game.js', game]]) html = put(html, `<script src="${f}"></script>`, script(js));
const lib = html.match(/https:\/\/cdnjs\.cloudflare\.com\/[^"]*three\.min\.js/)[0], fonts = html.match(/https:\/\/fonts\.googleapis\.com\/[^"]*/)[0]; html = put(html, '<script src="' + lib, script(read('site/boot.js')) + '\n<script src="' + lib);
fs.rmSync(at('dist-club'), { recursive: true, force: true }); fs.mkdirSync(at('dist-club/zip/lib'), { recursive: true });
fs.writeFileSync(at('dist-club/foldfall-paste.html'), html); fs.copyFileSync(at('thumb.jpg'), at('dist-club/cover.jpg'));
for (const f of fs.readdirSync(at('site/lib'))) fs.copyFileSync(at('site/lib', f), at('dist-club/zip/lib', f));
fs.writeFileSync(at('dist-club/zip/index.html'), put(put(html, lib, 'lib/three.min.js'), fonts, 'lib/fonts.css'));
console.log('Built dist-club/');
