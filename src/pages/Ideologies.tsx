import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { NotFound } from '../App'
import { Figure, useTip, useWidth } from '../charts/frame'
import { placeLabels } from '../charts/labels'
import { Icon } from '../components/Icon'
import { PartySymbol } from '../components/PartySymbol'
import { ReferenceList } from '../components/References'
import { Article, PageHead, Related, SaveButton, Select, Toc, useTitle } from '../components/ui'
import { dimensionsExplained, ideologies } from '../content/ideologies'
import { dimensions, parties } from '../content/parties'
import { thinkers } from '../content/thinkers'
import type { Dimension } from '../content/types'

const families = [...new Set(ideologies.map((i) => i.family))]
/** Lists hold a thinker's id when the library has a page for them, or a plain name when it does not. */
const thinker = (n: string) => thinkers.find((t) => t.id === n || t.name === n)

function Spectrum() {
  const [ref, w] = useWidth()
  const go = useNavigate()
  const m = 14
  const x = (v: number) => m + ((v + 10) / 20) * (w - 2 * m)
  const list = [...ideologies].sort((a, b) => a.x - b.x)
  const narrow = w < 620, rowH = 27
  return (
    <Figure title="Where traditions sit on the economic line" sub="Bars show the usual range within each tradition. Wide bars mean the label says little about economics." note="A teaching aid drawn by this site. Scholars place these traditions differently."
      table={{ head: ['Tradition', 'Centre (−10 left, +10 right)', 'Range'], rows: list.map((i) => [i.name, i.x, `${Math.max(-10, i.x - i.spread)} to ${Math.min(10, i.x + i.spread)}`]) }}>
      <div ref={ref} className="plot"><svg width={w} height={list.length * rowH + 40} role="group" aria-label="Range of economic positions for each tradition">
        <text x={m} y={14}>Economic left</text><text x={w - m} y={14} textAnchor="end">Economic right</text>
        <line className="half" x1={x(0)} x2={x(0)} y1={22} y2={list.length * rowH + 30} />
        {list.map((i, k) => { const cy = 38 + k * rowH, a = x(Math.max(-10, i.x - i.spread)), b = x(Math.min(10, i.x + i.spread)), right = b + 8 + i.name.length * 7.4 < w; return (
          <g key={i.id} className="spec" role="link" tabIndex={0} aria-label={i.name} onClick={() => go(`/ideologies/${i.id}`)} onKeyDown={(e) => e.key === 'Enter' && go(`/ideologies/${i.id}`)}>
            <rect x={0} width={w} y={cy - rowH / 2} height={rowH} fill="transparent" />
            <rect className="spec-bar" x={a} width={b - a} y={cy - 5} height="10" rx="4" /><circle cx={x(i.x)} cy={cy} r="4.5" />
            <text className="rowlab" x={right ? b + 8 : a - 8} y={cy + 4.5} textAnchor={right ? 'start' : 'end'}>{narrow && i.name.length > 18 ? i.name.replace('Democratic ', 'Dem. ') : i.name}</text>
          </g>) })}
      </svg></div>
    </Figure>
  )
}

export function IdeologyHome() {
  useTitle('Ideology and the political spectrum')
  return (
    <div className="wrap page">
      <PageHead title="Ideology and the political spectrum" lead="An ideology is a map of what matters, who deserves what, and how power should be used. Real parties mix several." actions={<Link className="btn btn-solid" to="/ideologies/compass">Open the political compass</Link>} />
      <section><h2>Four questions, not one line</h2><div className="views" style={{ marginTop: 18 }}>{dimensionsExplained.map((d) => <div key={d.name}><h3>{d.name}</h3><p><b>{d.q}</b></p><p>{d.text}</p></div>)}</div></section>
      <section className="section"><Spectrum /></section>
      <section className="section"><h2>Sixteen traditions</h2><div className="cols">{families.map((f) => <div key={f}><h3 style={{ marginBottom: 10 }}>{f}</h3><ul className="rows">{ideologies.filter((i) => i.family === f).map((i) => <li key={i.id}><Link className="row" to={`/ideologies/${i.id}`}><strong>{i.name}</strong><span className="blurb">{i.summary}</span></Link></li>)}</ul></div>)}</div></section>
      <section className="section"><PartyPlane /></section>
      <Related title="Go further" ids={['learn/political-ideologies', 'library', 'parties/compare', 'quotes']} />
    </div>
  )
}

