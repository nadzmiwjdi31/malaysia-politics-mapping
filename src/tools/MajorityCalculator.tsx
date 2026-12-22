import { useState } from 'react'
import data from '../data/federal.json'
import { Hemicycle } from '../charts/Hemicycle'
import { Figure } from '../charts/frame'
import { Icon } from '../components/Icon'
import { blocName, familyOf, type Election } from '../lib/elections'

const ge15 = data.federal.at(-1) as Election
const blocs = ge15.blocs.filter((b) => b.seats)
/** Try combinations of the blocs elected in 2022. */
export function MajorityCalculator() {
  const [inn, setIn] = useState<string[]>(['PH'])
  const total = blocs.filter((b) => inn.includes(b.k)).reduce((s, b) => s + b.seats, 0)
  const verdict = total >= 148 ? 'Two-thirds. This combination could amend the Constitution.' : total >= 112 ? 'A majority. This combination could govern.' : `Not enough. It needs ${112 - total} more.`
  return (
    <Figure title="Build a government from the 2022 result" sub="Select blocs until they reach 112 of 222 seats." source="Malaysian Election Corpus (2026)" note="Uses seats won on polling day in November 2022. By-elections and later changes of allegiance are not included.">
      <div className="calc">
        <div>
          <div className="chips">{blocs.map((b) => <button key={b.k} type="button" aria-pressed={inn.includes(b.k)} onClick={() => setIn((x) => x.includes(b.k) ? x.filter((k) => k !== b.k) : [...x, b.k])}><span className="swatch" style={{ background: `var(--c-${familyOf(b.k)})` }} />{blocName(b.k)} <b>{b.seats}</b></button>)}</div>
          <p className="calc-sum" aria-live="polite"><strong>{total}</strong><span>{verdict}</span></p>
          <div className="calc-bar" aria-hidden="true"><i style={{ width: `${(total / 222) * 100}%` }} /><b style={{ left: `${(112 / 222) * 100}%` }}><span>112</span></b><b style={{ left: `${(148 / 222) * 100}%` }}><span>148</span></b></div>
          <div className="actions"><button type="button" className="btn" onClick={() => setIn(blocs.filter((b) => !['PN'].includes(b.k)).map((b) => b.k))}>2022 unity government</button><button type="button" className="btn" onClick={() => setIn(blocs.filter((b) => !['PN', 'BN'].includes(b.k)).map((b) => b.k))}>Without BN</button><button type="button" className="btn" onClick={() => setIn([])}><Icon name="reset" />Clear</button></div>
        </div>
        <Hemicycle blocs={blocs} seats={222} label="Seats after the 2022 election, selected blocs highlighted" dim={(k) => !inn.includes(k)} />
      </div>
    </Figure>
  )
}
