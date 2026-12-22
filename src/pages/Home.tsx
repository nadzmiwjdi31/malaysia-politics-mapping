import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import data from '../data/federal.json'
import { Hemicycle, SeatKey } from '../charts/Hemicycle'
import { Icon } from '../components/Icon'
import { sections } from '../components/Shell'
import type { Term } from '../content/types'
import { entry, hrefOf, index } from '../lib/index'
import type { Election } from '../lib/elections'
import { useStore } from '../lib/store'
import { FollowButton, SaveButton } from '../components/ui'

const federal = data.federal as Election[]
const captions: Record<string, string> = {
  'GE-00': 'The first federal election. The Alliance takes all but one seat, and with it the mandate to negotiate independence.',
  'GE-01': 'The first election after independence. PAS wins in the north-east and the Socialist Front in the cities.',
  'GE-02': 'Held during Confrontation with Indonesia. The Alliance recovers ground.',
  'GE-03': 'The Alliance keeps a majority but loses votes and Penang. Violence follows three days later in Kuala Lumpur.',
  'GE-04': 'Barisan Nasional’s first election, with most former rivals inside the coalition.',
  'GE-05': 'PAS is out of the coalition and loses heavily.',
  'GE-06': 'Mahathir’s first election as prime minister.',
  'GE-07': 'BN wins widely in a recession. DAP has its best result to that date.',
  'GE-08': 'After UMNO’s split, two linked opposition pacts contest nationally for the first time.',
  'GE-09': 'Years of fast growth bring BN 65% of the vote.',
  'GE-10': 'Reformasi. PAS surges, but BN keeps two-thirds of the seats.',
  'GE-11': 'BN’s largest win, six months after Abdullah Badawi takes over.',
  'GE-12': 'BN loses its two-thirds majority and five states.',
  'GE-13': 'Pakatan Rakyat wins more votes. BN wins more seats.',
  'GE-14': 'Pakatan Harapan wins. The first change of federal government since independence.',
  'GE-15': 'Malaysia’s first hung parliament. No bloc reaches 112.',
}
const about: Record<string, string> = {
  '/system': 'Who holds power, how laws pass, how a prime minister is chosen', '/parties': '26 profiles, comparison, coalition tracker',
  '/ideologies': 'Sixteen traditions and a two-axis compass', '/leaders': 'Records, styles and disputes, from the Tunku to today',
  '/dynamics': 'Eighteen forces that shape outcomes', '/monitor': 'Current issues, with fact and opinion kept apart',
  '/elections': 'Every general election since 1955, seat by seat', '/history': 'Events with causes, consequences and debates',
  '/library': 'Books, thinkers and sourced quotations', '/research': '122 sources with APA citations',
}

