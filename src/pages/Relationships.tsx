import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, type SimulationNodeDatum } from 'd3-force'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DataTable, Figure, useTip, useWidth } from '../charts/frame'
import { hasSymbol, PartySymbol, symbolSrc } from '../components/PartySymbol'
import { PageHead, Select, useTitle } from '../components/ui'
import { coalitions, governments, parties, partyLinks } from '../content/parties'
import type { PartyLink } from '../content/types'
import data from '../data/federal.json'
import type { Election } from '../lib/elections'

const NOW = 2026
const byId = new Map(parties.map((p) => [p.id, p]))
const coal = new Map(coalitions.map((c) => [c.id, c]))
const types: Record<PartyLink['type'], string> = { ally: 'Allies now', former: 'Former allies', split: 'Splits', merger: 'Mergers', rival: 'Rivals' }
/** The coalition a party belonged to in a given year. The latest one wins when two overlap. */
const inYear = (id: string, y: number) => byId.get(id)!.memberships.filter((m) => m.from <= y && (m.to ?? 9999) >= y).at(-1)
const colourNow = (id: string) => { const m = byId.get(id)!.memberships.find((x) => x.to == null); return `var(--c-${m ? coal.get(m.c)!.colour : 'other'})` }

interface N extends SimulationNodeDatum { id: string }
const W = 900, H = 600
function place() {
  const anchor: Record<string, [number, number]> = { bn: [0.36, 0.3], ph: [0.2, 0.68], pn: [0.62, 0.24], gps: [0.78, 0.72], sabah: [0.52, 0.8], other: [0.84, 0.3] }
  const nodes: N[] = parties.map((p, i) => ({ id: p.id, x: W / 2 + Math.cos(i) * 200, y: H / 2 + Math.sin(i) * 150 }))
  const at = (n: N) => { const m = byId.get(n.id)!.memberships.find((x) => x.to == null); return anchor[m ? coal.get(m.c)!.colour : byId.get(n.id)!.region === 'National' ? 'other' : byId.get(n.id)!.region === 'Sabah' ? 'sabah' : 'gps'] ?? anchor.other }
  forceSimulation(nodes).force('link', forceLink<N, { source: string; target: string }>(partyLinks.map((l) => ({ source: l.a, target: l.b }))).id((d) => d.id).distance(95).strength(0.12))
    .force('charge', forceManyBody().strength(-260)).force('collide', forceCollide(64)).force('x', forceX<N>((d) => at(d)[0] * W).strength(0.22)).force('y', forceY<N>((d) => at(d)[1] * H).strength(0.26)).stop().tick(400)
  return new Map(nodes.map((n) => [n.id, { x: Math.max(66, Math.min(W - 66, n.x!)), y: Math.max(26, Math.min(H - 26, n.y!)) }]))
}

function Network() {
  const pos = useMemo(place, [])
  const [on, setOn] = useState('umno')
  const [show, setShow] = useState<PartyLink['type'][]>(['ally', 'former', 'split', 'merger', 'rival'])
  const links = partyLinks.filter((l) => show.includes(l.type))
  const mine = links.filter((l) => l.a === on || l.b === on)
  const near = new Set(mine.flatMap((l) => [l.a, l.b]))
  const p = byId.get(on)!
  return (
    <>
      <div className="chips" role="group" aria-label="Kinds of relationship" style={{ marginBottom: 16 }}>{(Object.keys(types) as PartyLink['type'][]).filter((t) => partyLinks.some((l) => l.type === t)).map((t) => <button key={t} type="button" aria-pressed={show.includes(t)} onClick={() => setShow((s) => s.includes(t) ? s.filter((x) => x !== t) : [...s, t])}><svg width="22" height="8" aria-hidden="true"><line x1="0" x2="22" y1="4" y2="4" className={`rel r-${t}`} style={{ stroke: 'currentColor' }} /></svg>{types[t]}</button>)}</div>
      <div className="net">
        <div className="net-plot"><svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Network of party relationships. Select a party for details.">
          {links.map((l) => { const a = pos.get(l.a)!, b = pos.get(l.b)!; return <line key={l.a + l.b + l.type} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={`rel r-${l.type}${mine.includes(l) ? ' on' : ''}`} /> })}
          {parties.map((q) => { const c = pos.get(q.id)!, w = q.abbr.length * 8.8 + 64; return (
            <g key={q.id} className={`pnode${q.id === on ? ' sel' : near.has(q.id) ? ' near' : ' far'}`} role="button" tabIndex={0} aria-pressed={q.id === on} aria-label={q.name} onClick={() => setOn(q.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOn(q.id) } }}>
              <rect x={c.x - w / 2} y={c.y - 15} width={w} height="30" rx="15" style={{ stroke: colourNow(q.id) }} /><image href={symbolSrc(q.id)} x={c.x - w / 2 + 12} y={c.y - 10} width="26" height="20" /><text x={c.x + 17} y={c.y + 5}>{q.abbr}</text>
            </g>) })}
        </svg></div>
        <div className="net-info" aria-live="polite">
          <Select label="Selected party" value={on} onChange={setOn} options={[...parties].sort((a, b) => a.abbr.localeCompare(b.abbr)).map((x) => [x.id, x.abbr] as const)} />
          <div className="net-party"><PartySymbol id={on} size="m" /><p>{p.summary}</p></div>
          <ul className="ties">{mine.map((l) => { const o = byId.get(l.a === on ? l.b : l.a)!; return <li key={l.a + l.b + l.type}><span className="tag tag-plain">{types[l.type]}</span><p><button type="button" className="as-link" onClick={() => setOn(o.id)}>{o.abbr}</button>, {l.year}. {l.note}</p></li> })}{!mine.length && <li><p className="muted">No relationship of the selected kinds is recorded.</p></li>}</ul>
          <Link className="btn" to={`/parties/${on}`}>Open profile</Link>
        </div>
      </div>
    </>
  )
}

