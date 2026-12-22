import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { NotFound } from '../App'
import { Icon } from '../components/Icon'
import { ReferenceList } from '../components/References'
import { Article, Empty, PageHead, Related, SaveButton, Select, Tabs, TextFilter, Toc, Updated, useTitle } from '../components/ui'
import { billStages, constitution, electionSteps, institutions, pmPaths, powers, systemTopics } from '../content/system'
import type { Topic } from '../content/types'
import { slug } from '../lib/format'
import { InstitutionMap } from '../tools/InstitutionMap'
import { MajorityCalculator } from '../tools/MajorityCalculator'
import { Stepper } from '../tools/Stepper'

const groups = [...new Set(systemTopics.map((t) => t.group))]

export function SystemHome() {
  useTitle('Political system')
  return (
    <div className="wrap page">
      <PageHead title="Malaysia’s political system" lead="A federation of thirteen states under a rotating monarchy, governed by whoever holds the confidence of an elected lower house." />
      <section aria-labelledby="map">
        <div className="section-head"><h2 id="map">Who holds power over whom</h2><p>Select an institution to see what it does, where its authority comes from and which others it can check.</p></div>
        <InstitutionMap />
      </section>
      <section className="section">
        <h2>Topics</h2>
        <div className="cols">{groups.map((g) => (
          <div key={g}><h3 style={{ marginBottom: 10 }}>{g}</h3><ul className="rows">{systemTopics.filter((t) => t.group === g).map((t) => <li key={t.id}><Link className="row" to={`/system/${t.id}`}><strong>{t.title}</strong><span className="blurb">{t.summary}</span></Link></li>)}</ul></div>
        ))}
          <div><h3 style={{ marginBottom: 10 }}>The text itself</h3><ul className="rows"><li><Link className="row" to="/system/constitution"><strong>Constitution browser</strong><span className="blurb">{constitution.length} key articles in plain language, with links to the official text.</span></Link></li></ul></div>
        </div>
      </section>
    </div>
  )
}

/** Interactive tools that belong to a topic page. */
const toolFor: Record<string, { t: string; el: () => React.ReactNode }> = {
  lawmaking: { t: 'Follow a bill', el: () => <Stepper label="Stages of a bill" steps={billStages.map((s) => ({ id: s.id, t: s.name, where: s.where, d: s.what, extra: [['Usual time', s.time], ['Where it can fail', s.fail]] }))} /> },
  'prime-minister-cabinet': { t: 'How a prime minister is chosen', el: () => <><PmPaths /><MajorityCalculator /></> },
  elections: { t: 'From dissolution to a result', el: () => <Stepper label="Stages of an election" steps={electionSteps.map((s) => ({ id: slug(s.t), t: s.t, where: s.when, d: s.d }))} /> },
  'federal-state': { t: 'Who decides what', el: () => <Powers /> },
  'separation-of-powers': { t: 'The checks, mapped', el: () => <InstitutionMap /> },
}

export function TopicBody({ t, tool }: { t: Topic; tool?: { t: string; el: () => React.ReactNode } }) {
  return (
    <>
      {t.sections.map((s) => <section key={s.h} id={slug(s.h)}><h2>{s.h}</h2><div className="prose">{s.p.map((p, i) => <p key={i}>{p}</p>)}</div></section>)}
      {tool && <section id="tool"><h2>{tool.t}</h2>{tool.el()}</section>}
      {t.perspectives && <section id="perspectives"><h2>Different views</h2><div className="views">{t.perspectives.map((p) => <div key={p.view}><h3>{p.view}</h3><p>{p.case}</p></div>)}</div></section>}
    </>
  )
}
export function ArticleLinks({ list }: { list?: string[] }) {
  if (!list?.length) return null
  return <div><h2 className="h4" style={{ marginBottom: 8 }}>In the Constitution</h2><ul className="rail-links">{list.map((n) => { const a = constitution.find((x) => x.n === n)!; return <li key={n}><Link to={`/system/constitution?article=${n}`}>Article {n}: {a.title}</Link></li> })}</ul></div>
}

export function SystemTopic() {
  const { id } = useParams()
  const t = systemTopics.find((x) => x.id === id)
  useTitle(t?.title ?? 'Not found')
  if (!t) return <NotFound what="topic" />
  const tool = toolFor[t.id]
  const toc = [...t.sections.map((s) => ({ id: slug(s.h), t: s.h })), ...(tool ? [{ id: 'tool', t: tool.t }] : []), ...(t.perspectives ? [{ id: 'perspectives', t: 'Different views' }] : []), { id: 'sources', t: 'Sources' }]
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Political system', '/system']]} title={t.title} lead={t.summary} meta={<Updated d={t.updated} />} actions={<SaveButton id={`system/${t.id}`} />} />
      <Article rail={<><Toc items={toc} /><ArticleLinks list={t.articles} /></>}>
        <TopicBody t={t} tool={tool} />
        <ReferenceList ids={t.refs} />
      </Article>
      <Related ids={t.related} />
    </div>
  )
}

