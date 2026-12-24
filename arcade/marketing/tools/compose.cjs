// Builds every ad in this folder from filmed gameplay and real screenshots.
//   node marketing/tools/compose.cjs <folder with film> ["Site Name"]
// The folder holds <game>.mp4 (from film.cjs) and up0-empty … up3-live.png (the upload flow).
// Needs Playwright and ffmpeg, which Claude Code's cloud machine has.
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), fs = require('fs'), path = require('path')
const film = path.resolve(process.argv[2]), NAME = process.argv[3] ?? 'AI Games', root = path.resolve(__dirname, '../..'), out = path.join(root, 'marketing')
const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'ads-')), uri = (f) => `data:${/svg$/.test(f) ? 'image/svg+xml' : /woff2$/.test(f) ? 'font/woff2' : /webp$/.test(f) ? 'image/webp' : 'image/png'};base64,${fs.readFileSync(f).toString('base64')}`
const pub = (f) => uri(path.join(root, 'public', f)), shot = (n) => uri(path.join(film, `${n}.png`)), cover = (g) => pub(`starter/${g}/cover.webp`)
const css = `@font-face{font-family:D;src:url(${pub('fonts/dela-gothic-one.woff2')})}@font-face{font-family:O;src:url(${pub('fonts/onest.woff2')});font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;position:relative;overflow:hidden;color:#fff;font-family:O}.ink{background:#1d1640}
h1{font:400 68px/1.12 D;text-wrap:balance}.top{position:absolute;inset:0 0 auto;height:270px;padding:0 56px;display:flex;align-items:center;background:#1d1640;border-bottom:10px solid #ff5b3a}
.foot{position:absolute;inset:auto 0 0;height:180px;padding:0 56px;display:flex;align-items:center;justify-content:space-between;background:#1d1640}
.mark{display:flex;align-items:center;gap:20px;font:400 38px/1 D}.mark img{width:68px;border-radius:14px}.ai{gap:.36em;font-size:44px}.ai b{display:inline-flex;align-items:center;gap:.1em;height:1.52em;padding:0 .3em .16em .26em;border-radius:.36em;background:#ffc53d;box-shadow:inset 0 -.16em 0 #ff5b3a;color:#1d1640;font-weight:400}.ai i{width:.235em;height:.74em;border-radius:.12em;background:#1d1640}.foot p{font:600 31px/1.35 O;color:#d9d3f5;text-align:right}
.carpet{position:absolute;inset:0;background:url(${pub('img/carpet.svg')}) 0 0/420px;opacity:.9}`
// Matches the site's own nameplate: "AI" on a lit button with a coin slot for its I, or the icon in front of any other name.
const mark = /^AI\s/.test(NAME) ? `<div class="mark ai"><b>A<i></i></b>${NAME.slice(3)}</div>` : `<div class="mark"><img src="${pub('img/icon-192.png')}">${NAME}</div>`, foot = (t) => `<div class="foot">${mark}<p>${t}</p></div>`
const caption = (t) => `<div class="top"><h1>${t}</h1></div>${foot('Free in your browser.<br>Phone or computer.')}`
const end = (g, title) => `<div class="ink" style="position:absolute;inset:0"><div class="carpet"></div></div><div style="position:absolute;inset:150px 60px;background:#1d1640;border-radius:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:44px;text-align:center;padding:50px"><img src="${cover(g)}" style="width:820px;border-radius:26px"><h1 style="font-size:84px">${title}</h1><p style="font:600 42px/1.4 O;color:#d9d3f5">Play it free. No download, no sign-up.</p>${mark}</div>`
const PLAYERS = [
  ['night-overpass', 'Night Overpass', ['An AI wrote this racing game.', 'The closer you cut it, the more you score.']],
  ['thistle-keep', 'Thistle Keep', ['Tower defense, but the towers are plants.', 'Every wave is meaner than the last.']],
  ['lantern-keeper', 'Lantern Keeper', ['One lantern. A whole lot of moths.', 'How long can you keep it lit?']],
]
const card = (img, w, x, y, extra = '') => `<img src="${img}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;border-radius:26px;box-shadow:0 0 0 10px #1d1640;${extra}">`
const step = (n, text, img) => `<div class="ink" style="position:absolute;inset:0"><div class="carpet"></div></div><div class="top" style="height:300px"><h1><span style="color:#ffc53d">${n}</span> ${text}</h1></div>${card(img, 960, 60, 372)}${foot('Free hosting.<br>The game stays yours.')}`
const TILES = ['night-overpass', 'thistle-keep', 'bend-light', 'lantern-keeper', '', 'pocket-putt', 'moon-bakery', 'skyline-stack', 'chimney-fox']
const STILLS = {
  'creators/ad-a': `<div class="ink" style="position:absolute;inset:0"></div><div class="top" style="border:0;height:330px"><h1 style="font-size:76px">Your AI made a game. It deserves players.</h1></div>${card(shot('up1-pasted'), 640, 56, 345)}${card(shot('up3-live'), 640, 384, 556, 'box-shadow:0 0 0 14px #ff5b3a')}${foot('Paste the code. Get a page<br>anyone can play.')}`,
  'creators/ad-b': `<div class="ink" style="position:absolute;inset:0"></div><div class="top" style="border:0;height:290px"><h1 style="font-size:80px">There is a gap where your game goes.</h1></div><div style="position:absolute;inset:300px 56px auto;display:grid;grid-template-columns:repeat(3,1fr);gap:22px">${TILES.map((g) => g ? `<div style="aspect-ratio:1/.92;border-radius:22px;background:url(${cover(g)}) center/cover"></div>` : `<div style="aspect-ratio:1/.92;border-radius:22px;border:7px dashed #ffc53d;display:grid;place-items:center;text-align:center;font:400 38px/1.2 D;color:#ffc53d">Your<br>game<br>here</div>`).join('')}</div>${foot('Free hosting for games<br>you made with AI.')}`,
}
const ff = (...a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { stdio: 'inherit' })
const ENC = ['-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-shortest', '-movflags', '+faststart']
;(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } })
  const draw = async (html, file) => { await p.setContent(`<style>${css}</style>${html}`); await p.evaluate(() => Promise.all([document.fonts.load('60px D'), document.fonts.load('600 30px O'), document.fonts.ready])); await p.waitForTimeout(120); await p.screenshot({ path: file, omitBackground: true }); return file }
  for (const [g, title, [one, two]] of PLAYERS) {
    const a = await draw(caption(one), `${tmp}/a.png`), c = await draw(caption(two), `${tmp}/c.png`), z = await draw(end(g, title), `${tmp}/z.png`), v = `${out}/players/${g}.mp4`
    ff('-i', `${film}/${g}.mp4`, '-loop', '1', '-t', '9', '-i', a, '-loop', '1', '-t', '9', '-i', c, '-loop', '1', '-t', '2.8', '-i', z, '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-filter_complex',
      "[0]fps=30,pad=1080:1350:0:270[g];[g][1]overlay=enable='lt(t,4.4)'[x];[x][2]overlay=enable='gte(t,4.4)',format=yuv420p,setsar=1[m];[3]fps=30,format=yuv420p,setsar=1,fade=in:0:8[e];[m][e]concat=n=2[v]", '-map', '[v]', '-map', '4:a', ...ENC, v)
    ff('-ss', '3.2', '-i', v, '-frames:v', '1', `${out}/players/${g}.png`)
  }
  for (const [name, html] of Object.entries(STILLS)) await draw(html, `${out}/${name}.png`)
  const parts = [[`<div class="ink" style="position:absolute;inset:0"><div class="carpet"></div></div><div style="position:absolute;inset:330px 60px;background:#1d1640;border-radius:44px;display:grid;place-items:center;text-align:center;padding:60px"><h1 style="font-size:104px">You made a game with AI. Now what?</h1></div>`, 2.4], [step(1, 'Paste the code.', shot('up1-pasted')), 2.4], [step(2, 'Test it. Nobody else can see it yet.', shot('up2-test')), 2.8], [step(3, 'Publish. Send people the link.', shot('up3-live')), 2.8], [`<div class="ink" style="position:absolute;inset:0"><div class="carpet"></div></div><div style="position:absolute;inset:300px 60px;background:#1d1640;border-radius:44px;display:flex;flex-direction:column;gap:50px;align-items:center;justify-content:center;text-align:center;padding:60px"><h1 style="font-size:88px">Free hosting for games you made with AI.</h1>${mark}</div>`, 2.4]]
  const inputs = []; for (const [i, [html, t]] of parts.entries()) inputs.push('-loop', '1', '-t', String(t), '-i', await draw(html, `${tmp}/s${i}.png`))
  ff(...inputs, '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-filter_complex', parts.map((_, i) => `[${i}]fps=30,format=yuv420p,setsar=1${i ? ',fade=in:0:5' : ''}[p${i}]`).join(';') + ';' + parts.map((_, i) => `[p${i}]`).join('') + `concat=n=${parts.length}[v]`, '-map', '[v]', '-map', `${parts.length}:a`, ...ENC, `${out}/creators/how-it-works.mp4`)
  await b.close(); fs.rmSync(tmp, { recursive: true })
})()
