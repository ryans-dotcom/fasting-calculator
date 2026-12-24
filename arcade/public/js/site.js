// Runs on every page: menu, recently played, campaign tags, small conveniences.
const $ = (sel, root = document) => root.querySelector(sel)
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode or full */ } },
}

const menu = $('[data-menu]')
menu?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open')
  menu.setAttribute('aria-expanded', String(open))
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) menu.click()
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? '')) {
    e.preventDefault()
    $('.search input')?.focus()
  }
})

// A second press while a form is on its way would send it twice.
document.addEventListener('submit', (e) => {
  const form = e.target
  if (e.defaultPrevented || form.method !== 'post') return
  if (form.dataset.sent) return e.preventDefault()
  form.dataset.sent = '1'
  setTimeout(() => delete form.dataset.sent, 6000)
})

// "Jump back in" on the home page comes from this browser, not from an account.
const recentBox = $('[data-recent]')
const recent = store.get('recent', [])
if (recentBox && recent.length) {
  for (const g of recent.slice(0, 6)) {
    if (!/^[a-z0-9-]+$/.test(g.slug) || !/^\//.test(g.cover)) continue
    const a = Object.assign(document.createElement('a'), { className: 'tile tile--std', href: `/game/${g.slug}` })
    const pic = Object.assign(document.createElement('span'), { className: 'tile__pic' })
    pic.append(Object.assign(document.createElement('img'), { src: g.cover, alt: '', loading: 'lazy', width: 640, height: 400 }))
    a.append(pic, Object.assign(document.createElement('span'), { className: 'tile__title', textContent: g.title }))
    recentBox.append(a)
  }
  if (recentBox.childElementCount) recentBox.closest('section').hidden = false
}

for (const button of document.querySelectorAll('[data-copy-prompt]')) {
  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText($('pre', button.parentElement).textContent)
    const before = button.lastChild.textContent
    button.lastChild.textContent = 'Copied'
    setTimeout(() => (button.lastChild.textContent = before), 1800)
  })
}

// Campaign tags. ?utm_source=reddit&utm_campaign=creators&utm_content=ad-a becomes "reddit/creators/ad-a".
const query = new URLSearchParams(location.search)
const tags = ['utm_source', 'utm_campaign', 'utm_content'].map((k) => query.get(k)).filter(Boolean)
if (tags.length) {
  const src = tags.join('/')
  store.set('src', { src, at: Date.now() })
  fetch('/api/visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ src }) }).catch(() => {})
}

// Ad-platform pixels load only for visitors who came from that platform's ads, for 30 days. They stay off
// for anyone whose browser says "do not track" or "do not sell", and in Europe, where they need consent first.
const { reddit, meta } = JSON.parse($('#site-data')?.textContent ?? '{}')
const saved = store.get('src', null)
const optedOut = navigator.globalPrivacyControl || navigator.doNotTrack === '1' || /^(Europe|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe))/.test(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '')
const from = !optedOut && saved && Date.now() - saved.at < 30 * 864e5 ? saved.src.toLowerCase() : ''
const script = (src) => document.head.append(Object.assign(document.createElement('script'), { src, async: true }))
if (reddit && from.startsWith('reddit')) {
  const rdt = (window.rdt = (...args) => (rdt.sendEvent ? rdt.sendEvent(...args) : rdt.callQueue.push(args)))
  rdt.callQueue = []
  script('https://www.redditstatic.com/ads/pixel.js')
  rdt('init', reddit)
  rdt('track', 'PageVisit')
}
if (meta && /^(meta|facebook|instagram|fb|ig)/.test(from)) {
  const fbq = (window.fbq = window._fbq = (...args) => (fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args)))
  Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] })
  script('https://connect.facebook.net/en_US/fbevents.js')
  fbq('init', meta)
  fbq('track', 'PageView')
}
const report = (name) => {
  if (name === 'SignUp') { window.rdt?.('track', 'SignUp'); window.fbq?.('track', 'CompleteRegistration') }
  else { window.rdt?.('track', 'Custom', { customEventName: name }); window.fbq?.('trackCustom', name) }
}
addEventListener('site:event', (e) => report(e.detail))
if (/(^|; )fresh=1/.test(document.cookie)) {
  document.cookie = 'fresh=; path=/; max-age=0'
  report('SignUp')
}
