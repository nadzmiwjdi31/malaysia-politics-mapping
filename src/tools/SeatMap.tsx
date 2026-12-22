import { geoMercator, geoPath } from 'd3-geo'
import type { FeatureCollection, Geometry } from 'geojson'
import { useMemo } from 'react'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { useTip, useWidth } from '../charts/frame'
import { LoadError, Loading } from '../components/ui'
import { blocShort, familyOf, useFile, type Seat } from '../lib/elections'
import { num } from '../lib/format'

type Topo = Topology<{ seats: GeometryCollection<{ state: string }> }>
/** Constituency map. The two halves are drawn closer together than they are, so small seats stay visible. */
export function SeatMap({ seats, state, on, pick }: { seats: Seat[]; state: string; on?: string; pick: (code: string) => void }) {
  const { data, error, retry } = useFile<Topo>('geo/parlimen.json')
  const [ref, w] = useWidth(900)
  const tip = useTip()
  const by = useMemo(() => new Map(seats.map((s) => [s.code, s])), [seats])
  const fc = useMemo(() => data && (feature(data, data.objects.seats) as FeatureCollection<Geometry, { state: string }>), [data])
  const shapes = useMemo(() => {
    if (!fc) return []
    const inState = fc.features.filter((f) => state === 'All' || by.get(String(f.id))?.state === state)
    const draw = (fs: typeof inState, x0: number, x1: number, h: number) => {
      const p = geoPath(geoMercator().fitExtent([[x0, 6], [x1, h - 6]], { type: 'FeatureCollection', features: fs }))
      return fs.map((f) => ({ id: String(f.id), d: p(f) ?? '' }))
    }
    if (state !== 'All') return draw(inState, 6, w - 6, w * 0.62)
    const east = (f: (typeof inState)[number]) => ['Sabah', 'Sarawak', 'W.P. Labuan'].includes(by.get(String(f.id))?.state ?? '')
    return w < 560 ? [...draw(inState.filter((f) => !east(f)), 6, w - 6, w * 1.1), ...draw(inState.filter(east), 6, w - 6, w * 0.72).map((s) => ({ ...s, y: w * 1.1 }))]
      : [...draw(inState.filter((f) => !east(f)), 6, w * 0.38, w * 0.44), ...draw(inState.filter(east), w * 0.42, w - 6, w * 0.44)]
  }, [fc, w, state, by])
  if (error) return <LoadError message={error} retry={retry} />
  if (!data) return <Loading what="map" />
  const H = state !== 'All' ? w * 0.62 : w < 560 ? w * 1.82 : w * 0.44
  return (
    <div ref={ref}><div className="plot map" ref={tip.box}><svg width={w} height={H} role="group" aria-label="Constituency map. Use the table for keyboard access.">
      {shapes.map((s) => { const x = by.get(s.id); if (!x) return null; const win = x.c[0]; return (
        <path key={s.id} d={s.d} transform={'y' in s ? `translate(0 ${s.y})` : undefined} className={s.id === on ? 'on' : undefined} style={{ fill: `var(--c-${familyOf(win[2])})` }} onClick={() => pick(s.id)}
          {...tip.bind(<><strong>{x.name}</strong><br />{win[1]} ({blocShort(win[2])}){win[4] != null && `, ${win[4]}%`}<br />Majority {num(x.majority)}</>)} />) })}
    </svg>{tip.node}</div></div>
  )
}
