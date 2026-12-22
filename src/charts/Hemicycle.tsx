import { useMemo } from 'react'
import { blocName, blocShort, familyOf, familyOrder, type Bloc } from '../lib/elections'
import { num } from '../lib/format'
import { useTip } from './frame'

const W = 640, CX = W / 2, R = 300
function layout(n: number) {
  const rows = n < 70 ? 4 : n < 130 ? 6 : n < 170 ? 7 : 8
  const inner = n < 70 ? 150 : 118
  const radii = Array.from({ length: rows }, (_, i) => inner + ((R - inner) * i) / (rows - 1))
  const total = radii.reduce((a, b) => a + b, 0)
  const counts = radii.map((r) => Math.round((n * r) / total))
  counts[rows - 1] += n - counts.reduce((a, b) => a + b, 0)
  const gap = Math.min((R - inner) / (rows - 1), ...radii.map((r, i) => (Math.PI * r) / Math.max(1, counts[i] - 1)))
  const pts = radii.flatMap((r, i) => Array.from({ length: counts[i] }, (_, j) => {
    const t = counts[i] === 1 ? 0.5 : j / (counts[i] - 1)
    return { x: CX - r * Math.cos(Math.PI * t), y: R + 14 - r * Math.sin(Math.PI * t), t }
  }))
  return { pts: pts.sort((a, b) => a.t - b.t || a.y - b.y), dot: gap * 0.41 }
}
export const seated = (blocs: Bloc[]) => blocs.filter((b) => b.seats > 0).sort((a, b) => familyOrder.indexOf(familyOf(a.k)) - familyOrder.indexOf(familyOf(b.k)) || b.seats - a.seats)

/** Each dot is one elected seat. Colours identify blocs and carry no judgement. */
export function Hemicycle({ blocs, seats, label, dim }: { blocs: Bloc[]; seats: number; label: string; dim?: (k: string) => boolean }) {
  const { pts, dot } = useMemo(() => layout(seats), [seats])
  const order = seated(blocs)
  const owner = order.flatMap((b) => Array<Bloc>(b.seats).fill(b))
  const tip = useTip()
  const need = Math.floor(seats / 2) + 1
  return (
    <div className="plot hemi" ref={tip.box}>
      <svg viewBox={`0 0 ${W} ${R + 30}`} role="img" aria-label={`${label}. ${order.map((b) => `${blocName(b.k)} ${b.seats}`).join(', ')}. Majority ${need} of ${seats}.`}>
        <line x1={CX} x2={CX} y1={2} y2={R - (seats < 70 ? 150 : 118) + 26} className="half" />
        {pts.map((p, i) => { const b = owner[i]; return b && (
          <circle key={i} cx={p.x} cy={p.y} r={dot} className={dim?.(b.k) ? 'dim' : undefined} style={{ fill: `var(--c-${familyOf(b.k)})` }} {...tip.bind(<><strong>{blocName(b.k)}</strong><br />{b.seats} seats, {b.share}% of votes</>)} />) })}
        <text x={CX} y={R - 22} className="hemi-n">{seats}</text>
        <text x={CX} y={R + 2} className="hemi-t">{need} for a majority</text>
      </svg>
      {tip.node}
    </div>
  )
}
/** Seat counts as text beside the chart, so colour is never the only cue. */
export const SeatKey = ({ blocs, max = 8 }: { blocs: Bloc[]; max?: number }) => {
  const list = [...blocs].filter((b) => b.seats > 0).sort((a, b) => b.seats - a.seats)
  const rest = list.slice(max).reduce((s, b) => s + b.seats, 0)
  return <ul className="legend seatkey">{list.slice(0, max).map((b) => <li key={b.k} title={blocName(b.k)}><span className="swatch" style={{ background: `var(--c-${familyOf(b.k)})` }} /><span>{blocShort(b.k)}</span><b>{num(b.seats)}</b></li>)}{rest > 0 && <li><span>Smaller parties</span><b>{rest}</b></li>}</ul>
}
