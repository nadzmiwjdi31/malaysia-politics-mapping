import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { NotFound } from '../App'
import { Icon } from '../components/Icon'
import { getRef, ReferenceList, Apa } from '../components/References'
import { CopyButton, Empty, PageHead, SaveButton, Select, Tabs, TextFilter, useScrollTo, useTitle } from '../components/ui'
import { bookCategories, books } from '../content/books'
import { ideologies } from '../content/ideologies'
import { misquotes, quotes } from '../content/quotes'
import { thinkers } from '../content/thinkers'
import type { Book, Quote } from '../content/types'

function BookItem({ b, open }: { b: Book; open: boolean }) {
  const r = b.ref ? getRef(b.ref) : undefined
  return (
    <li id={`book-${b.id}`} tabIndex={-1}><details className="book" open={open}>
      <summary><span><strong><i>{b.title}</i></strong><span className="muted">{b.author}, {b.year}</span><span className="book-arg">{b.argument}</span></span><Icon name="down" /></summary>
      <div className="book-body"><dl className="deflist"><div><dt>Key concepts</dt><dd>{b.concepts.join(', ')}</dd></div><div><dt>Why it matters</dt><dd>{b.matters}</dd></div><div><dt>Relevance to Malaysia</dt><dd>{b.malaysia}</dd></div><div><dt>Level</dt><dd>{b.level}</dd></div>{r && <div><dt>Citation</dt><dd><Apa r={r} /></dd></div>}</dl>
        <div className="actions"><SaveButton id={`books/${b.id}`} /><a className="btn" href={b.link?.url ?? `https://search.worldcat.org/search?q=${encodeURIComponent(`${b.title} ${b.author}`)}`} target="_blank" rel="noreferrer"><Icon name="external" />{b.link?.label ?? 'Find in a library'}</a>{b.thinker && <Link className="btn" to={`/library/thinkers/${b.thinker}`}>About the author</Link>}</div></div>
    </details></li>
  )
}
function ThinkerCompare() {
  const [a, setA] = useState('thomas-hobbes'), [b, setB] = useState('john-locke'), [c, setC] = useState('ibn-khaldun')
  const opts = thinkers.map((t) => [t.id, t.name] as const)
  const sel = [a, b, c].map((i) => thinkers.find((t) => t.id === i)!).filter((t, i, l) => t && l.indexOf(t) === i)
  const qs = [...new Set(sel.flatMap((t) => t.axes.map((x) => x.q)))]
  return (
    <section className="section" id="compare"><div className="section-head"><h2>Compare thinkers</h2><p>Short answers to the same four questions. They are starting points for reading, and they simplify.</p></div>
      <div className="controls"><Select label="First" value={a} onChange={setA} options={opts} /><Select label="Second" value={b} onChange={setB} options={opts} /><Select label="Third" value={c} onChange={setC} options={opts} /></div>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Thinkers compared"><table className="cmp" style={{ minWidth: 200 + sel.length * 180 }}><thead><tr><td />{sel.map((t) => <th key={t.id} scope="col"><Link to={`/library/thinkers/${t.id}`}>{t.name}</Link><span className="fact-note">{t.tradition}</span></th>)}</tr></thead><tbody>{qs.map((q) => <tr key={q}><th scope="row">{q}</th>{sel.map((t) => <td key={t.id}>{t.axes.find((x) => x.q === q)?.a ?? 'Not addressed'}</td>)}</tr>)}</tbody></table></div></section>
  )
}
export function LibraryHome() {
  useTitle('Library')
  const [sp, setSp] = useSearchParams()
  const [q, setQ] = useState('')
  const [level, setLevel] = useState('All')
  const cat = sp.get('category') ?? 'All', want = sp.get('book')
  useScrollTo(want ? `book-${want}` : null)
  const list = books.filter((b) => b.id === want || ((cat === 'All' || b.category === cat) && (level === 'All' || b.level === level) && `${b.title} ${b.author} ${b.argument} ${b.concepts.join(' ')}`.toLowerCase().includes(q.trim().toLowerCase())))
  const reset = () => { setQ(''); setLevel('All'); setSp({}, { replace: true }) }
  return (
    <div className="wrap page">
      <PageHead title="Library" lead="Books worth arguing with, the people who wrote them, and what each can tell us about Malaysia." actions={<Link className="btn btn-solid" to="/quotes">Open the quote explorer</Link>} />
      <section><h2 style={{ marginBottom: 18 }}>Books</h2>
        <div className="controls"><TextFilter label="Search books" value={q} onChange={setQ} placeholder="Title, author or concept" /><Select label="Category" value={cat} onChange={(v) => setSp(v === 'All' ? {} : { category: v }, { replace: true })} options={[['All', 'All categories'], ...bookCategories.map((c) => [c, c] as const)]} /><Select label="Level" value={level} onChange={setLevel} options={[['All', 'Any level'], ['Introductory', 'Introductory'], ['Intermediate', 'Intermediate'], ['Advanced', 'Advanced']]} /></div>
        <p className="count" aria-live="polite">{list.length} of {books.length} books</p>
        {list.length ? <ul className="books">{list.map((b) => <BookItem key={b.id + (b.id === want)} b={b} open={b.id === want} />)}</ul> : <Empty onReset={reset}>No book matches these filters.</Empty>}</section>
      <section className="section"><h2>Thinkers</h2><ul className="people">{thinkers.map((t) => <li key={t.id}><Link to={`/library/thinkers/${t.id}`}><strong>{t.name}</strong><span className="muted">{t.life}</span><span>{t.summary}</span></Link></li>)}</ul></section>
      <ThinkerCompare />
    </div>
  )
}
export function ThinkerPage() {
  const { id } = useParams()
  const t = thinkers.find((x) => x.id === id)
  useTitle(t?.name ?? 'Not found')
  if (!t) return <NotFound what="thinker" />
  const bs = books.filter((b) => b.thinker === t.id), qs = quotes.filter((q) => q.thinker === t.id), is = ideologies.filter((i) => i.thinkers.some((n) => n === t.id || n === t.name))
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Library', '/library']]} title={t.name} lead={t.summary} meta={<><span>{t.life}</span><span>{t.tradition}</span></>} actions={<SaveButton id={`library/thinkers/${t.id}`} />} />
      <div className="cols"><section><h2 style={{ marginBottom: 14 }}>Main ideas</h2><ul className="prose bullets">{t.ideas.map((i) => <li key={i}>{i}</li>)}</ul></section><section><h2 style={{ marginBottom: 14 }}>Reading {t.name.split(' ').at(-1)} in Malaysia</h2><p className="prose">{t.malaysia}</p></section></div>
      <section className="section"><h2>Four questions</h2><dl className="deflist">{t.axes.map((a) => <div key={a.q}><dt>{a.q}</dt><dd>{a.a}</dd></div>)}</dl></section>
      {bs.length > 0 && <section className="section"><h2>In the library</h2><ul className="books">{bs.map((b) => <BookItem key={b.id} b={b} open={false} />)}</ul></section>}
      {qs.length > 0 && <section className="section"><h2>Quotations</h2><ul className="quotes">{qs.map((q) => <QuoteItem key={q.id} q={q} />)}</ul></section>}
      {is.length > 0 && <section className="section"><h2>Related traditions</h2><p className="chips">{is.map((i) => <Link key={i.id} className="chip" to={`/ideologies/${i.id}`}>{i.name}</Link>)}</p></section>}
      {t.refs && t.refs.length > 0 && <div className="section"><ReferenceList ids={t.refs} /></div>}
    </div>
  )
}

