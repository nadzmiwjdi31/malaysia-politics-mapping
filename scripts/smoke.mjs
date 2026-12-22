// Opens every route and exercises each tool in a real browser. Run after `npm run build`.
//   npm run test:e2e
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { extname, join, normalize } from 'node:path'
import { buildIndex } from './content-index.mjs'

const { chromium } = createRequire(import.meta.url)('playwright')
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const server = createServer(async (q, r) => {
  const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^\/$/, '/index.html')
  try { const b = await readFile(join('dist', p)); r.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' }).end(b) } catch { r.writeHead(404).end() }
}).listen(0)
await new Promise((ok) => server.on('listening', ok))
const base = `http://localhost:${server.address().port}/#`
const browser = await chromium.launch()
const errors = []
const context = async (o) => {
  const c = await browser.newContext(o); const p = await c.newPage(); p.setDefaultTimeout(9000)
  p.on('pageerror', (e) => errors.push(`${p.url()} ${e.message}`))
  p.on('console', (m) => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && errors.push(`${p.url()} ${m.text()}`))
  p.on('response', (x) => x.status() === 404 && errors.push(`404 ${x.url()}`))
  return p
}
const index = await buildIndex()
const route = (e) => '/' + (e.to ?? (e.id === 'home' ? '' : e.id))
const routes = [...new Set(['/', ...index.map(route), ...['results', 'trends', 'seats', 'weight'].map((v) => `/elections?view=${v}`), '/elections?ge=GE-00&view=weight', '/search?q=anwar', '/nowhere'])]
/** page.evaluate has no timeout of its own, so a stuck page would otherwise hang the whole run. */
const limit = (work, what, ms = 20000) => { let t; return Promise.race([work, new Promise((_, no) => { t = setTimeout(() => no(new Error(`${what} stalled`)), ms) })]).finally(() => clearTimeout(t)) }
const settle = (p) => p.waitForFunction(() => document.querySelector('main h1') && !document.querySelector('main .loading'), null, { timeout: 9000 })

// 1. Every route renders a heading, has no error page and never scrolls sideways.
//    Each viewport is split between workers, which run alongside the tool checks below.
let n = 0
const WORKERS = 3
const sweep = async (name, viewport, part) => {
  const p = await context({ viewport })
  await p.goto(base + '/'); await settle(p)
  for (const r of routes.filter((_, i) => i % WORKERS === part)) {
    try {
      await limit(p.evaluate((h) => { location.hash = h }, r), 'navigation')
      await p.waitForTimeout(25); await settle(p)
      const s = await limit(p.evaluate(() => ({ h: [...document.querySelectorAll('main h1')].map((x) => x.textContent).join('|'), over: document.documentElement.scrollWidth - innerWidth, ids: [...document.querySelectorAll('[id]')].map((x) => x.id).filter((x, i, a) => a.indexOf(x) !== i) })), 'page check')
      if (r !== '/nowhere' && /not found|went wrong|could not/i.test(s.h)) errors.push(`${name} ${r}: ${s.h}`)
      if (s.h.includes('|')) errors.push(`${name} ${r}: more than one h1`)
      if (s.over > 1) errors.push(`${name} ${r}: overflows by ${s.over}px`)
      if (s.ids.length) errors.push(`${name} ${r}: duplicate ids ${s.ids}`)
      n++
    } catch (e) { errors.push(`${name} ${r}: ${e.message.split('\n')[0]}`) }
  }
}
const sweeps = Array.from({ length: WORKERS }, (_, i) => [sweep('desktop', { width: 1280, height: 860 }, i), sweep('mobile', { width: 390, height: 844 }, i)]).flat()

// 2. Tools change what they show.
const p = await context({ viewport: { width: 1280, height: 860 } })
let ran = 0
const go = async (r) => { await p.goto('about:blank'); await p.goto(base + r); await settle(p) }
const check = async (name, f) => { try { if ((await limit(f(), name, 30000)) === false) throw new Error('unexpected result'); ran++ } catch (e) { errors.push(`TOOL ${name}: ${e.message.split('\n')[0]}`) } }
const text = (s) => p.locator(s).first().innerText()
const changes = async (sel, act) => { const a = await text(sel); await act(); await p.waitForTimeout(250); return a !== (await text(sel)) }
const slide = (l, v) => l.evaluate((e, x) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, x); e.dispatchEvent(new Event('input', { bubbles: true })) }, String(v))

