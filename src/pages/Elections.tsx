import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Dumbbell } from '../charts/Bars'
import { DataTable, Figure, useTip, useWidth, type TableData } from '../charts/frame'
import { Hemicycle, SeatKey } from '../charts/Hemicycle'
import { LineChart, type Series } from '../charts/LineChart'
import { Icon } from '../components/Icon'
import { Empty, LoadError, Loading, PageHead, Related, Select, Tabs, TextFilter, useTitle } from '../components/ui'
import data from '../data/federal.json'
import { date, num } from '../lib/format'
import { blocName, blocShort, electionName, familyName, familyOf, useSeats, type Bloc, type Election, type Family, type Seat } from '../lib/elections'
import { SeatMap } from '../tools/SeatMap'

const federal = data.federal as Election[]
const SRC = <>Malaysian Election Corpus, data to {date(data.latest)}</>
const views = [['results', 'Results'], ['trends', 'Trends'], ['seats', 'Constituencies'], ['weight', 'Weight of a vote']] as const
type View = (typeof views)[number][0]
export const colour = (k: string) => `var(--c-${familyOf(k)})`
export const blocTable = (e: Election, caption?: string): TableData => ({ caption, head: ['Bloc or party', 'Seats', 'Seat share %', 'Vote share %', 'Votes', 'Candidates'], rows: e.blocs.map((b) => [blocName(b.k), b.seats, +((b.seats / e.seats) * 100).toFixed(1), b.share, num(b.votes), b.contested]) })
export const gapRows = (e: Election) => e.blocs.filter((b) => b.share >= 2 || b.seats >= 5).slice(0, 7).map((b: Bloc) => ({ id: b.k, label: blocShort(b.k), votes: b.share, seats: (b.seats / e.seats) * 100, colour: colour(b.k) }))
export const GapLegend = () => <ul className="legend"><li><svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="var(--ink-2)" strokeWidth="2" /></svg>Share of votes</li><li><svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="var(--ink-2)" /></svg>Share of seats</li></ul>

function Results({ e }: { e: Election }) {
  const top = [...e.blocs].sort((a, b) => b.seats - a.seats)[0], votes = [...e.blocs].sort((a, b) => b.share - a.share)[0]
  const i = federal.indexOf(e), prev = federal[i - 1]
  return (
    <div className="stack">
      <div className="result-top">
        <div><Hemicycle blocs={e.blocs} seats={e.seats} label={electionName(e)} /><SeatKey blocs={e.blocs} /></div>
        <div>
          <p className="result-line">{blocName(top.k)} won {top.seats} of {e.seats} seats with {top.share}% of the vote.{top.seats * 2 <= e.seats ? ' No bloc won a majority.' : top.seats * 3 >= e.seats * 2 ? ' That was more than two-thirds of the House.' : ' That was a majority, but less than two-thirds.'}{votes.k !== top.k && ` ${blocName(votes.k)} won more votes (${votes.share}%).`}</p>
          <dl className="inline-facts"><div><dt>Polling day</dt><dd>{date(e.date)}{e.lastDate !== e.date && <span className="fact-note">Delayed contests to {date(e.lastDate)}</span>}</dd></div><div><dt>Turnout</dt><dd>{e.turnout}%{prev && <span className="fact-note">{e.turnout >= prev.turnout ? 'Up' : 'Down'} from {prev.turnout}%</span>}</dd></div><div><dt>Registered voters</dt><dd>{num(e.electorate)}</dd></div><div><dt>Won without a contest</dt><dd>{e.uncontested} seats</dd></div></dl>
        </div>
      </div>
      <Figure title="Votes against seats" sub="Malaysia elects one MP per seat by simple plurality, so shares of seats and votes can differ widely. Figures at right show the gap in points." legend={<GapLegend />} table={blocTable(e)} source={SRC} note="Blocs with at least 2% of votes or five seats."><Dumbbell rows={gapRows(e)} /></Figure>
      <section><h2 style={{ marginBottom: 14 }}>Parties</h2><DataTable caption={`Parties that won a seat or 0.5% of votes, ${e.date.slice(0, 4)}`} head={['Party', 'Contested with', 'Seats', 'Candidates', 'Vote share %']} rows={e.parties.filter((p) => p.seats || p.share >= 0.5).map((p) => [p.p === 'BEBAS' ? (p.b === 'BEBAS' ? 'Independents' : 'No party listed') : p.p.replace(/-(SBH|SWK|\d)$/, ''), p.b === p.p ? 'Alone' : blocShort(p.b), p.seats, p.contested, p.share])} /></section>
    </div>
  )
}

