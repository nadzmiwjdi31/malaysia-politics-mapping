import { scaleLinear } from 'd3-scale'
import { line } from 'd3-shape'
import { useState } from 'react'
import { useTip, useWidth } from './frame'

export interface Series { id: string; name: string; colour: string; values: (number | null)[] }
/** Lines over elections. X spacing follows the calendar, so gaps between polls are honest. */
export function LineChart({ years, labels, series, max, unit = '%', height = 320, rule, ariaLabel }: { years: number[]; labels: string[]; series: Series[]; max: number; unit?: string; height?: number; rule?: { v: number; t: string }; ariaLabel: string }) {
  const [ref, w] = useWidth()
  const tip = useTip()
  const [at, setAt] = useState<number>()
  const narrow = w < 560
  const m = { t: 16, r: narrow ? 14 : 118, b: 28, l: 38 }
  const x = scaleLinear([years[0], years.at(-1)!], [m.l, w - m.r])
  const y = scaleLinear([0, max], [height - m.b, m.t])
  const path = line<number | null>().defined((d) => d != null).x((_, i) => x(years[i])).y((d) => y(d!))
  // Keep end labels from overlapping.
  const ends = series.map((s) => { const i = s.values.findLastIndex((v) => v != null); return { s, i, y: y(s.values[i] ?? 0) } }).filter((e) => e.i === years.length - 1).sort((a, b) => a.y - b.y)
  ends.forEach((e, i) => { if (i && e.y - ends[i - 1].y < 15) e.y = ends[i - 1].y + 15 })
  const show = (i: number, cx: number, cy: number) => {
    setAt(i)
    tip.place(cx, cy, <><strong>{labels[i]}</strong>{series.filter((s) => s.values[i] != null).sort((a, b) => b.values[i]! - a.values[i]!).map((s) => <span key={s.id} className="tip-row"><span className="swatch" style={{ background: s.colour }} />{s.name}<b>{s.values[i]}{unit}</b></span>)}</>)
  }
  const leave = () => { setAt(undefined); tip.hide() }
  const ticks = years.filter((yr, i) => i === 0 || i === years.length - 1 || (!narrow && years.length < 20 ? x(yr) - x(years[i - 1]) > 0 : i % 4 === 0))
  let lastX = -99
  return (
    <div ref={ref}>
      <div className="plot" ref={tip.box}>
        <svg width={w} height={height} role="img" aria-label={ariaLabel} tabIndex={0}
          onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); const yr = x.invert(e.clientX - b.left); let i = 0; years.forEach((v, j) => { if (Math.abs(v - yr) < Math.abs(years[i] - yr)) i = j }); show(i, b.left + x(years[i]), e.clientY) }}
          onPointerLeave={leave} onBlur={leave}
          onKeyDown={(e) => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); const i = Math.max(0, Math.min(years.length - 1, (at ?? years.length) + (e.key === 'ArrowRight' ? 1 : -1))); const b = e.currentTarget.getBoundingClientRect(); show(i, b.left + x(years[i]), b.top + 90) }}>
          {y.ticks(5).map((t) => <g key={t} className="grid"><line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} /><text x={m.l - 8} y={y(t) + 4} textAnchor="end">{t}{t === max || t === y.ticks(5).at(-1) ? unit : ''}</text></g>)}
          {rule && <g className="rule"><line x1={m.l} x2={w - m.r} y1={y(rule.v)} y2={y(rule.v)} /><text x={m.l + 4} y={y(rule.v) + 15}>{rule.t}</text></g>}
          {ticks.map((t) => { const px = x(t); if (px - lastX < 34) return null; lastX = px; return <text key={t} className="axis" x={px} y={height - 8} textAnchor="middle">{t}</text> })}
          {at != null && <line className="cross" x1={x(years[at])} x2={x(years[at])} y1={m.t} y2={height - m.b} />}
          {series.map((s) => <g key={s.id}>
            <path d={path(s.values) ?? ''} fill="none" stroke={s.colour} strokeWidth="2" strokeLinejoin="round" />
            {s.values.map((v, i) => v != null && <circle key={i} cx={x(years[i])} cy={y(v)} r={at === i ? 5 : 4} fill={s.colour} stroke="var(--paper)" strokeWidth="2" />)}
          </g>)}
          {!narrow && ends.map((e) => <text key={e.s.id} className="end" x={x(years[e.i]) + 10} y={e.y + 4}>{e.s.name}</text>)}
        </svg>
        {tip.node}
      </div>
    </div>
  )
}
