import { portraits } from '../content/portraits'

const src = (id: string) => `${import.meta.env.BASE_URL}portraits/${id}.webp`
export const hasPortrait = (id: string) => id in portraits
/** Shows nothing for leaders without a photograph, so their pages keep the plain layout. */
export const Thumb = ({ id }: { id: string }) => hasPortrait(id) ? <img className="thumb" src={src(id)} alt="" width="72" height="90" loading="lazy" decoding="async" /> : null
export function PortraitFigure({ id, name }: { id: string; name: string }) {
  const p = portraits[id]
  if (!p) return null
  return (
    <figure className="portrait"><img src={src(id)} alt={`Photograph of ${name}`} width="240" height="300" />
      <figcaption>{p.credit ? <>Photo: {p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.credit}</a> : p.credit}{p.licence && `, ${p.licence}`}. Cropped.</> : 'Photo source not recorded'}</figcaption></figure>
  )
}
