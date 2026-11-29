// Result links: friends see your score and rarity squares — never your answers.

import { b64urlEncode, b64urlDecode } from './storage.js'
import { hashString } from './daily.js'
import { awardFor, squares } from './scoring.js'

function sig(o) {
  return (hashString(`dicta|${o.d}|${o.s}|${o.t}|${o.u}|${o.n}`) % 1679616).toString(36)
}

export function encodeResult({ day, score, tiers, uid, name }) {
  const o = { d: day, s: score, t: tiers.join(''), u: uid, n: (name || '').slice(0, 24) }
  return b64urlEncode(JSON.stringify({ ...o, k: sig(o) }))
}

export function decodeResult(payload) {
  try {
    const o = JSON.parse(b64urlDecode(payload))
    if (!o || typeof o.d !== 'number' || typeof o.s !== 'number' || typeof o.t !== 'string') return null
    if (o.k !== sig(o)) return null
    if (!/^[0-5]{1,7}$/.test(o.t) || o.s < 0 || o.s > 700) return null
    return { day: o.d, score: o.s, tiers: o.t.split('').map(Number), uid: String(o.u || ''), name: String(o.n || '') }
  } catch {
    return null
  }
}

export function appUrl() {
  if (typeof location === 'undefined') return 'https://dicta.law/'
  return location.origin + location.pathname
}

export function shareText({ day, score, answers, link }) {
  const award = awardFor(score)
  const found = answers.filter((a) => a.tier > 0).length
  return [
    `Dicta #${day} ${award.emoji} ${award.name}`,
    `${score} quills · ${found}/${answers.length} accepted`,
    squares(answers),
    link,
  ].filter(Boolean).join('\n')
}

export async function shareOrCopy(text) {
  try {
    if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
      await navigator.share({ text })
      return 'shared'
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return 'cancelled'
  }
  try {
    await navigator.clipboard.writeText(text)
    return 'copied'
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { /* ignore */ }
    ta.remove()
    return ok ? 'copied' : 'failed'
  }
}
