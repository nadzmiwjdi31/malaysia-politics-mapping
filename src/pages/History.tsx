import { useLayoutEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useWidth } from '../charts/frame'
import { Icon } from '../components/Icon'
import { ReferenceList } from '../components/References'
import { Empty, PageHead, Related, SaveButton, Select, TextFilter, useTitle } from '../components/ui'
import { eras, events } from '../content/history'
import type { EventCategory, HistoryEvent } from '../content/types'
import { NotFound } from '../App'

const cats: EventCategory[] = ['Constitutional', 'Electoral', 'Party politics', 'Economic policy', 'Social movement', 'Conflict and security']

/** Density strip: every event on one axis, so clusters of crisis and calm stand out. */
function Strip({ list, on, pick }: { list: HistoryEvent[]; on?: string; pick: (id: string) => void }) {
  const [ref, w] = useWidth(1000)
  const y0 = 1940, y1 = 2028, m = 8
  const x = (y: number) => m + ((Math.max(y, y0) - y0) / (y1 - y0)) * (w - 2 * m)
  const seen = new Map<number, number>()
  const dots = list.filter((e) => e.year >= y0).map((e) => { const k = Math.round(x(e.year) / 11); const n = seen.get(k) ?? 0; seen.set(k, n + 1); return { e, n } })
  const H = 34 + Math.max(1, ...seen.values()) * 13
  return (
    <div ref={ref} className="plot strip"><svg width={w} height={H} role="group" aria-label="Events by year since 1940">
      <line className="base" x1={m} x2={w - m} y1={H - 22} y2={H - 22} />
      {(w < 560 ? [1940, 1960, 1980, 2000, 2020] : [1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020]).map((t) => <text key={t} x={x(t)} y={H - 5} textAnchor={t === 1940 ? 'start' : 'middle'}>{t}</text>)}
      {dots.map(({ e, n }) => <circle key={e.id} cx={Math.round(x(e.year) / 11) * 11} cy={H - 30 - n * 13} r="5" className={`sdot${e.major ? ' major' : ''}${e.id === on ? ' on' : ''}`} tabIndex={-1} onClick={() => pick(e.id)}><title>{e.title}, {e.year}</title></circle>)}
    </svg></div>
  )
}

export default function History() {
  const { id } = useParams()
  const go = useNavigate()
  const [q, setQ] = useState(''), [cat, setCat] = useState('All')
  const cur = events.find((e) => e.id === id)
  useTitle(cur ? cur.title : 'History timeline')
  const list = useMemo(() => events.filter((e) => (cat === 'All' || e.category === cat) && `${e.title} ${e.year} ${e.summary} ${e.actors.join(' ')}`.toLowerCase().includes(q.trim().toLowerCase())), [q, cat])
  useLayoutEffect(() => { if (id) document.getElementById(`ev-${id}`)?.scrollIntoView({ block: 'start' }) }, [id])
  if (id && !cur) return <NotFound what="event" />
  const pick = (e: string) => { if (!list.some((x) => x.id === e)) { setQ(''); setCat('All') } go(e === id ? '/history' : `/history/${e}`, { preventScrollReset: true }) }
  return (
    <div className="wrap page">
      <PageHead title="A political history" lead={`${events.length} events from the residency system to December 2026. Select one for its background, causes, consequences and the arguments about it.`} />
      <div className="controls"><TextFilter label="Search events" value={q} onChange={setQ} placeholder="Name, year or person" /><Select label="Kind of event" value={cat} onChange={setCat} options={[['All', 'All kinds'], ...cats.map((c) => [c, c] as const)]} /></div>
      {list.length > 0 && <Strip list={list} on={id} pick={pick} />}
      {!list.length && <Empty onReset={() => { setQ(''); setCat('All') }}>No event matches. This timeline is selective.</Empty>}
      {eras.map((era) => { const evs = list.filter((e) => e.era === era.name); return evs.length > 0 && (
        <section key={era.name} className="era"><div className="era-head"><h2>{era.name}</h2><p className="muted">{era.span}</p></div>
          <ol className="events">{evs.map((e) => { const open = e.id === id; return (
            <li key={e.id} id={`ev-${e.id}`} className={`${e.major ? 'major' : ''}${open ? ' open' : ''}`}>
              <button type="button" aria-expanded={open} aria-controls={open ? `body-${e.id}` : undefined} onClick={() => pick(e.id)}><span className="ev-date">{e.date}</span><span className="ev-main"><strong>{e.title}</strong><span>{e.summary}</span></span><Icon name={open ? 'minus' : 'plus'} /></button>
              {open && <div className="ev-body" id={`body-${e.id}`}>
                <div className="actions" style={{ marginBottom: 18 }}><SaveButton id={`history/${e.id}`} /><span className="tag tag-plain" style={{ alignSelf: 'center' }}>{e.category}</span></div>
                <h3>Background</h3><p className="prose">{e.background}</p>
                <div className="views" style={{ marginTop: 24 }}><div><h3>Main actors</h3><ul className="bullets">{e.actors.map((a) => <li key={a}>{a}</li>)}</ul></div><div><h3>Causes</h3><ul className="bullets">{e.causes.map((a) => <li key={a}>{a}</li>)}</ul></div><div><h3>Consequences</h3><ul className="bullets">{e.consequences.map((a) => <li key={a}>{a}</li>)}</ul></div></div>
                {e.debate && <><h3 style={{ marginTop: 24 }}>The debate</h3><p className="prose">{e.debate}</p></>}
                <div style={{ marginTop: 32 }}><ReferenceList ids={e.refs} id={`src-${e.id}`} /></div>
                <Related ids={e.related} />
              </div>}
            </li>) })}</ol></section>) })}
      <p className="section muted">Elections in full: <Link to="/elections">Election explorer</Link>. Turning points in depth: <Link to="/cases">Case studies</Link>.</p>
    </div>
  )
}
