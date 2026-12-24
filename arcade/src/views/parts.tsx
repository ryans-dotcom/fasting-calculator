import { raw } from 'hono/html'
import type { Ctx } from '../context.ts'
import { categoryById } from '../lib/categories.ts'
import { type GameCard, likePercent } from '../lib/games.ts'
import { plural } from '../lib/util.ts'
import { Icon } from './icons.tsx'

export const coverOf = (g: { thumb: string; id: string }) => g.thumb || `/cover/${g.id}.svg`

export const Tile = ({ game, size = 'std', eager = false }: { game: GameCard; size?: 'std' | 'big'; eager?: boolean }) => {
  const liked = likePercent(game)
  return (
    <a class={`tile tile--${size}`} href={`/game/${game.slug}`}>
      <span class="tile__pic">
        <img src={coverOf(game)} alt="" width="640" height="400" loading={eager ? 'eager' : 'lazy'} decoding="async" fetchpriority={eager && size === 'big' ? 'high' : undefined} />
      </span>
      <span class="tile__title">{game.title}</span>
      <span class="tile__meta">
        {game.age === 'mature' && <b class="tile__age">17+</b>}{categoryById(game.category)?.name ?? 'Game'}
        {game.plays > 0 && <> · {plural(game.plays, 'play')}</>}
        {liked !== null && game.likes + game.dislikes >= 5 && <> · {liked}% liked</>}
      </span>
    </a>
  )
}

export const Row = ({ title, href, games, note }: { title: string; href?: string; games: GameCard[]; note?: string }) =>
  games.length === 0 ? null : (
    <section class="row">
      <div class="row__head">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
        {href && <a href={href}>See all<span class="sr"> {title}</span></a>}
      </div>
      <div class="grid">{games.map((g) => <Tile game={g} />)}</div>
    </section>
  )

export type SlotName = 'top' | 'side' | 'bottom'

/**
 * A display unit. The class names avoid the word "ad" on purpose: blockers hide anything
 * called that, which would also hide the site's own promos.
 */
export const Slot = ({ c, name }: { c: Ctx; name: SlotName }) => {
  const s = c.var.s
  if (s.banners === 'off') return null
  const custom = s[`html_${name}`]
  const unit = s[`unit_${name}`]
  const label = <span class="slot__label">Advertisement</span>
  if (s.banners === 'custom' && custom) return <aside class={`slot slot--${name}`}>{label}{raw(custom)}</aside>
  if (s.banners === 'google' && s.adsense_client && /^\d{6,}$/.test(unit)) {
    const age = s.age_treatment ? ` data-tag-for-age-treatment="${s.age_treatment}"` : ''
    return (
      <aside class={`slot slot--${name}`}>
        {label}
        {raw(
          `<ins class="adsbygoogle" style="display:block" data-ad-client="${s.adsense_client}" data-ad-slot="${unit}" data-ad-format="${name === 'side' ? 'rectangle' : 'horizontal'}" data-full-width-responsive="false"${age}></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({})</script>`,
        )}
      </aside>
    )
  }
  const promo = {
    top: ['Want to reach players?', 'This space is open to sponsors.', '/advertise', 'Advertise here'],
    side: ['Your game could be here', 'Paste the code your AI wrote. We handle the hosting.', '/upload', 'Upload a game'],
    bottom: ['Made a game with AI?', 'Upload it and people can play it in minutes.', '/create', 'See how it works'],
  }[name]
  return (
    <aside class={`slot slot--${name}`}>
      <a class="promo" href={promo[2]}>
        <strong>{promo[0]}</strong>
        <span>{promo[1]}</span>
        <em>{promo[3]}</em>
      </a>
    </aside>
  )
}

export const Empty = ({ title, text, href, action }: { title: string; text: string; href?: string; action?: string }) => (
  <div class="empty">
    <Icon name="arcade" size={40} />
    <h2>{title}</h2>
    <p>{text}</p>
    {href && <a class="btn btn--ticket" href={href}>{action}</a>}
  </div>
)

const PALETTES = [
  ['#1d1640', '#ff5b3a', '#ffc53d'], ['#0c3b3a', '#14b8a0', '#ffe08a'], ['#3b1140', '#f0509a', '#ffd3e6'],
  ['#10284f', '#3d8bff', '#ffc53d'], ['#3a1a10', '#ff8a3d', '#ffe9c7'], ['#1f3314', '#7ac943', '#f4ffd6'],
]

/** Stand-in artwork for games uploaded without a cover: a carpet pattern plus the title. */
export function coverSvg(title: string, seedText: string): string {
  let seed = [...seedText].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261)
  const rnd = () => ((seed = Math.imul(seed ^ (seed >>> 15), 2246822519) >>> 0) / 4294967296)
  const [bg, a, b] = PALETTES[Math.floor(rnd() * PALETTES.length)]
  const shapes = Array.from({ length: 26 }, () => {
    const x = Math.round(rnd() * 640), y = Math.round(rnd() * 400), r = 8 + Math.round(rnd() * 26), color = rnd() > 0.5 ? a : b, turn = Math.round(rnd() * 360)
    const kind = rnd()
    const shape =
      kind < 0.35 ? `<circle r="${r / 2}" fill="none" stroke="${color}" stroke-width="5"/>`
      : kind < 0.7 ? `<path d="M${-r} 0q${r / 2} ${-r} ${r} 0t${r} 0" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`
      : `<path d="M0 ${-r / 1.6} ${r / 1.6} ${r / 2} ${-r / 1.6} ${r / 2}Z" fill="${color}"/>`
    return `<g transform="translate(${x} ${y}) rotate(${turn})" opacity=".55">${shape}</g>`
  }).join('')
  const esc = (t: string) => t.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`)
  const lines: string[] = []
  for (const word of title.split(' ')) {
    if (lines.length && (lines[lines.length - 1] + ' ' + word).length <= 13) lines[lines.length - 1] += ' ' + word
    else lines.push(word)
  }
  const shown = lines.slice(0, 4)
  const size = Math.min(76, Math.floor(900 / Math.max(...shown.map((l) => l.length), 8)))
  const text = shown.map((l, i) => `<text x="320" y="${200 + (i - (shown.length - 1) / 2) * size * 1.12 + size * 0.34}">${esc(l)}</text>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="${bg}"/>${shapes}<g font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="${size}" text-anchor="middle" fill="#fff" stroke="${bg}" stroke-width="14" paint-order="stroke" stroke-linejoin="round">${text}</g></svg>`
}
