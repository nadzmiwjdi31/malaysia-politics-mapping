import { useSyncExternalStore } from 'react'

/** Reader state lives in this browser only. If storage is blocked it lasts until the tab closes. */
export interface State {
  saved: Record<string, string>
  followed: Record<string, string>
  steps: Record<string, string[]>
}
const KEY = 'peta-politik'
const empty: State = { saved: {}, followed: {}, steps: {} }
export let persistent = true

function read(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...empty, ...JSON.parse(raw) } : empty
  } catch { persistent = false; return empty }
}
let state = read()
const subs = new Set<() => void>()
function set(next: State) {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(next)); persistent = true } catch { persistent = false }
  subs.forEach((f) => f())
}
if (typeof window !== 'undefined') addEventListener('storage', (e) => { if (e.key === KEY) { state = read(); subs.forEach((f) => f()) } })

export const useStore = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => state)

const today = () => new Date().toISOString().slice(0, 10)
const flip = (rec: Record<string, string>, id: string) => {
  const { [id]: had, ...rest } = rec
  return had ? rest : { ...rec, [id]: today() }
}
export const toggleSaved = (id: string) => set({ ...state, saved: flip(state.saved, id) })
export const toggleFollowed = (id: string) => set({ ...state, followed: flip(state.followed, id) })
/** Records that the reader has seen a followed item as it stands today. */
export const markSeen = (id: string) => { if (state.followed[id] && state.followed[id] !== today()) set({ ...state, followed: { ...state.followed, [id]: today() } }) }
export const toggleStep = (path: string, step: string) => {
  const done = state.steps[path] ?? []
  set({ ...state, steps: { ...state.steps, [path]: done.includes(step) ? done.filter((s) => s !== step) : [...done, step] } })
}
