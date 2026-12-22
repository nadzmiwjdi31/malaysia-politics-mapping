// Builds the light index used for search, cross-links and saved items,
// so pages load only the content they show.
const S = (x, n = 170) => { const t = (x ?? '').replace(/\s+/g, ' ').trim(); return t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n)).replace(/[,;:.]$/, '') + '…' }

export async function buildIndex(version = '') {
  const load = (f) => import(`../src/content/${f}.ts${version}`)
  const [sys, par, ideo, lead, dyn, mon, his, thi, boo, quo, ref, glo, cas, pat] = await Promise.all(
    ['system', 'parties', 'ideologies', 'leaders', 'dynamics', 'monitor', 'history', 'thinkers', 'books', 'quotes', 'references', 'glossary', 'cases', 'pathways'].map(load))
  /** id, kind, title, blurb, extra search words, route (when it differs from the id) */
  const out = []
  const add = (id, k, t, b, x = '', to) => out.push({ id, k, t, b: S(b), ...(x && { x }), ...(to && { to }) })
  for (const [id, t, b] of [
    ['system', 'Political system', 'Institutions, law-making, elections and the federation, with interactive diagrams.'],
    ['system/constitution', 'Constitution browser', 'Key articles of the Federal Constitution in plain language.'],
    ['parties', 'Political parties', 'A searchable directory of federal, Sabah and Sarawak parties.'],
    ['parties/compare', 'Compare parties', 'Put two to four parties side by side on six questions.'],
    ['parties/relationships', 'Relationship map and coalition tracker', 'Who has worked with, split from or fought whom, year by year.'],
    ['parties/evolution', 'Party evolution', 'Founding, splits, mergers and coalition membership since 1946.'],
    ['ideologies', 'Ideology and the spectrum', 'Sixteen traditions explained and applied with care.'],
    ['ideologies/compass', 'Political compass', 'Adjust economic and social positions and see the nearest traditions.'],
    ['leaders', 'Leaders', 'Prime ministers, opposition, state and founding figures.'],
    ['leaders/compare', 'Compare leaders', 'Leadership styles and records side by side.'],
    ['dynamics', 'Dynamics', 'The forces behind Malaysian politics.'],
    ['monitor', 'Political monitor', 'Current issues, separated into fact, position, analysis and projection.'],
    ['history', 'History timeline', 'From colonial rule to the present.'],
    ['library', 'Library', 'Books, thinkers and ideas.'],
    ['quotes', 'Quote explorer', 'Sourced quotations and common misattributions.'],
    ['research', 'Research and reference centre', 'Searchable sources with APA citations.'],
    ['elections', 'Election explorer', 'Every general election since 1955.'],
    ['elections/states', 'State elections', 'Results for thirteen state assemblies.'],
    ['glossary', 'Glossary', 'Political terms with Malaysian examples.'],
    ['cases', 'Case studies', 'Turning points examined through actors, incentives and institutions.'],
    ['learn', 'Learning pathways', 'Six guided routes through the site.'],
    ['about', 'Method and sources', 'How this site works, what it cannot tell you and how to correct it.'],
  ]) add(id, 'Page', t, b)
  sys.systemTopics.forEach((x) => add(`system/${x.id}`, 'Political system', x.title, x.summary, x.sections.map((s) => s.h).join(' ')))
  sys.constitution.forEach((x) => add(`article/${x.n}`, 'Constitution', `Article ${x.n}: ${x.title}`, x.plain, x.theme, `system/constitution?article=${x.n}`))
  par.parties.forEach((x) => add(`parties/${x.id}`, 'Party', x.name === x.abbr ? x.name : `${x.name} (${x.abbr})`, x.summary, `${x.malay ?? ''} ${x.leader.name} ${x.founders} ${x.historicalLeaders.join(' ')}`))
  ideo.ideologies.forEach((x) => add(`ideologies/${x.id}`, 'Ideology', x.name, x.summary, x.ideas.join(' ')))
  lead.leaders.forEach((x) => add(`leaders/${x.id}`, 'Leader', x.name, x.summary, x.offices.join(' ')))
  dyn.dynamics.forEach((x) => add(`dynamics/${x.id}`, 'Dynamics', x.title, x.summary, x.sections.map((s) => s.h).join(' ')))
  mon.issues.forEach((x) => add(`monitor/${x.id}`, 'Monitor', x.title, x.standfirst, x.actors.map((a) => a.name).join(' ')))
  his.events.forEach((x) => add(`history/${x.id}`, 'History', `${x.title} (${x.year})`, x.summary, x.actors.join(' ')))
  thi.thinkers.forEach((x) => add(`library/thinkers/${x.id}`, 'Thinker', x.name, x.summary, x.ideas.join(' ')))
  boo.books.forEach((x) => add(`books/${x.id}`, 'Book', x.title, x.argument, `${x.author} ${x.concepts.join(' ')}`, `library?book=${x.id}`))
  quo.quotes.forEach((x) => add(`quotes/${x.id}`, 'Quotation', `“${S(x.text, 90)}”`, `${x.by}, ${x.work}`, x.topics.join(' '), `quotes?id=${x.id}`))
  ref.references.forEach((x) => add(`research/${x.id}`, 'Source', x.title, x.summary, `${x.authors.join(' ')} ${x.year}`, `research?ref=${x.id}`))
  glo.terms.forEach((x) => add(`glossary/${x.id}`, 'Glossary', x.term, x.def, x.malay ?? ''))
  cas.cases.forEach((x) => add(`cases/${x.id}`, 'Case study', x.title, x.question, x.summary))
  pat.pathways.forEach((x) => add(`learn/${x.id}`, 'Pathway', x.title, x.summary))
  return out
}