function QuoteItem({ q }: { q: Quote }) {
  return (
    <li id={`quote-${q.id}`} tabIndex={-1}><figure>
      <blockquote>{q.text}</blockquote>
      <figcaption><p><strong>{q.thinker ? <Link to={`/library/thinkers/${q.thinker}`}>{q.by}</Link> : q.by}</strong>, <i>{q.work}</i> ({q.year}). {q.locator}</p><p className="quote-ctx">{q.context}</p>
        <div className="ref-actions"><span className={q.check === 'primary' ? 'tag tag-fact' : 'tag tag-analysis'}>{q.check === 'primary' ? 'Wording checked' : 'Wording not checked'}</span><CopyButton id={q.id} label="Copy with source" text={`“${q.text}” ${q.by}, ${q.work} (${q.year}), ${q.locator}`} />{q.url && <a className="link-btn" href={q.url} target="_blank" rel="noreferrer"><Icon name="external" size={15} />Open source</a>}<SaveButton id={`quotes/${q.id}`} quiet /></div></figcaption>
    </figure></li>
  )
}
export function Quotes() {
  useTitle('Quote explorer')
  const [sp, setSp] = useSearchParams()
  const [q, setQ] = useState('')
  const by = sp.get('by') ?? 'All', topic = sp.get('topic') ?? 'All', work = sp.get('work') ?? 'All', want = sp.get('id'), view = sp.get('view') === 'false' ? 'false' : 'real'
  useScrollTo(want ? `quote-${want}` : null)
  const set = (k: string, v: string) => setSp((s) => { if (v === 'All') s.delete(k); else s.set(k, v); s.delete('id'); return s }, { replace: true })
  const uniq = (l: string[]) => [...new Set(l)].sort((a, b) => a.localeCompare(b)).map((x) => [x, x] as const)
  const list = quotes.filter((x) => (by === 'All' || x.by === by) && (topic === 'All' || x.topics.includes(topic)) && (work === 'All' || x.work === work) && `${x.text} ${x.context} ${x.by}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Library', '/library']]} title="Quote explorer" lead="Quotations with a work and a location, and a note on what the author meant. A label shows whether we matched the wording to a published text." />
      <Tabs label="View" value={view} onChange={(v) => setSp(v === 'false' ? { view: 'false' } : {}, { replace: true })} options={[['real', `Sourced quotations (${quotes.length})`], ['false', `Often misattributed (${misquotes.length})`]]} />
      {view === 'false' ? <ul className="misquotes">{misquotes.map((m) => <li key={m.text}><blockquote>{m.text}</blockquote><p><strong>Usually credited to {m.attributed}.</strong> {m.finding}</p></li>)}</ul> : <div style={{ marginTop: 28 }}>
        <div className="controls"><TextFilter label="Search words" value={q} onChange={setQ} placeholder="For example power or liberty" /><Select label="Thinker" value={by} onChange={(v) => set('by', v)} options={[['All', 'All thinkers'], ...uniq(quotes.map((x) => x.by))]} /><Select label="Topic" value={topic} onChange={(v) => set('topic', v)} options={[['All', 'All topics'], ...uniq(quotes.flatMap((x) => x.topics))]} /><Select label="Publication" value={work} onChange={(v) => set('work', v)} options={[['All', 'All publications'], ...uniq(quotes.map((x) => x.work))]} /></div>
        <p className="count" aria-live="polite">{list.length} of {quotes.length} quotations</p>
        {list.length ? <ul className="quotes">{list.map((x) => <QuoteItem key={x.id} q={x} />)}</ul> : <Empty onReset={() => { setQ(''); setSp({}, { replace: true }) }}>No quotation matches these filters.</Empty>}</div>}
    </div>
  )
}
