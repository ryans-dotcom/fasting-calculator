// Rarity tiers, points, and the daily ruling you earn.

export const TIER_POINTS = [0, 10, 25, 45, 70, 100]

export const TIER_LABELS = {
  us: ['', '1L', '3L', 'Associate', 'Partner', 'Justice'],
  uk: ['', 'Trainee', 'Pupil', 'Barrister', 'KC', 'Judge'],
}
export const TIER_SQUARES = ['⬛', '🟩', '🟦', '🟪', '🟧', '🟨']

export function tierLabel(tier, labels = 'us') {
  return (TIER_LABELS[labels] || TIER_LABELS.us)[tier] || ''
}

// Seven prompts × 100 = 700 maximum. Your day's quills earn the highest ruling
// you reach; every ranked day adds one to your chambers.
export const AWARDS = [
  { id: 'dismissed', name: 'Dismissed', emoji: '🚫', min: 0, blurb: 'Case dismissed. Tomorrow is a new docket.' },
  { id: 'summons', name: 'Summons', emoji: '📜', min: 1, blurb: 'You’ve been called to court. It’s a start.' },
  { id: 'casebook', name: 'Casebook', emoji: '📚', min: 100, blurb: 'Solid black-letter law. Your 1L self would be proud.' },
  { id: 'gavel', name: 'Gavel', emoji: '🔨', min: 200, blurb: 'Order in the court. You ran the room today.' },
  { id: 'scales', name: 'Scales of Justice', emoji: '⚖️', min: 300, blurb: 'Balanced, sharp and persuasive. A strong day.' },
  { id: 'landmark', name: 'Landmark', emoji: '🏛️', min: 420, blurb: 'A landmark ruling. They’ll be citing this one for years.' },
]

export function awardFor(score) {
  let a = AWARDS[0]
  for (const award of AWARDS) if (score >= award.min) a = award
  return a
}
export function nextAward(score) {
  return AWARDS.find((a) => a.min > score) || null
}

export function scoreAnswers(answers) {
  return answers.reduce((s, a) => s + (a.points || 0), 0)
}

export function squares(answers) {
  return answers.map((a) => TIER_SQUARES[a.tier || 0]).join('')
}
