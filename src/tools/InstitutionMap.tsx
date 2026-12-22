import { useState } from 'react'
import { Link } from 'react-router-dom'
import { institutionLinks, institutions } from '../content/system'
import type { InstitutionKind } from '../content/types'

const kinds: Record<InstitutionKind, string> = { crown: 'Monarchy', executive: 'Executive', legislature: 'Legislature', judiciary: 'Judiciary', state: 'States', independent: 'Independent bodies', people: 'Voters' }
const BW = 148, BH = 50
const by = new Map(institutions.map((i) => [i.id, i]))
/** Point where a line towards (tx, ty) leaves the box at (x, y). */
function edge(x: number, y: number, tx: number, ty: number) {
  const dx = tx - x, dy = ty - y
  const k = Math.min(dx ? (BW / 2 + 4) / Math.abs(dx) : 9, dy ? (BH / 2 + 4) / Math.abs(dy) : 9)
  return [x + dx * k, y + dy * k]
}
const lines = (s: string) => {
  if (s.length <= 17) return [s]
  const w = s.split(' '), half = s.length / 2
  let a = ''
  while (w.length > 1 && (a + w[0]).length <= half + 2) a += `${w.shift()} `
  return a ? [a.trim(), w.join(' ')] : [s]
}

export function InstitutionMap() {
  const [on, setOn] = useState('pm')
  const sel = by.get(on)!
  const rel = institutionLinks.filter((l) => l.from === on || l.to === on)
  const near = new Set(rel.flatMap((l) => [l.from, l.to]))
  return (
    <div className="imap">
      <div className="imap-plot">
        <svg viewBox="0 20 1000 552" role="group" aria-label="Map of institutions. Select one for details.">
          <defs>{['on', 'off'].map((k) => <marker key={k} id={`ar-${k}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0.5 7 4 0 7.5" className={`ar-${k}`} /></marker>)}</defs>
          {[...institutionLinks].sort((a, b) => +rel.includes(a) - +rel.includes(b)).map((l) => {
            const a = by.get(l.from)!, b = by.get(l.to)!, act = rel.includes(l)
            // A pair of links in opposite directions is drawn as two parallel lines.
            const twin = institutionLinks.some((m) => m.from === l.to && m.to === l.from) ? 9 : 0
            const len = Math.hypot(b.x - a.x, b.y - a.y), ox = (-(b.y - a.y) / len) * twin, oy = ((b.x - a.x) / len) * twin
            const [x1, y1] = edge(a.x, a.y, b.x, b.y), [x2, y2] = edge(b.x, b.y, a.x, a.y)
            return <line key={l.from + l.to} x1={x1 + ox} y1={y1 + oy} x2={x2 + ox} y2={y2 + oy} className={act ? 'lk on' : 'lk'} markerEnd={`url(#ar-${act ? 'on' : 'off'})`} />
          })}
          {institutions.map((i) => { const t = lines(i.short ?? i.name); return (
            <g key={i.id} className={`inode k-${i.kind}${i.id === on ? ' sel' : near.has(i.id) ? ' near' : ''}`} role="button" tabIndex={0} aria-pressed={i.id === on} aria-label={i.name}
              onClick={() => setOn(i.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOn(i.id) } }}>
              <rect x={i.x - BW / 2} y={i.y - BH / 2} width={BW} height={BH} rx="5" />
              {t.map((s, j) => <text key={j} x={i.x} y={i.y + 5 + (j - (t.length - 1) / 2) * 17}>{s}</text>)}
            </g>) })}
        </svg>
        <div className="imap-pick chips">{institutions.map((i) => <button key={i.id} type="button" aria-pressed={i.id === on} onClick={() => setOn(i.id)}>{i.short ?? i.name}</button>)}</div>
      </div>
      <div className="imap-info" aria-live="polite">
        <h3>{sel.name}</h3>
        <p className="muted">{kinds[sel.kind]}. {sel.basis}</p>
        <p className="imap-role">{sel.role}</p>
        <h4>Relationships</h4>
        <ul>{rel.map((l) => { const out = l.from === on, other = by.get(out ? l.to : l.from)!; return (
          <li key={l.from + l.to}><p><strong>{out ? `${l.label} ` : ''}<button type="button" onClick={() => setOn(other.id)}>{other.short ?? other.name}</button>{out ? '' : ` ${l.label}`}</strong></p><p>{l.detail}</p></li>) })}</ul>
        {sel.link && <Link className="btn" to={sel.link}>Read the full explanation</Link>}
      </div>
    </div>
  )
}
