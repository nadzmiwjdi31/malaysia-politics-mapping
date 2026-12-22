import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { NotFound } from '../App'
import { Columns } from '../charts/Bars'
import { Figure } from '../charts/frame'
import { PartySymbol } from '../components/PartySymbol'
import { ReferenceList } from '../components/References'
import { Article, Empty, PageHead, Related, SaveButton, Select, Tabs, TextFilter, Toc, useTitle } from '../components/ui'
import { dimensions, governments, parties, partyLinks } from '../content/parties'
import type { Dimension, Party } from '../content/types'
import data from '../data/federal.json'
import { date } from '../lib/format'
import { entry } from '../lib/index'
import type { Election } from '../lib/elections'

const federal = data.federal as Election[]
const dims = Object.keys(dimensions) as Dimension[]
const byId = new Map(parties.map((p) => [p.id, p]))
export function record(p: Party) {
  return federal.map((e) => {
    const rows = e.parties.filter((r) => p.data.includes(r.p))
    const sum = (k: 'seats' | 'votes' | 'contested') => rows.reduce((s, r) => s + r[k], 0)
    return { id: e.id, year: e.date.slice(0, 4), of: e.seats, seats: sum('seats'), contested: sum('contested'), share: Math.round((sum('votes') / e.validVotes) * 1000) / 10 }
  }).filter((r) => r.contested > 0)
}
const lastSeats = (p: Party) => record(p).find((r) => r.id === 'GE-15')?.seats

