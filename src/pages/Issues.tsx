import { useEffect } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { NotFound } from '../App'
import { Claims, Cite, ReferenceList } from '../components/References'
import { Article, FollowButton, PageHead, Related, SaveButton, Select, StatusTag, statusText, Toc, Updated, useTitle } from '../components/ui'
import { dynamics } from '../content/dynamics'
import { issues, snapshotDate } from '../content/monitor'
import type { Issue, Status } from '../content/types'
import { date, slug } from '../lib/format'
import { markSeen, useStore } from '../lib/store'
import { ArticleLinks, TopicBody } from './System'

const groups = [...new Set(dynamics.map((d) => d.group))]
export function DynamicsHome() {
  useTitle('Dynamics')
  return (
    <div className="wrap page">
      <PageHead title="The forces behind Malaysian politics" lead="Race and religion matter, and so do money, region, institutions, generation and strategy. Each topic sets competing explanations side by side." actions={<Link className="btn btn-solid" to="/monitor">Go to the political monitor</Link>} />
      <div className="cols">{groups.map((g) => <section key={g}><h2 className="h3" style={{ marginBottom: 10 }}>{g}</h2><ul className="rows">{dynamics.filter((d) => d.group === g).map((d) => <li key={d.id}><Link className="row" to={`/dynamics/${d.id}`}><strong>{d.title}</strong><span className="blurb">{d.summary}</span></Link></li>)}</ul></section>)}</div>
    </div>
  )
}
export function DynamicTopic() {
  const { id } = useParams()
  const t = dynamics.find((d) => d.id === id)
  useTitle(t?.title ?? 'Not found')
  if (!t) return <NotFound what="topic" />
  const toc = [...t.sections.map((s) => ({ id: slug(s.h), t: s.h })), { id: 'drivers', t: 'What drives it' }, { id: 'perspectives', t: 'Different views' }, { id: 'sources', t: 'Sources' }]
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Dynamics', '/dynamics']]} title={t.title} lead={t.summary} meta={<Updated d={t.updated} />} actions={<><SaveButton id={`dynamics/${t.id}`} /><FollowButton id={`dynamics/${t.id}`} /></>} />
      <Article rail={<><Toc items={toc} /><ArticleLinks list={t.articles} /></>}>
        <TopicBody t={{ ...t, perspectives: undefined }} />
        <section id="drivers"><h2>What drives it</h2><dl className="deflist">{t.drivers.map((d) => <div key={d.factor}><dt>{d.factor}</dt><dd>{d.how}</dd></div>)}</dl></section>
        {t.perspectives && <section id="perspectives"><h2>Different views</h2><div className="views">{t.perspectives.map((p) => <div key={p.view}><h3>{p.view}</h3><p>{p.case}</p></div>)}</div></section>}
        <ReferenceList ids={t.refs} />
      </Article>
      <Related ids={t.related} />
    </div>
  )
}

const StateTag = ({ s }: { s: Issue['status'] }) => <span className={s === 'Developing' ? 'tag tag-live' : 'tag tag-plain'}>{s}</span>
export function MonitorHome() {
  useTitle('Political monitor')
  const [sp, setSp] = useSearchParams()
  const { followed } = useStore()
  const st = sp.get('status') ?? 'All'
  const mine = Object.keys(followed)
  const list = issues.filter((i) => st === 'All' || (st === 'Following' ? mine.includes(`monitor/${i.id}`) : i.status === st))
  const log = issues.flatMap((i) => i.log.map((l) => ({ ...l, i }))).sort((a, b) => b.d.localeCompare(a.d)).slice(0, 12)
  return (
    <div className="wrap page">
      <PageHead title="Political monitor" lead="Current issues, each set out the same way: what happened, who wants what, why it matters and what to watch. Every statement is labelled by kind." meta={<span>Snapshot of {date(snapshotDate)}. This page is edited by hand and does not update itself.</span>} />
      <section aria-label="How to read the labels"><dl className="labels">{(Object.keys(statusText) as Status[]).map((s) => <div key={s}><dt><StatusTag s={s} /></dt><dd>{statusText[s].about}</dd></div>)}</dl></section>
      <div className="monitor-grid section" style={{ marginTop: 48 }}>
        <section><div className="controls"><Select label="Show" value={st} onChange={(v) => setSp(v === 'All' ? {} : { status: v }, { replace: true })} options={[['All', 'All issues'], ['Following', 'Issues I follow'], ['Developing', 'Developing'], ['Ongoing', 'Ongoing'], ['Stalled', 'Stalled'], ['Settled for now', 'Settled for now']]} /></div>
          <ul className="issue-list">{list.map((i) => <li key={i.id}><div className="issue-top"><StateTag s={i.status} /><span className="muted">Updated {date(i.updated)}</span><FollowButton id={`monitor/${i.id}`} quiet /></div><h2 className="h3"><Link to={`/monitor/${i.id}`}>{i.title}</Link></h2><p>{i.standfirst}</p></li>)}</ul>
          {!list.length && <p className="muted">{st === 'Following' ? 'You are not following any issue yet. Select the bell beside an issue to follow it.' : 'No issue has this status.'}</p>}</section>
        <aside><h2 className="h3">Latest entries</h2><ol className="log">{log.map((l) => <li key={l.i.id + l.d + l.t}><time dateTime={l.d}>{date(l.d, true)}</time><div><p>{l.t}</p><Link className="muted" to={`/monitor/${l.i.id}`}>{l.i.title}</Link></div></li>)}</ol></aside>
      </div>
    </div>
  )
}

