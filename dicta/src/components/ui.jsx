import { useEffect, useState } from 'react'
import { tierLabel, awardFor, TIER_POINTS } from '../lib/scoring.js'
import { msUntilNextDay } from '../lib/daily.js'

export function TierChip({ tier, labels }) {
  if (!tier) return <span className="chip t0">Miss</span>
  return <span className={`chip t${tier}`}>{tierLabel(tier, labels)}</span>
}

export function Squares({ tiers, size = 'md' }) {
  return (
    <span className={`squares ${size}`} aria-label={tiers.map((t) => (t ? `tier ${t}` : 'miss')).join(', ')}>
      {tiers.map((t, i) => <span key={i} className={`sq t${t}`} />)}
    </span>
  )
}

export function Award({ score, big }) {
  const b = awardFor(score)
  return (
    <span className={`award ${big ? 'big' : ''}`} title={b.name}>
      <span className="award-emoji" aria-hidden="true">{b.emoji}</span>
      {big && <span className="award-name">{b.name}</span>}
    </span>
  )
}

export function Countdown({ onRollover }) {
  const [ms, setMs] = useState(msUntilNextDay())
  useEffect(() => {
    const t = setInterval(() => {
      const m = msUntilNextDay()
      setMs(m)
      if (m <= 1000 && onRollover) setTimeout(onRollover, 1500)
    }, 1000)
    return () => clearInterval(t)
  }, [onRollover])
  const s = Math.floor(ms / 1000)
  const hh = String(Math.floor(s / 3600)).padStart(2, '0')
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return <span className="countdown" aria-label="Time until next Dicta">{hh}:{mm}:{ss}</span>
}

// All accepted answers for a prompt, commonest first, with the player's pick highlighted.
export function AnswerBoard({ prompt, highlight = -1, labels }) {
  const [open, setOpen] = useState(false)
  const groups = [1, 2, 3, 4, 5].map((t) => ({
    tier: t,
    items: prompt.answers.map((a, i) => ({ ...a, i })).filter((a) => a.tier === t),
  })).filter((g) => g.items.length)
  const total = prompt.answers.length
  const LIMIT = 24
  // Always keep the player’s own answer visible, then fill from the common end.
  const visible = new Set()
  if (highlight >= 0) visible.add(highlight)
  for (const g of groups) for (const a of g.items) if (visible.size < LIMIT) visible.add(a.i)
  const hidden = open ? 0 : total - visible.size
  return (
    <div className="board">
      <div className="board-head">
        <span>All {total} accepted answers</span>
        {total > LIMIT && (
          <button className="btn link small" onClick={() => setOpen((o) => !o)}>{open ? 'Show fewer' : 'Show all'}</button>
        )}
      </div>
      {groups.map((g) => {
        const items = open ? g.items : g.items.filter((a) => visible.has(a.i))
        if (!items.length) return null
        return (
          <div key={g.tier} className="board-group">
            <div className="board-tier"><span className={`chip t${g.tier}`}>{tierLabel(g.tier, labels)}</span><small>{TIER_POINTS[g.tier]} quills</small></div>
            <div className="board-items">
              {items.map((a) => (
                <span key={a.i} className={`ans ${a.i === highlight ? 'mine' : ''}`} title={a.note || ''}>
                  {a.text}{a.note && <sup>†</sup>}
                </span>
              ))}
            </div>
          </div>
        )
      })}
      {hidden > 0 && <button className="btn link small" onClick={() => setOpen(true)}>+ {hidden} more</button>}
      {prompt.answers.some((a) => a.note) && <p className="fine">† hover or long-press for a note</p>}
    </div>
  )
}

export function Modal({ title, children, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal card" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><h2>{title}</h2><button className="btn ghost icon" onClick={onClose} aria-label="Close">✕</button></div>
        {children}
      </div>
    </div>
  )
}

export function Toast({ msg }) {
  if (!msg) return null
  return <div className="toast" role="status">{msg}</div>
}
