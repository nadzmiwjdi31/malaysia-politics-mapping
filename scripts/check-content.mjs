// Checks that every id, reference and cross-link in src/content resolves.
// Node strips the TypeScript types itself, so no build step is needed.
import { existsSync, readFileSync } from 'node:fs'
const load = (f) => import(`../src/content/${f}.ts`)
const [sys, par, ideo, lead, dyn, mon, his, thi, boo, quo, ref, glo, cas, pat] = await Promise.all(
  ['system', 'parties', 'ideologies', 'leaders', 'dynamics', 'monitor', 'history', 'thinkers', 'books', 'quotes', 'references', 'glossary', 'cases', 'pathways'].map(load))
const json = (f) => JSON.parse(readFileSync(new URL(`../src/data/${f}.json`, import.meta.url)))
const elections = { federal: json('federal').federal, states: json('states').states }

const errors = []
const fail = (where, what) => errors.push(`${where}: ${what}`)
const ids = (list, name) => {
  const set = new Set()
  for (const x of list) { if (set.has(x.id)) fail(name, `duplicate id "${x.id}"`); set.add(x.id) }
  return set
}
const sets = {
  system: ids(sys.systemTopics, 'system'), parties: ids(par.parties, 'parties'), ideologies: ids(ideo.ideologies, 'ideologies'),
  leaders: ids(lead.leaders, 'leaders'), dynamics: ids(dyn.dynamics, 'dynamics'), monitor: ids(mon.issues, 'monitor'),
  history: ids(his.events, 'history'), thinkers: ids(thi.thinkers, 'thinkers'), glossary: ids(glo.terms, 'glossary'),
  cases: ids(cas.cases, 'cases'), learn: ids(pat.pathways, 'learn'),
}
for (const id of [...sets.parties, 'bn', 'ph', 'pn', 'gps', 'grs']) if (!existsSync(new URL(`../public/symbols/${id}.webp`, import.meta.url))) fail('symbols', `no symbol for "${id}"`)
const { portraits } = await load('portraits')
for (const id of Object.keys(portraits)) { if (!sets.leaders.has(id)) fail('portraits', `no leader "${id}"`); if (!existsSync(new URL(`../public/portraits/${id}.webp`, import.meta.url))) fail('portraits', `no file for "${id}"`) }
const refs = ids(ref.references, 'references')
ids(boo.books, 'books'); ids(quo.quotes, 'quotes')
const pages = new Set(['system', 'system/constitution', 'parties', 'parties/compare', 'parties/relationships', 'parties/evolution', 'ideologies', 'ideologies/compass',
  'leaders', 'leaders/compare', 'dynamics', 'monitor', 'history', 'library', 'quotes', 'research', 'elections', 'elections/states', 'glossary', 'cases', 'learn', 'about'])