const federal = data.federal as Election[]
function Tracker() {
  const [y, setY] = useState(NOW)
  const groups = coalitions.map((c) => ({ c, ps: parties.filter((p) => inYear(p.id, y)?.c === c.id) })).filter((g) => g.ps.length)
  const alone = parties.filter((p) => p.founded <= y && !inYear(p.id, y))
  const gov = governments.findLast((g) => +g.from.slice(-4) <= y)
  const e = federal.findLast((x) => +x.date.slice(0, 4) <= y)
  const marks = [1957, 1974, 1990, 1999, 2008, 2015, 2018, 2020, 2022, 2026]
  return (
    <div className="tracker">
      <div className="tracker-year"><output aria-live="polite">{y}</output>
        <div><input type="range" min={1952} max={NOW} value={y} onChange={(x) => setY(+x.target.value)} aria-label="Year" />
          <div className="chips">{marks.map((m) => <button key={m} type="button" aria-pressed={m === y} onClick={() => setY(m)}>{m}</button>)}</div></div>
      </div>
      <p className="tracker-gov">{gov ? <><strong>In government: {gov.name}</strong> ({gov.pm}). {gov.parties.replace(/\.$/, '')}.</> : <><strong>Before independence.</strong> Britain governed, with an elected Alliance ministry from 1955.</>}{y === 2020 && ' Pakatan Harapan governed until February that year.'}{y === 2018 && ' Barisan Nasional governed until May that year.'}{y === 2022 && ' A BN-led government held office until November that year.'}</p>
      <ul className="coal">{groups.map(({ c, ps }) => (
        <li key={c.id}><h3><span className="swatch" style={{ background: `var(--c-${c.colour})` }} />{c.name}{hasSymbol(c.id) && <PartySymbol id={c.id} />}</h3><p className="muted">{c.note}</p><div className="chips">{ps.map((p) => <Link key={p.id} className="chip" to={`/parties/${p.id}`}><PartySymbol id={p.id} />{p.abbr}</Link>)}</div></li>))}
        <li><h3>Outside any coalition</h3><p className="muted">Independent parties already founded by {y}. Some worked in informal pacts.</p><div className="chips">{alone.length ? alone.map((p) => <Link key={p.id} className="chip" to={`/parties/${p.id}`}><PartySymbol id={p.id} />{p.abbr}</Link>) : <span className="muted">None in our directory</span>}</div></li>
      </ul>
      {e && <p className="muted" style={{ marginTop: 18 }}>Latest general election at that point: {e.date.slice(0, 4)}. {e.blocs.filter((b) => b.seats).slice(0, 4).map((b) => `${b.k === 'PERIKATAN' ? 'Alliance' : b.k} ${b.seats}`).join(', ')} of {e.seats}. <Link to={`/elections?ge=${e.id}`}>See results</Link></p>}
    </div>
  )
}

export function Relationships() {
  useTitle('Party relationships and coalitions')
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Parties', '/parties']]} title="Relationships and coalitions" lead="Malaysian parties rarely stay apart, and rarely stay together. Follow the ties between them, then move through the years." />
      <section><div className="section-head"><h2>Coalition tracker</h2><p>Move the slider to see which parties shared a coalition in any year from 1952 to 2026. Changes within a year show from that year on. Symbols are those registered in November 2026, whichever year you choose.</p></div><Tracker /></section>
      <section className="section"><div className="section-head"><h2>Relationship map</h2><p>Outline colours show the coalition a party belongs to now. Distance has no meaning.</p></div><Network /></section>
      <p className="section muted">Covers the {parties.length} parties in the directory, not every registered party. BN and its federal partners are shown as at 22 December 2026, when BN’s withdrawal from government had been announced.</p>
    </div>
  )
}

