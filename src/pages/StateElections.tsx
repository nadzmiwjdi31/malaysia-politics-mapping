import { Link, useSearchParams } from 'react-router-dom'
import { Dumbbell } from '../charts/Bars'
import { Figure, Legend } from '../charts/frame'
import { Hemicycle, SeatKey } from '../charts/Hemicycle'
import { PageHead, Related, Select, useTitle } from '../components/ui'
import data from '../data/states.json'
import { blocName, blocShort, familyName, type Election, type Family } from '../lib/elections'
import { date, num } from '../lib/format'
import { blocTable, colour, GapLegend, gapRows } from './Elections'

const states = data.states as { state: string; elections: Election[] }[]
export default function StateElections() {
  useTitle('State elections')
  const [sp, setSp] = useSearchParams()
  const s = states.find((x) => x.state === sp.get('state')) ?? states.find((x) => x.state === 'Sarawak')!
  const e = s.elections.find((x) => x.id === sp.get('se')) ?? s.elections.at(-1)!
  const latest = states.map((x) => ({ state: x.state, e: x.elections.at(-1)! })).sort((a, b) => b.e.date.localeCompare(a.e.date))
  const top = [...e.blocs].sort((a, b) => b.seats - a.seats)[0]
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Elections', '/elections']]} title="State elections" lead="Thirteen assemblies, each with its own politics. Four of them voted in 2026." />
      <section><h2 style={{ marginBottom: 14 }}>The latest result in every state</h2><Legend items={(['ph', 'pn', 'bn', 'gps', 'sabah', 'other'] as Family[]).map((f) => ({ f, t: familyName[f] }))} />
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Latest state results"><table style={{ minWidth: 720 }}><thead><tr><th scope="col">State</th><th scope="col">Date</th><th scope="col">Largest bloc</th><th scope="col">Seats by bloc</th><th scope="col" className="n">Turnout</th></tr></thead><tbody>{latest.map(({ state, e: x }) => { const bs = [...x.blocs].filter((b) => b.seats).sort((a, b) => b.seats - a.seats); return (
          <tr key={state} className={state === s.state ? 'on' : undefined}><th scope="row"><button type="button" className="as-link" onClick={() => { setSp({ state }, { replace: true, preventScrollReset: true }); document.getElementById('state')?.scrollIntoView() }}>{state}</button></th><td style={{ whiteSpace: 'nowrap' }}>{date(x.date, true)}</td><td>{blocShort(bs[0].k)}, {bs[0].seats} of {x.seats}</td>
            <td><span className="seatbar" role="img" aria-label={bs.map((b) => `${blocShort(b.k)} ${b.seats}`).join(', ')}>{bs.map((b) => <i key={b.k} style={{ flexGrow: b.seats, background: colour(b.k) }} title={`${blocName(b.k)} ${b.seats}`} />)}</span></td><td className="n">{x.turnout}%</td></tr>) })}</tbody></table></div></section>
      <section className="section" id="state" style={{ scrollMarginTop: 130 }}>
        <div className="section-head"><h2>{s.state}, {e.date.slice(0, 4)}</h2></div>
        <div className="controls"><Select label="State" value={s.state} onChange={(v) => setSp({ state: v }, { replace: true, preventScrollReset: true })} options={states.map((x) => [x.state, x.state] as const)} /><Select label="Election" value={e.id} onChange={(v) => setSp({ state: s.state, se: v }, { replace: true, preventScrollReset: true })} options={[...s.elections].reverse().map((x) => [x.id, date(x.date)] as const)} /></div>
        <div className="result-top"><div><Hemicycle blocs={e.blocs} seats={e.seats} label={`${s.state} ${e.date.slice(0, 4)}`} /><SeatKey blocs={e.blocs} /></div>
          <div><p className="result-line">{blocName(top.k)} won {top.seats} of {e.seats} seats with {top.share}% of the vote.{top.seats * 2 <= e.seats && ' No bloc won a majority.'}</p><dl className="inline-facts"><div><dt>Turnout</dt><dd>{e.turnout}%</dd></div><div><dt>Registered voters</dt><dd>{num(e.electorate)}</dd></div><div><dt>Won without a contest</dt><dd>{e.uncontested}</dd></div></dl></div></div>
        <div style={{ marginTop: 48 }}><Figure title="Votes against seats" legend={<GapLegend />} table={blocTable(e)} source={`Malaysian Election Corpus, data to ${date(data.latest)}`} note="Blocs with at least 2% of votes or five seats. Vote shares leave out seats without a contest."><Dumbbell rows={gapRows(e)} /></Figure></div>
      </section>
      <section className="section"><h2 style={{ marginBottom: 14 }}>{s.state} since {s.elections[0].date.slice(0, 4)}</h2>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="State election history"><table style={{ minWidth: 620 }}><thead><tr><th scope="col">Year</th><th scope="col">Largest bloc</th><th scope="col">Seats by bloc</th><th scope="col" className="n">Vote share</th></tr></thead><tbody>{[...s.elections].reverse().map((x) => { const bs = [...x.blocs].filter((b) => b.seats).sort((a, b) => b.seats - a.seats); return <tr key={x.id} className={x === e ? 'on' : undefined}><th scope="row"><button type="button" className="as-link" onClick={() => setSp({ state: s.state, se: x.id }, { replace: true, preventScrollReset: true })}>{x.date.slice(0, 4)}</button></th><td>{blocShort(bs[0].k)}, {bs[0].seats} of {x.seats}</td><td><span className="seatbar" role="img" aria-label={bs.map((b) => `${blocShort(b.k)} ${b.seats}`).join(', ')}>{bs.map((b) => <i key={b.k} style={{ flexGrow: b.seats, background: colour(b.k) }} />)}</span></td><td className="n">{bs[0].share}%</td></tr> })}</tbody></table></div></section>
      <p className="section muted">For national patterns see the <Link to="/elections?view=trends">federal trends</Link>.</p>
      <Related ids={['system/states', 'monitor/ge16', 'monitor/negeri-sembilan', 'dynamics/federal-state-tensions']} />
    </div>
  )
}