const fams: Family[] = ['bn', 'ph', 'pn', 'gps', 'sabah']
function Trends() {
  const [m, setM] = useState<'share' | 'seats'>('share')
  const years = federal.map((e) => +e.date.slice(0, 4)), labels = federal.map(electionName)
  const val = (e: Election, f: Family, k: 'share' | 'seats') => { const v = e.blocs.filter((b) => familyOf(b.k) === f).reduce((s, b) => s + (k === 'share' ? b.share : (b.seats / e.seats) * 100), 0); return v ? +v.toFixed(1) : null }
  const series: Series[] = fams.map((f) => ({ id: f, name: { bn: 'Alliance / BN', ph: 'DAP to PH', pn: 'PAS to PN', gps: 'Sarawak', sabah: 'Sabah', other: 'Other' }[f], colour: `var(--c-${f})`, values: federal.map((e) => val(e, f, m)) }))
  const single = (k: 'turnout' | 'electorate'): number[] => federal.map((e) => (k === 'turnout' ? e.turnout : +(e.electorate / 1e6).toFixed(2)))
  return (
    <div className="stack">
      <Figure title={m === 'share' ? 'Share of the national vote, 1955 to 2022' : 'Share of seats, 1955 to 2022'} sub="Successive coalitions are joined into five long-run families so that trends can be read."
        tools={<div style={{ marginBottom: 16 }}><Tabs label="Measure" value={m} onChange={setM} options={[['share', 'Votes'], ['seats', 'Seats']]} /></div>}
        legend={<ul className="legend">{series.map((s) => <li key={s.id}><span className="swatch" style={{ background: s.colour }} />{s.name}</li>)}</ul>}
        table={{ head: ['Election', ...series.map((s) => s.name)], rows: federal.map((e, i) => [electionName(e), ...series.map((s) => s.values[i] ?? '–')]), caption: `${m === 'share' ? 'Vote' : 'Seat'} share, %` }}
        source={SRC} note={<>The families are a simplification. PAS sat inside BN in 1974, within BA in 1999 and 2004, and within PR in 2008 and 2013, so its votes then count with those coalitions. Sarawak and Sabah parties inside BN count with BN until 2018. Independents and small parties are left out. <Link to="/about">Method</Link></>}>
        <LineChart years={years} labels={labels} series={series} max={100} rule={m === 'seats' ? { v: 66.7, t: 'Two-thirds of seats' } : { v: 50, t: 'Half of votes' }} ariaLabel="Lines for five party families over sixteen elections" />
      </Figure>
      <div className="cols">
        <Figure title="Turnout" table={{ head: ['Election', 'Turnout %'], rows: federal.map((e) => [electionName(e), e.turnout]) }} source={SRC}><LineChart years={years} labels={labels} max={100} height={230} series={[{ id: 't', name: 'Turnout', colour: 'var(--navy)', values: single('turnout') }]} ariaLabel="Turnout at each election" /></Figure>
        <Figure title="Registered voters, millions" table={{ head: ['Election', 'Voters, millions'], rows: federal.map((e, i) => [electionName(e), single('electorate')[i]]) }} source={SRC} note="The 2022 jump follows automatic registration and votes at 18."><LineChart years={years} labels={labels} max={24} unit="m" height={230} series={[{ id: 'v', name: 'Voters', colour: 'var(--navy)', values: single('electorate') }]} ariaLabel="Registered voters at each election" /></Figure>
      </div>
    </div>
  )
}

