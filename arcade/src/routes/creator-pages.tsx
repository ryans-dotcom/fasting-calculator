import { Hono } from 'hono'
import type { AppEnv, Ctx } from '../context.ts'
import { CATEGORIES, TOOLS } from '../lib/categories.ts'
import { AGES, CONTENT, contentList } from '../lib/content.ts'
import { AI_PROMPT, EXAMPLE, SCORE_ASK, SCORE_LINE, SCORE_PROMPT, scoreSource } from '../lib/creator-help.ts'
import { type Game, gameById, listGames } from '../lib/games.ts'
import { scoresOf } from '../lib/scores.ts'
import { compact, jsonForScript, plural, today } from '../lib/util.ts'
import { Icon } from '../views/icons.tsx'
import { Page } from '../views/layout.tsx'
import { coverOf, Empty, Tile } from '../views/parts.tsx'
import { LIMITS } from './api-creator.ts'
import { extraHosts, FRAME_ALLOW, isIsolated, LIBRARY_HOSTS, sandboxFor } from './game-files.ts'
import { ScoreTable } from './score-pages.tsx'

export const creatorPages = new Hono<AppEnv>()

creatorPages.get('/create', async (c) => {
  const games = await listGames(c.var.p.db, { sort: 'hot', limit: 6 })
  return c.html(
    <Page
      c={c}
      title="Publish the game you made with AI"
      description="Paste the code from Claude, ChatGPT, Gemini or Cursor and get a page people can play. Free hosting, no setup, your name on it."
      commercial
      wide
    >
      <section class="pitch">
        <div class="pitch__text">
          <h1>You made a game with AI. Let people play it.</h1>
          <p>Paste the code or drop in a ZIP. In a few minutes your game has its own page, a link you can send to anyone, and a spot on the floor next to everyone else’s.</p>
          <p class="pitch__go">
            <a class="btn btn--ticket btn--lg" href="/upload">Upload a game</a>
            <a class="btn btn--lg" href="/guide">Read the upload guide</a>
          </p>
          <p class="pitch__fine">Free. You keep all rights to your game.</p>
        </div>
        <div class="pitch__paste" aria-hidden="true">
          <pre>{`<!DOCTYPE html>
<html>
<head><title>Moon Taxi</title></head>
<body>
<canvas id="game"></canvas>
<script>
  const ctx = game.getContext('2d')
  let fuel = 100, fares = 0
  …`}</pre>
          <span class="pitch__arrow">Paste, test, publish</span>
        </div>
      </section>
      <section class="steps">
        <h2>How it works</h2>
        <ol>
          <li><strong>Paste or drop.</strong> HTML, React, or a ZIP from Unity, Godot, Phaser, Three.js or Vite. Whatever your AI wrote it in.</li>
          <li><strong>See if it is ready.</strong> A private test run checks that your game starts, works on phones and sends its score. If something is off, copy the fix and give it to your AI.</li>
          <li><strong>Publish.</strong> {c.var.s.publishing === 'open' ? 'It goes live straight away.' : 'We check your first game, then it goes live.'} Update it whenever you like at the same link.</li>
        </ol>
      </section>
      <section class="steps">
        <h2>Will my game work here?</h2>
        <Needs />
        <p class="steps__more">New to this? <a href="/guide#prompt">Copy the message for your AI</a> and it does your part for you.</p>
      </section>
      <section class="steps">
        <h2>What you get</h2>
        <ul class="ticks">
          <li>Free hosting for games up to {LIMITS.gameBytes / 1e6} MB, with no bandwidth limit</li>
          <li>Full-resolution play with sound, full screen, touch and gamepads</li>
          <li>Progress saves that work without any extra code</li>
          <li>A high score leaderboard, often without changing your game</li>
          <li>Play counts and ratings for every game</li>
          <li>Room to share the prompt you used, if you want to</li>
        </ul>
      </section>
      <section class="row">
        <div class="row__head"><h2>On the floor now</h2></div>
        <div class="grid">{games.map((g) => <Tile game={g} />)}</div>
      </section>
    </Page>,
  )
})

