import MiniSearch from 'minisearch'
import { index, type Entry } from './index'

let engine: MiniSearch<Entry> | undefined
const build = () => {
  const ms = new MiniSearch<Entry>({
    fields: ['t', 'b', 'x'], idField: 'id',
    processTerm: (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, ''),
    searchOptions: { boost: { t: 4, b: 1.2 }, prefix: true, fuzzy: (t) => (t.length > 4 ? 0.2 : false) },
  })
  ms.addAll(index)
  return ms
}
const byId = new Map(index.map((e) => [e.id, e]))
/** Pages and profiles are usually what a reader wants, sources and quotations less so. */
const weight: Record<string, number> = { Page: 1.5, Party: 1.4, Leader: 1.35, 'Political system': 1.3, Dynamics: 1.2, Monitor: 1.2, Glossary: 1.15, Source: 0.75, Quotation: 0.7 }

export function search(q: string): Entry[] {
  if (!q.trim()) return []
  engine ??= build()
  return engine.search(q, { boostDocument: (id) => weight[byId.get(id)!.k] ?? 1 }).map((r) => byId.get(r.id)!)
}
