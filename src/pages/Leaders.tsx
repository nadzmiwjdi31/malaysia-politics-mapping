import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { NotFound } from '../App'
import { PartySymbol } from '../components/PartySymbol'
import { hasPortrait, PortraitFigure, Thumb } from '../components/Portrait'
import { ReferenceList } from '../components/References'
import { Article, Empty, PageHead, Related, SaveButton, Select, TextFilter, Toc, useTitle } from '../components/ui'
import { leaders, styles } from '../content/leaders'
import type { Leader, Style } from '../content/types'
import { date } from '../lib/format'
import { entry } from '../lib/index'

const styleIds = Object.keys(styles) as Style[]
const cats = ['Prime minister', 'Founding figure', 'Opposition', 'State leader'] as const
const life = (l: Leader) => (l.died ? `${l.born}–${l.died}` : `Born ${l.born}`)
const words = ['Not marked', 'Present', 'Strong', 'Defining']
const caveat = 'These are interpretations of political conduct in office, based on published scholarship and the public record. They are not psychological diagnoses, and reasonable readers will disagree.'

/** Dots show how strongly a style marks a career: one present, two strong, three defining. */
const Level = ({ n }: { n: number }) => <span className="level" role="img" aria-label={words[n]}>{[1, 2, 3].map((i) => <i key={i} className={i <= n ? 'on' : undefined} />)}</span>