function PmPaths() {
  const [on, setOn] = useState(pmPaths[0].id)
  const p = pmPaths.find((x) => x.id === on)!
  return (
    <div className="tool">
      <Tabs label="Situation" value={on} onChange={setOn} options={pmPaths.map((x) => [x.id, x.situation] as const)} />
      <ol className="path">{p.steps.map((s) => <li key={s.t}><strong>{s.t}</strong><p>{s.d}</p></li>)}</ol>
      <p className="path-eg">{p.example} <Link to={p.link}>Read the example</Link></p>
    </div>
  )
}
function Powers() {
  const [list, setList] = useState('All')
  const [q, setQ] = useState('')
  const rows = powers.filter((p) => (list === 'All' || p.list === list) && `${p.subject} ${p.note}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="tool">
      <div className="controls"><TextFilter label="Find a subject" value={q} onChange={setQ} placeholder="For example land or health" /><Select label="List in the Ninth Schedule" value={list} onChange={setList} options={[['All', 'All lists'], ['Federal', 'Federal'], ['State', 'State'], ['Concurrent', 'Concurrent'], ['Sabah & Sarawak', 'Sabah and Sarawak supplement']]} /></div>
      {rows.length ? <div className="table-scroll" tabIndex={0} role="region" aria-label="Division of powers"><table><thead><tr><th scope="col">Subject</th><th scope="col">Decided by</th><th scope="col">Note</th></tr></thead><tbody>{rows.map((p) => <tr key={p.subject}><th scope="row">{p.subject}</th><td style={{ whiteSpace: 'nowrap' }}>{p.list === 'Concurrent' ? 'Both' : p.list}</td><td>{p.note}</td></tr>)}</tbody></table></div>
        : <Empty onReset={() => { setQ(''); setList('All') }}>No subject matches. The table summarises the Ninth Schedule and does not list every item.</Empty>}
    </div>
  )
}

export function Constitution() {
  useTitle('Constitution browser')
  const [sp, setSp] = useSearchParams()
  const [q, setQ] = useState('')
  const theme = sp.get('theme') ?? 'All', open = sp.get('article')
  const themes = [...new Set(constitution.map((a) => a.theme))]
  const list = useMemo(() => constitution.filter((a) => (theme === 'All' || a.theme === theme) && `article ${a.n} ${a.title} ${a.plain} ${a.why}`.toLowerCase().includes(q.toLowerCase())), [theme, q])
  const a = list.find((x) => x.n === open) ?? list[0]
  const pick = (n: string) => setSp((s) => { s.set('article', n); return s }, { replace: true })
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Political system', '/system']]} title="The Constitution, article by article" lead="Plain-language summaries of the provisions that matter most in politics. They are explanations, not legal advice. Check wording against the official text." />
      <div className="controls">
        <TextFilter label="Search articles" value={q} onChange={setQ} placeholder="Number, title or topic" />
        <Select label="Theme" value={theme} onChange={(v) => setSp((s) => { if (v === 'All') s.delete('theme'); else s.set('theme', v); s.delete('article'); return s }, { replace: true })} options={[['All', 'All themes'], ...themes.map((t) => [t, t] as const)]} />
      </div>
      {a ? (
        <div className="split">
          <ul className="split-list" aria-label="Articles">{list.map((x) => <li key={x.n}><button type="button" aria-current={x.n === a.n || undefined} onClick={() => pick(x.n)}><b>{x.n}</b><span>{x.title}</span></button></li>)}</ul>
          <article className="split-main" aria-live="polite">
            <h2>Article {a.n}: {a.title}</h2>
            <p className="prose">{a.plain}</p>
            <h3>Why it matters</h3><p className="prose">{a.why}</p>
            {a.note && <><h3>Note</h3><p className="prose">{a.note}</p></>}
            <p className="muted">{a.theme}. Summary by this site, December 2026.</p>
            <div className="actions"><a className="btn" href="https://lom.agc.gov.my/" target="_blank" rel="noreferrer"><Icon name="external" />Official text, Laws of Malaysia</a><SaveButton id={`article/${a.n}`} /></div>
          </article>
        </div>
      ) : <Empty onReset={() => { setQ(''); setSp({}, { replace: true }) }}>No article matches. This page covers {constitution.length} articles and not the whole Constitution.</Empty>}
    </div>
  )
}
export const institutionCount = institutions.length
