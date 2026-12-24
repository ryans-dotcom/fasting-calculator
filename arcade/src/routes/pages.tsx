import { Hono } from 'hono'
import type { AppEnv, Ctx } from '../context.ts'
import type { DB } from '../platform/types.ts'
import { CATEGORIES, categoryById } from '../lib/categories.ts'
import { ageOf, CONTENT, contentList } from '../lib/content.ts'
import { CARD, type GameCard, PAGE_SIZE, type Sort, gameById, gameBySlug, likePercent, listGames, relatedGames, searchGames } from '../lib/games.ts'
import { boards, scoresOf } from '../lib/scores.ts'
import { REPORT_REASONS } from '../lib/takedown.ts'
import { cleanText, compact, jsonForScript, plural, slugify } from '../lib/util.ts'
import { Icon } from '../views/icons.tsx'
import { Page } from '../views/layout.tsx'
import { coverOf, coverSvg, Empty, Row, Slot, Tile } from '../views/parts.tsx'
import { FRAME_ALLOW, gameFileUrl, isIsolated, sandboxFor } from './game-files.ts'
import { Board, ScoreTable } from './score-pages.tsx'

export const pages = new Hono<AppEnv>()

interface Facts { at: number; total: number; busy: string[] }
const facts = new WeakMap<DB, Facts>()
/** How many games there are, and the categories with enough of them to fill a shelf. A big library is counted every few minutes, not on every visit. */
async function libraryFacts(db: DB): Promise<Facts> {
  const last = facts.get(db)
  if (last && last.total > 500 && Date.now() - last.at < 300_000) return last
  const { results } = await db.prepare(`SELECT category, COUNT(*) AS n FROM games WHERE status = 'published' GROUP BY category ORDER BY SUM(hot) DESC`).all<{ category: string; n: number }>()
  const now = { at: Date.now(), total: results.reduce((n, r) => n + r.n, 0), busy: results.filter((r) => r.n >= 5).slice(0, 5).map((r) => r.category) }
  facts.set(db, now)
  return now
}

pages.get('/', async (c) => {
  const { db } = c.var.p
  const [featured, hot, fresh, plays] = await Promise.all([
    listGames(db, { sort: 'hot', featured: true, limit: 3 }),
    listGames(db, { sort: 'hot', limit: 24 }),
    listGames(db, { sort: 'new', limit: 12 }),
    listGames(db, { sort: 'plays', limit: 12 }),
  ])
  const lead = [...featured, ...hot.filter((g) => !featured.some((f) => f.id === g.id))].slice(0, 15)
  const shown = new Set(lead.map((g) => g.id))
  const unseen = (list: GameCard[]) => (list.every((g) => shown.has(g.id)) ? [] : list)
  const { total, busy } = await libraryFacts(db)
  const shelves = await Promise.all(busy.map(async (id) => ({ cat: categoryById(id), games: await listGames(db, { sort: 'hot', category: id, limit: 6 }) })))
  return c.html(
    <Page c={c} title={c.var.s.site_name} commercial schema={{ '@context': 'https://schema.org', '@type': 'WebSite', name: c.var.s.site_name, url: c.var.origin, potentialAction: { '@type': 'SearchAction', target: `${c.var.origin}/search?q={q}`, 'query-input': 'required name=q' } }}>
      <div class="lead">
        <h1>{c.var.s.tagline}</h1>
        <a class="btn" href="/random"><Icon name="dice" />Surprise me</a>
      </div>
      <div class="floor">
        {lead.map((g, i) => <Tile game={g} size={i === 0 || (i === 1 && lead.length < 12) ? 'big' : 'std'} eager={i < 6} />)}
        {lead.length < 12 && (
          <a class="tile tile--open" href="/create">
            <span class="tile__pic"><Icon name="upload" size={30} />Your game here</span>
            <span class="tile__title">Upload a game</span>
            <span class="tile__meta">Free, takes minutes</span>
          </a>
        )}
      </div>
      <section class="row" id="again" hidden>
        <div class="row__head"><h2>Jump back in</h2></div>
        <div class="grid" data-recent></div>
      </section>
      <Slot c={c} name="top" />
      <section class="cats" aria-label="Categories">
        {CATEGORIES.map((cat) => <a href={`/c/${cat.id}`}><Icon name={cat.id} size={26} />{cat.name}</a>)}
      </section>
      <Row title="New games" href="/new" games={unseen(fresh)} />
      <section class="slotcta">
        <div>
          <h2>You typed the prompt. Now insert the game.</h2>
          <p>Paste the code your AI wrote, or drop in a ZIP. You get a page, a link to share, and players. It costs nothing.</p>
        </div>
        <a class="btn btn--ticket btn--lg" href="/create">Publish your game</a>
      </section>
      <Row title="Most played" href="/most-played" games={unseen(plays)} />
      {shelves.map(({ cat, games }) => cat && <Row title={cat.name} href={`/c/${cat.id}`} games={games} />)}
      <section class="about-strip">
        <h2>Free online games, made with AI by real people</h2>
        <p>
          {c.var.s.site_name} is a home for browser games people built with tools like Claude, ChatGPT, Gemini and Cursor.
          There {total === 1 ? 'is 1 game' : `are ${compact(total)} games`} to play right now. Nothing to download, no account needed, and it works on phones, tablets and computers.
        </p>
      </section>
    </Page>,
  )
})

