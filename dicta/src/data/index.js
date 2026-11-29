import { parseAnswers, buildIndex } from '../lib/match.js'
import { TIER_POINTS } from '../lib/scoring.js'
import tortsContracts from './torts-contracts.js'
import constitutional from './constitutional.js'
import criminalEvidence from './criminal-evidence.js'
import civproProperty from './civpro-property.js'
import estatesBusinessIp from './estates-business-ip.js'
import general from './general.js'
import extras from './extras.js'
import generated from './generated.js'

const raw = [
  ...tortsContracts, ...constitutional, ...criminalEvidence, ...civproProperty,
  ...estatesBusinessIp, ...general, ...extras, ...generated,
]

export const BANK = raw.map((p) => {
  const answers = parseAnswers(p.answers).map((a) => ({ ...a, points: TIER_POINTS[a.tier] }))
  const prompt = { ...p, answers }
  buildIndex(prompt) // fail fast on bad data
  return prompt
})

export const BY_ID = Object.fromEntries(BANK.map((p) => [p.id, p]))
export const SUBJECTS = [...new Set(BANK.map((p) => p.subject))].sort()
