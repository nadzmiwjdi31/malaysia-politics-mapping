import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Apa, RefActions } from '../components/References'
import { CopyButton, Empty, PageHead, Related, Select, TextFilter, useScrollTo, useTitle } from '../components/ui'
import { references } from '../content/references'
import type { RefKind } from '../content/types'
import { apaText } from '../lib/format'

const kinds: Record<RefKind, string> = { book: 'Book', article: 'Journal article', chapter: 'Book chapter', report: 'Report', law: 'Law or judgment', dataset: 'Dataset', news: 'News report', web: 'Website' }
const yearOf = (y: string) => +(y.match(/\d{4}/)?.[0] ?? 0)
const PAGE = 20
/** Portals the brief asks readers to start from. Links go to each site's front page. */
const portals: [string, [string, string, string][]][] = [
  ['Government and official', [['Parliament of Malaysia', 'https://www.parlimen.gov.my/', 'Hansard, bills and order papers'], ['Attorney General’s Chambers', 'https://lom.agc.gov.my/', 'Laws of Malaysia'], ['Election Commission', 'https://www.spr.gov.my/', 'Certified results and notices'], ['Department of Statistics', 'https://open.dosm.gov.my/', 'Population, income and constituency data'], ['Prime Minister’s Office', 'https://www.pmo.gov.my/', 'Speeches and statements'], ['National Archives', 'https://www.arkib.gov.my/', 'Historical records']]],
  ['Universities and institutes', [['ISEAS – Yusof Ishak Institute', 'https://www.iseas.edu.sg/', 'Regional political analysis'], ['Institute of Strategic and International Studies', 'https://www.isis.org.my/', 'Policy and foreign affairs'], ['Khazanah Research Institute', 'https://www.krinstitute.org/', 'Economy and inequality'], ['IDEAS', 'https://www.ideas.org.my/', 'Governance and market-oriented policy'], ['Merdeka Center', 'https://merdeka.org/', 'Opinion surveys']]],
  ['International', [['World Bank', 'https://www.worldbank.org/en/country/malaysia', 'Economic monitoring'], ['UNDP Malaysia', 'https://www.undp.org/malaysia', 'Human development'], ['Transparency International', 'https://www.transparency.org/', 'Corruption Perceptions Index'], ['V-Dem Institute', 'https://www.v-dem.net/', 'Democracy indicators'], ['International IDEA', 'https://www.idea.int/', 'Electoral systems and democracy']]],
  ['Academic search', [['Google Scholar', 'https://scholar.google.com/scholar?q=Malaysian+politics', 'Free search across publishers'], ['JSTOR', 'https://www.jstor.org/', 'Journals and books'], ['Cambridge Core', 'https://www.cambridge.org/core/', 'Journals and books'], ['MyJurnal', 'https://myjurnal.mohe.gov.my/', 'Malaysian journals']]],
]

