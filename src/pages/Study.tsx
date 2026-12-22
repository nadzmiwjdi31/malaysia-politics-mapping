import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { NotFound } from '../App'
import { Icon } from '../components/Icon'
import { Claims, ReferenceList } from '../components/References'
import { Article, Empty, FollowButton, PageHead, Related, SaveButton, Select, TextFilter, Toc, useScrollTo, useTitle } from '../components/ui'
import { cases } from '../content/cases'
import { terms } from '../content/glossary'
import { pathways } from '../content/pathways'
import type { Pathway } from '../content/types'
import { slug } from '../lib/format'
import { entry, hrefOf, index, type Entry } from '../lib/index'
import { search } from '../lib/search'
import { persistent, toggleStep, useStore } from '../lib/store'

const sorted = [...terms].sort((a, b) => a.term.localeCompare(b.term))
export function Glossary() {
  const { id } = useParams()
  useTitle(terms.find((t) => t.id === id)?.term ?? 'Glossary')
  const [q, setQ] = useState('')
  const list = sorted.filter((t) => `${t.term} ${t.malay ?? ''} ${t.def}`.toLowerCase().includes(q.trim().toLowerCase()) || t.id === id && !q)
  const letters = [...new Set(sorted.map((t) => t.term[0].toUpperCase()))]
  useScrollTo(id ? `term-${id}` : null)
  if (id && !terms.some((t) => t.id === id)) return <NotFound what="term" />
  const has = new Set(list.map((t) => t.term[0].toUpperCase()))
  return (
    <div className="wrap page">
      <PageHead title="Glossary" lead={`${terms.length} political terms, each with a plain definition and an example from Malaysia.`} />
      <div className="controls"><TextFilter label="Find a term" value={q} onChange={setQ} placeholder="English or Malay" /></div>
      <nav aria-label="Letters" className="letters">{letters.map((l) => <button key={l} type="button" disabled={!has.has(l)} onClick={() => document.getElementById(`letter-${l}`)?.scrollIntoView({ block: 'start' })}>{l}</button>)}</nav>
      {!list.length && <Empty onReset={() => setQ('')}>No term matches “{q}”.</Empty>}
      <div className="glossary">{letters.filter((l) => has.has(l)).map((l) => <section key={l} id={`letter-${l}`}><h2>{l}</h2><dl>{list.filter((t) => t.term[0].toUpperCase() === l).map((t) => (
        <div key={t.id} id={`term-${t.id}`} tabIndex={-1} className={t.id === id ? 'wanted' : undefined}><dt>{t.term}{t.malay && <i lang="ms">{t.malay}</i>}<SaveButton id={`glossary/${t.id}`} quiet /></dt>
          <dd><p>{t.def}</p>{t.example && <p className="term-eg"><b>In Malaysia:</b> {t.example}</p>}<p className="term-rel">Related: {t.related.map((r, i) => <span key={r}>{i > 0 && ', '}<Link to={`/glossary/${r}`}>{terms.find((x) => x.id === r)?.term}</Link></span>)}{t.see && <>. <Link to={`/${t.see}`}>Read more: {entry(t.see)?.t}</Link></>}</p></dd></div>))}</dl></section>)}</div>
    </div>
  )
}

export function CaseHome() {
  useTitle('Case studies')
  return (
    <div className="wrap page"><PageHead title="Case study library" lead="Six turning points, examined through the people involved, what they wanted, and the institutions that shaped their choices." />
      <ul className="case-list">{cases.map((c) => <li key={c.id}><Link to={`/cases/${c.id}`}><span className="muted">{c.period}</span><h2>{c.title}</h2><p className="case-q">{c.question}</p><p>{c.summary}</p></Link></li>)}</ul></div>
  )
}
export function CasePage() {
  const { id } = useParams()
  const c = cases.find((x) => x.id === id)
  useTitle(c?.title ?? 'Not found')
  if (!c) return <NotFound what="case study" />
  const toc = [...c.narrative.map((s) => ({ id: slug(s.h), t: s.h })), ...[['actors', 'Actors and incentives'], ['institutions', 'Institutions'], ['consequences', 'Consequences'], ['lessons', 'Lessons'], ['discuss', 'Questions to discuss'], ['sources', 'Sources']].map(([a, t]) => ({ id: a, t }))]
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Case studies', '/cases']]} title={c.title} lead={c.question} meta={<span>{c.period}</span>} actions={<SaveButton id={`cases/${c.id}`} />} />
      <Article rail={<Toc items={toc} />}>
        <section><p className="prose case-sum">{c.summary}</p></section>
        {c.narrative.map((s) => <section key={s.h} id={slug(s.h)}><h2>{s.h}</h2><div className="prose">{s.p.map((p, i) => <p key={i}>{p}</p>)}</div></section>)}
        <section id="actors"><h2>Actors and incentives</h2><div className="table-scroll" tabIndex={0} role="region" aria-label="Actors"><table style={{ minWidth: 560 }}><thead><tr><th scope="col">Actor</th><th scope="col">What they wanted</th><th scope="col">What they did</th></tr></thead><tbody>{c.actors.map((a) => <tr key={a.name}><th scope="row">{a.name}</th><td>{a.incentive}</td><td>{a.decision}</td></tr>)}</tbody></table></div></section>
        <section id="institutions"><h2>Institutions</h2><dl className="deflist">{c.institutions.map((i) => <div key={i.name}><dt>{i.name}</dt><dd>{i.effect}</dd></div>)}</dl></section>
        <section id="consequences"><h2>Consequences</h2><Claims list={c.consequences} /></section>
        <section id="lessons"><h2>Lessons</h2><ul className="prose bullets">{c.lessons.map((l) => <li key={l}>{l}</li>)}</ul></section>
        <section id="discuss"><h2>Questions to discuss</h2><ol className="prose numbered">{c.discuss.map((l) => <li key={l}>{l}</li>)}</ol></section>
        <ReferenceList ids={c.refs} />
      </Article>
      <Related ids={c.related} />
    </div>
  )
}