export function LeaderDirectory() {
  useTitle('Leaders')
  const [q, setQ] = useState(''), [style, setStyle] = useState('All')
  const list = leaders.filter((l) => (style === 'All' || (l.styles[style as Style]?.level ?? 0) >= 2) && `${l.name} ${l.offices.join(' ')} ${l.summary}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div className="wrap page">
      <PageHead title="Leaders" lead="Ten premierships by nine people, along with founders, opposition figures and state leaders who changed what was possible." actions={<Link className="btn btn-solid" to="/leaders/compare">Compare leaders</Link>} />
      <div className="controls"><TextFilter label="Search leaders" value={q} onChange={setQ} placeholder="Name or office" /><Select label="Leadership style" value={style} onChange={setStyle} options={[['All', 'All styles'], ...styleIds.map((s) => [s, `${styles[s].name}, strong or defining`] as const)]} /></div>
      {list.length ? cats.map((c) => { const g = list.filter((l) => l.category === c); return g.length > 0 && (
        <section key={c} className="group"><h2>{{ 'Prime minister': 'Prime ministers', 'Founding figure': 'Founding figures', Opposition: 'Opposition leaders', 'State leader': 'State leaders' }[c]}</h2>
          <ul className="people">{g.map((l) => <li key={l.id}><Link className={hasPortrait(l.id) ? 'with-thumb' : undefined} to={`/leaders/${l.id}`}><Thumb id={l.id} /><strong>{l.name}</strong><span className="muted">{l.term ?? life(l)}</span><span>{l.summary}</span></Link></li>)}</ul></section>) }) : <Empty onReset={() => { setQ(''); setStyle('All') }}>No leader matches.</Empty>}
      <section className="section"><div className="section-head"><h2>Eight leadership styles</h2><p>{caveat}</p></div>
        <dl className="deflist two">{styleIds.map((s) => <div key={s}><dt>{styles[s].name}</dt><dd>{styles[s].def} <span className="muted">Look for: {styles[s].look} Concept from {styles[s].source}.</span></dd></div>)}</dl></section>
    </div>
  )
}

export function LeaderProfile() {
  const { id } = useParams()
  const l = leaders.find((x) => x.id === id)
  useTitle(l?.name ?? 'Not found')
  if (!l) return <NotFound what="leader" />
  const toc = [['biography', 'Biography'], ['milestones', 'Career milestones'], ['ideas', 'Philosophy and governing'], ['policy', 'Economic and social policy'], ['style', 'Leadership style'], ['record', 'Achievements and criticisms'], ['legacy', 'Legacy'], ['works', 'Speeches and writings'], ['sources', 'Sources']].map(([i, t]) => ({ id: i, t }))
  const marks = styleIds.filter((s) => l.styles[s]).sort((a, b) => l.styles[b]!.level - l.styles[a]!.level)
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Leaders', '/leaders']]} title={l.name} lead={l.summary} mark={hasPortrait(l.id) && <PortraitFigure id={l.id} name={l.name} />} meta={<span>{life(l)}</span>} actions={<><SaveButton id={`leaders/${l.id}`} /><Link className="btn" to={`/leaders/compare?l=${l.id}`}>Compare</Link></>} />
      <Article rail={<><dl className="facts"><div><dt>Styled as</dt><dd>{l.honorific}</dd></div><div><dt>Offices</dt>{l.offices.map((o) => <dd key={o}>{o}</dd>)}</div><div><dt>Party</dt><dd>{l.party.map((p) => <span key={p} className="lead-party"><PartySymbol id={p} /><Link to={`/parties/${p}`}>{entry(`parties/${p}`)?.t.match(/\((.+)\)/)?.[1] ?? entry(`parties/${p}`)?.t}</Link></span>)}</dd></div>{l.asOf && <div><dt>Information current to</dt><dd>{date(l.asOf)}</dd></div>}</dl><Toc items={toc} /></>}>
        <section id="biography"><h2>Biography</h2><div className="prose">{l.biography.map((p, i) => <p key={i}>{p}</p>)}</div></section>
        <section id="milestones"><h2>Career milestones</h2><ol className="miles">{l.milestones.map((m) => <li key={m.y + m.t}><b>{m.y}</b><span>{m.t}</span></li>)}</ol></section>
        <section id="ideas"><h2>Philosophy and governing</h2><div className="prose"><p>{l.philosophy}</p><p>{l.governing}</p></div></section>
        <section id="policy"><h2>Economic and social policy</h2><dl className="deflist"><div><dt>Economic</dt><dd>{l.economic}</dd></div><div><dt>Social</dt><dd>{l.social}</dd></div></dl></section>
        <section id="style"><h2>Leadership style</h2><p className="muted" style={{ maxWidth: '68ch' }}>{caveat}</p><ul className="style-list">{marks.map((s) => <li key={s}><Level n={l.styles[s]!.level} /><div><strong>{styles[s].name}</strong><p>{l.styles[s]!.why}</p></div></li>)}</ul></section>
        <section id="record"><h2>Achievements and criticisms</h2><div className="views"><div><h3>Credited with</h3><ul className="bullets" style={{ marginTop: 8 }}>{l.achievements.map((a) => <li key={a}>{a}</li>)}</ul></div><div><h3>Criticised for</h3><ul className="bullets" style={{ marginTop: 8 }}>{l.criticisms.map((a) => <li key={a}>{a}</li>)}</ul></div></div></section>
        <section id="legacy"><h2>Legacy</h2><p className="prose">{l.legacy}</p></section>
        <section id="works"><h2>Speeches and writings</h2><ul className="prose bullets">{l.works.map((w) => <li key={w}>{w}</li>)}</ul></section>
        <ReferenceList ids={l.refs} />
      </Article>
      <Related ids={l.related} />
    </div>
  )
}

export function LeaderCompare() {
  useTitle('Compare leaders')
  const [sp, setSp] = useSearchParams()
  const picked = (sp.get('l') ?? 'razak,mahathir,anwar').split(',').map((i) => leaders.find((l) => l.id === i)).filter((l) => !!l).slice(0, 4)
  const set = (ids: string[]) => setSp({ l: ids.join(',') }, { replace: true })
  const rest = leaders.filter((l) => !picked.includes(l))
  const rows: [string, (l: Leader) => React.ReactNode][] = [
    ['Offices', (l) => l.offices.map((o) => <p key={o}>{o}</p>)], ['Philosophy', (l) => l.philosophy], ['Governing', (l) => l.governing], ['Economic policy', (l) => l.economic], ['Social policy', (l) => l.social],
    ['Credited with', (l) => <ul className="bullets">{l.achievements.map((a) => <li key={a}>{a}</li>)}</ul>], ['Criticised for', (l) => <ul className="bullets">{l.criticisms.map((a) => <li key={a}>{a}</li>)}</ul>], ['Legacy', (l) => l.legacy],
  ]
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Leaders', '/leaders']]} title="Compare leaders" lead="Set up to four leaders side by side. Remember that they governed under very different conditions." />
      <div className="controls">
        <Select label={picked.length >= 4 ? 'Remove one to add another' : 'Add a leader'} value="" onChange={(v) => v && picked.length < 4 && set([...picked.map((p) => p.id), v])} options={[['', 'Choose a leader'], ...rest.map((l) => [l.id, l.name] as const)]} />
        <div className="chips">{picked.map((l) => <button key={l.id} type="button" aria-label={`Remove ${l.name}`} onClick={() => set(picked.filter((p) => p !== l).map((p) => p.id))}>{l.name}<svg width="11" height="11" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg></button>)}</div>
      </div>
      {picked.length < 2 ? <Empty>Choose at least two leaders.</Empty> : <>
        <section><h2>Leadership styles</h2><p className="muted" style={{ margin: '8px 0 16px', maxWidth: '72ch' }}>{caveat}</p>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Leadership styles compared"><table className="cmp" style={{ minWidth: 190 + picked.length * 190 }}><thead><tr><td />{picked.map((l) => <th key={l.id} scope="col"><Thumb id={l.id} /><Link to={`/leaders/${l.id}`}>{l.name}</Link></th>)}</tr></thead>
            <tbody>{styleIds.map((s) => <tr key={s}><th scope="row" title={styles[s].def}>{styles[s].name}</th>{picked.map((l) => { const v = l.styles[s]; return <td key={l.id}><Level n={v?.level ?? 0} />{v && <p className="small">{v.why}</p>}</td> })}</tr>)}</tbody></table></div>
          <p className="fig-note">One dot: present. Two: strong. Three: defining. No filled dots: not marked in our reading of the sources.</p></section>
        <section className="section"><h2>Record</h2><div className="table-scroll" tabIndex={0} role="region" aria-label="Records compared"><table className="cmp" style={{ minWidth: 170 + picked.length * 240 }}><thead><tr><td />{picked.map((l) => <th key={l.id} scope="col">{l.name}<span className="fact-note">{l.term ?? life(l)}</span></th>)}</tr></thead><tbody>{rows.map(([t, f]) => <tr key={t}><th scope="row">{t}</th>{picked.map((l) => <td key={l.id}>{f(l)}</td>)}</tr>)}</tbody></table></div></section>
      </>}
    </div>
  )
}