const pageNumber = (c: Ctx) => Math.min(200, Math.max(1, Math.floor(Number(c.req.query('page')) || 1)))

const Pager = ({ page, more, base }: { page: number; more: boolean; base: string }) =>
  page === 1 && !more ? null : (
    <nav class="pager" aria-label="Pages">
      {page > 1 && <a class="btn" href={page === 2 ? base : `${base}?page=${page - 1}`}>Previous</a>}
      <span>Page {page}</span>
      {more && <a class="btn" href={`${base}?page=${page + 1}`}>Next</a>}
    </nav>
  )

async function listing(c: Ctx, o: { title: string; blurb: string; base: string; sort: Sort; category?: string; tag?: string }) {
  const page = pageNumber(c)
  const games = await listGames(c.var.p.db, { sort: o.sort, category: o.category, tag: o.tag, limit: PAGE_SIZE + 1, offset: (page - 1) * PAGE_SIZE })
  return c.html(
    <Page c={c} title={o.title} description={`${o.blurb} Play free in your browser, no download.`} commercial hidden={games.length === 0}>
      <div class="head"><h1>{o.title}</h1><p>{o.blurb}</p></div>
      {games.length ? (
        <div class="grid">{games.slice(0, PAGE_SIZE).map((g, i) => <Tile game={g} eager={i < 6} />)}</div>
      ) : (
        <Empty title="Nothing here yet" text="Be the first to publish one. It takes a few minutes." href="/upload" action="Upload a game" />
      )}
      <Pager page={page} more={games.length > PAGE_SIZE} base={o.base} />
      <Slot c={c} name="bottom" />
    </Page>,
  )
}

pages.get('/new', (c) => listing(c, { title: 'New games', blurb: 'The latest games, newest first.', base: '/new', sort: 'new' }))
pages.get('/trending', (c) => listing(c, { title: 'Trending games', blurb: 'What people are playing this week.', base: '/trending', sort: 'hot' }))
pages.get('/most-played', (c) => listing(c, { title: 'Most played games', blurb: 'The all-time chart.', base: '/most-played', sort: 'plays' }))
pages.get('/top-rated', (c) => listing(c, { title: 'Top rated games', blurb: 'Ranked by players’ votes.', base: '/top-rated', sort: 'rating' }))
pages.get('/c/:id', (c) => {
  const cat = categoryById(c.req.param('id'))
  return cat ? listing(c, { title: `${cat.name} games`, blurb: cat.blurb, base: `/c/${cat.id}`, sort: 'hot', category: cat.id }) : c.notFound()
})
pages.get('/tag/:tag', (c) => {
  const tag = slugify(c.req.param('tag'))
  return listing(c, { title: `${tag.replace(/-/g, ' ').replace(/^./, (l) => l.toUpperCase())} games`, blurb: `Games tagged “${tag.replace(/-/g, ' ')}”.`, base: `/tag/${tag}`, sort: 'hot', tag })
})

pages.get('/search', async (c) => {
  const q = cleanText(c.req.query('q'), 80)
  const games = q ? await searchGames(c.var.p.db, q) : []
  return c.html(
    <Page c={c} title={q ? `Search: ${q}` : 'Search'} hidden commercial>
      <div class="head"><h1>{q ? <>Results for “{q}”</> : 'Search'}</h1><p>{q ? plural(games.length, 'game') : 'Type a title, a tag or a kind of game.'}</p></div>
      {games.length > 0 && <div class="grid">{games.map((g) => <Tile game={g} />)}</div>}
      {q && games.length === 0 && (
        <>
          <Empty title="No games match that" text="Try a shorter word, or one of the games people are playing now." />
          <Row title="Trending" games={await listGames(c.var.p.db, { sort: 'hot', limit: 12 })} />
        </>
      )}
    </Page>,
  )
})