export default function Research() {
  useTitle('Research and reference centre')
  const [sp, setSp] = useSearchParams()
  const [q, setQ] = useState(''), [shown, setShown] = useState(PAGE)
  const get = (k: string) => sp.get(k) ?? 'All'
  const cat = get('cat'), kind = get('kind'), author = get('author'), pub = get('pub'), sort = sp.get('sort') ?? 'author', want = sp.get('ref')
  const set = (k: string, v: string) => setSp((s) => { if (v === 'All' || (k === 'sort' && v === 'author')) s.delete(k); else s.set(k, v); s.delete('ref'); return s }, { replace: true })
  const uniq = (l: (string | undefined)[]) => [...new Set(l.filter((x) => !!x) as string[])].sort((a, b) => a.localeCompare(b)).map((x) => [x, x] as const)
  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return references.filter((r) => (cat === 'All' || (r.cats as string[]).includes(cat)) && (kind === 'All' || r.kind === kind) && (author === 'All' || r.authors.includes(author)) &&
      (pub === 'All' || r.container === pub || r.publisher === pub || r.institution === pub) && (!term || `${r.title} ${r.authors.join(' ')} ${r.summary} ${r.year} ${r.container ?? ''}`.toLowerCase().includes(term)))
      .sort((a, b) => sort === 'new' ? yearOf(b.year) - yearOf(a.year) : sort === 'old' ? (yearOf(a.year) || 9999) - (yearOf(b.year) || 9999) : a.authors[0].localeCompare(b.authors[0]))
  }, [q, cat, kind, author, pub, sort])
  useEffect(() => setShown(PAGE), [q, cat, kind, author, pub, sort])
  const pos = want ? list.findIndex((r) => r.id === want) : -1
  const n = Math.max(shown, pos + 1)
  useScrollTo(want ? `ref-${want}` : null)
  const reset = () => { setQ(''); setSp({}, { replace: true }) }
  return (
    <div className="wrap page">
      <PageHead title="Research and reference centre" lead={`${references.length} sources behind this site, with summaries and citations in APA 7th edition.`} />
      <div className="controls"><TextFilter label="Search sources" value={q} onChange={setQ} placeholder="Title, author, subject or year" /><Select label="Research category" value={cat} onChange={(v) => set('cat', v)} options={[['All', 'All categories'], ...uniq(references.flatMap((r) => r.cats))]} /><Select label="Type" value={kind} onChange={(v) => set('kind', v)} options={[['All', 'All types'], ...(Object.entries(kinds) as [string, string][])]} /></div>
      <div className="controls"><Select label="Author" value={author} onChange={(v) => set('author', v)} options={[['All', 'All authors'], ...uniq(references.flatMap((r) => r.authors))]} /><Select label="Publication or publisher" value={pub} onChange={(v) => set('pub', v)} options={[['All', 'All publications'], ...uniq(references.flatMap((r) => [r.container, r.publisher, r.institution]))]} /><Select label="Sort by" value={sort} onChange={(v) => set('sort', v)} options={[['author', 'Author, A to Z'], ['new', 'Newest first'], ['old', 'Oldest first']]} /></div>
      <div className="count-row"><p className="count" aria-live="polite">{list.length} of {references.length} sources</p>{list.length > 0 && <CopyButton id="list" label={`Copy ${list.length} citation${list.length === 1 ? '' : 's'}`} text={list.map(apaText).join('\n\n')} />}</div>
      {list.length ? <><ul className="ref-list">{list.slice(0, n).map((r) => (
        <li key={r.id} id={`ref-${r.id}`} tabIndex={-1} className={r.id === want ? 'wanted' : undefined}>
          <h2 className="h3">{r.title}</h2><p className="muted">{r.authors.join(', ')}, {r.year}. {kinds[r.kind]}{r.container ? `, ${r.container}` : ''}</p>
          <p className="ref-abs">{r.summary}</p>
          <p className="chips small-chips">{r.cats.map((c) => <button key={c} type="button" onClick={() => set('cat', c)}>{c}</button>)}</p>
          <details className="more"><summary>APA citation</summary><p className="apa"><Apa r={r} /></p></details>
          <RefActions r={r} />
          {r.check === 'standard' && <p className="ref-check">Details entered from standard bibliographic knowledge. Check them against the publisher before you cite.</p>}
        </li>))}</ul>
        {n < list.length && <p style={{ marginTop: 24 }}><button type="button" className="btn" onClick={() => setShown(n + PAGE)}>Show {Math.min(PAGE, list.length - n)} more</button></p>}</>
        : <Empty onReset={reset}>No source matches. Try fewer filters, or search the portals below.</Empty>}
      <section className="section"><div className="section-head"><h2>Where to search next</h2><p>Official and academic starting points. Some need a library login.</p></div><div className="cols">{portals.map(([g, l]) => <div key={g}><h3 style={{ marginBottom: 10 }}>{g}</h3><ul className="portal">{l.map(([t, u, d]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{t}<Icon name="external" size={14} /></a><span className="muted">{d}</span></li>)}</ul></div>)}</div></section>
      <Related title="Put the sources to work" ids={['cases', 'learn/political-economy', 'monitor', 'about']} />
    </div>
  )
}
