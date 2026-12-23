import { Hono } from 'hono'
import type { Child } from 'hono/jsx'
import type { AppEnv, Ctx } from '../context.ts'
import { CATEGORIES } from '../lib/categories.ts'
import { Page } from '../views/layout.tsx'

export const infoPages = new Hono<AppEnv>()

const Doc = ({ c, title, description, children }: { c: Ctx; title: string; description?: string; children: Child }) => (
  <Page c={c} title={title} description={description}><article class="doc"><h1>{title}</h1>{children}</article></Page>
)

const Email = ({ c }: { c: Ctx }) =>
  c.var.s.contact_email ? <a href={`mailto:${c.var.s.contact_email}`}>{c.var.s.contact_email}</a> : <a href="/contact">the contact page</a>

const who = (c: Ctx) => c.var.s.operator_name || c.var.s.site_name
const UPDATED = 'December 23, 2026'

infoPages.get('/about', (c) =>
  c.html(
    <Doc c={c} title={`About ${c.var.s.site_name}`}>
      <p>{c.var.s.site_name} is a place to play browser games that people made with AI tools, and a place to publish your own.</p>
      <p>Making a small game used to take months. Now it can take an afternoon and a good idea. The part that did not get easier is finding people to play it, so that is the part we work on.</p>
      <h2>For players</h2>
      <p>Everything is free and runs in your browser. No downloads, no account, no payments. A short sponsored break before a game keeps the lights on.</p>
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

infoPages.get('/parents', (c) =>
  c.html(
    <Doc c={c} title="For parents">
      <p>{c.var.s.site_name} is made for a general audience of teenagers and adults. It is not directed at children under 13.</p>
      <ul>
        <li>Nobody needs an account to play, and we do not ask players for a name, an age or an email.</li>
        <li>Accounts, which are only needed to publish games, are for people 13 and older.</li>
        <li>There is no chat and there are no comments, so strangers cannot message your child here.</li>
        <li>Games cannot take payments, open pop-ups or send players to other websites.</li>
        <li>Sexual content, hate and graphic violence are not allowed. See the <a href="/guidelines">content rules</a>.</li>
      </ul>
      <p>If you find something that should not be here, use “Report a problem” under the game or write to <Email c={c} />. If you believe a child under 13 has made an account, tell us and we will delete it.</p>
    </Doc>,
  ),
)

infoPages.get('/guidelines', (c) =>
  c.html(
    <Doc c={c} title="Content rules">
      <p>Every game has to follow these. Games that break them are taken down, and repeat offenders lose their account.</p>
      <h2>Not allowed</h2>
      <ul>
        <li>Sexual content or nudity of any kind</li>
        <li>Hate, harassment, or attacks on real people or groups</li>
        <li>Realistic gore, torture or cruelty. Cartoon action is fine.</li>
        <li>Gambling with real money, or links to it</li>
        <li>Promoting drugs, tobacco, weapons sales or self-harm</li>
        <li>Characters, music, art, names or code you do not have the right to use. “Made by AI” is not a defence for a game starring someone else’s character.</li>
        <li>Asking players for passwords, payment details or personal information</li>
        <li>Malware, crypto mining, trackers, pop-ups, or your own ads</li>
        <li>Empty, broken or copy-pasted uploads meant to fill space</li>
      </ul>
      <h2>Good to know</h2>
      <ul>
        <li>Test your game on a phone before you say it works on phones.</li>
        <li>Say what the game is. Misleading titles and covers get taken down.</li>
        <li>Publishing the prompt you used is optional and always welcome.</li>
      </ul>
    </Doc>,
  ),
)

infoPages.get('/terms', (c) =>
  c.html(
    <Doc c={c} title="Terms of use">
      <p>Last updated {UPDATED}. By using {c.var.s.site_name} (“the site”), run by {who(c)} (“we”), you agree to these terms.</p>
      <h2>Using the site</h2>
      <p>You may play the games here for personal, non-commercial enjoyment. Do not try to break the site, get into other people’s accounts, inflate play counts or votes, click ads to generate revenue, or copy games in bulk.</p>
      <h2>Accounts</h2>
      <p>You must be at least 13 to have an account, and old enough to agree to these terms where you live, or have a parent’s permission. Keep your password private. You are responsible for what happens under your account.</p>
      <h2>Games you publish</h2>
      <p>You keep ownership of your games. By uploading one, you give us permission to host, copy, display, run, resize and promote it on and for the site, worldwide and without payment, for as long as it is published here. That permission ends when you delete the game, apart from backup copies that clear in the normal course and promotional material already made.</p>
      <p>You promise that you have the rights to everything in your game, that it follows the <a href="/guidelines">content rules</a>, and that it does not harm players or their devices.</p>
      <p>We may show advertising around and before games. Unless we agree otherwise in writing, that income is ours and pays for the free hosting.</p>
      <h2>Taking games down</h2>
      <p>We may review, refuse, hide or remove any game or account that breaks these terms or that we reasonably believe could harm people or the site. For copyright complaints, see the <a href="/copyright">copyright page</a>.</p>
      <h2>No guarantees</h2>
      <p>The site and the games, which are made by independent creators, are provided “as is”. We do not promise that they will always be available, free of errors, or right for your purpose. To the fullest extent the law allows, we are not liable for indirect or consequential losses, or for lost data, including game progress and uploads. Keep your own copy of anything you upload.</p>
      <h2>Changes</h2>
      <p>We may update these terms. If a change is important, we will say so on the site before it takes effect. Questions go to <Email c={c} />.</p>
    </Doc>,
  ),
)

infoPages.get('/privacy', (c) => {
  const { s } = c.var
  const google = !!s.adsense_client || s.preroll === 'google' || s.preroll === 'vast' || s.banners === 'google'
  const pixels = [s.reddit_pixel && 'Reddit', s.meta_pixel && 'Meta (Facebook and Instagram)'].filter(Boolean)
  return c.html(
    <Doc c={c} title="Privacy policy">
      <p>Last updated {UPDATED}. This explains what {c.var.s.site_name}, run by {who(c)}, collects and why.</p>
      <h2>If you play games</h2>
      <p>You do not need an account. We count plays, votes and reports. To stop abuse we turn your internet address into a scrambled code that we cannot turn back into the address, and keep it for up to one day. Game progress is saved in your own browser, not on our servers. If you vote, a cookie remembers that this browser has voted.</p>
      <p>If you arrive from one of our own adverts, a cookie remembers which advert it was for 30 days so we can tell whether it worked.</p>
      <h2>If you create an account</h2>
      <p>We store your email address, creator name, a scrambled form of your password that cannot be reversed, and anything you add to your profile. Your email is used for logging in and for messages about your account. It is never shown publicly or sold. You can delete your account and all your games from your dashboard.</p>
      <h2>Advertising</h2>
      {google ? (
        <>
          <p>Advertising pays for the site. Third-party vendors, including Google, use cookies to serve ads based on your visits to this and other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on those visits.</p>
          <p>You can turn off personalised advertising in <a href="https://adssettings.google.com" rel="noopener">Google’s Ads Settings</a>, or for many other companies at <a href="https://www.aboutads.info/choices/" rel="noopener">aboutads.info</a>. Google explains <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how it uses information from sites that use its services</a>. Visitors in the European Economic Area, the United Kingdom and Switzerland are asked for consent before personalised ads are shown.</p>
        </>
      ) : (
        <p>The promotions on this site are currently our own. If we start working with an advertising company, this page will say which one and what it collects.</p>
      )}
      {pixels.length > 0 && <p>If you come to us from an advert on {pixels.join(' or ')}, that company may be told that you visited, played, signed up or published a game, so we can measure the advert.</p>}
      <h2>Games made by others</h2>
      <p>Games run in a sealed frame that keeps them away from your account and blocks them from sending information to outside servers. Some load standard code or fonts from public libraries, which can see your internet address when they do, as any website you visit can.</p>
      <h2>Children</h2>
      <p>The site is not directed at children under 13 and we do not knowingly collect their personal information. If you think a child has made an account, tell us and we will delete it.</p>
      <h2>Your choices</h2>
      <p>Depending on where you live, you may have the right to see, correct, delete or move your information, or to object to how it is used. Write to <Email c={c} /> and we will help, wherever you live.</p>
      <h2>Where it is kept</h2>
      <p>Information is stored with our hosting provider and may be processed in the United States and other countries.</p>
    </Doc>,
  )
})

infoPages.get('/copyright', (c) =>
  c.html(
    <Doc c={c} title="Copyright">
      <p>Games here are uploaded by their creators. If one uses your work without permission, we will take it down.</p>
      <h2>Send a notice</h2>
      <p>Write to <Email c={c} /> with:</p>
      <ol>
        <li>Your name, address, phone number and email</li>
        <li>What work of yours was copied</li>
        <li>The address of the game on this site</li>
        <li>The sentence: “I have a good faith belief that the use of the material is not authorized by the copyright owner, its agent, or the law.”</li>
        <li>The sentence: “The information in this notice is accurate, and under penalty of perjury, I am the owner or authorized to act for the owner.”</li>
        <li>Your signature. Typing your full name is fine.</li>
      </ol>
      <h2>If your game was taken down by mistake</h2>
      <p>Reply to the takedown message with the game’s address, why you believe it was a mistake, your contact details, a statement under penalty of perjury that you believe the removal was an error, your consent to the jurisdiction of your local federal court (or, outside the United States, of any district where we can be found), and your signature. We may put it back after 10 to 14 business days unless the person who complained goes to court.</p>
      <p>Accounts that repeatedly infringe are closed.</p>
    </Doc>,
  ),
)

const xml = (t: string) => t.replace(/[<>&'"]/g, (ch) => `&#${ch.charCodeAt(0)};`)

infoPages.get('/sitemap.xml', async (c) => {
  const games = (await c.var.p.db.prepare(`SELECT slug, updated_at FROM games WHERE status = 'published' ORDER BY published_at DESC LIMIT 45000`).all<{ slug: string; updated_at: number }>()).results
  const used = (await c.var.p.db.prepare(`SELECT DISTINCT category FROM games WHERE status = 'published'`).all<{ category: string }>()).results.map((r) => r.category)
  const urls = [
    ...['/', '/new', '/trending', '/most-played', '/top-rated', '/create', '/guide', '/about', '/contact', '/parents', '/guidelines'].map((u) => ({ u, d: '' })),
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