const uploadData = (c: Ctx, game: Game | null) =>
  jsonForScript({
    game: game && { id: game.id, title: game.title, slug: game.slug, live: !!game.live_version },
    limits: LIMITS,
    libraries: [...LIBRARY_HOSTS, ...extraHosts(c.var.s)],
    scoreAsk: SCORE_ASK,
    sandbox: sandboxFor(c.var.p),
    isolated: isIsolated(c.var.p),
    allow: FRAME_ALLOW,
    review: !(c.var.s.publishing === 'open' || c.var.user?.trusted || c.var.user?.role === 'admin'),
  })

const DetailFields = ({ game }: { game: Game | null }) => (
  <>
    <label class="field"><span>Title</span><input name="title" required minlength={2} maxlength={60} value={game?.title ?? ''} /></label>
    <div class="field-row">
      <label class="field"><span>Category</span>
        <select name="category" required>
          <option value="">Choose one</option>
          {CATEGORIES.map((k) => <option value={k.id} selected={game?.category === k.id}>{k.name}</option>)}
        </select>
      </label>
      <label class="field"><span>Built with</span>
        <select name="tool"><option value="">Rather not say</option>{TOOLS.map((t) => <option selected={game?.tool === t}>{t}</option>)}</select>
      </label>
    </div>
    <label class="field"><span>About the game</span><textarea name="description" rows={4} maxlength={2000} placeholder="What do you do in it? What makes it fun?">{game?.description ?? ''}</textarea></label>
    <label class="field"><span>How to play</span><textarea name="controls" rows={3} maxlength={800} placeholder="Arrow keys to move, space to jump">{game?.controls ?? ''}</textarea></label>
    <label class="field"><span>Tags</span><input name="tags" maxlength={200} value={(game?.tags ?? '').replace(/,/g, ', ')} placeholder="space, one button, relaxing" /><small>Up to 8, separated by commas.</small></label>
    <label class="field"><span>The prompt you used <i>(optional)</i></span><textarea name="prompt" rows={3} maxlength={6000}>{game?.prompt ?? ''}</textarea><small>Shown on the game’s page so others can learn from it.</small></label>
    <div class="field-row">
      <label class="field"><span>Screen shape</span>
        <select name="orientation">
          {[['any', 'Fits any shape'], ['landscape', 'Wide (landscape)'], ['portrait', 'Tall (portrait)']].map(([v, l]) => <option value={v} selected={game?.orientation === v}>{l}</option>)}
        </select>
      </label>
      <label class="field"><span>On phones and tablets</span>
        <select name="mobile" data-mobile>
          <option value="yes" selected={game?.mobile !== 0 && !game?.pad}>It works with touch</option>
          <option value="pad" selected={!!game?.pad}>Add on-screen buttons for the keys</option>
          <option value="no" selected={game?.mobile === 0}>Computers only</option>
        </select>
      </label>
    </div>
    <div class="field-row" data-pad-fields hidden={!game?.pad}>
      <label class="field"><span>Moving uses</span>
        <select name="pad_move">
          {[['arrows', 'Arrow keys, all directions'], ['sides', 'Left and right arrows'], ['wasd', 'W, A, S, D'], ['none', 'No movement keys']].map(([v, l]) => <option value={v} selected={game?.pad.split(':')[0] === v}>{l}</option>)}
        </select>
      </label>
      <label class="field"><span>Action keys</span><input name="pad_keys" maxlength={40} placeholder="Space, X" value={(game?.pad.split(':')[1] ?? '').split(',').map((k) => k.replace(/^(Key|Digit)/, '').replace('Left', '')).join(', ')} /><small>Up to 4, separated by commas. Players on phones see these as buttons.</small></label>
    </div>
    <fieldset class="fieldset">
      <legend>Leaderboard</legend>
      <div class="field-row">
        <label class="field"><span>High scores</span>
          <select name="score_mode" data-score-mode>
            {[['', 'No leaderboard'], ['high', 'Highest score wins'], ['low', 'Lowest score or time wins']].map(([v, l]) => <option value={v} selected={(game?.score_mode ?? '') === v}>{l}</option>)}
          </select>
        </label>
        <label class="field" data-score-fields hidden={!game?.score_mode}><span>Counted in</span><input name="score_unit" maxlength={14} list="units" placeholder="points" value={game?.score_unit ?? ''} />
          <datalist id="units">{['points', 'seconds', 'm', 'coins', 'waves', 'levels', 'moves', 'strokes'].map((u) => <option value={u}></option>)}</datalist>
          <small>Write “seconds” and times show as 1:23.</small></label>
      </div>
      <label class="field" data-score-fields hidden={!game?.score_mode}><span>Where the score comes from</span>
        <select name="score_key">
          {game?.score_key && <option value={game.score_key} selected>{scoreSource(game.score_key)}</option>}
          <option value="">{scoreSource('')}</option>
        </select>
      </label>
      <p class="note" data-score-note>{game?.live_version ? 'To change where the score comes from, upload your game again: the test run lists everything it finds.' : 'Finish one round in the test window and we find your score by ourselves.'} <a href="/guide#leaderboards" target="_blank">How leaderboards work</a></p>
    </fieldset>
    <fieldset class="fieldset">
      <legend>Age rating</legend>
      <label class="field"><span>Who is it for?</span>
        <select name="age">{Object.entries(AGES).map(([v, a]) => <option value={v} selected={(game?.age ?? 'everyone') === v}>{a.label}</option>)}</select>
      </label>
      <p class="note">Tick everything players will see. Violence and drug themes are fine here. Nudity and sexual content are not, at any age.</p>
      <div class="ticks-grid">
        {Object.entries(CONTENT).map(([k, d]) => <label class="choice"><input type="checkbox" name={`has_${k}`} value="1" checked={!!game && (contentList(game.content) as string[]).includes(k)} />{d.label}</label>)}
      </div>
    </fieldset>
  </>
)