const resolves = (to) => {
  const path = to.replace(/^\//, '').split('?')[0]
  if (pages.has(path)) return true
  const parts = path.split('/')
  if (parts[0] === 'library' && parts[1] === 'thinkers') return sets.thinkers.has(parts[2])
  return parts.length === 2 && !!sets[parts[0]]?.has(parts[1])
}
const link = (where, to) => { if (!resolves(to)) fail(where, `broken link "${to}"`) }
const cite = (where, list = []) => list.forEach((r) => refs.has(r) || fail(where, `unknown reference "${r}"`))
const articles = new Set(sys.constitution.map((a) => a.n))

const lists = { system: sys.systemTopics, parties: par.parties, ideologies: ideo.ideologies, leaders: lead.leaders, dynamics: dyn.dynamics, monitor: mon.issues, history: his.events, cases: cas.cases, learn: pat.pathways, thinkers: thi.thinkers }
for (const [name, list] of Object.entries(lists)) for (const x of list) {
  const at = `${name}/${x.id}`
  cite(at, x.refs); (x.related ?? []).forEach((r) => { link(at, r); if (r === at) fail(at, 'links to itself') })
  for (const n of x.articles ?? []) if (!articles.has(n)) fail(at, `article ${n} is not in the constitution list`)
  if (x.updated && !/^\d{4}-\d{2}-\d{2}$/.test(x.updated)) fail(at, 'updated must be YYYY-MM-DD')
}
for (const i of mon.issues) {
  for (const c of [...i.happened, ...i.context, ...i.implications]) cite(`monitor/${i.id}`, c.refs)
  for (const l of i.log) { cite(`monitor/${i.id} log`, l.refs); if (!/^\d{4}-\d{2}-\d{2}$/.test(l.d)) fail(`monitor/${i.id}`, 'log date') }
  if (!i.happened.length || !i.actors.length || !i.scenarios.length || !i.watch.length) fail(`monitor/${i.id}`, 'a required part is empty')
}
for (const c of cas.cases) for (const k of c.consequences) cite(`cases/${c.id}`, k.refs)
const eras = new Set(his.eras.map((e) => e.name))
for (const e of his.events) if (!eras.has(e.era)) fail(`history/${e.id}`, `unknown era "${e.era}"`)
for (const t of glo.terms) {
  t.related.forEach((r) => sets.glossary.has(r) || fail(`glossary/${t.id}`, `unknown term "${r}"`))
  if (t.see) link(`glossary/${t.id}`, t.see)
}
for (const p of pat.pathways) {
  p.steps.forEach((s) => link(`learn/${p.id}`, s.to))
  p.quiz.forEach((q) => { if (!q.options[q.answer]) fail(`learn/${p.id}`, 'quiz answer out of range') })
}
for (const p of par.parties) {
  p.ideology.forEach((i) => sets.ideologies.has(i) || fail(`parties/${p.id}`, `unknown ideology "${i}"`))
  for (const m of p.memberships) if (!par.coalitions.some((c) => c.id === m.c)) fail(`parties/${p.id}`, `unknown coalition "${m.c}"`)
  for (const [k, v] of Object.entries(p.positions ?? {})) if (!(v.lo >= 0 && v.hi <= 10 && v.lo <= v.hi)) fail(`parties/${p.id}`, `position ${k}`)
}
for (const l of par.partyLinks) for (const k of [l.a, l.b]) if (!sets.parties.has(k)) fail('partyLinks', k)
for (const l of lead.leaders) l.party.forEach((p) => sets.parties.has(p) || fail(`leaders/${l.id}`, `unknown party "${p}"`))
const known = new Set([...elections.federal, ...elections.states.flatMap((s) => s.elections)].flatMap((e) => e.parties.map((p) => p.p)))
for (const p of par.parties) for (const k of p.data) if (!known.has(k)) fail(`parties/${p.id}`, `election key "${k}" has no results`)
const inst = new Set(sys.institutions.map((i) => i.id))
for (const l of sys.institutionLinks) for (const k of [l.from, l.to]) if (!inst.has(k)) fail('institutionLinks', k)
for (const i of sys.institutions) if (i.link) link(`institutions/${i.id}`, i.link)
for (const p of sys.pmPaths) link(`pmPaths/${p.id}`, p.link)
for (const b of boo.books) {
  if (!boo.bookCategories.includes(b.category)) fail(`books/${b.id}`, 'category')
  if (b.thinker && !sets.thinkers.has(b.thinker)) fail(`books/${b.id}`, `thinker "${b.thinker}"`)
  if (b.ref && !refs.has(b.ref)) fail(`books/${b.id}`, `reference "${b.ref}"`)
}
for (const q of quo.quotes) if (q.thinker && !sets.thinkers.has(q.thinker)) fail(`quotes/${q.id}`, `thinker "${q.thinker}"`)

if (errors.length) { console.error(`${errors.length} problem(s)\n` + errors.join('\n')); process.exit(1) }
console.log(`Content is consistent: ${Object.entries(sets).map(([k, v]) => `${v.size} ${k}`).join(', ')}, ${refs.size} references, ${boo.books.length} books, ${quo.quotes.length} quotations.`)