export function IdeologyProfile() {
  const { id } = useParams()
  const i = ideologies.find((x) => x.id === id)
  useTitle(i?.name ?? 'Not found')
  if (!i) return <NotFound what="ideology" />
  const held = parties.filter((p) => p.ideology.includes(i.id))
  const toc = [['dims', 'Four dimensions'], ['origins', 'Origins'], ['core', 'Core ideas'], ['malaysia', 'In Malaysia'], ['critique', 'Criticism'], ['sources', 'Sources']].map(([a, t]) => ({ id: a, t }))
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Ideology', '/ideologies']]} title={i.name} lead={i.summary} meta={<span>{i.family}</span>} actions={<SaveButton id={`ideologies/${i.id}`} />} />
      <Article rail={<><Toc items={toc} />
        <div><h2 className="h4" style={{ marginBottom: 8 }}>Associated thinkers</h2><ul className="rail-links">{i.thinkers.map((t) => <li key={t}>{thinker(t) ? <Link to={`/library/thinkers/${thinker(t)!.id}`}>{thinker(t)!.name}</Link> : t}</li>)}</ul></div>
        {held.length > 0 && <div><h2 className="h4" style={{ marginBottom: 8 }}>Parties where this current is present</h2><p className="chips">{held.map((p) => <Link key={p.id} className="chip" to={`/parties/${p.id}`}><PartySymbol id={p.id} />{p.abbr}</Link>)}</p></div>}</>}>
        <section id="dims"><h2>Four dimensions</h2><dl className="deflist"><div><dt>Economic</dt><dd>{i.economic}</dd></div><div><dt>Social</dt><dd>{i.social}</dd></div><div><dt>Cultural</dt><dd>{i.cultural}</dd></div><div><dt>Institutional</dt><dd>{i.institutional}</dd></div></dl></section>
        <section id="origins"><h2>Origins</h2><p className="prose">{i.origins}</p></section>
        <section id="core"><h2>Core ideas</h2><ul className="prose bullets">{i.ideas.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section id="malaysia"><h2>In Malaysia</h2><p className="prose">{i.malaysia}</p></section>
        <section id="critique"><h2>Criticism</h2><p className="prose">{i.critique}</p></section>
        <ReferenceList ids={i.refs} />
      </Article>
      <Related ids={i.related} />
    </div>
  )
}