export function LearnHome() {
  useTitle('Learning pathways')
  const { steps } = useStore()
  return (
    <div className="wrap page"><PageHead title="Learning pathways" lead="Six guided routes through the site. Tick off each stop as you go, then test yourself. Progress is stored in this browser." />
      <ul className="case-list">{pathways.map((p) => { const d = steps[p.id]?.length ?? 0; return <li key={p.id}><Link to={`/learn/${p.id}`}><span className="muted">{p.level}. {p.time}</span><h2>{p.title}</h2><p>{p.summary}</p><p className="progress" aria-label={`${d} of ${p.steps.length} steps done`}>{p.steps.map((s, i) => <i key={s.to} className={i < d ? 'on' : undefined} />)}<span className="muted">{d ? `${d} of ${p.steps.length} done` : `${p.steps.length} stops`}</span></p></Link></li> })}</ul></div>
  )
}
function Quiz({ p }: { p: Pathway }) {
  const [ans, setAns] = useState<Record<number, number>>({})
  const done = Object.keys(ans).length === p.quiz.length, right = p.quiz.filter((q, i) => ans[i] === q.answer).length
  return (
    <section className="section"><h2>Check your understanding</h2>
      <ol className="quiz">{p.quiz.map((q, i) => { const a = ans[i]; return <li key={q.q}><fieldset><legend>{q.q}</legend><div className="quiz-opts">{q.options.map((o, j) => <button key={o} type="button" disabled={a != null} className={a == null ? undefined : j === q.answer ? 'right' : j === a ? 'wrong' : undefined} onClick={() => setAns((x) => ({ ...x, [i]: j }))}>{a != null && (j === q.answer ? <Icon name="check" size={16} /> : j === a ? <Icon name="close" size={16} /> : null)}{o}</button>)}</div></fieldset><p aria-live="polite" className="quiz-why">{a != null && <><b>{a === q.answer ? 'Correct.' : 'Not quite.'}</b> {q.why}</>}</p></li> })}</ol>
      {done && <p><b>{right} of {p.quiz.length} correct.</b> <button type="button" className="as-link" onClick={() => setAns({})}>Try again</button></p>}
    </section>
  )
}
export function PathwayPage() {
  const { id } = useParams()
  const p = pathways.find((x) => x.id === id)
  const { steps } = useStore()
  useTitle(p?.title ?? 'Not found')
  if (!p) return <NotFound what="pathway" />
  const done = steps[p.id] ?? [], next = p.steps.find((s) => !done.includes(s.to))
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Learn', '/learn']]} title={p.title} lead={p.summary} meta={<><span>{p.level}</span><span>{p.time}</span><span aria-live="polite">{done.length} of {p.steps.length} done</span></>} actions={<><SaveButton id={`learn/${p.id}`} />{next && <Link className="btn btn-solid" to={`/${next.to}`}>{done.length ? 'Continue' : 'Start'}: {next.title}</Link>}</>} />
      <ol className="pathway">{p.steps.map((s) => { const d = done.includes(s.to); return <li key={s.to} className={d ? 'done' : undefined}><button type="button" className="tick" aria-pressed={d} aria-label={`Mark “${s.title}” as ${d ? 'not done' : 'done'}`} onClick={() => toggleStep(p.id, s.to)}>{d && <Icon name="check" size={16} />}</button><Link to={`/${s.to}`}><strong>{s.title}</strong><span>{s.why}</span></Link></li> })}</ol>
      <Quiz key={p.id} p={p} />
      <Related ids={p.related} title="After this" />
    </div>
  )
}