creatorPages.get('/upload', async (c) => {
  if (!c.var.user) {
    return c.html(
      <Page c={c} title="Upload a game" hidden>
        <div class="slip">
          <h1>Upload a game</h1>
          <p>You need a free account so your games stay yours and you can update them later.</p>
          <a class="btn btn--ticket btn--lg" href={`/signup?next=/upload`}>Create an account</a>
          <p>Already have one? <a href="/login?next=/upload">Log in</a></p>
        </div>
      </Page>,
    )
  }
  const id = c.req.query('game')
  const game = id ? await gameById(c.var.p.db, id) : null
  if (id && (!game || (game.owner_id !== c.var.user.id && c.var.user.role !== 'admin'))) return c.notFound()
  return c.html(
    <Page c={c} title={game ? `Update ${game.title}` : 'Upload a game'} hidden wide scripts={['/js/upload.js']}>
      <div class="head"><h1>{game ? `Update ${game.title}` : 'Upload a game'}</h1>{game && <p>The current version stays online until you publish the new one.</p>}</div>
      <div class="uploader" data-uploader>
        <section class="panel" data-step="files">
          <h2>1. Add your game</h2>
          <div class="addgame"><div>
          <div class="tabs" role="tablist">
            <button type="button" role="tab" aria-selected="true" data-tab="paste">Paste code</button>
            <button type="button" role="tab" aria-selected="false" data-tab="drop">Upload files</button>
          </div>
          <div data-panel="paste">
            <label class="field"><span class="sr">Game code</span><textarea class="code" data-code rows={12} spellcheck={false} placeholder="Paste the code your AI gave you, or its whole reply. HTML, React and p5.js all work."></textarea></label>
            <button type="button" class="btn btn--ticket" data-use-code>Test this code</button>
          </div>
          <div data-panel="drop" hidden>
            <label class="drop" data-drop>
              <input type="file" multiple data-files class="sr" />
              <Icon name="upload" size={34} />
              <strong>Drop a ZIP, an HTML file or a folder here</strong>
              <span>or press to choose. Up to {LIMITS.gameBytes / 1e6} MB, {LIMITS.fileBytes / 1e6} MB per file.</span>
            </label>
          </div>
          </div>
          <aside class="ready">
            <h3>Will my game work here?</h3>
            <Needs />
            <div hidden><pre>{AI_PROMPT}</pre></div>
            <button type="button" class="btn" data-copy-prompt><Icon name="copy" />Copy message for your AI</button>
            <p class="note">It asks your AI to do your part. Already finished your game? Just add it, and we check it for you. <a href="/guide" target="_blank">Read the guide</a></p>
          </aside></div>
        </section>
        <section class="panel" data-step="test" hidden>
          <h2>2. Test it</h2>
          <div class="progress" data-progress hidden><i></i><span></span></div>
          <div class="tabs" role="group" aria-label="Preview size" data-sizes hidden>
            <button type="button" aria-pressed="true" data-size="computer">Computer</button>
            <button type="button" aria-pressed="false" data-size="phone">Phone, upright</button>
            <button type="button" aria-pressed="false" data-size="phone-wide">Phone, sideways</button>
          </div>
          <div class="testbed" data-testbed data-size="computer"></div>
          <div class="report" data-report hidden>
            <h3 data-verdict role="status"></h3>
            <ul class="checks" data-rows></ul>
            <div class="report__fix" data-fix hidden><button type="button" class="btn btn--ticket" data-fix-copy>Copy the fix for your AI</button><p class="note" data-fix-text></p></div>
          </div>
          <ul class="checks" data-notes></ul>
          <div class="coverpick" data-coverpick hidden>
            <img alt="Cover preview" data-cover-img width="320" height="200" src={game ? coverOf(game) : '/cover/new.svg'} />
            <div>
              <strong>Cover picture</strong>
              <p>Play to a good-looking moment, then take a snapshot. A picture of the action gets more clicks than a title screen.</p>
              <button type="button" class="btn" data-snap>Take a snapshot</button>
              <label class="btn">Choose an image<input type="file" accept="image/png,image/jpeg,image/webp" class="sr" data-cover-file /></label>
              <p class="note" data-cover-msg role="status"></p>
            </div>
          </div>
        </section>
        <section class="panel" data-step="details" hidden>
          <h2>3. Describe and publish</h2>
          <form data-details>
            <DetailFields game={game} />
            <label class="choice"><input type="checkbox" name="agree" required />I made this or have the right to publish it. It has no nudity, no sexual content and nothing illegal, and it follows the <a href="/guidelines" target="_blank">content rules</a>.</label>
            <button class="btn btn--ticket btn--lg" data-publish>Publish</button>
            <p class="note" role="status" data-publish-msg></p>
          </form>
        </section>
      </div>
      <script type="application/json" id="upload-data" dangerouslySetInnerHTML={{ __html: uploadData(c, game) }}></script>
    </Page>,
  )
})

