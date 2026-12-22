import { Component, lazy, Suspense, type ReactNode } from 'react'
import { createHashRouter, Link, RouterProvider, useRouteError } from 'react-router-dom'
import { Shell } from './components/Shell'
import { Loading } from './components/ui'
import Home from './pages/Home'

const page = (load: () => Promise<{ default: () => ReactNode }>) => {
  const P = lazy(load)
  return <Boundary><Suspense fallback={<div className="wrap page"><Loading /></div>}><P /></Suspense></Boundary>
}
/** Picks a named export so related pages can share a file. */
const part = <K extends string>(load: () => Promise<Record<K, () => ReactNode>>, k: K) => page(() => load().then((m) => ({ default: m[k] })))

function Broken({ message }: { message: string }) {
  return (
    <div className="wrap page"><header className="page-head"><h1>This page did not load</h1><p className="lead">Part of the site could not be fetched or drawn. Reloading usually fixes it.</p></header>
      <p className="muted">{message}</p><p style={{ marginTop: 20 }}><button type="button" className="btn btn-solid" onClick={() => location.reload()}>Reload</button></p></div>
  )
}
class Boundary extends Component<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {}
  static getDerivedStateFromError(error: Error) { return { error } }
  render() { return this.state.error ? <Broken message={this.state.error.message} /> : this.props.children }
}
function RouteError() { const e = useRouteError(); return <Broken message={e instanceof Error ? e.message : 'Unknown error'} /> }
export function NotFound({ what = 'page' }: { what?: string }) {
  return (
    <div className="wrap page"><header className="page-head"><h1>No such {what}</h1><p className="lead">The address may be mistyped, or the item may have been renamed.</p></header>
      <p className="actions"><button type="button" className="btn btn-solid" onClick={() => dispatchEvent(new Event('open-search'))}>Search the site</button><Link className="btn" to="/">Go to the home page</Link></p></div>
  )
}

const system = () => import('./pages/System'), parties = () => import('./pages/Parties'), ideo = () => import('./pages/Ideologies')
const leaders = () => import('./pages/Leaders'), lib = () => import('./pages/Library'), study = () => import('./pages/Study')
const issues = () => import('./pages/Issues'), rel = () => import('./pages/Relationships')

const router = createHashRouter([{
  path: '/', element: <Shell />, errorElement: <RouteError />, children: [
    { index: true, element: <Boundary><Home /></Boundary> },
    { path: 'system', element: part(system, 'SystemHome') },
    { path: 'system/constitution', element: part(system, 'Constitution') },
    { path: 'system/:id', element: part(system, 'SystemTopic') },
    { path: 'parties', element: part(parties, 'PartyDirectory') },
    { path: 'parties/compare', element: part(parties, 'PartyCompare') },
    { path: 'parties/relationships', element: part(rel, 'Relationships') },
    { path: 'parties/evolution', element: part(rel, 'Evolution') },
    { path: 'parties/:id', element: part(parties, 'PartyProfile') },
    { path: 'ideologies', element: part(ideo, 'IdeologyHome') },
    { path: 'ideologies/compass', element: part(ideo, 'Compass') },
    { path: 'ideologies/:id', element: part(ideo, 'IdeologyProfile') },
    { path: 'leaders', element: part(leaders, 'LeaderDirectory') },
    { path: 'leaders/compare', element: part(leaders, 'LeaderCompare') },
    { path: 'leaders/:id', element: part(leaders, 'LeaderProfile') },
    { path: 'dynamics', element: part(issues, 'DynamicsHome') },
    { path: 'dynamics/:id', element: part(issues, 'DynamicTopic') },
    { path: 'monitor', element: part(issues, 'MonitorHome') },
    { path: 'monitor/:id', element: part(issues, 'IssuePage') },
    { path: 'history', element: page(() => import('./pages/History')) },
    { path: 'history/:id', element: page(() => import('./pages/History')) },
    { path: 'elections', element: page(() => import('./pages/Elections')) },
    { path: 'elections/states', element: page(() => import('./pages/StateElections')) },
    { path: 'library', element: part(lib, 'LibraryHome') },
    { path: 'library/thinkers/:id', element: part(lib, 'ThinkerPage') },
    { path: 'quotes', element: part(lib, 'Quotes') },
    { path: 'research', element: page(() => import('./pages/Research')) },
    { path: 'glossary', element: part(study, 'Glossary') },
    { path: 'glossary/:id', element: part(study, 'Glossary') },
    { path: 'cases', element: part(study, 'CaseHome') },
    { path: 'cases/:id', element: part(study, 'CasePage') },
    { path: 'learn', element: part(study, 'LearnHome') },
    { path: 'learn/:id', element: part(study, 'PathwayPage') },
    { path: 'saved', element: part(study, 'Saved') },
    { path: 'search', element: part(study, 'SearchPage') },
    { path: 'about', element: page(() => import('./pages/About')) },
    { path: '*', element: <NotFound /> },
  ],
}])
export default function App() { return <RouterProvider router={router} /> }
