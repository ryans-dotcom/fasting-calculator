import type { CategoryId } from './lib/categories.ts'
import type { Age } from './lib/content.ts'

export const STUDIO_ID = 'studio'
export const STUDIO_NAME = 'Insert-Prompt-Studio'

export interface StarterGame {
  slug: string
  title: string
  category: CategoryId
  tags: string[]
  description: string
  controls: string
  orientation: 'any' | 'landscape' | 'portrait'
  mobile: boolean
  featured?: boolean
  age?: Age
  /** Comma-separated names from lib/content.ts. */
  content?: string
  /** Leaderboard: whether high or low wins, and what is being counted. */
  score?: ['high' | 'low', string]
}

export const STARTER_GAMES: StarterGame[] = [
  {
    slug: 'night-overpass', title: 'Night Overpass', category: 'racing', tags: ['3d', 'driving', 'endless', 'neon'], featured: true, orientation: 'any', mobile: true, score: ['high', 'points'], content: 'flashing',
    description: 'Late night, empty tank of patience, a city that never turns its lights off. Weave through traffic at silly speeds and pass as close as you dare. Near misses build your combo and fill your boost.',
    controls: 'Arrow keys or A and D: steer\nSpace or up arrow: boost\nPhone: drag to steer, two fingers to boost',
  },
  {
    slug: 'thistle-keep', title: 'Thistle Keep', category: 'strategy', tags: ['tower-defense', 'garden', 'bugs'], featured: true, orientation: 'any', mobile: true, score: ['high', 'waves'],
    description: 'Every bug in the county wants your roses. Plant thistles, puffballs, sundews and sunflowers along the path, upgrade the ones that work, and hold out for 20 waves. Then see how much longer you last.',
    controls: 'Click a plant card, then click the grass\nClick a plant to upgrade it or dig it up\n1 to 4: choose a plant. Space: send the next wave',
  },
  {
    slug: 'lantern-keeper', title: 'Lantern Keeper', category: 'action', tags: ['survival', 'roguelite', 'night'], featured: true, orientation: 'any', mobile: true, score: ['high', 'seconds'], content: 'scary',
    description: 'You have the only light for miles, and every moth in the dark has noticed. Keep walking, gather embers, and choose a new trick each time you level up. A moth queen turns up every minute, on the minute.',
    controls: 'WASD or arrow keys: walk\nSparks throw themselves\n1, 2, 3: pick an upgrade\nPhone: drag anywhere',
  },
  {
    slug: 'pocket-putt', title: 'Pocket Putt', category: 'sports', tags: ['mini-golf', 'physics', 'relaxing'], orientation: 'any', mobile: true, score: ['low', 'strokes'],
    description: 'Nine tiny golf holes on nine tiny islands, with bumpers, a windmill, sliding walls and one very inconvenient pond. A round takes about four minutes. Beating your best takes the rest of the evening.',
    controls: 'Drag back anywhere, aim, and let go to putt',
  },
  {
    slug: 'moon-bakery', title: 'Moon Bakery', category: 'clicker', tags: ['idle', 'cozy', 'space'], orientation: 'any', mobile: true,
    description: 'Tap the moon pie. Hire moon mice. Then star ovens, comet couriers and a rocket with a fridge in it. Your kitchen keeps baking while you are away, and falling stars are always worth chasing.',
    controls: 'Click or tap the pie (or press Space)\nBuy helpers from the kitchen list\nClick falling stars',
  },
  {
    slug: 'chimney-fox', title: 'Chimney Fox', category: 'platformer', tags: ['one-button', 'climbing', 'endless'], orientation: 'any', mobile: true, score: ['high', 'm'],
    description: 'One button, two walls, and soot that never stops rising. Leap from side to side, turn back in midair, and mind the nails. Bats do not share chimneys.',
    controls: 'Space, click or tap: leap to the other wall\nPress again in midair to turn back',
  },
  {
    slug: 'bend-light', title: 'Bend Light', category: 'puzzle', tags: ['logic', 'mirrors', 'minimal'], orientation: 'any', mobile: true,
    description: 'Turn the mirrors until every beam reaches the gem of its own color. It starts gently and grows without limit, because each level is built fresh as you arrive.',
    controls: 'Click or tap a mirror to turn it',
  },
  {
    slug: 'skyline-stack', title: 'Skyline Stack', category: 'arcade', tags: ['stacking', 'timing', 'one-button'], orientation: 'any', mobile: true, score: ['high', 'floors'],
    description: 'Drop each floor on top of the last one. Miss the edge and the extra slides off into the street. Three perfect drops in a row and your tower starts growing back.',
    controls: 'Space, click or tap: drop the floor',
  },
]