const STATUS: Record<string, string> = { draft: 'Draft', pending: 'Waiting for review', published: 'Live', rejected: 'Needs changes', removed: 'Removed' }

creatorPages.get('/dashboard', async (c) => {
  const user = c.var.user
  if (!user) return c.redirect('/login?next=/dashboard')
  const { db } = c.var.p
  const games = (
    await db
      .prepare(
        `SELECT g.*, (SELECT COALESCE(SUM(plays), 0) FROM plays_daily d WHERE d.game_id = g.id AND d.day >= ?) AS recent,
           (SELECT status FROM versions v WHERE v.id = g.next_version) AS next_status,
           EXISTS (SELECT 1 FROM scores s WHERE s.game_id = g.id AND s.week = 0) AS scored
         FROM games g WHERE owner_id = ? ORDER BY created_at DESC LIMIT 200`,
      )
      .bind(today(-6), user.id)
      .all<Game & { recent: number; next_status: string | null; scored: number }>()
  ).results
  const scores = await scoresOf(db, user.id, 6)
  const problem = { current: 'That current password is not right.', weak: 'Pick a longer new password: at least 10 characters.', slow: 'Too many tries. Wait an hour.' }[c.req.query('problem') ?? '']
  return c.html(
    <Page c={c} title="Your account" hidden scripts={['/js/dashboard.js']}>
      <div class="head head--split">
        <div><h1>{games.length ? 'Your games' : 'Your account'}</h1><p>{games.length ? `${plural(games.reduce((n, g) => n + g.plays, 0), 'play')} in total, ${compact(games.reduce((n, g) => n + g.recent, 0))} in the last 7 days.` : `Welcome, ${user.username}.`}</p></div>
        <div class="head__actions">
          {user.role === 'admin' && <a class="btn" href="/admin">Admin panel</a>}
          <a class="btn btn--ticket" href="/upload">Upload a game</a>
        </div>
      </div>
      {scores.length > 0 && (
        <section class="row"><div class="row__head"><h2>Your high scores</h2><a href="/leaderboards">See all</a></div><ScoreTable scores={scores} /></section>
      )}
      {games.length === 0 ? (
        <Empty title="Made a game with AI?" text="Paste the code your AI wrote and see it running in under a minute." href="/upload" action="Upload your first game" />
      ) : (
        <ul class="mine">
          {games.map((g) => (
            <li>
              <img src={coverOf(g)} alt="" width="160" height="100" loading="lazy" />
              <div class="mine__info">
                <h2>{g.status === 'published' ? <a href={`/game/${g.slug}`}>{g.title}</a> : g.title}</h2>
                <p><span class={`status status--${g.status}`}>{STATUS[g.status]}</span>{g.status === 'published' && <> {plural(g.plays, 'play')}, {compact(g.recent)} this week. {g.likes} liked, {g.dislikes} did not.</>}</p>
                {g.next_status === 'submitted' && g.status === 'published' && <p class="note">Your update is waiting for review. The current version is still live.</p>}
                {g.next_thumb && g.status === 'published' && <p class="note">Your new cover picture is waiting for review. The old one still shows.</p>}
                {g.status === 'published' && !!g.score_mode && !g.scored && g.plays >= 20 && <p class="note">{plural(g.plays, 'play')}, but no score has reached the leaderboard yet. <a href="/guide#leaderboards">See how to fix it</a></p>}
                {g.status === 'published' && !g.score_mode && <p class="note"><a href="/guide#leaderboards">Add a leaderboard</a> to give players a reason to come back.</p>}
                {g.note && <p class="note">{g.status === 'removed' ? 'Why it was removed: ' : 'From the reviewer: '}{g.note}</p>}
              </div>
              {g.status !== 'removed' && (
                <div class="mine__actions">
                  <a class="btn" href={`/dashboard/game/${g.id}`}>Edit details</a>
                  <a class="btn" href={`/upload?game=${g.id}`}>{g.live_version ? 'Upload new version' : 'Add game files'}</a>
                  <button class="btn btn--quiet" type="button" data-delete={g.id} data-title={g.title}>Delete</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      <section class="panel" id="profile">
        <h2>Profile</h2>
        {c.req.query('saved') && <p class="notice" role="status">Saved.</p>}
        {problem && <p class="notice notice--bad" role="alert">{problem}</p>}
        <form method="post" action="/account">
          <label class="field"><span>About you</span><textarea name="bio" rows={2} maxlength={300}>{user.bio}</textarea></label>
          <label class="field"><span>Your website or social link</span><input name="link" type="url" maxlength={200} value={user.link} placeholder="https://" /></label>
          <button class="btn">Save profile</button> <a href={`/by/${user.username}`}>See your public page</a>
        </form>
        <details>
          <summary>Change password</summary>
          <form method="post" action="/account/password">
            <label class="field"><span>Current password</span><input name="current" type="password" autocomplete="current-password" required /></label>
            <label class="field"><span>New password</span><input name="password" type="password" autocomplete="new-password" minlength={10} required /></label>
            <button class="btn">Change password</button>
          </form>
        </details>
        {user.role !== 'admin' && (
          <details>
            <summary>Delete account</summary>
            <form method="post" action="/account/delete">
              <p>This deletes your account, your scores and every game you have published. It cannot be undone.</p>
              <label class="field"><span>Your password</span><input name="current" type="password" autocomplete="current-password" required /></label>
              <button class="btn btn--danger">Delete my account and games</button>
            </form>
          </details>
        )}
        <form method="post" action="/logout"><button class="btn btn--quiet">Log out</button></form>
      </section>
    </Page>,
  )
})

creatorPages.get('/dashboard/game/:id', async (c) => {
  const user = c.var.user
  if (!user) return c.redirect('/login')
  const game = await gameById(c.var.p.db, c.req.param('id'))
  if (!game || (game.owner_id !== user.id && user.role !== 'admin')) return c.notFound()
  return c.html(
    <Page c={c} title={`Edit ${game.title}`} hidden scripts={['/js/dashboard.js']}>
      <div class="head"><h1>Edit {game.title}</h1></div>
      <section class="panel">
        <div class="coverpick">
          <img alt="Cover" src={coverOf(game)} width="320" height="200" data-cover-img />
          <div>
            <strong>Cover picture</strong>
            <p>PNG, JPG or WebP. Wide pictures work best.</p>
            <label class="btn">Choose an image<input type="file" accept="image/png,image/jpeg,image/webp" class="sr" data-edit-cover={game.id} /></label>
            <p class="note" role="status" data-cover-msg></p>
          </div>
        </div>
        <form data-edit={game.id}>
          <DetailFields game={game} />
          <button class="btn btn--ticket">Save changes</button> <a href="/dashboard">Back to your games</a>
          <p class="note" role="status" data-edit-msg></p>
        </form>
      </section>
    </Page>,
  )
})

/** What a game needs, and who takes care of it. Shown on the upload page and at the top of the guide. */
const NEEDS: [string, string, 'us' | 'you'][] = [
  ['It runs in a web browser', 'HTML and JavaScript, React, or a web export from Unity or Godot. Python games and .exe files need converting first, and your AI can do that.', 'you'],
  ['It brings everything with it', 'Pictures, sounds and code come in one HTML file or one ZIP. It cannot use a server, a login or an AI service while people play.', 'you'],
  ['It fits every screen', 'We scale it to phones, tablets and big monitors.', 'us'],
  ['It works on phones', 'Keyboard games get on-screen buttons, and taps work as mouse clicks.', 'us'],
  ['Scores reach the leaderboard', 'We pick up “Score: 120” from the screen, or the high score your game saves. Only Unity and Godot games need one extra line.', 'us'],
]
const Needs = () => (
  <ul class="needs">
    {NEEDS.map(([what, how, who]) => <li class={`needs--${who}`}><strong>{what}</strong> {how} <em>{who === 'us' ? 'We do this' : 'Your part'}</em></li>)}
  </ul>
)
const CopyBox = ({ text, label, open }: { text: string; label: string; open?: boolean }) => (
  <div class={`promptbox${open ? ' promptbox--open' : ''}`}><pre>{text}</pre><button type="button" class="btn btn--ticket" data-copy-prompt><Icon name="copy" />{label}</button></div>
)

creatorPages.get('/guide', (c) =>
  c.html(
    <Page c={c} title="Upload guide" description="What a game needs to run here and reach the leaderboard, and the message that gets your AI to do it.">
      <article class="doc">
        <h1>Will my game work here?</h1>
        <p>Most games made with AI work without changes. Upload yours and it is tested on the spot: you see what works, what does not, and what to tell your AI.</p>
        <Needs />

        <h2 id="prompt">Let your AI do it</h2>
        <p>Paste this into the chat that made your game. It covers everything on this page.</p>
        <CopyBox text={AI_PROMPT} label="Copy message" open />
        <p>If your AI can open web pages, one sentence is enough: “Make my game follow <code>{c.var.origin}/guide.txt</code>”.</p>

        <h2 id="leaderboards">Get scores on the leaderboard</h2>
        <p>Every game here can have a leaderboard, for this week and for all time. There are three ways in. The uploader tries all of them and shows you the score it received.</p>
        <ol class="ways">
          <li><strong>Show the score on the screen.</strong> If players see something like <code>Score: 120</code>, we read it and save it when the round ends. Coins, distance, waves and other counters work too. Nothing to change.</li>
          <li><strong>Save a high score.</strong> If your game keeps its best score in the browser under a name like <code>highScore</code> or <code>best</code>, we find it. Nothing to change.</li>
          <li><strong>Report it yourself, the most reliable way.</strong> Add this one line where a round ends:
            <pre class="line">{SCORE_LINE}</pre>
            Replace <code>score</code> with the name your game uses. It must be a plain number.</li>
        </ol>
        <p>Not sure where that line goes? Your AI knows.</p>
        <CopyBox text={SCORE_PROMPT} label="Copy leaderboard message" open />
        <h3>Good to know</h3>
        <ul>
          <li><strong>Lowest wins,</strong> as in golf or a race against the clock? Use the third way, and choose “Lowest score or time wins”.</li>
          <li><strong>Unity and Godot</strong> draw their own text, so we cannot read it. Use the third way there too. In Godot, call <code>{'JavaScriptBridge.eval("window.postHighScore(%d)" % score, true)'}</code>. In Unity, ask your AI for “a .jslib plug-in that calls window.postHighScore with the score, and the C# to use it”.</li>
          <li><strong>Times</strong> are reported in seconds. Set “Counted in” to <code>seconds</code> and 83 shows as 1:23.</li>
          <li><strong>Players without an account</strong> can play too. Their best score waits in their browser and goes on the board when they sign up.</li>
          <li><strong>A score looks fake?</strong> You can remove it on your game’s page.</li>
        </ul>

        <h2>What to upload</h2>
        <dl class="defs">
          <dt>Claude, ChatGPT, Gemini, Grok</dt><dd>Copy the code, or the whole reply, and use <b>Paste code</b>. HTML, React and p5.js all work.</dd>
          <dt>Cursor, Copilot, Vite, Next.js</dt><dd>Ask for “the production build with relative paths”, then ZIP the finished <code>dist</code> or <code>out</code> folder. The project folder itself will not run.</dd>
          <dt>Lovable, Bolt, v0, Replit</dt><dd>If the game is one React file, paste it. Otherwise download the project, build it, and ZIP the <code>dist</code> folder.</dd>
          <dt>Unity</dt><dd>Build for Web and ZIP the output folder. Gzip and Brotli builds both work. Leave multithreading off.</dd>
          <dt>Godot</dt><dd>Export for Web, name the file <code>index.html</code>, leave <b>Thread Support</b> off, and ZIP the folder.</dd>
          <dt>Phaser, Three.js, PixiJS, Babylon.js</dt><dd>One HTML file that loads the library from a public library host, or a ZIP with everything inside.</dd>
          <dt>Python and Pygame</dt><dd>Browsers cannot run these. Ask your AI to “rewrite this game as one complete HTML file”.</dd>
        </dl>
        <p>A game can be up to {LIMITS.gameBytes / 1e6} MB, with {LIMITS.fileBytes / 1e6} MB per file and {LIMITS.files} files. Smaller is better: more people get past the loading screen.</p>

        <h2 id="example">A small game that does everything right</h2>
        <p>Paste it on the <a href="/upload">upload page</a> to see how a good result looks, or give it to your AI as an example.</p>
        <details class="promptbox"><summary>Show the code</summary><pre>{EXAMPLE}</pre><button type="button" class="btn" data-copy-prompt><Icon name="copy" />Copy example</button></details>

        <h2>If something goes wrong</h2>
        <dl class="defs">
          <dt>Blank screen</dt><dd>Usually a file path. Paths must be relative: <code>art/hero.png</code>, not <code>/art/hero.png</code> or <code>C:\art\hero.png</code>. Capital letters matter.</dd>
          <dt>The score does not arrive</dt><dd>Play until the round is really over, then wait a few seconds. Still nothing? Send your AI the leaderboard message above.</dd>
          <dt>No sound</dt><dd>Browsers only allow sound after a click or key press. Ask your AI to “start audio on the first input”.</dd>
          <dt>Blurry picture</dt><dd>Ask your AI to “scale the canvas by devicePixelRatio”.</dd>
          <dt>Too fast or too slow for some players</dt><dd>Ask your AI to “use delta time so speed does not depend on frame rate”.</dd>
        </dl>

        <h2>What is blocked, and why</h2>
        <p>Games run in a sealed frame so players are safe. A game here cannot open pop-ups, send people to other sites, or contact outside servers. Online multiplayer and games that ask an AI service while you play will not work for that reason. If yours deserves an exception, <a href="/contact">tell us about it</a>.</p>
        <p>Code and fonts can be loaded from these public libraries:</p>
        <p class="hosts">{LIBRARY_HOSTS.map((h) => <code>{h}</code>)}</p>
        <p><a class="btn btn--ticket btn--lg" href="/upload">Upload a game</a></p>
      </article>
    </Page>,
  ),
)

/** The same rules as plain text, for AI tools that can open a web address. */
creatorPages.get('/guide.txt', (c) =>
  c.text(`How to make a browser game work on ${c.var.s.site_name} (${c.var.origin})

${AI_PROMPT}

Leaderboard in detail
- ${SCORE_LINE} is provided by the website. The "?." keeps the game working everywhere else.
- Call it once per finished round, not on every point. Report times in seconds.
- Without that line, the website tries to read "Score: 123" from the screen, or a saved value named like highScore or best.

Limits: ${LIMITS.gameBytes / 1e6} MB per game, ${LIMITS.fileBytes / 1e6} MB per file, ${LIMITS.files} files.
Libraries may be loaded from: ${LIBRARY_HOSTS.join(', ')}
Everything else on the internet is blocked while the game runs. Pop-ups and links out do nothing.
Content: no nudity or sexual content, nothing illegal, no hate. Violence and drug themes are allowed with an honest age rating. Full rules: ${c.var.origin}/guidelines

A complete example that follows every rule:

${EXAMPLE}
`),
)