const describe = (v: number, lo: string, mid: string, hi: string) => (Math.abs(v) < 1.5 ? mid : `${Math.abs(v) > 6 ? 'Strongly' : Math.abs(v) > 3 ? 'Clearly' : 'Slightly'} ${v < 0 ? lo : hi}`)
export function Compass() {
  useTitle('Political compass')
  const [x, setX] = useState(-2), [y, setY] = useState(-2)
  const [ref, w] = useWidth(560)
  const tip = useTip()
  const go = useNavigate()
  const S = Math.min(w, 620), pad = 26
  const px = (v: number) => pad + ((v + 10) / 20) * (S - 2 * pad), py = (v: number) => pad + ((10 - v) / 20) * (S - 2 * pad)
  const near = ideologies.map((i) => ({ i, d: Math.hypot(i.x - x, i.y - y) })).sort((a, b) => a.d - b.d).slice(0, 4)
  const ids = new Set(near.slice(0, 3).map((n) => n.i.id))
  const spots = placeLabels(ideologies.map((i) => ({ x: px(i.x), y: py(i.y), t: i.name, first: ids.has(i.id) })), S)
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const b = e.currentTarget.getBoundingClientRect(), k = S / b.width
    const c = (v: number) => Math.max(-10, Math.min(10, Math.round(v * 2) / 2))
    setX(c((((e.clientX - b.left) * k - pad) / (S - 2 * pad)) * 20 - 10)); setY(c(10 - (((e.clientY - b.top) * k - pad) / (S - 2 * pad)) * 20))
  }
  return (
    <div className="wrap page">
      <PageHead crumbs={[['Ideology', '/ideologies']]} title="Political compass" lead="Set an economic and a social position to see which traditions lie closest. Then ask what two axes leave out." />
      <div className="compass">
        <div ref={ref}><div className="plot" ref={tip.box} style={{ maxWidth: S }}>
          <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} role="group" aria-label="Compass. Use the sliders to move your position." onPointerDown={(e) => { if ((e.target as Element).closest('.cdot')) return; e.currentTarget.setPointerCapture(e.pointerId); move(e) }} onPointerMove={(e) => e.buttons === 1 && e.currentTarget.hasPointerCapture(e.pointerId) && move(e)} style={{ touchAction: 'pan-y', cursor: 'crosshair' }}>
            <rect x={pad} y={pad} width={S - 2 * pad} height={S - 2 * pad} className="cbox" />
            <line x1={px(0)} x2={px(0)} y1={pad} y2={S - pad} className="caxis" /><line x1={pad} x2={S - pad} y1={py(0)} y2={py(0)} className="caxis" />
            <text x={px(0)} y={16} textAnchor="middle">Social authority</text><text x={px(0)} y={S - 8} textAnchor="middle">Social liberty</text>
            <text transform={`translate(15 ${py(0)}) rotate(-90)`} textAnchor="middle">Economic left</text><text transform={`translate(${S - 9} ${py(0)}) rotate(90)`} textAnchor="middle">Economic right</text>
            {near.slice(0, 3).map(({ i }) => <circle key={i.id} cx={px(i.x)} cy={py(i.y)} r={(i.spread / 20) * (S - 2 * pad)} className="spread" />)}
            {ideologies.map((i, k) => { const on = ids.has(i.id), l = spots[k]; return (
              <g key={i.id} className={`cdot${on ? ' on' : ''}`} role="link" tabIndex={0} aria-label={`${i.name}, open profile`} onClick={() => go(`/ideologies/${i.id}`)} onKeyDown={(e) => e.key === 'Enter' && go(`/ideologies/${i.id}`)} {...tip.bind(<><strong>{i.name}</strong><br />{i.summary}</>)}>
                <circle cx={l.x} cy={l.y} r="14" fill="transparent" /><circle cx={l.x} cy={l.y} r="5" className="cd" />
                {l.show && <text x={l.x + l.dx} y={l.y + l.dy} textAnchor={l.anchor}>{i.name}</text>}
              </g>) })}
            <g className="you" pointerEvents="none"><line x1={px(x)} x2={px(x)} y1={pad} y2={S - pad} /><line x1={pad} x2={S - pad} y1={py(y)} y2={py(y)} /><circle cx={px(x)} cy={py(y)} r="9" /></g>
          </svg>{tip.node}
        </div></div>
        <div className="compass-side">
          <label className="slider"><span><b>Economic</b><output>{describe(x, 'left', 'Centre', 'right')}</output></span><input type="range" min={-10} max={10} step={0.5} value={x} onChange={(e) => setX(+e.target.value)} aria-valuetext={describe(x, 'left', 'Centre', 'right')} /><span className="muted"><i>Shared ownership, redistribution</i><i>Private property, markets</i></span></label>
          <label className="slider"><span><b>Social</b><output>{describe(y, 'liberal', 'Mixed', 'authority-minded')}</output></span><input type="range" min={-10} max={10} step={0.5} value={y} onChange={(e) => setY(+e.target.value)} aria-valuetext={describe(y, 'liberal', 'Mixed', 'authority-minded')} /><span className="muted"><i>Personal freedom</i><i>Order, tradition, control</i></span></label>
          <div aria-live="polite"><h2 className="h3">Nearest traditions</h2><ol className="near">{near.map(({ i, d }) => <li key={i.id}><Link to={`/ideologies/${i.id}`}><strong>{i.name}</strong><span>{d <= i.spread + 0.05 ? 'Within its usual range' : `${(d - i.spread).toFixed(1)} points outside its range`}</span></Link></li>)}</ol></div>
          <button type="button" className="btn" onClick={() => { setX(0); setY(0) }}><Icon name="reset" />Back to centre</button>
        </div>
      </div>
      <section className="section cols">
        <div><h2>What this leaves out</h2><ul className="prose bullets"><li>Religion and the state, which divides parties that agree on taxes.</li><li>State rights, central to politics in Sabah and Sarawak.</li><li>Institutions: how power is checked, whoever holds it.</li><li>Change over time. Parties and people move.</li></ul></div>
        <div><h2>How to use it</h2><p className="prose">Positions are teaching estimates by this site, drawn from standard textbooks. This is not a personality test and does not recommend a party. Nothing you enter is stored or sent anywhere.</p></div>
      </section>
      <section className="section"><PartyPlane /></section>
    </div>
  )
}