pages.get('/random', async (c) => {
  const row = await c.var.p.db.prepare(`SELECT slug FROM games WHERE status = 'published' ORDER BY hot DESC LIMIT 1
    OFFSET ABS(RANDOM()) % MAX(1, (SELECT COUNT(*) FROM (SELECT 1 FROM games WHERE status = 'published' LIMIT 500)))`).first<{ slug: string }>()
  return c.redirect(row ? `/game/${row.slug}` : '/')
})

pages.get('/favorites', async (c) => {
  const user = c.var.user
  const games = user
    ? (
        await c.var.p.db
          .prepare(
            `SELECT ${CARD}
             FROM favorites f JOIN games g ON g.id = f.game_id WHERE f.user_id = ? AND g.status = 'published' ORDER BY f.created_at DESC LIMIT 200`,
          )
          .bind(user.id)
          .all<GameCard>()
      ).results
    : []
  return c.html(
    <Page c={c} title="Favorites" hidden>
      <div class="head"><h1>Favorites</h1><p>Games you saved for later.</p></div>
      {!user ? (
        <Empty title="Log in to keep favorites" text="Tap the heart on any game and it will be waiting here on every device." href="/login?next=/favorites" action="Log in" />
      ) : games.length ? (
        <div class="grid">{games.map((g) => <Tile game={g} />)}</div>
      ) : (
        <Empty title="No favorites yet" text="Tap the heart under a game to save it here." href="/" action="Find a game" />
      )}
    </Page>,
  )
})