export function Evolution() {
  useTitle('Party evolution')
  const [ref, w] = useWidth(900)
  const [region, setRegion] = useState('All')
  const tip = useTip()
  const go = useNavigate()
  const list = parties.filter((p) => region === 'All' || p.region === region).sort((a, b) => a.founded - b.founded)
  const l = w < 600 ? 74 : 134, r = 10, row = 30, y0 = 1945
  const x = (v: number) => l + ((v - y0) / (NOW + 1 - y0)) * (w - l - r)
  const H = list.length * row + 34
  const at = new Map(list.map((p, i) => [p.id, i * row + 40]))
  const splits = partyLinks.filter((k) => (k.type === 'split' || k.type === 'merger') && at.has(k.a) && at.has(k.b))
  const ticks = w < 600 ? [1950, 1970, 1990, 2010] : [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020]
  const events: [number, string][] = [[1957, 'Merdeka'], [1974, 'BN'], [1998, 'Reformasi'], [2018, 'GE14']]
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Parties', '/parties']]} title="How the parties evolved" lead="Each line starts when a party was founded. Coloured stretches show coalition membership, and curved links show splits and mergers." />
      <div className="controls"><Select label="Base" value={region} onChange={setRegion} options={[['All', 'All regions'], ['National', 'National or peninsular'], ['Sabah', 'Sabah'], ['Sarawak', 'Sarawak']]} /></div>
      <Figure title="Party lifelines and coalition membership, 1946 to 2026" sub="Select a party to open its profile."
        legend={<ul className="legend"><li><i className="life-key" />Independent</li>{[['bn', 'Alliance / BN'], ['ph', 'GR, BA, PR, PH'], ['pn', 'APU, GS, PN'], ['gps', 'GPS'], ['sabah', 'Sabah coalitions'], ['other', 'Other pacts']].map(([c, t]) => <li key={c}><i className="life-key" style={{ background: `var(--c-${c})`, height: 10 }} />{t}</li>)}</ul>}
        table={{ head: ['Party', 'Founded', 'Coalitions', 'Splits and mergers'], rows: list.map((p) => [p.abbr, String(p.founded), p.memberships.map((m) => `${m.c} ${m.from}–${m.to ?? 'now'}`).join('; ') || 'None', splits.filter((s) => s.a === p.id || s.b === p.id).map((s) => `${byId.get(s.a === p.id ? s.b : s.a)!.abbr} ${s.year}`).join('; ') || 'None'] ) }}
        note="Founding years follow each party’s own current registration. PKR, for example, dates from the 2003 merger of Keadilan (1999) and Parti Rakyat Malaysia.">
        <div ref={ref}><div className="plot" ref={tip.box}><svg width={w} height={H} role="group" aria-label="Timeline of parties">
          {ticks.map((t) => <g key={t} className="grid"><line x1={x(t)} x2={x(t)} y1={22} y2={H} /><text x={x(t)} y={14} textAnchor="middle">{t}</text></g>)}
          {w > 760 && events.map(([v, t]) => <g key={t} className="rule"><line x1={x(v)} x2={x(v)} y1={22} y2={H} strokeDasharray="2 3" /><text x={x(v) + 4} y={H - 4}>{t}</text></g>)}
          {splits.map((s) => { const yr = parseInt(s.year), a = at.get(s.a)!, b = at.get(s.b)!; return <path key={s.a + s.b} className="split-link" d={`M${x(yr)},${a} C${x(yr) - 22},${a} ${x(yr) - 22},${b} ${x(yr)},${b}`} /> })}
          {list.map((p) => { const cy = at.get(p.id)!; return (
            <g key={p.id} className="life" role="link" tabIndex={0} aria-label={`${p.name}, founded ${p.founded}`} onClick={() => go(`/parties/${p.id}`)} onKeyDown={(e) => e.key === 'Enter' && go(`/parties/${p.id}`)}
              {...tip.bind(<><strong>{p.name}</strong><br />Founded {p.founded}{p.memberships.map((m) => <span key={m.c + m.from}><br />{coal.get(m.c)!.name}, {m.from}–{m.to ?? 'now'}</span>)}</>)}>
              <rect x={0} y={cy - row / 2} width={w} height={row} fill="transparent" />
              <text className="rowlab" x={l - 12} y={cy + 5} textAnchor="end">{p.abbr}</text>{w >= 600 && <image href={symbolSrc(p.id)} x={0} y={cy - 11} width="32" height="22" />}
              <line x1={x(p.founded)} x2={x(NOW + 0.9)} y1={cy} y2={cy} className="lifeline" />
              {p.memberships.map((m) => <rect key={m.c + m.from} x={x(Math.max(m.from, p.founded))} width={Math.max(4, x((m.to ?? NOW + 0.9)) - x(Math.max(m.from, p.founded)) - 2)} y={cy - 5} height="10" rx="3" style={{ fill: `var(--c-${coal.get(m.c)!.colour})` }} />)}
              <circle cx={x(p.founded)} cy={cy} r="4.5" />
            </g>) })}
        </svg>{tip.node}</div></div>
      </Figure>
      <section className="section"><h2>Splits and mergers</h2><DataTable head={['Year', 'Parties', 'What happened']} rows={partyLinks.filter((s) => s.type === 'split' || s.type === 'merger').sort((a, b) => parseInt(a.year) - parseInt(b.year)).map((s) => [s.year, `${byId.get(s.a)!.abbr} and ${byId.get(s.b)!.abbr}`, s.note])} /></section>
    </div>
  )
}