function Constituencies({ e }: { e: Election }) {
  const { data: seats, error, retry } = useSeats(e.id)
  const [sp, setSp] = useSearchParams()
  const [q, setQ] = useState(''), [sort, setSort] = useState('code'), [shown, setShown] = useState(25)
  const state = sp.get('state') ?? 'All', on = sp.get('seat')
  useEffect(() => setShown(25), [q, sort, state, e.id])
  const set = (k: string, v?: string) => setSp((s) => { if (!v || v === 'All') s.delete(k); else s.set(k, v); return s }, { replace: true, preventScrollReset: true })
  const list = useMemo(() => (seats ?? []).filter((s) => (state === 'All' || s.state === state) && `${s.code} ${s.name} ${s.c.map((c) => `${c[0]} ${c[1]}`).join(' ')}`.toLowerCase().includes(q.trim().toLowerCase())).sort((a, b) =>
    sort === 'close' ? (a.uncontested ? 1e9 : a.majority) - (b.uncontested ? 1e9 : b.majority) : sort === 'large' ? b.electors - a.electors : a.code.localeCompare(b.code)), [seats, q, state, sort])
  if (error) return <LoadError message={error} retry={retry} />
  if (!seats) return <Loading what="constituencies" />
  const states = [...new Set(seats.map((s) => s.state))]
  const sel = seats.find((s) => s.code === on)
  const mapped = e.id === 'GE-14' || e.id === 'GE-15'
  return (
    <div className="stack">
      <div><div className="controls"><TextFilter label="Search constituencies" value={q} onChange={setQ} placeholder="Seat, code, candidate or party" /><Select label="State" value={state} onChange={(v) => set('state', v)} options={[['All', 'All states'], ...states.map((s) => [s, s] as const)]} /><Select label="Sort by" value={sort} onChange={setSort} options={[['code', 'Seat number'], ['close', 'Smallest majority'], ['large', 'Most voters']]} /></div>
        {mapped ? <Figure title={`Winners by constituency, ${e.date.slice(0, 4)}`} sub="Large rural seats fill most of the map. Compare it with the seat chart before drawing conclusions. Choose a state to zoom in." source="Boundaries from the Department of Statistics Malaysia. Results from the Malaysian Election Corpus" note="The peninsula and Borneo are drawn at different scales and closer together than they are."
          legend={<ul className="legend">{(['ph', 'pn', 'bn', 'gps', 'sabah', 'other'] as Family[]).map((f) => ({ f, n: seats.filter((s) => (state === 'All' || s.state === state) && familyOf(s.c[0][2]) === f).length })).filter((x) => x.n).map(({ f, n }) => <li key={f}><span className="swatch" style={{ background: `var(--c-${f})` }} />{familyName[f]}<b>{n}</b></li>)}</ul>}>
          <SeatMap seats={seats} state={state} on={on ?? undefined} pick={(c) => set('seat', c)} /></Figure>
          : <p className="muted">Maps are available for 2018 and 2022, which used the same boundaries. Digital boundaries for earlier elections were not available to us.</p>}
      </div>
      <div className="seats-grid">
        <div><p className="count" aria-live="polite">{list.length} constituencies</p>
          {list.length ? <div className="table-scroll" tabIndex={0} role="region" aria-label="Constituencies"><table><thead><tr><th scope="col">Seat</th><th scope="col">Winner</th><th scope="col" className="n">Majority</th><th scope="col" className="n">Voters</th></tr></thead><tbody>{list.slice(0, shown).map((s) => <tr key={s.code} className={s.code === on ? 'on' : undefined}><th scope="row"><button type="button" className="as-link" onClick={() => set('seat', s.code)}>{s.name}</button><span className="fact-note">{s.code}, {s.state}</span></th><td><span className="swatch" style={{ background: colour(s.c[0][2]), marginRight: 7 }} />{s.c[0][1] === 'BEBAS' ? blocShort(s.c[0][2]) : s.c[0][1].replace(/-(SBH|SWK|\d)$/, '')}<span className="fact-note">{s.c[0][0]}</span></td><td className="n">{s.uncontested ? 'No contest' : num(s.majority)}</td><td className="n">{num(s.electors)}</td></tr>)}</tbody></table></div> : <Empty onReset={() => { setQ(''); set('state') }}>No constituency matches.</Empty>}
          {shown < list.length && <button type="button" className="btn" style={{ marginTop: 16 }} onClick={() => setShown(shown + 50)}>Show more</button>}</div>
        <div className="seat-detail" aria-live="polite">{sel ? <SeatCard s={sel} close={() => set('seat')} /> : <p className="muted">Select a constituency to see every candidate.</p>}</div>
      </div>
    </div>
  )
}
function SeatCard({ s, close }: { s: Seat; close: () => void }) {
  return (
    <div><div className="section-head" style={{ marginBottom: 6 }}><h3>{s.name}</h3><button type="button" className="icon-btn" aria-label="Close constituency" onClick={close}><Icon name="close" /></button></div>
      <p className="muted">{s.code}, {s.state}. {num(s.electors)} registered voters{s.turnout != null && `, turnout ${s.turnout}%`}.</p>
      {s.uncontested ? <p style={{ marginTop: 12 }}>{s.c[0][0]} ({s.c[0][1]}) was returned without a contest.</p> : <ul className="cands">{s.c.map((c) => <li key={c[0]}><div><b>{c[0]}</b><span>{c[1] === 'BEBAS' ? (c[2] === 'BEBAS' ? 'Independent' : 'No party listed') : c[1].replace(/-(SBH|SWK|\d)$/, '')}{c[2] !== c[1] && `, ${blocShort(c[2])}`}</span></div><div className="cand-bar" aria-hidden="true"><i style={{ width: `${c[4] ?? 0}%`, background: colour(c[2]) }} /></div><p>{num(c[3])} votes, {c[4]}%</p></li>)}</ul>}
      {!s.uncontested && <p className="muted">Majority {num(s.majority)}.</p>}</div>
  )
}