pages.get('/game/:slug', async (c) => {
  const { p, s, user, origin } = c.var
  const game = await gameBySlug(p.db, c.req.param('slug'))
  const canSee = game && (game.status === 'published' || (user && (user.id === game.owner_id || user.role === 'admin')))
  if (!game || !canSee) return c.notFound()
  const versionId = game.live_version ?? game.next_version
  if (!versionId) return c.redirect(`/dashboard/game/${game.id}`)
  const [entryRow, related, scores, mine] = await Promise.all([
    versionId.startsWith('starter-') ? { entry: 'index.html' } : p.db.prepare('SELECT entry FROM versions WHERE id = ?').bind(versionId).first<{ entry: string }>(),
    relatedGames(p.db, game, 18),
    game.score_mode ? boards(p.db, game, user?.id) : null,
    user
      ? p.db
          .prepare(`SELECT (SELECT value FROM votes WHERE game_id = ?1 AND voter = ?2) AS vote, (SELECT 1 FROM favorites WHERE game_id = ?1 AND user_id = ?3) AS fav`)
          .bind(game.id, `u:${user.id}`, user.id)
          .first<{ vote: number | null; fav: number | null }>()
      : null,
  ])
  const category = categoryById(game.category)
  const liked = likePercent(game)
  const votes = game.likes + game.dislikes
  const cover = coverOf(game)
  const promo = related[0]
  const age = ageOf(game.age)
  const contents = contentList(game.content).map((k) => CONTENT[k].label)
  const canRemove = !!user && (user.role === 'admin' || user.id === game.owner_id)
  const data = {
    id: game.id,
    slug: game.slug,
    title: game.title,
    cover,
    live: game.status === 'published',
    frame: gameFileUrl(p, game.id, versionId, entryRow?.entry ?? 'index.html'),
    warm: versionId.startsWith('starter-') ? '' : gameFileUrl(p, game.id, versionId, '~warm').replace('%7E', '~'),
    sandbox: sandboxFor(p),
    isolated: isIsolated(p),
    allow: FRAME_ALLOW,
    orientation: game.orientation,
    pad: game.pad,
    vote: mine?.vote ?? null,
    loggedIn: !!user,
    mature: game.age === 'mature',
    score: game.score_mode ? { low: game.score_mode === 'low', unit: game.score_unit, key: game.score_key, canRemove, me: { week: scores!.week.me, all: scores!.all.me } } : null,
    preroll: {
      provider: s.preroll,
      client: s.adsense_client,
      vast: s.preroll === 'vast' ? s.vast_url : '',
      seconds: s.house_seconds,
      fallback: s.house_fallback,
      test: s.preroll_test,
      sponsor: s.sponsor_image && s.sponsor_link ? { image: s.sponsor_image, link: s.sponsor_link, text: s.sponsor_text } : null,
      promo: promo ? { title: promo.title, cover: coverOf(promo), link: `/game/${promo.slug}` } : null,
    },
  }
  return c.html(
    <Page
      c={c}
      title={`${game.title}: play free online`}
      description={cleanText(game.description, 155) || `Play ${game.title} free in your browser.`}
      image={game.thumb || undefined}
      hidden={game.status !== 'published'}
      commercial
      wide
      scripts={['/js/play.js']}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'VideoGame',
        name: game.title,
        description: game.description,
        url: `${origin}/game/${game.slug}`,
        image: origin + cover,
        genre: category?.name,
        contentRating: age.label,
        gamePlatform: 'Web browser',
        applicationCategory: 'Game',
        operatingSystem: 'Any',
        author: { '@type': 'Person', name: game.owner },
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
        ...(votes >= 5 ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: liked, bestRating: 100, worstRating: 0, ratingCount: votes } } : {}),
      }}
    >
      {game.status !== 'published' && (
        <p class="notice">Only you can see this page. {game.status === 'pending' ? 'The game is waiting for review.' : `Status: ${game.status}.`}</p>
      )}
      <section class={`cabinet cabinet--${game.orientation}`} data-cabinet>
        <div class="stage" data-stage>
          <div class="cover" data-cover style={`--cover:url("${cover}")`}>
            <img src={cover} alt="" width="640" height="400" fetchpriority="high" />
            <button class="playbtn" type="button" data-play><Icon name="play" size={30} />Play</button>
            {(game.age !== 'everyone' || contents.length > 0) && <p class="cover__age"><b>{age.label}</b>{contents.length > 0 && ` ${contents.join(', ')}`}</p>}
            <p class="cover__note">{s.preroll === 'off' ? 'Free to play' : 'Free to play. A short break pays for it.'}</p>
            {!game.mobile && <p class="cover__note cover__touch">Made for computers. It may not respond to touch.</p>}
          </div>
          <noscript><p class="notice">This game needs JavaScript. Turn it on and reload the page.</p></noscript>
        </div>
        <div class="controls">
          <h1>{game.title}</h1>
          <div class="controls__buttons">
            <button type="button" class="ctl" data-vote="1" aria-pressed="false" aria-label="Like"><Icon name="up" /><span data-likes>{compact(game.likes)}</span></button>
            <button type="button" class="ctl" data-vote="-1" aria-pressed="false" aria-label="Dislike"><Icon name="down" /><span data-dislikes>{compact(game.dislikes)}</span></button>
            <button type="button" class="ctl" data-favorite aria-pressed={mine?.fav ? 'true' : 'false'} aria-label="Save to favorites"><Icon name="heart" /></button>
            <button type="button" class="ctl" data-share aria-label="Share"><Icon name="share" /></button>
            <button type="button" class="ctl" data-restart aria-label="Restart game" disabled><Icon name="restart" /></button>
            <button type="button" class="ctl ctl--wide" data-fullscreen disabled><Icon name="expand" />Full screen</button>
          </div>
        </div>
      </section>
      <div class="detail">
        <article class="detail__main">
          <p class="crumbs"><a href="/">Home</a> / <a href={`/c/${game.category}`}>{category?.name}</a> / {game.title}</p>
          {scores && <Board boards={scores} slug={game.slug} unit={game.score_unit} low={game.score_mode === 'low'} loggedIn={!!user} canRemove={canRemove} />}
          {game.description && <div class="prose"><h2>About this game</h2>{game.description.split('\n\n').map((t) => <p>{t}</p>)}</div>}
          {game.controls && <div class="prose"><h2>How to play</h2><p class="pre">{game.controls}</p></div>}
          <dl class="facts">
            <div><dt>Made by</dt><dd><a href={`/by/${game.owner}`}>{game.owner}</a></dd></div>
            {game.tool && <div><dt>Built with</dt><dd>{game.tool}</dd></div>}
            {game.plays > 0 && <div><dt>Played</dt><dd>{plural(game.plays, 'time')}</dd></div>}
            <div><dt>Age rating</dt><dd>{age.label}</dd></div>
            {contents.length > 0 && <div><dt>Contains</dt><dd>{contents.join(', ')}</dd></div>}
            {liked !== null && <div><dt>Votes</dt><dd>{liked}% liked it ({plural(votes, 'vote')})</dd></div>}
            {game.published_at && <div><dt>Added</dt><dd>{new Date(game.published_at * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</dd></div>}
            <div><dt>Plays on</dt><dd>{game.mobile ? 'Computer, tablet, phone' : 'Computer'}</dd></div>
          </dl>
          {game.tags && <p class="tags">{game.tags.split(',').map((t) => <a href={`/tag/${t}`}>{t.replace(/-/g, ' ')}</a>)}</p>}
          {game.prompt && (
            <details class="promptbox">
              <summary>See the prompt that made it</summary>
              <pre>{game.prompt}</pre>
              <button type="button" class="btn" data-copy-prompt><Icon name="copy" />Copy prompt</button>
            </details>
          )}
          <button type="button" class="linklike" data-report-open><Icon name="flag" size={16} />Report a problem with this game</button>
        </article>
        <div class="detail__side"><Slot c={c} name="side" /></div>
      </div>
      <Row title="Play next" games={related} />
      <Slot c={c} name="bottom" />
      <dialog class="dialog" data-report>
        <form method="dialog">
          <h2>What is wrong with {game.title}?</h2>
          {Object.entries(REPORT_REASONS).map(([value, label]) => (
            <label class="choice"><input type="radio" name="reason" value={value} required />{label}</label>
          ))}
          <label class="field"><span>Anything else we should know?</span><textarea name="detail" rows={3} maxlength={1000}></textarea></label>
          <p class="note">For an intimate image of you or your child, use the <a href={`/takedown?kind=intimate&game=${game.slug}`}>removal form</a>. It has a 48-hour deadline.</p>
          <p class="dialog__msg" role="status"></p>
          <div class="dialog__buttons">
            <button class="btn" value="cancel" formnovalidate>Cancel</button>
            <button class="btn btn--ticket" type="submit" value="send">Send report</button>
          </div>
        </form>
      </dialog>
      <script type="application/json" id="game-data" dangerouslySetInnerHTML={{ __html: jsonForScript(data) }}></script>
    </Page>,
  )
})

