import { useState } from 'react'
import { Icon } from '../components/Icon'

export interface Step { id: string; t: string; where?: string; d: string; extra?: [string, string][] }
/** A numbered process, one stage at a time. The order is real, so the numbers carry meaning. */
export function Stepper({ steps, label }: { steps: Step[]; label: string }) {
  const [at, setAt] = useState(0)
  const s = steps[at]
  return (
    <div className="tool stepper">
      <ol className="stepper-rail" aria-label={label}>{steps.map((x, i) => <li key={x.id}><button type="button" aria-current={i === at ? 'step' : undefined} className={i < at ? 'past' : undefined} onClick={() => setAt(i)}><b>{i + 1}</b><span>{x.t}</span></button></li>)}</ol>
      <div className="stepper-body" aria-live="polite">
        <h3>{s.t}</h3>{s.where && <p className="muted">{s.where}</p>}
        <p className="prose">{s.d}</p>
        {s.extra && <dl className="inline-facts">{s.extra.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        <div className="actions"><button type="button" className="btn" disabled={at === 0} onClick={() => setAt(at - 1)}><Icon name="back" />Back</button><button type="button" className="btn" disabled={at === steps.length - 1} onClick={() => setAt(at + 1)}>Next stage<Icon name="arrow" /></button></div>
      </div>
    </div>
  )
}
