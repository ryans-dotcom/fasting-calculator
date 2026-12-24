import { Hono } from 'hono'
import type { AppEnv } from '../context.ts'
import { type Boards, leaders, type Line, type MyScore, scoresOf, showScore, thisWeek } from '../lib/scores.ts'
import { Page } from '../views/layout.tsx'
import { coverOf, Slot } from '../views/parts.tsx'

export const scorePages = new Hono<AppEnv>()

const Lines = ({ lines, empty, canRemove }: { lines: Line[]; empty: string; canRemove: boolean }) =>
  lines.length === 0 ? (
    <p class="board__empty">{empty}</p>
  ) : (
    <ol class="board__list">
      {lines.map((l, i) => (
        <li class={l.mine ? 'is-me' : undefined}>
          <b>{i + 1}</b><a href={`/by/${l.name}`}>{l.name}</a><strong>{l.score}</strong>
          {canRemove && <button type="button" class="linklike" data-remove-score={l.name}>Remove</button>}
        </li>
      ))}
    </ol>
  )

/** The leaderboard on a game's page. play.js redraws it when the visitor sets a new score. */
export const Board = ({ boards, slug, unit, low, loggedIn, canRemove }: { boards: Boards; slug: string; unit: string; low: boolean; loggedIn: boolean; canRemove: boolean }) => {
  const start = boards.week.top.length || !boards.all.top.length ? 'week' : 'all'
  return (
    <section class="board" data-board>
      <div class="board__head">
        <h2>High scores</h2>
        <div class="tabs" role="group" aria-label="Which scores">
          <button type="button" data-board-tab="week" aria-pressed={start === 'week' ? 'true' : 'false'}>This week</button>
          <button type="button" data-board-tab="all" aria-pressed={start === 'all' ? 'true' : 'false'}>All time</button>
        </div>
      </div>
      {(['week', 'all'] as const).map((k) => (
        <div data-board-panel={k} hidden={k !== start}>
          <Lines lines={boards[k].top} canRemove={canRemove} empty={k === 'week' ? 'No scores yet this week. The top spot is yours to take.' : 'No scores yet. Be the first.'} />
          {boards[k].me && !boards[k].top.some((l) => l.mine) && <p class="board__me">You are number {boards[k].me!.rank} with {boards[k].me!.score}.</p>}
        </div>
      ))}
      <p class="board__note" data-board-note>
        {loggedIn ? 'Your best score saves by itself when a round ends.' : <><a href={`/signup?next=/game/${slug}`}>Create a free account</a> or <a href={`/login?next=/game/${slug}`}>log in</a> to put your scores here.</>}
        {low && /stroke|move|second|time/i.test(unit) ? ' The lowest number wins.' : low ? ' The lowest score wins.' : ''}
      </p>
    </section>
  )
}

export const ScoreTable = ({ scores, removable }: { scores: MyScore[]; removable?: boolean }) => (
  <ul class="myscores">
    {scores.map((s) => (
      <li>
        <a href={`/game/${s.slug}`}><img src={coverOf(s)} alt="" width="112" height="70" loading="lazy" /><span>{s.title}</span></a>
        <strong>{showScore(s.score, s.score_unit)}</strong>
        {removable && <form method="post" action="/leaderboards/remove"><button class="btn btn--quiet" name="game" value={s.id} aria-label={`Remove my score in ${s.title}`}>Remove</button></form>}
      </li>
    ))}
  </ul>
)

scorePages.get('/leaderboards', async (c) => {
  const { user, p } = c.var
  const [games, mine] = await Promise.all([leaders(p.db, thisWeek()), user ? scoresOf(p.db, user.id) : []])
  return c.html(
    <Page c={c} title="Leaderboards" description="The best players this week, game by game. Free to join." commercial scripts={['/js/scores.js']}>
      <div class="head">
        <h1>Leaderboards</h1>
        <p>This week’s best player in each game. The weekly boards start fresh every Monday.</p>
      </div>
      {!user && (
        <section class="slotcta slotcta--first">
          <div><h2>Put your name up here</h2><p>Make a free account and your best scores save by themselves as you play.</p></div>
          <a class="btn btn--ticket btn--lg" href="/signup?next=/leaderboards">Create an account</a>
        </section>
      )}
      <p class="notice" data-kept hidden></p>
      {user && (
        <section class="row">
          <div class="row__head"><h2>Your high scores</h2></div>
          {mine.length ? <ScoreTable scores={mine} removable /> : <p>Nothing yet. Pick a game below and finish a round. Your score saves by itself.</p>}
        </section>
      )}
      <section class="row">
        <div class="row__head"><h2>{user ? 'This week’s leaders' : 'Pick a game to win'}</h2></div>
        <ul class="champs">
          {games.map((g) => (
            <li>
              <a href={`/game/${g.slug}`}>
                <img src={coverOf(g)} alt="" width="160" height="100" loading="lazy" />
                <span class="champs__game">{g.title}</span>
                {g.leader ? <><b>{g.leader.name}</b><strong>{g.leader.score}</strong></> : <i>No score yet this week</i>}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <p class="note">Scores come from players’ own devices, so an odd one can slip through. Tell us with the report link under the game. See the <a href="/play-safe#leaderboards">fair play rules</a>.</p>
      <Slot c={c} name="bottom" />
    </Page>,
  )
})

scorePages.post('/leaderboards/remove', async (c) => {
  if (!c.var.user) return c.redirect('/login?next=/leaderboards')
  const { game } = await c.req.parseBody()
  await c.var.p.db.prepare('DELETE FROM scores WHERE game_id = ? AND user_id = ?').bind(String(game ?? ''), c.var.user.id).run()
  return c.redirect('/leaderboards')
})