pages.get('/by/:name', async (c) => {
  const { db } = c.var.p
  const who = await db
    .prepare('SELECT id, username, bio, link, role, created_at FROM users WHERE username = ? AND banned = 0')
    .bind(c.req.param('name'))
    .first<{ id: string; username: string; bio: string; link: string; role: string; created_at: number }>()
  if (!who) return c.notFound()
  const [games, scores] = await Promise.all([listGames(db, { sort: 'hot', owner: who.id, limit: 100 }), scoresOf(db, who.id, 24)])
  const plays = games.reduce((n, g) => n + g.plays, 0)
  return c.html(
    <Page c={c} title={games.length ? `Games by ${who.username}` : who.username} description={who.bio || (games.length ? `Play every game by ${who.username}.` : `High scores by ${who.username}.`)} hidden={games.length === 0} commercial>
      <div class="head">
        <h1>{who.username}</h1>
        <p>{plural(games.length, 'game')}{scores.length > 0 && <>, {plural(scores.length, 'high score')}</>}{plays > 0 && <>, {plural(plays, 'play')}</>}. Here since {new Date(who.created_at * 1000).getUTCFullYear()}.</p>
        {who.bio && <p class="head__bio">{who.bio}</p>}
        {who.link && <p><a href={who.link} rel="nofollow ugc noopener" target="_blank">{who.link.replace(/^https?:\/\//, '')}</a></p>}
      </div>
      {games.length > 0 && <div class="grid">{games.map((g) => <Tile game={g} />)}</div>}
      {scores.length > 0 && <section class="row"><div class="row__head"><h2>High scores</h2></div><ScoreTable scores={scores} /></section>}
      {!games.length && !scores.length && <Empty title="Nothing here yet" text="No games and no high scores so far." />}
    </Page>,
  )
})

pages.get('/cover/:file{.+\\.svg}', async (c) => {
  const id = c.req.param('file').slice(0, -4)
  const game = await gameById(c.var.p.db, id)
  return c.body(coverSvg(game && game.status !== 'removed' ? game.title : 'New game', id), 200, {
    'Content-Type': 'image/svg+xml',
    'Cache-Control': 'public, max-age=3600',
    'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'",
  })
})
