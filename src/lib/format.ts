import type { Ref } from '../content/types'

export const num = (n: number) => n.toLocaleString('en-MY')
export const pct = (n: number, d = 1) => `${n.toFixed(d)}%`
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
/** Formats YYYY-MM-DD or YYYY-MM without time-zone shifts. */
export const date = (iso: string, short = false) => {
  const [y, m, d] = iso.split('-').map(Number)
  const month = m ? (short ? M[m - 1].slice(0, 3) : M[m - 1]) : ''
  return [d, month, y].filter(Boolean).join(' ')
}
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export interface CitePart { t: string; i?: boolean; url?: string }
const names = (a: string[]) => a.length === 1 ? a[0] : a.length > 20 ? [...a.slice(0, 19), `… ${a.at(-1)}`].join(', ') : `${a.slice(0, -1).join(', ')}, & ${a.at(-1)}`
const end = (s: string) => (/[.?!]$/.test(s) ? s : `${s}.`)
/** APA 7th edition reference as parts, so titles can be set in italics. */
export function apa(r: Ref): CitePart[] {
  const p: CitePart[] = [{ t: `${end(names(r.authors))} ${r.edited ? `(Ed${r.authors.length > 1 ? 's' : ''}.). ` : ''}(${r.year}). ` }]
  if (r.kind === 'article') {
    const issue = r.volume?.match(/^(\S+?)(\(.+\))$/)
    p.push({ t: `${end(r.title)} ` }, { t: r.container ?? '', i: true })
    if (r.volume) p.push({ t: ', ' }, { t: issue ? issue[1] : r.volume, i: true }, { t: issue ? issue[2] : '' })
    p.push({ t: r.pages ? `, ${r.pages}. ` : '. ' })
  } else if (r.kind === 'chapter') {
    p.push({ t: `${end(r.title)} In ${r.editors ? `${r.editors}, ` : ''}` }, { t: r.container ?? '', i: true }, { t: `${r.pages ? ` (pp. ${r.pages})` : ''}. ` })
    if (r.publisher) p.push({ t: `${end(r.publisher)} ` })
  } else if (r.kind === 'news' || (r.kind === 'web' && r.container)) {
    p.push({ t: r.title.replace(/\.$/, ''), i: true }, { t: /[?!]$/.test(r.title) ? ' ' : '. ' })
    if (r.container) p.push({ t: `${end(r.container)} ` })
  } else {
    p.push({ t: r.title, i: true })
    if (r.kind === 'dataset') p.push({ t: ' [Data set]' })
    const where = [r.edition, r.container, r.volume, r.pages].filter(Boolean).join(', ')
    p.push({ t: where ? ` (${where}). ` : /[?!]$/.test(r.title) ? ' ' : '. ' })
    if (r.publisher && !r.authors.includes(r.publisher)) p.push({ t: `${end(r.publisher)} ` })
  }
  const url = r.doi ? `https://doi.org/${r.doi}` : r.url
  if (url) p.push({ t: url, url })
  return p.filter((x) => x.t)
}
export const apaText = (r: Ref) => apa(r).map((p) => p.t).join('').trim()
export const refUrl = (r: Ref) => (r.doi ? `https://doi.org/${r.doi}` : r.url)
/** Sources without a stored link get a library search, labelled as such. */
export const findUrl = (r: Ref) => `https://search.worldcat.org/search?q=${encodeURIComponent(`${r.title.split(':')[0]} ${r.authors[0].split(',')[0]}`)}`