await check('site search', async () => { await go('/'); await p.keyboard.press('/'); await p.keyboard.type('sheraton'); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(400); return /history|cases|monitor|search|glossary/.test(p.url()) })
await check('home chart scrub', async () => { await go('/'); return changes('.hero-cap', () => slide(p.locator('.scrub input'), 3)) })
await check('institution map', async () => { await go('/system'); return changes('.imap-info', () => p.locator('.inode').nth(5).click()) })
await check('compass', async () => { await go('/ideologies/compass'); return changes('.near', async () => { await slide(p.locator('.slider input').first(), 9); await slide(p.locator('.slider input').nth(1), 8) }) })
await check('compass click', async () => { const b = await p.locator('.compass svg').first().boundingBox(); return changes('.near', () => p.mouse.click(b.x + b.width * 0.3, b.y + b.height * 0.4)) })
await check('party axes', async () => { await go('/ideologies'); return changes('.plane', () => p.locator('.figure .controls select').first().selectOption({ index: 3 })) })
await check('party directory', async () => { await go('/parties'); return changes('.party-list', () => p.locator('main input').first().fill('sabah')) })
await check('party compare', async () => { await go('/parties/compare'); return changes('main', () => p.locator('.picker button:not([aria-pressed=true])').first().click()) })
await check('relationship map', async () => { await go('/parties/relationships'); return changes('.net-info', () => p.locator('.pnode').nth(6).click()) })
await check('coalition tracker', async () => changes('.tracker-gov', () => slide(p.locator('.tracker-year input'), 1971)))
await check('party evolution', async () => { await go('/parties/evolution'); return (await p.locator('.life').count()) > 20 })
await check('leader compare', async () => { await go('/leaders/compare'); return changes('.cmp', () => p.locator('main select').first().selectOption({ index: 4 })) })
await check('timeline', async () => { await go('/history'); await p.locator('.events button').nth(12).click(); await p.locator('.ev-body').waitFor(); return (await p.locator('.ev-body').count()) === 1 })
await check('timeline filter', async () => changes('.era', () => p.locator('main input').first().fill('1mdb')))
await check('election pick', async () => { await go('/elections'); return changes('.result-line', () => p.getByRole('button', { name: 'Previous election' }).click()) })
await check('election table view', async () => { await p.locator('.figure button', { hasText: /table/i }).first().click(); return (await p.locator('.figure table').count()) > 0 })
await check('constituency map', async () => { await go('/elections?view=seats'); await p.waitForSelector('.map path'); return (await p.locator('.map path').count()) === 222 && changes('.seat-detail', () => p.locator('tbody .as-link').nth(3).click()) })
await check('constituency search', async () => changes('.seats-grid .count', () => p.locator('main input').first().fill('tambun')))
await check('states', async () => { await go('/elections/states'); return changes('#state', () => p.locator('#state select').first().selectOption('Johor')) })
await check('freshness', async () => { await go('/elections'); await p.getByRole('button', { name: 'Check for newer' }).click(); await p.waitForFunction(() => /Up to date|now has|could not/.test(document.querySelector('.fresh').textContent), null, { timeout: 12000 }) })
await check('quotes', async () => { await go('/quotes'); return changes('.count', () => p.locator('main select').first().selectOption({ index: 2 })) })
await check('research', async () => { await go('/research'); return changes('.count', () => p.locator('main select').first().selectOption({ index: 2 })) })
await check('books', async () => { await go('/library'); await p.locator('.book summary').first().click(); return p.locator('.book[open]').first().isVisible() })
await check('thinker compare', async () => changes('#compare table', () => p.locator('#compare select').first().selectOption({ index: 5 })))
await check('glossary', async () => { await go('/glossary'); return changes('.glossary', () => p.locator('main input').first().fill('hung')) })
await check('quiz', async () => { await go('/learn/malaysian-democracy'); await p.locator('.quiz-opts').first().locator('button').first().click(); return /Correct|Not quite/.test(await text('.quiz-why')) })
await check('pathway progress', async () => { await p.locator('.tick').first().click(); await go('/learn'); return (await p.locator('.progress .on').count()) === 1 })
await check('save and follow', async () => {
  await go('/monitor/ge16'); await p.getByRole('button', { name: /^Save/ }).first().click(); await p.getByRole('button', { name: /^Follow/ }).first().click()
  await go('/saved'); return (await p.locator('.saved-row').count()) === 2
})
await check('state survives bad data file', async () => {
  await p.route('**/data/seats/**', (r) => r.fulfill({ status: 500 })); await go('/elections?view=seats&ge=GE-10'); const ok = await p.getByRole('button', { name: /try again/i }).isVisible(); await p.unroute('**/data/seats/**'); return ok
})
await Promise.all(sweeps)
await browser.close(); server.close()
console.log(`${n} page views across ${routes.length} routes, ${ran} tool checks passed.`)
if (errors.length) { console.error(`${errors.length} problems:\n` + [...new Set(errors)].slice(0, 60).join('\n')); process.exit(1) }
