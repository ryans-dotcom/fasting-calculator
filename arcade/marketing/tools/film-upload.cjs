// Pictures of the real upload flow for the creator ads: up0-empty, up1-pasted, up2-test, up3-live.
//   node marketing/tools/film-upload.cjs <out folder> http://localhost:8787 owner@example.com "password"
// Run it against a site on your own machine: it publishes a sample game there.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path')
const [out, base, email, password] = process.argv.slice(2), game = path.resolve(__dirname, '../../public/starter/bend-light')
;(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 540, height: 490 }, deviceScaleFactor: 2 }); let n = 0
  await c.request.post(`${base}/login`, { form: { email, password }, headers: { Origin: base }, maxRedirects: 0 })
  const p = await c.newPage(), tidy = () => p.addStyleTag({ content: '.top,.foot,.head{display:none!important}' }), shot = (t) => p.screenshot({ path: `${out}/up${n++}-${t}.png` })
  await p.goto(`${base}/upload`); await tidy(); await shot('empty')
  const code = fs.readFileSync(`${game}/index.html`, 'utf8').replace('<script src="kit.js"></script>', `<script>${fs.readFileSync(`${game}/kit.js`, 'utf8')}</script>`).replace('<title>Bend Light', '<title>My Mirror Game')
  await p.fill('[data-code]', code); await p.evaluate(() => { const t = document.querySelector('[data-code]'); t.scrollTop = 0; t.scrollIntoView({ block: 'center' }) }); await shot('pasted')
  await p.click('[data-use-code]'); await p.waitForSelector('[data-testbed] iframe'); await p.waitForTimeout(1500)
  await p.frames().find((f) => /\/g\//.test(f.url())).click('.scr button'); await p.waitForTimeout(500)
  await p.evaluate(() => document.querySelector('[data-testbed]').scrollIntoView({ block: 'center' })); await shot('test')
  await p.fill('[data-details] [name=title]', 'My Mirror Game'); await p.selectOption('[name=category]', 'puzzle'); await p.click('[data-snap]'); await p.waitForTimeout(1500)
  await p.check('[data-details] input[type=checkbox]'); await p.click('[data-publish]'); await p.waitForURL(/\/game\//); await tidy(); await p.waitForTimeout(700); await shot('live')
  await b.close()
})()