export function PartyDirectory() {
  useTitle('Political parties')
  const [q, setQ] = useState(''), [region, setRegion] = useState('All'), [ideo, setIdeo] = useState('All'), [sort, setSort] = useState('seats')
  const ideos = [...new Set(parties.flatMap((p) => p.ideology))].sort()
  const list = parties.filter((p) => (region === 'All' || p.region === region) && (ideo === 'All' || p.ideology.includes(ideo)) &&
    `${p.name} ${p.abbr} ${p.malay ?? ''} ${p.leader.name} ${p.alignment.coalition} ${p.summary}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => sort === 'name' ? a.abbr.localeCompare(b.abbr) : sort === 'founded' ? a.founded - b.founded : (lastSeats(b) ?? -1) - (lastSeats(a) ?? -1) || a.founded - b.founded)
  const reset = () => { setQ(''); setRegion('All'); setIdeo('All') }
  return (
    <div className="wrap page">
      <PageHead title="Political parties and coalitions" lead="Parties described by what they say, what they have done and who votes for them. No party gets a single left or right label." />
      <ul className="tool-links">
        <li><Link to="/parties/compare"><strong>Compare parties</strong><span>Two to four parties on six questions</span></Link></li>
        <li><Link to="/parties/relationships"><strong>Relationships and coalitions</strong><span>A network, and a tracker you can move through time</span></Link></li>
        <li><Link to="/parties/evolution"><strong>Evolution</strong><span>Splits, mergers and memberships since 1946</span></Link></li>
      </ul>
      <section className="section">
        <h2>Directory</h2>
        <div className="controls">
          <TextFilter label="Search parties" value={q} onChange={setQ} placeholder="Name, abbreviation or leader" />
          <Select label="Base" value={region} onChange={setRegion} options={[['All', 'All regions'], ['National', 'National or peninsular'], ['Sabah', 'Sabah'], ['Sarawak', 'Sarawak']]} />
          <Select label="Ideological current" value={ideo} onChange={setIdeo} options={[['All', 'All currents'], ...ideos.map((i) => [i, entry(`ideologies/${i}`)?.t ?? i] as const)]} />
          <Select label="Sort by" value={sort} onChange={setSort} options={[['seats', 'Seats won at GE15'], ['founded', 'Year founded'], ['name', 'Abbreviation']]} />
        </div>
        <p className="count" aria-live="polite">{list.length} of {parties.length} parties</p>
        {list.length ? <ul className="party-list">{list.map((p) => (
          <li key={p.id}><Link to={`/parties/${p.id}`}><PartySymbol id={p.id} size="m" /><span className="abbr">{p.abbr}</span><span className="pl-main"><strong>{p.name}</strong><span>{p.summary}</span></span><span className="pl-side"><span>{p.alignment.coalition}</span><span>Founded {p.founded}</span><span>{lastSeats(p) == null ? 'Did not contest GE15' : `${lastSeats(p)} seat${lastSeats(p) === 1 ? '' : 's'} at GE15`}</span></span></Link><SaveButton id={`parties/${p.id}`} quiet /></li>))}</ul>
          : <Empty onReset={reset}>No party matches these filters.</Empty>}
      </section>
    </div>
  )
}

/** A range on a 0–10 line. Width is uncertainty and internal disagreement. */
export function RangeTrack({ rows, dim }: { rows: Party[]; dim: Dimension }) {
  const d = dimensions[dim]
  return (
    <div className="range">
      <div className="range-ends"><span>{d.lo}</span><span>{d.hi}</span></div>
      <ul>{rows.map((p) => { const v = p.positions?.[dim]; return (
        <li key={p.id}><b><PartySymbol id={p.id} />{p.abbr}</b>
          {v ? <><span className="range-line" role="img" aria-label={`${p.abbr}: ${v.lo} to ${v.hi} on a scale from 0, ${d.lo.toLowerCase()}, to 10, ${d.hi.toLowerCase()}`}><i style={{ left: `${v.lo * 10}%`, width: `${(v.hi - v.lo) * 10}%` }} /></span><p>{v.why}</p></>
            : <p className="muted">Not placed. We did not find enough evidence.</p>}
        </li>) })}</ul>
    </div>
  )
}

export function PartyProfile() {
  const { id } = useParams()
  const p = byId.get(id ?? '')
  const [m, setM] = useState<'seats' | 'share'>('seats')
  useTitle(p?.abbr ?? 'Not found')
  if (!p) return <NotFound what="party" />
  const rec = record(p)
  const links = partyLinks.filter((l) => l.a === p.id || l.b === p.id)
  const verb = { split: 'Split', merger: 'Merger', ally: 'Allied', former: 'Former ally', rival: 'Rival' }
  const toc = [['background', 'Background'], ['ideas', 'Ideology and principles'], ['policies', 'Policies'], ...(rec.length ? [['record', 'Electoral record']] : []), ['milestones', 'Milestones'], ['support', 'Who supports it'], ['controversies', 'Controversies'], ['ties', 'Relationships'], ['sources', 'Sources']].map(([i, t]) => ({ id: i, t }))
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Parties', '/parties']]} title={<>{p.name}{p.name !== p.abbr && <span className="h1-sub">{p.abbr}</span>}</>} lead={p.summary} mark={<PartySymbol id={p.id} size="l" alt={`Symbol of ${p.abbr}`} />}
        actions={<><SaveButton id={`parties/${p.id}`} /><Link className="btn" to={`/parties/compare?p=${p.id}`}>Compare with others</Link></>} />
      <Article rail={<>
        <dl className="facts">
          {p.malay && <div><dt>Name in Malay</dt><dd lang="ms">{p.malay}</dd></div>}
          <div><dt>Symbol</dt><dd>As registered with the Election Commission<span className="fact-note"><Link to="/research?ref=spr-symbols">List of 28 November 2026</Link></span></dd></div>
          <div><dt>Founded</dt><dd>{p.founded}{p.foundedNote && <span className="fact-note">{p.foundedNote}</span>}</dd></div>
          <div><dt>Founders</dt><dd>{p.founders}</dd></div>
          <div><dt>Current leader</dt><dd>{p.leader.name}<span className="fact-note">{p.leader.role.replace(/\.$/, '')}. {p.leader.confirmed ? 'Verified' : 'Not independently confirmed'} {date(p.leader.asOf)}.{p.leader.note && ` ${p.leader.note}`}</span></dd></div>
          <div><dt>Alignment</dt><dd>{p.alignment.coalition}<span className="fact-note">{p.alignment.note.replace(/([^.])$/, '$1.')} As of {date(p.alignment.asOf)}.</span></dd></div>
        </dl>
        <Toc items={toc} /></>}>
        <section id="background"><h2>Background</h2><div className="prose">{p.background.map((b, i) => <p key={i}>{b}</p>)}</div>
          {p.historicalLeaders.length > 0 && <p className="muted" style={{ marginTop: 14 }}>Leaders over time: {p.historicalLeaders.join(', ')}.</p>}</section>
        <section id="ideas"><h2>Ideology and principles</h2><p className="prose">{p.orientation}</p>
          <p className="chips" style={{ margin: '14px 0 18px' }}>{p.ideology.map((i) => <Link key={i} className="chip" to={`/ideologies/${i}`}>{entry(`ideologies/${i}`)?.t}</Link>)}</p>
          <ul className="prose bullets">{p.principles.map((x) => <li key={x}>{x}</li>)}</ul>
          {p.positions && <details className="more"><summary>Estimated positions on six questions</summary><p className="muted">Editorial estimates from manifestos, record and scholarship. Wider bars mean more uncertainty.</p>{dims.map((d) => <div key={d} className="dim"><h3>{dimensions[d].label}</h3><RangeTrack rows={[p]} dim={d} /></div>)}</details>}
        </section>
        <section id="policies"><h2>Policies</h2><dl className="deflist">{p.policies.map((x) => <div key={x.area}><dt>{x.area}</dt><dd>{x.text}</dd></div>)}</dl></section>
        {rec.length > 0 && <div id="record" className="section"><Figure title={`${p.abbr} at general elections`} sub={m === 'seats' ? 'Seats won. The size of the Dewan Rakyat grew from 52 seats in 1955 to 222.' : 'Share of all valid votes in the country, including seats it did not contest.'}
          tools={<div style={{ marginBottom: 14 }}><Tabs label="Measure" value={m} onChange={setM} options={[['seats', 'Seats'], ['share', 'Vote share']]} /></div>}
          table={{ head: ['Election', 'Contested', 'Won', 'House size', 'Vote share %'], rows: rec.map((r) => [r.year, r.contested, r.seats, r.of, r.share]) }}
          source="Malaysian Election Corpus (2026)" note="Counts candidates listed under this party, whichever coalition logo they used.">
          <Columns ariaLabel={`${p.abbr} ${m}`} unit={m === 'seats' ? ' seats' : '%'} bars={rec.map((r) => ({ id: r.id, label: r.year, value: r[m], tip: <><strong>{r.year}</strong><br />{r.seats} of {r.contested} contested seats won<br />{r.share}% of national vote</> }))} />
        </Figure></div>}
        <section id="milestones"><h2>Milestones</h2><ol className="miles">{p.milestones.map((x) => <li key={x.y + x.t}><b>{x.y}</b><span>{x.t}</span></li>)}</ol></section>
        <section id="support"><h2>Who supports it</h2><p className="prose">{p.support}</p></section>
        <section id="controversies"><h2>Controversies and criticism</h2>{p.controversies.length ? <ul className="prose bullets">{p.controversies.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="prose">None recorded here. That reflects the limits of this page, not a finding.</p>}</section>
        {(links.length > 0 || p.memberships.length > 0) && <section id="ties"><h2>Relationships</h2>
          <ul className="ties">{links.map((l) => { const o = byId.get(l.a === p.id ? l.b : l.a)!; return <li key={l.a + l.b + l.type}><span className="tag tag-plain">{verb[l.type]}</span><p><PartySymbol id={o.id} /><Link to={`/parties/${o.id}`}>{o.abbr}</Link>, {l.year}. {l.note}</p></li> })}</ul>
          {p.memberships.length > 0 && <p className="muted" style={{ marginTop: 14 }}>Coalitions: {p.memberships.map((x) => `${x.c} (${x.from}–${x.to ?? 'now'})`).join(', ')}. <Link to="/parties/relationships">See the tracker</Link></p>}</section>}
        <ReferenceList ids={p.refs} />
      </Article>
      <Related ids={p.related} />
    </div>
  )
}

export function PartyCompare() {
  useTitle('Compare parties')
  const [sp, setSp] = useSearchParams()
  const picked = (sp.get('p') ?? 'pkr,umno,pas').split(',').map((x) => byId.get(x)).filter((x) => !!x).slice(0, 4)
  const set = (ids: string[]) => setSp({ p: ids.join(',') }, { replace: true })
  const flip = (id: string) => { const has = picked.some((p) => p.id === id); set(has ? picked.filter((p) => p.id !== id).map((p) => p.id) : [...picked.map((p) => p.id), id]) }
  const placed = parties.filter((p) => p.positions), others = parties.filter((p) => !p.positions)
  const facts: [string, (p: Party) => React.ReactNode][] = [
    ['Founded', (p) => p.founded], ['Leader', (p) => p.leader.name], ['Alignment', (p) => p.alignment.coalition],
    ['Self-description and currents', (p) => p.orientation],
    ['Economic policy', (p) => p.policies.find((x) => /econom/i.test(x.area))?.text ?? p.policies[0]?.text ?? 'Not recorded'],
    ['Governance and other policy', (p) => p.policies.filter((x) => !/econom/i.test(x.area)).map((x) => <p key={x.area}><b>{x.area}.</b> {x.text}</p>)],
    ['Support', (p) => p.support], ['Seats at GE15', (p) => lastSeats(p) ?? 'Did not contest'],
    ['National vote at GE15', (p) => { const r = record(p).find((x) => x.id === 'GE-15'); return r ? `${r.share}%` : 'None' }],
  ]
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Parties', '/parties']]} title="Compare parties" lead="Choose two to four parties. Positions are shown as ranges, because parties are divided inside and outsiders can be wrong." />
      <fieldset className="picker"><legend>Parties <span className="muted">({picked.length} of 4 selected)</span></legend>
        <div className="chips">{placed.map((p) => { const on = picked.includes(p); return <button key={p.id} type="button" aria-pressed={on} disabled={!on && picked.length >= 4} onClick={() => flip(p.id)}><PartySymbol id={p.id} />{p.abbr}</button> })}</div>
        <details className="more"><summary>More parties, with facts but no estimated positions</summary><div className="chips">{others.map((p) => { const on = picked.includes(p); return <button key={p.id} type="button" aria-pressed={on} disabled={!on && picked.length >= 4} onClick={() => flip(p.id)}><PartySymbol id={p.id} />{p.abbr}</button> })}</div></details>
      </fieldset>
      {picked.length < 2 ? <Empty>Select at least two parties to see a comparison.</Empty> : <>
        <section className="section"><div className="section-head"><h2>Where they stand</h2><p>Editorial estimates based on manifestos, voting and governing records, and scholarship. They are arguments to test, not measurements. <Link to="/about">How we place parties</Link></p></div>
          <div className="dims">{dims.map((d) => <div className="dim" key={d}><h3>{dimensions[d].label}</h3><p className="muted">{dimensions[d].about}</p><RangeTrack rows={picked} dim={d} /></div>)}</div></section>
        <section className="section"><h2>Facts side by side</h2>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Party facts"><table className="cmp" style={{ minWidth: 170 + picked.length * 220 }}><thead><tr><td />{picked.map((p) => <th key={p.id} scope="col"><PartySymbol id={p.id} size="m" /><Link to={`/parties/${p.id}`}>{p.abbr}</Link></th>)}</tr></thead>
            <tbody>{facts.map(([t, f]) => <tr key={t}><th scope="row">{t}</th>{picked.map((p) => <td key={p.id}>{f(p)}</td>)}</tr>)}</tbody></table></div></section>
      </>}
    </div>
  )
}
export { governments }