export default function Home() {
  const [at, setAt] = useState(federal.length - 1)
  const e = federal[at]
  const [terms, setTerms] = useState<Term[]>()
  const { steps } = useStore()
  useEffect(() => { document.title = 'Peta Politik: an observatory of Malaysian politics' }, [])
  useEffect(() => { import('../content/glossary').then((m) => setTerms(m.terms)).catch(() => setTerms([])) }, [])
  // The same concept all day for every reader, changing at local midnight.
  const now = new Date()
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5)
  const term = terms?.length ? terms[(day * 31) % terms.length] : undefined
  const lead = entry('monitor/bn-withdrawal')!
  const issues = index.filter((i) => i.k === 'Monitor' && i.id !== lead.id).slice(0, 5)
  const paths = index.filter((i) => i.k === 'Pathway')
  const study = index.filter((i) => i.k === 'Case study')
  return (
    <>
      <section className="wrap hero">
        <div className="hero-text">
          <h1>An observatory of Malaysian politics</h1>
          <p className="lead">Institutions, parties, ideas and elections, explained with sources. Drag through 67 years of parliaments to see how power has moved.</p>
          <button type="button" className="hero-search" onClick={() => dispatchEvent(new Event('open-search'))}><Icon name="search" size={20} /><span>Search the whole site</span></button>
          <p className="hero-try">Try <Link to="/parties/pas">PAS</Link>, <Link to="/glossary/royal-discretion">royal discretion</Link>, <Link to="/history/may-1969">May 1969</Link> or <Link to="/dynamics/patronage">patronage</Link></p>
        </div>
        <div className="hero-chart">
          <Hemicycle blocs={e.blocs} seats={e.seats} label={`Dewan Rakyat after the ${e.date.slice(0, 4)} election`} />
          <SeatKey blocs={e.blocs} max={6} />
          <div className="scrub">
            <button type="button" className="icon-btn" aria-label="Previous election" disabled={at === 0} onClick={() => setAt(at - 1)}><Icon name="prev" /></button>
            <div className="scrub-track">
              <input type="range" min={0} max={federal.length - 1} value={at} onChange={(x) => setAt(+x.target.value)} aria-label="Choose an election" aria-valuetext={e.date.slice(0, 4)} />
              <div className="scrub-years" aria-hidden="true">{federal.map((f, i) => <span key={f.id} className={i === at ? 'on' : undefined}>’{f.date.slice(2, 4)}</span>)}</div>
            </div>
            <button type="button" className="icon-btn" aria-label="Next election" disabled={at === federal.length - 1} onClick={() => setAt(at + 1)}><Icon name="next" /></button>
          </div>
          <p className="hero-cap" aria-live="polite"><strong>{e.date.slice(0, 4)}</strong> {captions[e.id]} <Link to={`/elections?ge=${e.id}`}>Explore this election</Link></p>
        </div>
      </section>

      <section className="band"><div className="wrap lead-grid">
        <div className="lead-story">
          <p className="lead-meta"><span className="tag tag-live">Developing</span><span className="muted">Snapshot of 22 December 2026</span></p>
          <h2><Link to={hrefOf(lead)}>{lead.t}</Link></h2>
          <p className="prose">BN’s chairman announced on 21 December that the coalition had lost confidence in the prime minister. The government says it keeps a majority. See what is verified, what each side claims and what to watch.</p>
          <div className="actions"><Link className="btn btn-solid" to={hrefOf(lead)}>Read the briefing</Link><FollowButton id={lead.id} /></div>
        </div>
        <div>
          <h3>Also on the monitor</h3>
          <ul className="plain-links">{issues.map((i) => <li key={i.id}><Link to={hrefOf(i)}>{i.t}</Link></li>)}</ul>
          <Link className="link-btn" to="/monitor">All monitored issues<Icon name="arrow" size={15} /></Link>
        </div>
      </div></section>

      <section className="wrap section">
        <h2>Explore the observatory</h2>
        <ul className="contents">{sections.map(([to, t]) => <li key={to}><Link to={to}><strong>{t}</strong><span>{about[to]}</span></Link></li>)}</ul>
      </section>

      <section className="wrap section home-two">
        <div className="concept">
          <h2>Concept of the day</h2>
          {term ? <>
            <p className="concept-term"><Link to={`/glossary/${term.id}`}>{term.term}</Link>{term.malay && <i lang="ms">{term.malay}</i>}</p>
            <p className="prose">{term.def}</p>
            {term.example && <p className="prose concept-eg"><span>In Malaysia</span>{term.example}</p>}
            <SaveButton id={`glossary/${term.id}`} />
          </> : <p className="muted">{terms ? 'The glossary could not be loaded.' : 'Loading today’s concept'}</p>}
        </div>
        <div>
          <div className="section-head"><h2>Learning pathways</h2></div>
          <ul className="rows">{paths.map((p) => { const done = steps[p.id.split('/')[1]]?.length ?? 0; return (
            <li key={p.id}><Link className="row" to={hrefOf(p)}><strong>{p.t}</strong><span className="blurb">{p.b}</span>{done > 0 && <span className="side">{done} done</span>}</Link></li>) })}</ul>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>Case studies</h2><Link className="link-btn" to="/cases">All case studies<Icon name="arrow" size={15} /></Link></div>
        <ul className="case-qs">{study.map((c) => <li key={c.id}><Link to={hrefOf(c)}><strong>{c.b}</strong><span>{c.t}</span></Link></li>)}</ul>
      </section>
    </>
  )
}