/** One dot per seat by number of voters: the picture behind malapportionment. */
function Weight({ e }: { e: Election }) {
  const { data: seats, error, retry } = useSeats(e.id)
  const [ref, w] = useWidth(900)
  const tip = useTip()
  if (error) return <LoadError message={error} retry={retry} />
  if (!seats) return <Loading what="constituencies" />
  const by = [...seats].filter((s) => s.electors > 0).sort((a, b) => a.electors - b.electors)
  const small = by[0], big = by.at(-1)!, avg = by.reduce((t, s) => t + s.electors, 0) / by.length
  const half = Math.floor(seats.length / 2) + 1, need = by.slice(0, half).reduce((t, s) => t + s.electors, 0) / by.reduce((t, s) => t + s.electors, 0)
  const max = Math.ceil((big.electors * 1.02) / 10000) * 10000, m = 12, r = w < 560 ? 3 : 4.5
  const x = (v: number) => m + (v / max) * (w - 2 * m)
  const lanes = new Map<number, number>()
  const dots = by.map((s) => { const k = Math.round(x(s.electors) / (r * 2 + 1)), n = lanes.get(k) ?? 0; lanes.set(k, n + 1); return { s, k, n } })
  const H = Math.max(...lanes.values()) * (r * 2 + 1) + 62
  const step = [5000, 10000, 20000, 25000, 50000, 100000].find((t) => max / t <= (w < 560 ? 4 : 7)) ?? 100000
  return (
    <div className="stack">
      <Figure title={`Voters per seat, ${e.date.slice(0, 4)}`} sub={`Each dot is one constituency. If every vote weighed the same, the dots would gather in a narrow pile near ${num(Math.round(avg / 100) * 100)}.`} source={SRC}
        legend={<ul className="legend">{[...new Set(by.map((s) => familyOf(s.c[0][2])))].map((f) => <li key={f}><span className="swatch" style={{ background: `var(--c-${f})` }} />{familyName[f]}</li>)}</ul>}
        table={{ head: ['Seat', 'State', 'Voters', 'Weight of one vote, average = 1'], rows: by.map((s) => [s.name, s.state, num(s.electors), (avg / s.electors).toFixed(2)]), caption: 'Smallest seats first' }}>
        <div ref={ref}><div className="plot" ref={tip.box}><svg width={w} height={H} role="group" aria-label="Distribution of constituency sizes. A table is available.">
          <line className="base" x1={m} x2={w - m} y1={H - 26} y2={H - 26} />
          {Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step).map((t) => <text key={t} x={x(t)} y={H - 8} textAnchor={t ? 'middle' : 'start'}>{t ? `${t / 1000}k` : '0'}</text>)}
          <g className="rule"><line x1={x(avg)} x2={x(avg)} y1={4} y2={H - 26} /><text x={x(avg) + 6} y={14}>Average</text></g>
          {dots.map(({ s, k, n }) => <circle key={s.code} cx={k * (r * 2 + 1)} cy={H - 34 - n * (r * 2 + 1)} r={r} style={{ fill: colour(s.c[0][2]) }} {...tip.bind(<><strong>{s.name}</strong><br />{s.state}<br />{num(s.electors)} voters<br />Won by {blocShort(s.c[0][2])}</>)} />)}
        </svg>{tip.node}</div></div>
      </Figure>
      <div className="views">
        <div><h3>Largest and smallest</h3><p>{big.name} ({big.state}) had {num(big.electors)} voters. {small.name} ({small.state}) had {num(small.electors)}. A vote in {small.name} weighed {(big.electors / small.electors).toFixed(1)} times as much.</p></div>
        <div><h3>A majority of seats</h3><p>The {half} smallest seats, enough for a majority, held {(need * 100).toFixed(0)}% of all registered voters.</p></div>
        <div><h3>Why it is allowed</h3><p>The 1957 Constitution limited size differences. Later amendments removed the limit and allow rural seats to be smaller. <Link to="/dynamics/urban-rural">Read the arguments</Link></p></div>
      </div>
    </div>
  )
}

