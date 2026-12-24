import { raw } from 'hono/html'
import type { Child } from 'hono/jsx'
import type { Ctx } from '../context.ts'
import { CATEGORIES } from '../lib/categories.ts'
import { jsonForScript } from '../lib/util.ts'
import { Icon } from './icons.tsx'

export interface PageProps {
  c: Ctx
  title: string
  description?: string
  image?: string
  /** Leaves a page out of search engines: accounts, admin, search results. */
  hidden?: boolean
  /** Loads ad and measurement scripts. Never on admin, login or upload pages. */
  commercial?: boolean
  wide?: boolean
  scripts?: string[]
  schema?: unknown
  children?: Child
}

const absolute = (origin: string, url: string) => (url.startsWith('http') ? url : origin + url)

const Slot = () => <span class="wordmark__slot"><i></i></span>

/** The nameplate. “AI” sits on a lit arcade button with a coin slot for its I; any other name gets the slot in front of it. */
const Wordmark = ({ name }: { name: string }) => (
  <a class="wordmark" href="/" aria-label={`${name} home`}>
    {/^AI\s/.test(name)
      ? <span class="wordmark__ai" aria-hidden="true"><b>A<i></i></b>{name.slice(3)}</span>
      : <><Slot /><span aria-hidden="true">{name}</span></>}
  </a>
)

const BROWSE = [
  ['/new', 'New games', 'new'],
  ['/trending', 'Trending', 'hot'],
  ['/most-played', 'Most played', 'play'],
  ['/top-rated', 'Top rated', 'up'],
  ['/leaderboards', 'Leaderboards', 'trophy'],
  ['/random', 'Random game', 'dice'],
  ['/favorites', 'Favorites', 'heart'],
]

const NavLinks = ({ path }: { path: string }) => (
  <>
    <ul class="nav">
      {BROWSE.map(([href, label, icon]) => (
        <li><a href={href} aria-current={path === href ? 'page' : undefined}><Icon name={icon} />{label}</a></li>
      ))}
    </ul>
    <p class="nav__label" id="nav-categories">Categories</p>
    <ul class="nav" aria-labelledby="nav-categories">
      {CATEGORIES.map((cat) => (
        <li><a href={`/c/${cat.id}`} aria-current={path === `/c/${cat.id}` ? 'page' : undefined}><Icon name={cat.id} />{cat.name}</a></li>
      ))}
    </ul>
  </>
)

export function Page({ c, title, description, image, hidden, commercial, wide, scripts = [], schema, children }: PageProps) {
  const { s, user, origin, p } = c.var
  const url = new URL(c.req.url)
  const v = `?v=${p.config.build}`
  const full = title === s.site_name ? `${s.site_name}: ${s.tagline}` : `${title} | ${s.site_name}`
  const canonical = origin + url.pathname + (url.searchParams.get('page') ? `?page=${url.searchParams.get('page')}` : '')
  const adsense = commercial && s.adsense_client
  // Sign-ups and uploads are what creator campaigns are for, so those two pages can report results too.
  const measured = commercial || url.pathname === '/upload' || url.pathname === '/signup'
  return (
    <>
      {raw('<!DOCTYPE html>')}
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
          <title>{full}</title>
          <meta name="description" content={description ?? s.tagline} />
          <link rel="canonical" href={canonical} />
          {hidden && <meta name="robots" content="noindex" />}
          <meta property="og:site_name" content={s.site_name} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description ?? s.tagline} />
          <meta property="og:url" content={canonical} />
          <meta property="og:image" content={absolute(origin, image || '/img/share.jpg')} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="theme-color" content="#1d1640" />
          <link rel="icon" href="/img/icon.svg" type="image/svg+xml" />
          <link rel="manifest" href="/site.webmanifest" />
          <link rel="preload" href="/fonts/onest.woff2" as="font" type="font/woff2" crossorigin="" />
          <link rel="preload" href="/fonts/dela-gothic-one.woff2" as="font" type="font/woff2" crossorigin="" />
          <link rel="stylesheet" href={`/css/site.css${v}`} />
          {s.adsense_client && <meta name="google-adsense-account" content={s.adsense_client} />}
          {adsense &&
            raw(
              `<script>if(navigator.globalPrivacyControl||navigator.doNotTrack==="1")(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1</script><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${s.adsense_client}" crossorigin="anonymous"${s.preroll_test ? ' data-adbreak-test="on"' : ''} onerror="this.dataset.blocked=1"></script>`,
            )}
          {commercial && s.head_html && raw(s.head_html)}
          {schema ? raw(`<script type="application/ld+json">${jsonForScript(schema)}</script>`) : null}
        </head>
        <body>
          <a class="skip" href="#main">Skip to content</a>
          <header class="top">
            <button class="top__menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="side" data-menu><Icon name="menu" size={24} /></button>
            <Wordmark name={s.site_name} />
            <form class="search" action="/search" role="search">
              <Icon name="search" />
              <input type="search" name="q" placeholder="Search games" aria-label="Search games" value={url.pathname === '/search' ? (url.searchParams.get('q') ?? '') : ''} maxlength={80} />
            </form>
            <div class="top__actions">
              <a class="btn btn--ticket top__upload" href="/upload"><Icon name="upload" /><span>Upload a game</span></a>
              {user ? (
                <a class="top__account" href="/dashboard" title={user.username}><Icon name="user" /><span>{user.username}</span></a>
              ) : (
                <a class="top__account" href="/login"><Icon name="user" /><span>Log in</span></a>
              )}
            </div>
          </header>
          <div class="frame">
            <nav class="side" id="side" aria-label="Browse"><NavLinks path={url.pathname} /></nav>
            <main id="main" class={wide ? 'main main--wide' : 'main'}>{children}</main>
          </div>
          <footer class="foot">
            <div class="foot__in">
              <div>
                <p class="foot__name">{s.site_name}</p>
                <p>{s.tagline}</p>
              </div>
              <nav aria-label="Creators"><p>Creators</p><a href="/create">Why publish here</a><a href="/upload">Upload a game</a><a href="/guide">Upload guide</a><a href="/guidelines">Content rules</a></nav>
              <nav aria-label="Site"><p>Site</p><a href="/about">About</a><a href="/contact">Contact</a><a href="/advertise">Advertise</a><a href="/leaderboards">Leaderboards</a></nav>
              <nav aria-label="Safety"><p>Safety</p><a href="/play-safe">Player rules</a><a href="/parents">Parents</a><a href="/takedown">Report abuse</a></nav>
              <nav aria-label="Legal"><p>Legal</p><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/cookies">Cookies</a><a href="/copyright">Copyright</a></nav>
            </div>
            <p class="foot__law">Nudity and pornography are banned here. If this site shows an intimate image of you, <a href="/takedown?kind=intimate">ask us to remove it</a>. No account needed, removed within 48 hours.</p>
          </footer>
          {raw(`<script type="application/json" id="site-data">${jsonForScript({ reddit: measured ? s.reddit_pixel : '', meta: measured ? s.meta_pixel : '' })}</script>`)}
          <script type="module" src={`/js/site.js${v}`}></script>
          {scripts.map((src) => <script type="module" src={`${src}${v}`}></script>)}
        </body>
      </html>
    </>
  )
}
