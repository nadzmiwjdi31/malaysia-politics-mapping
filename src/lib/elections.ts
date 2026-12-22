import { useEffect, useState } from 'react'

export interface Bloc { k: string; seats: number; contested: number; votes: number; share: number }
export interface PartyRow { p: string; b: string; seats: number; contested: number; votes: number; share: number }
export interface Election {
  id: string; date: string; lastDate: string; seats: number; uncontested: number; electorate: number
  validVotes: number; turnout: number; blocs: Bloc[]; parties: PartyRow[]
}
/** name, party, bloc, votes, share */
export type Candidate = [string, string, string, number, number | null]
export interface Seat { code: string; name: string; state: string; electors: number; turnout: number | null; majority: number; uncontested: boolean; c: Candidate[] }

export type Family = 'ph' | 'sabah' | 'gps' | 'other' | 'bn' | 'pn'
/** Left-to-right order in seat charts: a layout choice, not an ideological claim. */
export const familyOrder: Family[] = ['ph', 'other', 'sabah', 'gps', 'bn', 'pn']
export const familyName: Record<Family, string> = {
  bn: 'Alliance / Barisan Nasional', ph: 'DAP and reform coalitions, now PH', pn: 'PAS and PAS-led pacts, now PN',
  gps: 'Sarawak parties, now GPS', sabah: 'Sabah parties', other: 'Others and independents',
}
const F: [Family, string][] = [
  ['bn', 'PERIKATAN BN'], ['ph', 'PH PR BA GR DAP PKR PAP'], ['pn', 'PN PAS APU GS'],
  ['gps', 'GPS SNAP SUPP PESAKA PERMAS PBDS PSB PBK'],
  ['sabah', 'GRS WARISAN WARISAN-PLUS PBS USA HAK SAPO PASOK BERJAYA USNO UPKO KDM SAPP LDP PCS SCCP AKAR IMPIAN BERSEKUTU SETIA'],
]
const fam = new Map(F.flatMap(([f, ks]) => ks.split(' ').map((k) => [k, f] as const)))
export const familyOf = (k: string): Family => fam.get(k) ?? 'other'

const names: Record<string, string> = {
  PERIKATAN: 'Alliance', BN: 'Barisan Nasional', PH: 'Pakatan Harapan', PN: 'Perikatan Nasional', GPS: 'Gabungan Parti Sarawak', GRS: 'Gabungan Rakyat Sabah',
  WARISAN: 'Warisan', 'WARISAN-PLUS': 'Warisan Plus', PR: 'Pakatan Rakyat', BA: 'Barisan Alternatif', GR: 'Gagasan Rakyat', APU: 'Angkatan Perpaduan Ummah', GS: 'Gagasan Sejahtera',
  PAS: 'PAS', DAP: 'DAP', PKR: 'PKR', NEG: 'Parti Negara', BEBAS: 'Independents', OTHERS: 'Other parties', SF: 'Socialist Front', PPP: 'People’s Progressive Party', MP: 'Malayan Party',
  UDP: 'United Democratic Party', PAP: 'People’s Action Party', SNAP: 'Sarawak National Party', GERAKAN: 'Gerakan', SUPP: 'SUPP', PESAKA: 'Pesaka', PEKEMAS: 'Pekemas', PSRM: 'Parti Sosialis Rakyat Malaya',
  SAPO: 'Sapo', PBS: 'Parti Bersatu Sabah', USA: 'United Sabah Alliance', HAK: 'Hak', PASOK: 'Pasok', BERJAYA: 'Berjaya', STAR: 'STAR', KDM: 'KDM', GTA: 'Gerakan Tanah Air', PBM: 'Parti Bangsa Malaysia', PSB: 'Parti Sarawak Bersatu',
  PERMAS: 'Permas', PBDS: 'PBDS', PRM: 'Parti Rakyat Malaysia', MUDA: 'MUDA', NAP: 'National Association of Perak', PML: 'Perikatan Melayu', LPM: 'Labour Party of Malaya', USNO: 'USNO', UPKO: 'UPKO', PEJUANG: 'Pejuang', BERSATU: 'Bersatu',
}
export const blocName = (k: string) => names[k] ?? k
export const blocShort = (k: string) => ({ PERIKATAN: 'Alliance', BEBAS: 'Ind.', OTHERS: 'Others', WARISAN: 'Warisan', 'WARISAN-PLUS': 'Warisan+', GERAKAN: 'Gerakan', PESAKA: 'Pesaka', PEKEMAS: 'Pekemas' })[k] ?? k
export const electionName = (e: { id: string; date: string }) => e.id === 'GE-00' ? '1955 federal election' : `GE${+e.id.slice(3)}, ${e.date.slice(0, 4)}`

export type Load<T> = { data?: T; error?: string; retry: () => void }
const cache = new Map<string, unknown>()
/** Fetches a static file once. Errors are returned, not thrown, so a chart can offer a retry. */
export function useFile<T>(path: string | undefined): Load<T> {
  const [, bump] = useState(0)
  const [error, setError] = useState<string>()
  const [tries, setTries] = useState(0)
  useEffect(() => {
    if (!path || cache.has(path)) return
    let live = true
    setError(undefined)
    fetch(`${import.meta.env.BASE_URL}data/${path}`)
      .then((r) => { if (!r.ok) throw new Error(`The server answered ${r.status}.`); return r.json() })
      .then((d) => { cache.set(path, d); if (live) bump((n) => n + 1) })
      .catch((e: Error) => { if (live) setError(e.message) })
    return () => { live = false }
  }, [path, tries])
  return { data: path ? (cache.get(path) as T | undefined) : undefined, error, retry: () => setTries((n) => n + 1) }
}
export const useSeats = (id: string) => useFile<Seat[]>(`seats/${id}.json`)
