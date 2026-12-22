import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { Status } from '../content/types'
import { entry, hrefOf } from '../lib/index'
import { toggleFollowed, toggleSaved, useStore } from '../lib/store'
import { date } from '../lib/format'
import { Icon } from './Icon'

export function useTitle(t: string) {
  useEffect(() => { document.title = `${t} | Peta Politik` }, [t])
}

export const statusText: Record<Status, { label: string; about: string }> = {
  fact: { label: 'Verified fact', about: 'Reported consistently by reliable sources, or on the official record.' },
  official: { label: 'Official position', about: 'What a government, party or person says. Its truth is not implied.' },
  analysis: { label: 'Expert analysis', about: 'Interpretation by scholars, analysts or this site. Others may disagree.' },
  projection: { label: 'Projection', about: 'A possible future, not a prediction.' },
}
export const StatusTag = ({ s }: { s: Status }) => <span className={`tag tag-${s}`} title={statusText[s].about}>{statusText[s].label}</span>

export function SaveButton({ id, quiet = false }: { id: string; quiet?: boolean }) {
  const on = !!useStore().saved[id]
  const title = entry(id)?.t ?? 'this item'
  return (
    <button type="button" className={quiet ? 'icon-btn' : 'btn'} aria-pressed={on} onClick={() => toggleSaved(id)} aria-label={`${on ? 'Remove from' : 'Save to'} reading list: ${title}`} title={on ? 'Saved. Select to remove' : 'Save to reading list'}>
      <Icon name="bookmark" fill={on} />{!quiet && <span>{on ? 'Saved' : 'Save'}</span>}
    </button>
  )
}
export function FollowButton({ id, quiet = false }: { id: string; quiet?: boolean }) {
  const on = !!useStore().followed[id]
  return (
    <button type="button" className={quiet ? 'icon-btn' : 'btn'} aria-pressed={on} onClick={() => toggleFollowed(id)} aria-label={`${on ? 'Stop following' : 'Follow'}: ${entry(id)?.t ?? 'this topic'}`} title={on ? 'Following. Select to stop' : 'Follow this issue'}>
      <Icon name="bell" fill={on} />{!quiet && <span>{on ? 'Following' : 'Follow'}</span>}
    </button>
  )
}

/** Page heading used on every section and detail page. */
export function PageHead({ title, lead, crumbs = [], meta, actions, mark }: { mark?: ReactNode; title: ReactNode; lead?: ReactNode; crumbs?: [string, string][]; meta?: ReactNode; actions?: ReactNode }) {
  return (
    <header className={mark ? 'page-head has-mark' : 'page-head'}>
      {crumbs.length > 0 && <nav aria-label="Breadcrumb" className="crumbs"><ol>{crumbs.map(([t, to]) => <li key={to}><Link to={to}>{t}</Link></li>)}</ol></nav>}
      {mark}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {(meta || actions) && <div className="page-meta">{meta && <div className="meta">{meta}</div>}{actions && <div className="actions">{actions}</div>}</div>}
    </header>
  )
}
export const Updated = ({ d }: { d: string }) => <span>Last reviewed <time dateTime={d}>{date(d)}</time></span>

export function Tabs<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: readonly (readonly [T, string])[]; label: string }) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {options.map(([v, t]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>)}
    </div>
  )
}
export function Select<T extends string>({ label, value, onChange, options, hideLabel = false }: { label: string; value: T; onChange: (v: T) => void; options: readonly (readonly [T, string])[]; hideLabel?: boolean }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id} className={hideLabel ? 'sr' : undefined}>{label}</label>
      <span className="select"><select id={id} value={value} onChange={(e) => onChange(e.target.value as T)}>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select><Icon name="down" size={16} /></span>
    </div>
  )
}
export function TextFilter({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  const id = useId()
  return (
    <div className="field field-grow">
      <label htmlFor={id}>{label}</label>
      <span className="input"><Icon name="search" size={16} /><input id={id} type="search" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} /></span>
    </div>
  )
}
export const Empty = ({ children, onReset }: { children: ReactNode; onReset?: () => void }) => (
  <div className="empty"><p>{children}</p>{onReset && <button type="button" className="btn" onClick={onReset}>Clear filters</button>}</div>
)
export const Loading = ({ what = 'page' }: { what?: string }) => <div className="loading" role="status"><span className="loading-bar" aria-hidden="true" /><span>Loading {what}</span></div>
export const LoadError = ({ message, retry }: { message: string; retry: () => void }) => (
  <div className="empty" role="alert"><p>The data could not be loaded. {message} Check your connection, then try again.</p><button type="button" className="btn" onClick={retry}><Icon name="reset" /> Try again</button></div>
)

/** Links to related items. Unknown ids are caught by scripts/check-content.mjs. */
export function Related({ ids, title = 'Read next' }: { ids: string[]; title?: string }) {
  const list = ids.map(entry).filter((e) => !!e)
  if (!list.length) return null
  return (
    <section className="related" aria-label={title}>
      <h2 className="h3">{title}</h2>
      <ul>{list.map((e) => <li key={e.id}><Link to={hrefOf(e)}><span className="kind">{e.k}</span><strong>{e.t}</strong><span className="blurb">{e.b}</span></Link></li>)}</ul>
    </section>
  )
}

/** Scrolls to the element named in the URL's `at` parameter once content is on the page. */
export function useScrollTo(id: string | null) {
  const { key } = useLocation()
  useLayoutEffect(() => {
    if (!id) return
    const el = document.getElementById(id)
    if (el) { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }) }
  }, [id, key])
}

export interface TocItem { id: string; t: string }
export function Toc({ items }: { items: TocItem[] }) {
  const [on, setOn] = useState(items[0]?.id)
  const key = items.map((i) => i.id).join()
  useEffect(() => {
    const io = new IntersectionObserver((es) => { const e = es.find((x) => x.isIntersecting); if (e) setOn(e.target.id) }, { rootMargin: '-15% 0px -70% 0px' })
    key.split(',').forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [key])
  return (
    <nav className="toc" aria-label="On this page">
      <h2 className="h4">On this page</h2>
      <ul>{items.map((i) => (
        <li key={i.id}><button type="button" aria-current={on === i.id ? 'true' : undefined} onClick={() => { const el = document.getElementById(i.id); el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); setOn(i.id) }}>{i.t}</button></li>
      ))}</ul>
    </nav>
  )
}

/** Two-column reading layout: text with a rail of facts and tools. */
export const Article = ({ children, rail }: { children: ReactNode; rail?: ReactNode }) => (
  <div className="article"><div className="article-main">{children}</div>{rail && <aside className="article-rail">{rail}</aside>}</div>
)

export function useCopy() {
  const [done, setDone] = useState<string>()
  const timer = useRef<number>(undefined)
  const copy = async (text: string, id: string) => {
    let ok = true
    try { await navigator.clipboard.writeText(text) } catch {
      const a = document.createElement('textarea')
      a.value = text; a.style.position = 'fixed'; a.style.opacity = '0'
      document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove()
    }
    setDone(ok ? id : `!${id}`); clearTimeout(timer.current); timer.current = window.setTimeout(() => setDone(undefined), 2200)
  }
  return [done, copy] as const
}
export const CopyButton = ({ text, id, label }: { text: string; id: string; label: string }) => {
  const [done, copy] = useCopy()
  return <button type="button" className="link-btn" onClick={() => copy(text, id)}><Icon name={done === id ? 'check' : 'copy'} size={15} /><span aria-live="polite">{done === id ? 'Copied' : done ? 'Copying was blocked' : label}</span></button>
}
