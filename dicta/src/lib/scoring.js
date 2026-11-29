// Rarity tiers, points, and the daily bird you earn.

export const TIER_POINTS = [0, 10, 25, 45, 70, 100]

export const TIER_LABELS = {
  us: ['', '1L', '3L', 'Associate', 'Partner', 'Justice'],
  uk: ['', 'Trainee', 'Pupil', 'Barrister', 'KC', 'Judge'],
}
export const TIER_SQUARES = ['⬛', '🟩', '🟦', '🟪', '🟧', '🟨']

export function tierLabel(tier, labels = 'us') {
  return (TIER_LABELS[labels] || TIER_LABELS.us)[tier] || ''
}

// Seven prompts × 100 = 700 maximum. Your day's quills buy the best bird you can afford.
export const BIRDS = [
  { id: 'egg', name: 'Egg', emoji: '🥚', min: 0, blurb: 'Nothing hatched today. Tomorrow is a new docket.' },
  { id: 'hatchling', name: 'Hatchling', emoji: '🐣', min: 1, blurb: 'Fresh out of orientation.' },
  { id: 'sparrow', name: 'Sparrow', emoji: '🐦', min: 100, blurb: 'Small, quick, and surprisingly persistent.' },
  { id: 'parrot', name: 'Parrot', emoji: '🦜', min: 200, blurb: 'Can recite the black-letter law on command.' },
  { id: 'eagle', name: 'Eagle', emoji: '🦅', min: 300, blurb: 'Sharp-eyed. Spots the issue from altitude.' },
  { id: 'owl', name: 'Owl', emoji: '🦉', min: 420, blurb: 'The wisest bench in the forest. A rare day.' },
]

export function birdFor(score) {
  let b = BIRDS[0]
  for (const bird of BIRDS) if (score >= bird.min) b = bird
  return b
}
export function nextBird(score) {
  return BIRDS.find((b) => b.min > score) || null
}

export function scoreAnswers(answers) {
  return answers.reduce((s, a) => s + (a.points || 0), 0)
}

export function squares(answers) {
  return answers.map((a) => TIER_SQUARES[a.tier || 0]).join('')
}
