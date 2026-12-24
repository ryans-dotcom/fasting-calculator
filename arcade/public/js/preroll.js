// What happens between pressing Play and the game starting.
//
// Rule one: the game always starts. Every path below ends in a result, never in a stuck
// screen, whether the ad network is slow, empty, blocked or broken.

const wait = (ms) => new Promise((done) => setTimeout(done, ms))
const el = (tag, className, props = {}) => Object.assign(document.createElement(tag), { className, ...props })
const START_LIMIT = 8000 // how long a video network gets to begin showing something
const GOOGLE_LIMIT = 5000 // Google gives up by itself after about 2 seconds, so this is only a safety net
const HARD_LIMIT = 150000 // longest any single break may last

const loading = {}
const loadScript = (src) =>
  (loading[src] ??= new Promise((ok, fail) => {
    document.head.append(Object.assign(document.createElement('script'), { src, async: true, onload: ok, onerror: () => fail(new Error('blocked')) }))
  }))

const IMA = 'https://imasdk.googleapis.com/js/sdkloader/ima3.js'

/** Gets the video player ready while the visitor is still reading, so Play responds at once. */
export function prepare(options) {
  if (options.provider === 'vast' && options.vast) loadScript(IMA).catch(() => {})
}

/** Runs the break. Resolves to a list like [{provider: 'google', outcome: 'empty'}, {provider: 'house', outcome: 'shown'}]. */
export async function runBreak(options, stage, gameTitle) {
  const log = []
  const attempt = async (provider, run) => {
    let outcome = 'error'
    stage.classList.add('is-loading')
    try {
      outcome = await Promise.race([run(), wait(HARD_LIMIT).then(() => 'timeout')])
    } catch (e) {
      console.warn('Break failed:', e)
    }
    stage.classList.remove('is-loading')
    log.push({ provider, outcome })
    return outcome === 'shown'
  }
  const { provider } = options
  if (provider === 'off') return [{ provider: 'off', outcome: 'off' }]
  if (provider === 'google' && (await attempt('google', () => google(options)))) return log
  if (provider === 'vast' && (await attempt('vast', () => vast(options, stage)))) return log
  if (provider === 'house' || options.fallback) await attempt('house', () => house(options, stage, gameTitle))
  return log
}

/** Google's H5 Games Ads (Ad Placement API). Google draws its own full-screen ad over the page. */
function google(options) {
  if (!options.client) return Promise.resolve('error')
  return new Promise((resolve) => {
    let finished = false
    const finish = (outcome) => {
      if (finished) return
      finished = true
      clearInterval(watch)
      resolve(outcome)
    }
    const queue = (window.adsbygoogle = window.adsbygoogle || [])
    const adBreak = (o) => queue.push(o)
    adBreak({ sound: 'on' })
    adBreak({
      type: 'preroll',
      name: 'before-game',
      adBreakDone: (info) => {
        const status = info?.breakStatus
        finish(status === 'viewed' || status === 'dismissed' ? 'shown' : status === 'timeout' ? 'timeout' : status === 'error' ? 'error' : 'empty')
      },
    })
    const began = Date.now()
    const watch = setInterval(() => {
      const waited = Date.now() - began
      if (document.querySelector('script[data-blocked][src*="adsbygoogle"]') || (waited > 3000 && !window.adsbygoogle.loaded)) finish('blocked')
      else if (waited > GOOGLE_LIMIT && !googleAdOnScreen()) finish('timeout')
    }, 150)
  })
}

/** True while something of Google's covers most of the window. */
function googleAdOnScreen() {
  return [...document.querySelectorAll('ins.adsbygoogle, iframe[id^="aswift"], iframe[id^="google_ads"]')].some((node) => {
    const box = node.getBoundingClientRect()
    return box.width * box.height > innerWidth * innerHeight * 0.5 && getComputedStyle(node).visibility !== 'hidden'
  })
}

