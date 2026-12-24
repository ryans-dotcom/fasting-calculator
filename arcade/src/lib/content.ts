/** Age ratings and the things a creator has to declare about a game. */

export const AGES = {
  everyone: { label: 'Everyone', short: '', about: 'Fine for all ages. Mild cartoon action at most.' },
  teen: { label: 'Teen 13+', short: '13+', about: 'Fighting, some blood, drug or alcohol references, or strong language.' },
  mature: { label: 'Mature 17+', short: '17+', about: 'Intense violence, blood and gore, or drug use as a main theme.' },
} as const
export type Age = keyof typeof AGES
const RANK: Record<Age, number> = { everyone: 0, teen: 1, mature: 2 }

/** Each one appears as a checkbox on the upload form and as a line on the game's page. */
export const CONTENT = {
  violence: { label: 'Fighting or shooting', atLeast: 'everyone' },
  blood: { label: 'Blood or gore', atLeast: 'teen' },
  scary: { label: 'Scary scenes', atLeast: 'everyone' },
  drugs: { label: 'Drugs, alcohol or tobacco', atLeast: 'teen' },
  language: { label: 'Strong language', atLeast: 'teen' },
  gambling: { label: 'Pretend gambling, no real money', atLeast: 'teen' },
  flashing: { label: 'Flashing lights', atLeast: 'everyone' },
} as const satisfies Record<string, { label: string; atLeast: Age }>
export type Content = keyof typeof CONTENT

export const contentList = (value: string) => value.split(',').filter((k): k is Content => k in CONTENT)
export const ageOf = (value: string) => AGES[(value in AGES ? value : 'everyone') as Age]

/** Reads the form. A game that shows blood or drugs can never be rated "Everyone", whatever was picked. */
export function readContent(body: Record<string, unknown>) {
  const content = (Object.keys(CONTENT) as Content[]).filter((k) => body[`has_${k}`])
  let age: Age = String(body.age) in AGES ? (String(body.age) as Age) : 'everyone'
  for (const k of content) if (RANK[CONTENT[k].atLeast] > RANK[age]) age = CONTENT[k].atLeast
  return { age, content: content.join(',') }
}