const kindOrder = ['Page', 'Monitor', 'Dynamics', 'Political system', 'Constitution', 'Party', 'Leader', 'Ideology', 'History', 'Case study', 'Pathway', 'Book', 'Quotation', 'Thinker', 'Source', 'Glossary']
export function Saved() {
  useTitle('Reading list')
  const s = useStore()
  const [kind, setKind] = useState('All')
  const items = Object.keys(s.saved).map(entry).filter((e) => !!e), follows = Object.entries(s.followed).map(([k, seen]) => ({ e: entry(k), seen })).filter((x): x is { e: Entry; seen: string } => !!x.e)
  const kinds = kindOrder.filter((k) => items.some((i) => i.k === k))
  return (
    <div className="wrap page"><PageHead title="Your reading list" lead={persistent ? 'Saved items and followed issues are kept in this browser only. Clearing your browser data removes them.' : 'This browser is blocking storage, so your list will be lost when you close the tab.'} />
      <section><h2>Following</h2>{follows.length ? <ul className="rows" style={{ marginTop: 14 }}>{follows.map(({ e }) => <li key={e.id} className="saved-row"><Link className="row" to={hrefOf(e)}><strong>{e.t}</strong><span className="blurb">{e.b}</span></Link><FollowButton id={e.id} quiet /></li>)}</ul> : <p className="muted" style={{ marginTop: 10 }}>You are not following anything yet. Use the bell on any <Link to="/monitor">monitored issue</Link> or <Link to="/dynamics">topic</Link>.</p>}</section>
      <section className="section"><div className="section-head"><h2>Saved</h2>{kinds.length > 1 && <Select label="Kind" hideLabel value={kind} onChange={setKind} options={[['All', 'All kinds'], ...kinds.map((k) => [k, k] as const)]} />}</div>
        {items.length ? kinds.filter((k) => kind === 'All' || !kinds.includes(kind) || k === kind).map((k) => <div key={k} className="group"><h3 style={{ marginBottom: 8 }}>{k}</h3><ul className="rows">{items.filter((i) => i.k === k).map((e) => <li key={e.id} className="saved-row"><Link className="row" to={hrefOf(e)}><strong>{e.t}</strong><span className="blurb">{e.b}</span></Link><SaveButton id={e.id} quiet /></li>)}</ul></div>)
          : <div className="empty"><p>Nothing saved yet. Use the bookmark on any article, book, quotation, source or profile.</p><Link className="btn" to="/library">Browse the library</Link></div>}</section>
    </div>
  )
}

export function SearchPage() {
  const [sp, setSp] = useSearchParams()
  const q = sp.get('q') ?? ''
  const [kind, setKind] = useState('All')
  useTitle(q ? `Search: ${q}` : 'Search')
  const hits = useMemo(() => search(q), [q])
  const counts = new Map<string, number>()
  hits.forEach((h) => counts.set(h.k, (counts.get(h.k) ?? 0) + 1))
  const on = counts.has(kind) ? kind : 'All'
  const list = hits.filter((h) => on === 'All' || h.k === on)
  return (
    <div className="wrap page"><PageHead title="Search" />
      <div className="controls"><TextFilter label={`Search ${index.length} items`} value={q} onChange={(v) => setSp(v ? { q: v } : {}, { replace: true })} placeholder="Party, leader, concept, author" /></div>
      {q && <div className="chips" role="group" aria-label="Filter results"><button type="button" aria-pressed={on === 'All'} onClick={() => setKind('All')}>All <b>{hits.length}</b></button>{[...counts].sort((a, b) => b[1] - a[1]).map(([k, n]) => <button key={k} type="button" aria-pressed={on === k} onClick={() => setKind(k)}>{k} <b>{n}</b></button>)}</div>}
      <p className="count" aria-live="polite" style={{ marginTop: 20 }}>{q ? `${list.length} result${list.length === 1 ? '' : 's'} for “${q}”` : 'Type to search the whole site.'}</p>
      {list.length > 0 && <ul className="rows">{list.slice(0, 60).map((h) => <li key={h.id}><Link className="row" to={hrefOf(h)}><strong>{h.t}</strong><span className="side">{h.k}</span><span className="blurb">{h.b}</span></Link></li>)}</ul>}
      {list.length > 60 && <p className="muted" style={{ marginTop: 16 }}>Showing the first 60. Add a word to narrow the search.</p>}
      {q && !hits.length && <Empty>Nothing matches “{q}”. Check the spelling, or try a broader word.</Empty>}
    </div>
  )
}
