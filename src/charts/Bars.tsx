import { useTip, useWidth } from './frame'
import { scaleLinear } from 'd3-scale'
import type { ReactNode } from 'react'

export interface Bar { id: string; label: string; value: number; colour?: string; tip?: ReactNode; note?: string }
/** Vertical bars over time, one hue. Values sit above the bars when there is room. */
export function Columns({ bars, height = 220, unit = '', ariaLabel, max }: { bars: Bar[]; height?: number; unit?: string; ariaLabel: string; max?: number }) {
  const [ref, w] = useWidth()
  const tip = useTip()
  const m = { t: 22, b: 24, l: 4, r: 4 }
  const top = max ?? Math.max(...bars.map((b) => b.value), 1)
  const y = scaleLinear([0, top], [height - m.b, m.t])
  const step = (w - m.l - m.r) / bars.length
  const bw = Math.min(24, step - 4)
  return (
    <div ref={ref}><div className="plot" ref={tip.box}>
      <svg width={w} height={height} role="group" aria-label={ariaLabel}>
        <line className="base" x1={m.l} x2={w - m.r} y1={height - m.b} y2={height - m.b} />
        {bars.map((b, i) => {
          const cx = m.l + step * (i + 0.5), h = y(0) - y(b.value), r = Math.min(4, h)
          return <g key={b.id} tabIndex={0} role="img" aria-label={`${b.label}: ${b.value}${unit}`} className="col" {...tip.bind(b.tip ?? <><strong>{b.label}</strong><br />{b.value}{unit}</>)}>
            <rect x={cx - step / 2} y={m.t} width={step} height={height - m.t} fill="transparent" />
            {h > 0 && <path d={`M${cx - bw / 2},${y(0)}v${-(h - r)}q0,${-r} ${r},${-r}h${bw - 2 * r}q${r},0 ${r},${r}v${h - r}z`} style={{ fill: b.colour ?? 'var(--ink)' }} />}
            {step > 26 && <text className="val" x={cx} y={y(b.value) - 6} textAnchor="middle">{Math.round(b.value * 10) / 10}</text>}
            {(step > 32 || i % 2 === 0) && <text className="axis" x={cx} y={height - 7} textAnchor="middle">{step < 24 ? `’${b.label.slice(-2)}` : b.label}</text>}
          </g>
        })}
      </svg>{tip.node}
    </div></div>
  )
}
/** Seat share against vote share for each bloc. The connecting line is the electoral system's bonus or penalty. */
export function Dumbbell({ rows }: { rows: { id: string; label: string; votes: number; seats: number; colour: string }[] }) {
  const [ref, w] = useWidth()
  const tip = useTip()
  const narrow = w < 520
  const l = narrow ? 84 : 190, r = 56, rowH = 36
  const top = Math.max(50, Math.ceil(Math.max(...rows.flatMap((x) => [x.votes, x.seats])) / 10) * 10)
  const x = scaleLinear([0, top], [l, w - r])
  const H = rows.length * rowH + 28
  return (
    <div ref={ref}><div className="plot" ref={tip.box}>
      <svg width={w} height={H} role="group" aria-label="Share of votes and share of seats for each bloc">
        {x.ticks(5).map((t) => <g key={t} className="grid"><line x1={x(t)} x2={x(t)} y1={4} y2={H - 24} /><text x={x(t)} y={H - 8} textAnchor="middle">{t}%</text></g>)}
        {rows.map((d, i) => { const cy = i * rowH + 20, diff = d.seats - d.votes; return (
          <g key={d.id} tabIndex={0} role="img" aria-label={`${d.label}: ${d.votes.toFixed(1)}% of votes, ${d.seats.toFixed(1)}% of seats`} {...tip.bind(<><strong>{d.label}</strong><br />Votes {d.votes.toFixed(1)}%, seats {d.seats.toFixed(1)}%</>)}>
            <rect x={0} y={cy - rowH / 2} width={w} height={rowH} fill="transparent" />
            <text className="rowlab" x={l - 12} y={cy + 4} textAnchor="end">{d.label}</text>
            <line x1={x(d.votes)} x2={x(d.seats)} y1={cy} y2={cy} stroke={d.colour} strokeWidth="2" />
            <circle cx={x(d.votes)} cy={cy} r="5" fill="var(--paper)" stroke={d.colour} strokeWidth="2" /><circle cx={x(d.seats)} cy={cy} r="6" fill={d.colour} stroke="var(--paper)" strokeWidth="1.5" />
            <text className="val" x={w} y={cy + 4} textAnchor="end">{diff > 0 ? '+' : diff < 0 ? '−' : ''}{Math.abs(diff).toFixed(1)}</text>
          </g>) })}
      </svg>{tip.node}
    </div></div>
  )
}
