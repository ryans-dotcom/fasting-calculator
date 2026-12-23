export const CATEGORIES = [
  { id: 'action', name: 'Action', blurb: 'Fast hands, short tempers, instant restarts.' },
  { id: 'shooting', name: 'Shooting', blurb: 'Point at the problem until it stops being a problem.' },
  { id: 'puzzle', name: 'Puzzle', blurb: 'Quiet games that keep you up late.' },
  { id: 'racing', name: 'Racing', blurb: 'Go fast. Miss the traffic.' },
  { id: 'sports', name: 'Sports', blurb: 'All of the glory, none of the stretching.' },
  { id: 'strategy', name: 'Strategy', blurb: 'Plan ahead, then watch the plan fall apart.' },
  { id: 'arcade', name: 'Arcade', blurb: 'One more go. Just one.' },
  { id: 'platformer', name: 'Platformer', blurb: 'Jump. Land. Repeat until proud.' },
  { id: 'clicker', name: 'Clicker', blurb: 'Watch the number go up.' },
  { id: 'adventure', name: 'Adventure', blurb: 'Places to go and things to poke at.' },
  { id: 'simulation', name: 'Simulation', blurb: 'Tiny worlds that run on their own rules.' },
  { id: 'words', name: 'Word & Trivia', blurb: 'For people who correct menus.' },
  { id: 'cards', name: 'Card & Board', blurb: 'Tabletop games without the lost pieces.' },
  { id: 'weird', name: 'Weird', blurb: 'We are not sure either, but it works.' },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']
export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)

export const TOOLS = ['Claude', 'ChatGPT', 'Gemini', 'Grok', 'Cursor', 'GitHub Copilot', 'Lovable', 'Bolt', 'v0', 'Replit', 'Rosebud', 'Other AI tool'] as const