export function IssuePage() {
  const { id } = useParams()
  const i = issues.find((x) => x.id === id)
  useTitle(i?.title ?? 'Not found')
  useEffect(() => { if (i) markSeen(`monitor/${i.id}`) }, [i])
  if (!i) return <NotFound what="issue" />
  const toc = [['happened', 'What happened'], ['actors', 'Who is involved'], ['context', 'Historical context'], ['implications', 'Implications'], ['scenarios', 'Scenarios'], ['watch', 'What to watch'], ...(i.log.length ? [['log', 'Timeline']] : []), ['unknown', 'What we do not know'], ['sources', 'Sources']].map(([a, t]) => ({ id: a, t }))
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Monitor', '/monitor']]} title={i.title} lead={i.standfirst} meta={<><StateTag s={i.status} /><span>Opened {date(i.opened)}</span><span>Updated <time dateTime={i.updated}>{date(i.updated)}</time></span></>} actions={<><FollowButton id={`monitor/${i.id}`} /><SaveButton id={`monitor/${i.id}`} /></>} />
      <Article rail={<><Toc items={toc} /><p className="muted">Static snapshot. Check the linked sources for later developments.</p></>}>
        <section id="happened"><h2>What happened</h2><Claims list={i.happened} /></section>
        <section id="actors"><h2>Who is involved and what they want</h2><p className="muted" style={{ marginBottom: 14 }}>Interests are our reading of statements and position, labelled as analysis.</p><dl className="deflist">{i.actors.map((a) => <div key={a.name}><dt>{a.name}</dt><dd>{a.interest}</dd></div>)}</dl></section>
        <section id="context"><h2>Historical context</h2><Claims list={i.context} /></section>
        <section id="implications"><h2>Implications</h2><Claims list={i.implications} /></section>
        <section id="scenarios"><h2>Scenarios</h2><p style={{ marginBottom: 16 }}><StatusTag s="projection" /> <span className="muted">Possibilities, in no order of likelihood.</span></p><div className="views">{i.scenarios.map((s) => <div key={s.name}><h3>{s.name}</h3><p>{s.text}</p><p><b>Signs:</b> {s.signs}</p></div>)}</div></section>
        <section id="watch"><h2>What to watch</h2><ul className="prose bullets">{i.watch.map((w) => <li key={w}>{w}</li>)}</ul></section>
        {i.log.length > 0 && <section id="log"><h2>Timeline</h2><ol className="log">{[...i.log].reverse().map((l) => <li key={l.d + l.t}><time dateTime={l.d}>{date(l.d, true)}</time><p>{l.t} <Cite ids={l.refs} /></p></li>)}</ol></section>}
        <section id="unknown"><h2>What we do not know</h2><ul className="prose bullets">{i.unknown.map((w) => <li key={w}>{w}</li>)}</ul></section>
        <ReferenceList ids={i.refs} />
      </Article>
      <Related ids={i.related} />
    </div>
  )
}
