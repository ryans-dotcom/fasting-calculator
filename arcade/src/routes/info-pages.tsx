import { Hono } from 'hono'
import type { AppEnv } from '../context.ts'
import { CATEGORIES } from '../lib/categories.ts'
import { Doc, Email } from '../views/doc.tsx'

export const infoPages = new Hono<AppEnv>()

infoPages.get('/about', (c) =>
  c.html(
    <Doc c={c} title={`About ${c.var.s.site_name}`}>
      <p>{c.var.s.site_name} is a place to play browser games that people made with AI tools, and a place to publish your own.</p>
      <p>Making a small game used to take months. Now it can take an afternoon and a good idea. The part that did not get easier is finding people to play it, so that is the part we work on.</p>
      <h2>For players</h2>
      <p>Everything is free and runs in your browser. No downloads and no payments. You can play without an account, or make one to save your high scores and climb the <a href="/leaderboards">leaderboards</a>. A short sponsored break before a game keeps the lights on.</p>
      <h2>For creators</h2>
      <p>Paste your code, test it, publish it. Hosting is free and you keep all rights to your work. <a href="/create">See how it works.</a></p>
    </Doc>,
  ),
)

infoPages.get('/contact', (c) =>
  c.html(
    <Doc c={c} title="Contact">
      {c.var.s.contact_email ? (
        <><p>Write to <Email c={c} />. A person reads every message.</p><p>To report a specific game, use the “Report a problem” link under it. That reaches us faster.</p></>
      ) : (
        <p>The contact address is being set up. To report a game, use the “Report a problem” link under it.</p>
      )}
      <h2>Remove something quickly</h2>
      <p>For intimate images, abuse or anything illegal, use the <a href="/takedown">removal form</a>. You do not need an account.</p>
      <h2>Copyright</h2>
      <p>If a game here uses your work without permission, see <a href="/copyright">how to have it taken down</a>.</p>
    </Doc>,
  ),
)

infoPages.get('/advertise', (c) =>
  c.html(
    <Doc c={c} title="Advertise">
      <p>Reach people who play browser games and people who build them.</p>
      <h2>What is available</h2>
      <ul>
        <li><strong>The break before a game.</strong> A full-size picture with your link, shown between pressing Play and the game starting.</li>
        <li><strong>Page spots.</strong> A wide unit on the home page and a rectangle beside every game’s description.</li>
        <li><strong>Featured game.</strong> Your browser game in the large spot on the home page, labelled as sponsored.</li>
      </ul>
      <p>For prices and dates, write to <Email c={c} />.</p>
    </Doc>,
  ),
)

const xml = (t: string) => t.replace(/[<>&'"]/g, (ch) => `&#${ch.charCodeAt(0)};`)

infoPages.get('/sitemap.xml', async (c) => {
  const games = (await c.var.p.db.prepare(`SELECT slug, updated_at FROM games WHERE status = 'published' ORDER BY published_at DESC LIMIT 45000`).all<{ slug: string; updated_at: number }>()).results
  const used = (await c.var.p.db.prepare(`SELECT DISTINCT category FROM games WHERE status = 'published'`).all<{ category: string }>()).results.map((r) => r.category)
  const urls = [
    ...['/', '/new', '/trending', '/most-played', '/top-rated', '/create', '/guide', '/about', '/contact', '/parents', '/guidelines', '/play-safe', '/takedown', '/leaderboards', '/terms', '/privacy', '/cookies', '/copyright'].map((u) => ({ u, d: '' })),
    ...CATEGORIES.filter((k) => used.includes(k.id)).map((k) => ({ u: `/c/${k.id}`, d: '' })),
    ...games.map((g) => ({ u: `/game/${g.slug}`, d: new Date(g.updated_at * 1000).toISOString().slice(0, 10) })),
  ]
  return c.body(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(({ u, d }) => `<url><loc>${xml(c.var.origin + u)}</loc>${d && `<lastmod>${d}</lastmod>`}</url>`).join('')}</urlset>`,
    200,
    { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  )
})

infoPages.get('/robots.txt', (c) =>
  c.text(`User-agent: *\nDisallow: /admin\nDisallow: /dashboard\nDisallow: /api/\nDisallow: /g/\nDisallow: /search\nDisallow: /random\n\nSitemap: ${c.var.origin}/sitemap.xml\n`),
)

/** Built from the ad settings, so there is no file to upload when an ad network asks for one. */
infoPages.get('/ads.txt', (c) => {
  const { adsense_client, ads_txt } = c.var.s
  const lines = [adsense_client && `google.com, ${adsense_client.replace('ca-', '')}, DIRECT, f08c47fec0942fa0`, ads_txt.trim()].filter(Boolean)
  return lines.length ? c.text(lines.join('\n') + '\n') : c.notFound()
})

infoPages.get('/site.webmanifest', (c) =>
  c.body(
    JSON.stringify({
      name: c.var.s.site_name, short_name: c.var.s.site_name, description: c.var.s.tagline, start_url: '/', display: 'standalone',
      background_color: '#1d1640', theme_color: '#1d1640',
      icons: [{ src: '/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png' }],
    }),
    200,
    { 'Content-Type': 'application/manifest+json' },
  ),
)