/** Party ranges on any two of the six dimensions. */
function PartyPlane() {
  const [a, setA] = useState<Dimension>('economy'), [b, setB] = useState<Dimension>('social')
  const [on, setOn] = useState<string>('pkr')
  const [ref, w] = useWidth(560)
  const go = useNavigate()
  const placed = parties.filter((p) => p.positions?.[a] && p.positions?.[b])
  const S = Math.min(w, 600), H = S * 0.86, l = 24
  const x = (v: number) => l + (v / 10) * (S - l - 10), y = (v: number) => H - 26 - (v / 10) * (H - 44)
  const mid = (r: { lo: number; hi: number }) => (r.lo + r.hi) / 2
  const opts = (Object.keys(dimensions) as Dimension[]).map((k) => [k, dimensions[k].label] as const)
  const sel = placed.find((p) => p.id === on) ?? placed[0]
  const spots = placeLabels(placed.map((p) => ({ x: x(mid(p.positions![a]!)), y: y(mid(p.positions![b]!)), t: p.abbr, first: p.id === sel?.id })), S, 9)
  const reg = (id: string) => ({ umno: 'bn', mca: 'bn', mic: 'bn', pkr: 'ph', dap: 'ph', amanah: 'ph', pas: 'pn', bersatu: 'pn', pbb: 'gps', warisan: 'sabah' })[id] ?? 'other'
  return (
    <Figure title="Malaysian parties on two questions at a time" sub="Choose the axes. The shaded box shows the uncertainty for the selected party." note={<>Editorial estimates, not survey data. The same party can sit with different neighbours when you change the question. <Link to="/about">Method</Link></>}
      table={{ head: ['Party', dimensions[a].label, dimensions[b].label], rows: placed.map((p) => [p.abbr, `${p.positions![a]!.lo}–${p.positions![a]!.hi}`, `${p.positions![b]!.lo}–${p.positions![b]!.hi}`]), caption: 'Range from 0 to 10' }}
      tools={<div className="controls"><Select label="Horizontal" value={a} onChange={setA} options={opts.filter(([k]) => k !== b)} /><Select label="Vertical" value={b} onChange={setB} options={opts.filter(([k]) => k !== a)} /></div>}>
      <div className="plane"><div ref={ref}><div className="plot"><svg width={S} height={H} role="group" aria-label={`Parties by ${dimensions[a].label} and ${dimensions[b].label}`}>
        <rect className="cbox" x={l} y={18} width={S - l - 10} height={H - 44} /><line className="caxis" x1={x(5)} x2={x(5)} y1={18} y2={H - 26} /><line className="caxis" x1={l} x2={S - 10} y1={y(5)} y2={y(5)} />
        <text x={l} y={H - 8}>{dimensions[a].lo}</text><text x={S - 10} y={H - 8} textAnchor="end">{dimensions[a].hi}</text>
        <text transform={`translate(15 ${H - 26}) rotate(-90)`}>{dimensions[b].lo}</text><text transform={`translate(15 18) rotate(-90)`} textAnchor="end">{dimensions[b].hi}</text>
        {sel && (() => { const p = sel.positions![a]!, q = sel.positions![b]!; return <rect className="unc" x={x(p.lo)} width={x(p.hi) - x(p.lo)} y={y(q.hi)} height={y(q.lo) - y(q.hi)} rx="4" /> })()}
        {placed.map((p, k) => { const l = spots[k]; return (
          <g key={p.id} className={`pdot${p.id === sel?.id ? ' on' : ''}`} role="button" tabIndex={0} aria-pressed={p.id === sel?.id} aria-label={p.abbr} onClick={() => setOn(p.id)} onDoubleClick={() => go(`/parties/${p.id}`)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOn(p.id) } }}>
            <circle cx={l.x} cy={l.y} r="14" fill="transparent" /><circle cx={l.x} cy={l.y} r="6" style={{ fill: `var(--c-${reg(p.id)})` }} stroke="var(--paper)" strokeWidth="1.5" />{l.show && <text x={l.x + l.dx} y={l.y + l.dy} textAnchor={l.anchor}>{p.abbr}</text>}
          </g>) })}
      </svg></div></div>
        {sel && <div className="plane-info" aria-live="polite"><h3 className="with-sym"><PartySymbol id={sel.id} size="m" />{sel.abbr}</h3><dl className="deflist"><div><dt>{dimensions[a].label}</dt><dd>{sel.positions![a]!.why}</dd></div><div><dt>{dimensions[b].label}</dt><dd>{sel.positions![b]!.why}</dd></div></dl><Link className="btn" to={`/parties/${sel.id}`}>Open profile</Link></div>}
      </div>
    </Figure>
  )
}
