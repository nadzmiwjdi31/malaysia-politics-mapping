import { Fragment } from 'react'
import { references } from '../content/references'
import type { Claim, Ref } from '../content/types'
import { apa, apaText, findUrl, refUrl } from '../lib/format'
import { Icon } from './Icon'
import { CopyButton, SaveButton, StatusTag } from './ui'

const map = new Map(references.map((r) => [r.id, r]))
export const getRef = (id: string) => map.get(id)

export function Apa({ r }: { r: Ref }) {
  return <>{apa(r).map((p, i) => <Fragment key={i}>{p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.t}</a> : p.i ? <i>{p.t}</i> : p.t}</Fragment>)}</>
}
export function RefActions({ r }: { r: Ref }) {
  const url = refUrl(r)
  return (
    <div className="ref-actions">
      <CopyButton text={apaText(r)} id={r.id} label="Copy citation" />
      <a className="link-btn" href={url ?? findUrl(r)} target="_blank" rel="noreferrer"><Icon name="external" size={15} />{url ? 'Open source' : 'Find in a library'}</a>
      <SaveButton id={`research/${r.id}`} quiet />
    </div>
  )
}
const short = (r: Ref) => {
  const last = r.authors[0].split(',')[0]
  return `${last.length > 26 ? r.institution ?? last : last}${r.authors.length === 2 ? ` & ${r.authors[1].split(',')[0]}` : r.authors.length > 2 ? ' et al.' : ''}, ${r.year.slice(0, 4)}`
}
/** Author–date citations that open the source. */
export function Cite({ ids = [] }: { ids?: string[] }) {
  const list = ids.map(getRef).filter((r) => !!r)
  if (!list.length) return null
  return <span className="cite">({list.map((r, i) => <Fragment key={r.id}>{i > 0 && '; '}<a href={refUrl(r) ?? findUrl(r)} target="_blank" rel="noreferrer" title={r.title}>{short(r)}</a></Fragment>)})</span>
}
export const Claims = ({ list }: { list: Claim[] }) => (
  <ul className="claims">{list.map((c, i) => <li key={i}><StatusTag s={c.s} /><p>{c.t} <Cite ids={c.refs} /></p></li>)}</ul>
)
export function ReferenceList({ ids, id = 'sources' }: { ids: string[]; id?: string }) {
  const list = [...new Set(ids)].map(getRef).filter((r) => !!r).sort((a, b) => a.authors[0].localeCompare(b.authors[0]))
  if (!list.length) return null
  return (
    <section className="refs" id={id}>
      <h2>Sources and further reading</h2>
      <ol>{list.map((r) => (
        <li key={r.id}>
          <p className="apa"><Apa r={r} /></p>
          <p className="ref-note">{r.summary}</p>
          <RefActions r={r} />
        </li>
      ))}</ol>
      <CopyButton text={list.map(apaText).join('\n\n')} id="all" label="Copy all citations (APA 7)" />
    </section>
  )
}
