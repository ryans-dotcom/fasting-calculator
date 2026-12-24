// Puts the site on Cloudflare. Safe to run as often as you like: it only creates what is missing.
//
//   npm run deploy                                            free workers.dev address
//   SITE_DOMAIN=example.com npm run deploy                    your own domain
//   SITE_DOMAIN=example.com GAMES_DOMAIN=example-games.com npm run deploy
//
// Signs in with CLOUDFLARE_API_TOKEN if it is set, otherwise opens your browser to log in.
import { spawnSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const inCI = !!process.env.CI
const token = process.env.CLOUDFLARE_API_TOKEN
const NAME = 'ai-games'
const BUCKET = 'ai-games-files'
const CONFIG = 'wrangler.deploy.json'
const say = (text) => console.log(`\n${text}`)
const stop = (text) => {
  console.error(`\nStopped: ${text}\n`)
  process.exit(1)
}

const wrangler = (args, { show = false, input } = {}) => {
  const run = spawnSync('npx', ['wrangler', ...args], {
    encoding: 'utf8', input, stdio: show ? 'inherit' : ['pipe', 'pipe', 'pipe'], shell: process.platform === 'win32',
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
  })
  return { ok: run.status === 0, out: run.stdout ?? '', all: `${run.stdout ?? ''}${run.stderr ?? ''}` }
}
const jsonFrom = (text) => {
  const at = text.search(/[[{]\s*["{\]}]/)
  try { return JSON.parse(text.slice(at)) } catch { return null }
}

const domain = (value, name) => {
  const d = (value ?? '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^(www|\*)\./, '').replace(/\/.*$/, '')
  if (d && !/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(d)) stop(`${name} should look like example.com, not “${value}”.`)
  return d
}

// Domains you gave last time are remembered in deploy-settings.json.
const remembered = existsSync('deploy-settings.json') ? JSON.parse(readFileSync('deploy-settings.json', 'utf8')) : {}
const site = domain(process.env.SITE_DOMAIN || remembered.site, 'SITE_DOMAIN')
const games = domain(process.env.GAMES_DOMAIN || remembered.games, 'GAMES_DOMAIN')
if (games && !site) stop('GAMES_DOMAIN only works together with SITE_DOMAIN.')

if (!wrangler(['whoami']).ok || (!token && /not authenticated/i.test(wrangler(['whoami']).all))) {
  if (inCI || token) stop('Cloudflare did not accept the API token. Check CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID.')
  say('Opening your browser to log in to Cloudflare…')
  if (!wrangler(['login'], { show: true }).ok) stop('The Cloudflare login did not finish.')
}

say('1 of 4  Database')
const findDb = () => {
  const list = wrangler(['d1', 'list', '--json'])
  if (!list.ok) stop(`Could not reach Cloudflare databases. If you use an API token, it needs the permission “Account, D1, Edit”.\n${list.all.slice(-600)}`)
  return jsonFrom(list.out)?.find((d) => d.name === NAME)?.uuid
}
let dbId = findDb()
if (!dbId) {
  const made = wrangler(['d1', 'create', NAME])
  if (!made.ok) stop(`Could not create the database.\n${made.all.slice(-600)}`)
  dbId = findDb()
  console.log('Created.')
} else console.log('Already there.')
if (!dbId) stop('The database was created but could not be found. Wait a minute and run this again.')

say('2 of 4  Storage for games')
const bucket = wrangler(['r2', 'bucket', 'create', BUCKET])
if (bucket.ok) console.log('Created.')
else if (/already (exists|own)|10004/i.test(bucket.all)) console.log('Already there.')
else if (/enable R2|10042/i.test(bucket.all)) stop('R2 storage is not switched on yet. In the Cloudflare dashboard, open “Storage & databases”, “R2”, “Overview”, add a payment method (10 GB is free), then run this again.')
else stop(`Could not create the storage bucket.\n${bucket.all.slice(-600)}`)

// The setup key proves you are the owner when you create your account.
const isNew = !wrangler(['secret', 'list', '--name', NAME]).out.includes('SETUP_KEY')
let key = process.env.SETUP_KEY?.trim()
if (inCI && isNew && !key) stop('Add a GitHub secret called SETUP_KEY first: any long password you make up. You will type it once, at /setup.')
if (key && key.length < 12) stop('SETUP_KEY is too short. Use at least 12 characters.')
const madeKey = !key && isNew
if (madeKey) key = randomBytes(12).toString('hex')

say('3 of 4  Uploading the site')
const base = JSON.parse(readFileSync('wrangler.jsonc', 'utf8').replace(/^\s*\/\/.*$/gm, ''))
const config = {
  ...base,
  d1_databases: [{ binding: 'DB', database_name: NAME, database_id: dbId }],
  vars: { ...(site && { SITE_URL: `https://${site}` }), ...(games && { GAMES_HOST: `*.${games}` }) },
  ...(site && { routes: [
    { pattern: site, custom_domain: true },
    { pattern: `www.${site}`, custom_domain: true },
    ...(games ? [{ pattern: `*.${games}/*`, zone_name: games }] : []),
  ] }),
}
writeFileSync(CONFIG, JSON.stringify(config, null, 2))
// Only what you gave is sent. Secrets that are already on Cloudflare and not listed here stay as they are.
const secrets = Object.fromEntries([['SETUP_KEY', key], ['RESEND_API_KEY', process.env.RESEND_API_KEY], ['MAIL_FROM', process.env.MAIL_FROM]].map(([k, v]) => [k, v?.trim()]).filter(([, v]) => v))
if (!!secrets.RESEND_API_KEY !== !!secrets.MAIL_FROM) say('Note: password emails need both RESEND_API_KEY and MAIL_FROM. Only one is set, so they stay off.')
const hasSecrets = Object.keys(secrets).length > 0
if (hasSecrets) writeFileSync('.secrets.deploy.json', JSON.stringify(secrets), { mode: 0o600 })
let live
try {
  live = wrangler(['deploy', '-c', CONFIG, ...(hasSecrets ? ['--secrets-file', '.secrets.deploy.json'] : [])], { show: true })
} finally {
  rmSync('.secrets.deploy.json', { force: true })
}
if (!live.ok) stop(site ? `The upload did not finish. The message above says why. The usual reason: ${site} is not on your Cloudflare account yet. Add it in the dashboard under “Domains”, wait until it says Active, and run this again.` : 'The upload did not finish. The message above says why.')
if (site) writeFileSync('deploy-settings.json', JSON.stringify({ site, games }, null, 2))

say('4 of 4  Address for games')
if (!games) console.log('Skipped. Games run in a locked frame on the main address. See “Games address” in docs/HOSTING.md.')
else {
  const byHand = `Add this once in the Cloudflare dashboard, under ${games}, DNS, Records:\n   Type: AAAA   Name: *   IPv6 address: 100::   Proxy status: on (orange cloud)`
  if (!token) console.log(byHand)
  else {
    const api = async (path, init) => (await (await fetch(`https://api.cloudflare.com/client/v4${path}`, { ...init, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } })).json())
    try {
      const zone = (await api(`/zones?name=${games}`)).result?.[0]?.id
      if (!zone) throw new Error('domain not found')
      const has = (await api(`/zones/${zone}/dns_records?name=*.${games}`)).result?.length
      const done = has || (await api(`/zones/${zone}/dns_records`, { method: 'POST', body: JSON.stringify({ type: 'AAAA', name: '*', content: '100::', proxied: true, comment: 'Each uploaded game gets its own address' }) })).success
      if (!done) throw new Error('not allowed')
      console.log(has ? 'Already there.' : 'Created.')
    } catch {
      console.log(byHand)
    }
  }
}

say(`Done. ${site ? `Your site: https://${site}\nA new domain can take a few minutes to start working.` : 'The workers.dev address is printed above.'}`)
if (isNew) {
  console.log(`\nLast step: open ${site ? `https://${site}` : 'your address'}/setup and create your owner account.`)
  console.log(madeKey ? `Setup key: ${key}\n(Write it down. It is only shown now.)` : 'Use the SETUP_KEY you chose.')
}
