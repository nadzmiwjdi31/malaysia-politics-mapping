import entries from 'virtual:content-index'

export interface Entry { id: string; k: string; t: string; b: string; x?: string; to?: string }
export const index: Entry[] = entries
const byId = new Map(index.map((e) => [e.id, e]))

export const entry = (id: string) => byId.get(id.replace(/^\//, '').split('?')[0])
export const hrefOf = (e: Entry) => `/${e.to ?? e.id}`
