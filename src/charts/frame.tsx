import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from 'react'
import { familyName, type Family } from '../lib/elections'
import { Icon } from '../components/Icon'

export interface TableData { head: string[]; rows: (string | number)[][]; caption?: string }
export function DataTable({ head, rows, caption }: TableData) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={caption ?? 'Data table'}>
      <table>{caption && <caption>{caption}</caption>}
        <thead><tr>{head.map((h, i) => <th key={i} scope="col" className={typeof rows[0]?.[i] === 'number' || /^[\d.,–−+%-]+$/.test(String(rows[0]?.[i] ?? '')) ? 'n' : undefined}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j} className={/^[\d.,–−+%\s-]+$/.test(String(c)) ? 'n' : undefined}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

/** Title, legend, chart and source, with a table of the same numbers one click away. */
export function Figure({ title, sub, legend, table, note, source, children, tools }: { title: ReactNode; sub?: ReactNode; legend?: ReactNode; table?: TableData; note?: ReactNode; source?: ReactNode; children: ReactNode; tools?: ReactNode }) {
  const [asTable, setAsTable] = useState(false)
  return (
    <figure className="figure">
      <figcaption>
        <div><h2 className="fig-title">{title}</h2>{sub && <p>{sub}</p>}</div>
        {table && <button type="button" className="link-btn" aria-pressed={asTable} onClick={() => setAsTable(!asTable)}><Icon name={asTable ? 'chart' : 'table'} size={16} />{asTable ? 'Show chart' : 'Show table'}</button>}
      </figcaption>
      {tools}
      {asTable && table ? <DataTable {...table} /> : <>{legend}{children}</>}
      {(note || source) && <p className="fig-note">{note} {source && <span>Source: {source}</span>}</p>}
    </figure>
  )
}
export const Swatch = ({ f }: { f: Family | string }) => <span className="swatch" style={{ background: `var(--c-${f})` }} aria-hidden="true" />
export const Legend = ({ items }: { items: { f: Family | string; t?: ReactNode; v?: ReactNode }[] }) => (
  <ul className="legend">{items.map((i) => <li key={String(i.f) + String(i.t)}><Swatch f={i.f} /><span>{i.t ?? familyName[i.f as Family]}</span>{i.v != null && <b>{i.v}</b>}</li>)}</ul>
)

/** Tooltip shared by all charts. Works with pointer and keyboard focus. */
export function useTip() {
  const box = useRef<HTMLDivElement>(null)
  const [tip, setTip] = useState<{ x: number; y: number; w: number; c: ReactNode }>()
  const place = (x: number, y: number, c: ReactNode) => { const b = box.current?.getBoundingClientRect(); if (b) setTip({ x: x - b.left, y: y - b.top, w: b.width, c }) }
  const hide = () => setTip(undefined)
  const bind = (c: ReactNode) => ({
    onPointerMove: (e: PointerEvent) => place(e.clientX, e.clientY, c),
    onPointerLeave: hide,
    onFocus: (e: FocusEvent) => { const r = e.currentTarget.getBoundingClientRect(); place(r.left + r.width / 2, r.top, c) },
    onBlur: hide,
  })
  const node = tip && <div className="tip" role="status" style={{ left: tip.x, top: tip.y, transform: `translate(${tip.x > tip.w * 0.6 ? 'calc(-100% - 12px)' : '12px'}, ${tip.y < 70 ? '12px' : 'calc(-100% - 8px)'})` }}>{tip.c}</div>
  return { box, bind, node, place, hide }
}
/** Measures the container so SVG text keeps its real size at every width. */
export function useWidth(initial = 680) {
  const [w, setW] = useState(initial)
  const [el, setEl] = useState<HTMLElement | null>(null)
  const ref = useCallback((n: HTMLElement | null) => setEl(n), [])
  useEffect(() => {
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [el])
  return [ref, w] as const
}
