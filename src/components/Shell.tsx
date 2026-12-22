import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { hrefOf } from '../lib/index'
import { search } from '../lib/search'
import { useStore } from '../lib/store'
import { Icon } from './Icon'
import { Mark } from './Mark'

export const sections = [
  ['/system', 'Political system'], ['/parties', 'Parties'], ['/ideologies', 'Ideology'], ['/leaders', 'Leaders'], ['/dynamics', 'Dynamics'],
  ['/monitor', 'Monitor'], ['/elections', 'Elections'], ['/history', 'History'], ['/library', 'Library'], ['/research', 'Research'],
] as const
export const tools = [['/learn', 'Learn'], ['/glossary', 'Glossary'], ['/cases', 'Case studies']] as const

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [q, setQ] = useState('')
  const [at, setAt] = useState(-1)
  const go = useNavigate()
  const hits = search(q).slice(0, 8)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) { d.showModal(); d.querySelector('input')?.select() }
    if (!open && d.open) d.close()
  }, [open])
  const leave = (to: string) => { onClose(); go(to) }
  return (
    <dialog ref={ref} className="search-dialog" aria-label="Search the site" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <form onSubmit={(e) => { e.preventDefault(); if (at >= 0 && hits[at]) leave(hrefOf(hits[at])); else if (q.trim()) leave(`/search?q=${encodeURIComponent(q.trim())}`) }}>
        <div className="search-row">
          <Icon name="search" size={20} />
          <input type="text" role="combobox" aria-expanded={hits.length > 0} aria-controls="hits" aria-activedescendant={at >= 0 ? `hit-${at}` : undefined} aria-label="Search" autoComplete="off" spellCheck={false}
            placeholder="Search parties, leaders, terms, sources" value={q} onChange={(e) => { setQ(e.target.value); setAt(-1) }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setAt((a) => Math.max(-1, Math.min(hits.length - 1, a + (e.key === 'ArrowDown' ? 1 : -1)))) }
            }} />
          <button type="button" className="icon-btn" aria-label="Close search" onClick={onClose}><Icon name="close" /></button>
        </div>
        {q.trim() ? hits.length ? (
          <>
            <ul id="hits" role="listbox" aria-label="Suggestions">{hits.map((h, i) => (
              <li key={h.id} id={`hit-${i}`} role="option" aria-selected={i === at} onMouseMove={() => setAt(i)} onClick={() => leave(hrefOf(h))}>
                <span className="kind">{h.k}</span><span className="hit-t">{h.t}</span>
              </li>))}</ul>
            <button className="search-all" type="submit">See all results for “{q.trim()}”<Icon name="arrow" size={16} /></button>
          </>
        ) : <p className="search-none">Nothing matches “{q.trim()}”. Try a name, an abbreviation such as PAS, or a concept such as patronage.</p>
          : <p className="search-none">Type a name, party, concept or author. Use the arrow keys to choose a result.</p>}
      </form>
    </dialog>
  )
}

export function Shell() {
  const [menu, setMenu] = useState(false)
  const [find, setFind] = useState(false)
  const { saved, followed } = useStore()
  const count = Object.keys(saved).length + Object.keys(followed).length
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  const closeFind = useCallback(() => setFind(false), [])
  useEffect(() => {
    setMenu(false)
    if (first.current) { first.current = false; return }
    scrollTo(0, 0); main.current?.focus({ preventScroll: true })
  }, [pathname])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.('input, textarea, select')
      if ((e.key === '/' && !typing) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); setFind(true) }
      if (e.key === 'Escape') setMenu(false)
    }
    const open = () => setFind(true)
    addEventListener('keydown', key); addEventListener('open-search', open)
    return () => { removeEventListener('keydown', key); removeEventListener('open-search', open) }
  }, [])
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus() }}>Skip to content</a>
      <header className="mast">
        <div className="wrap mast-top">
          <Link to="/" className="brand" aria-label="Peta Politik, home"><Mark /><span>Peta Politik</span></Link>
          <nav className="mast-tools" aria-label="Tools">{tools.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}</nav>
          <button type="button" className="mast-search" aria-label="Search" onClick={() => setFind(true)}><Icon name="search" /><span>Search</span><kbd>/</kbd></button>
          <NavLink to="/saved" className="mast-saved" aria-label={`Reading list, ${count} item${count === 1 ? '' : 's'}`}><Icon name="bookmark" /><span>Saved</span>{count > 0 && <b>{count}</b>}</NavLink>
          <button type="button" className="mast-menu" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} size={22} /><span className="sr">{menu ? 'Close' : 'Open'} menu</span></button>
        </div>
        <nav id="nav" className={menu ? 'nav open' : 'nav'} aria-label="Main">
          <div className="wrap">
            {sections.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}
            <div className="nav-extra">{tools.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}<NavLink to="/quotes">Quotations</NavLink><NavLink to="/saved">Reading list</NavLink><NavLink to="/about">Method and sources</NavLink></div>
          </div>
        </nav>
      </header>
      <main id="main" ref={main} tabIndex={-1}><Outlet /></main>
      <footer className="foot">
        <div className="wrap foot-grid">
          <div className="foot-about">
            <Link to="/" className="brand"><Mark /><span>Peta Politik</span></Link>
            <p>An independent educational resource on Malaysian politics. It supports no party, coalition or candidate.</p>
            <p>Content last reviewed 22 December 2026. Static snapshot, not a live news feed.</p>
          </div>
          <nav aria-label="Sections"><h2 className="h4">Explore</h2><ul>{sections.map(([to, t]) => <li key={to}><Link to={to}>{t}</Link></li>)}</ul></nav>
          <nav aria-label="Interactive tools"><h2 className="h4">Interactive</h2><ul>
            <li><Link to="/ideologies/compass">Political compass</Link></li><li><Link to="/parties/compare">Party comparison</Link></li><li><Link to="/parties/relationships">Coalition tracker</Link></li>
            <li><Link to="/leaders/compare">Leader comparison</Link></li><li><Link to="/system/constitution">Constitution browser</Link></li><li><Link to="/elections/states">State elections</Link></li><li><Link to="/quotes">Quote explorer</Link></li></ul></nav>
          <nav aria-label="About and study"><h2 className="h4">Study</h2><ul>{tools.map(([to, t]) => <li key={to}><Link to={to}>{t}</Link></li>)}<li><Link to="/saved">Reading list</Link></li><li><Link to="/about">Method and sources</Link></li></ul></nav>
        </div>
      </footer>
      <SearchDialog open={find} onClose={closeFind} />
    </>
  )
}