type Check = { s: 'idle' | 'busy' | 'same' | 'newer' | 'fail'; d?: string }
/** Asks the public corpus whether it holds an election later than our snapshot. */
function Freshness() {
  const [c, setC] = useState<Check>({ s: 'idle' })
  const run = async () => {
    setC({ s: 'busy' })
    try {
      const r = await fetch('https://raw.githubusercontent.com/Thevesh/paper-malaysian-election-corpus/main/data/lookup_dates.csv', { signal: AbortSignal.timeout(9000) })
      if (!r.ok) throw new Error()
      const d = (await r.text()).match(/\d{4}-\d{2}-\d{2}/g)?.sort().at(-1)
      if (!d) throw new Error()
      setC({ s: d > data.latest ? 'newer' : 'same', d })
    } catch { setC({ s: 'fail' }) }
  }
  const text = { idle: `Snapshot covers elections to ${date(data.latest)}.`, busy: 'Checking the source.', same: `Up to date. The source’s latest election is ${date(c.d ?? data.latest)}.`, newer: `The source now has an election on ${date(c.d ?? data.latest)}. This site’s copy is older.`, fail: 'The source could not be reached. This page still works from its own copy.' }[c.s]
  return <p className="fresh"><span aria-live="polite">{text}</span> <button type="button" className="as-link" disabled={c.s === 'busy'} onClick={run}>Check for newer data</button></p>
}

export default function Elections() {
  useTitle('Election explorer')
  const [sp, setSp] = useSearchParams()
  const e = federal.find((x) => x.id === sp.get('ge')) ?? federal.at(-1)!
  const view = (views.find((v) => v[0] === sp.get('view'))?.[0] ?? 'results') as View
  const set = (k: string, v: string) => setSp((s) => { s.set(k, v); if (k === 'ge') s.delete('seat'); return s }, { replace: true, preventScrollReset: true })
  const i = federal.indexOf(e)
  return (
    <div className="wrap page">
      <PageHead title="Election explorer" lead="Sixteen general elections, from the vote before independence to the hung parliament of 2022." actions={<Link className="btn" to="/elections/states">State elections</Link>} />
      <div className="el-bar">
        <Tabs label="View" value={view} onChange={(v) => set('view', v)} options={views} />
        {view !== 'trends' && <div className="el-pick"><button type="button" className="icon-btn" aria-label="Previous election" disabled={!i} onClick={() => set('ge', federal[i - 1].id)}><Icon name="prev" /></button><Select label="Election" hideLabel value={e.id} onChange={(v) => set('ge', v)} options={[...federal].reverse().map((x) => [x.id, electionName(x)] as const)} /><button type="button" className="icon-btn" aria-label="Next election" disabled={i === federal.length - 1} onClick={() => set('ge', federal[i + 1].id)}><Icon name="next" /></button></div>}
      </div>
      {view === 'results' ? <Results e={e} /> : view === 'trends' ? <Trends /> : view === 'seats' ? <Constituencies key={e.id} e={e} /> : <Weight e={e} />}
      <Freshness />
      <Related title="Understand the results" ids={['system/elections', 'dynamics/electoral-behaviour', 'glossary/first-past-the-post', 'monitor/ge16']} />
    </div>
  )
}