/** A video ad from any network that gives out a VAST tag, played with Google's free IMA player. */
async function vast(options, stage) {
  if (!options.vast) return 'error'
  try {
    await loadScript(IMA)
  } catch {
    return 'blocked'
  }
  const { ima } = window.google
  const layer = el('div', 'break break--video')
  const video = el('video', '', { playsInline: true })
  const box = el('div', 'break__box')
  layer.append(video, box)
  stage.append(layer)
  let manager, loader, resizer
  try {
    return await new Promise((resolve) => {
      let started = false
      const container = new ima.AdDisplayContainer(box, video)
      container.initialize()
      loader = new ima.AdsLoader(container)
      const failed = (e) => {
        const code = e.getError?.().getErrorCode?.()
        resolve(started ? 'shown' : [303, 1009].includes(code) ? 'empty' : 'error')
      }
      loader.addEventListener(ima.AdErrorEvent.Type.AD_ERROR, failed, false)
      loader.addEventListener(ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED, (e) => {
        manager = e.getAdsManager(video)
        manager.addEventListener(ima.AdErrorEvent.Type.AD_ERROR, failed)
        manager.addEventListener(ima.AdEvent.Type.STARTED, () => { started = true; stage.classList.remove('is-loading') })
        manager.addEventListener(ima.AdEvent.Type.ALL_ADS_COMPLETED, () => resolve(started ? 'shown' : 'empty'))
        manager.addEventListener(ima.AdEvent.Type.CONTENT_RESUME_REQUESTED, () => resolve(started ? 'shown' : 'empty'))
        manager.init(stage.clientWidth, stage.clientHeight, ima.ViewMode.NORMAL)
        manager.start()
        resizer = new ResizeObserver(() => manager?.resize(stage.clientWidth, stage.clientHeight, ima.ViewMode.NORMAL))
        resizer.observe(stage)
      }, false)
      const request = new ima.AdsRequest()
      // Networks leave blanks in the address for the time and the page. Unfilled blanks earn nothing.
      request.adTagUrl = options.vast
        .replace(/\[(timestamp|cachebuster|cb|random)\]|\{\{?(timestamp|cachebuster|cb|random)\}?\}/gi, String(Date.now()))
        .replace(/\[(url|page_url|referrer)\]|\{\{?(url|page_url|referrer)\}?\}/gi, encodeURIComponent(location.href))
      // Visitors who opted out get ads that are not based on their browsing.
      if ((navigator.globalPrivacyControl || navigator.doNotTrack === '1') && /doubleclick\.net/.test(options.vast)) request.adTagUrl += `${options.vast.includes('?') ? '&' : '?'}npa=1&rdp=1`
      request.linearAdSlotWidth = stage.clientWidth
      request.linearAdSlotHeight = stage.clientHeight
      request.setAdWillAutoPlay(true)
      request.setAdWillPlayMuted(false)
      loader.requestAds(request)
      setTimeout(() => !started && resolve('timeout'), START_LIMIT)
    })
  } finally {
    resizer?.disconnect()
    manager?.destroy()
    manager = null
    loader?.destroy()
    layer.remove()
  }
}

/** The site's own promo, or a sponsor the owner sold the spot to directly. */
async function house({ seconds, sponsor, promo }, stage, gameTitle) {
  stage.classList.remove('is-loading')
  const layer = el('div', 'break break--house')
  const link = el('a', 'break__card', { href: sponsor?.link ?? promo?.link ?? '/create' })
  if (sponsor) Object.assign(link, { target: '_blank', rel: 'sponsored noopener' })
  const image = sponsor?.image ?? promo?.cover
  const words = el('span', 'break__words')
  words.append(
    el('small', '', { textContent: sponsor ? 'Sponsored' : promo ? 'Play this next' : 'For creators' }),
    el('strong', '', { textContent: sponsor?.text || promo?.title || 'Put your game here' }),
  )
  if (image) link.append(el('img', '', { src: image, alt: '' }))
  link.append(words)
  const count = el('p', 'break__count')
  const bar = el('span', 'break__bar')
  bar.append(el('i', ''))
  bar.firstChild.style.animationDuration = `${seconds}s`
  layer.append(link, bar, count)
  stage.append(layer)
  for (let left = seconds; left > 0; left--) {
    count.textContent = `${gameTitle} starts in ${left}`
    await wait(1000)
  }
  layer.remove()
  return 'shown'
}
