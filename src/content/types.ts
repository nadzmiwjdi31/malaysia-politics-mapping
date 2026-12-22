/** Content schema. Every file in this folder is plain data: edit it and the site follows. */

/** How a statement should be read. Shown to readers as a label. */
export type Status = 'fact' | 'official' | 'analysis' | 'projection'
export interface Claim { s: Status; t: string; refs?: string[] }

export type RefKind = 'book' | 'article' | 'chapter' | 'report' | 'law' | 'dataset' | 'news' | 'web'
export type RefCategory =
  | 'Constitution and law' | 'Elections and voting' | 'Parties and coalitions' | 'Political economy'
  | 'Religion and identity' | 'History' | 'Governance and institutions' | 'Media and civil society'
  | 'Federalism, Sabah and Sarawak' | 'Foreign policy' | 'Political theory' | 'Current affairs'
export interface Ref {
  id: string; kind: RefKind
  /** APA-style names, e.g. "Crouch, H.". Use the full name for organisations. */
  authors: string[]; year: string; title: string
  container?: string; volume?: string; pages?: string; publisher?: string; doi?: string; edition?: string; editors?: string; edited?: boolean; url?: string
  institution?: string; cats: RefCategory[]; summary: string
  /** confirmed: the record was found in an editorial search. standard: bibliographic knowledge, re-check before citing. */
  check: 'confirmed' | 'standard'
}

export interface Section { h: string; p: string[] }
export interface Topic {
  id: string; title: string; summary: string; group: string
  sections: Section[]; perspectives?: { view: string; case: string }[]
  refs: string[]; related: string[]; articles?: string[]; updated: string
}

export type InstitutionKind = 'crown' | 'executive' | 'legislature' | 'judiciary' | 'state' | 'independent' | 'people'
export interface Institution { id: string; name: string; short?: string; kind: InstitutionKind; x: number; y: number; role: string; basis: string; link?: string }
export interface InstitutionLink { from: string; to: string; label: string; detail: string }

export interface ConstitutionArticle { n: string; title: string; theme: string; plain: string; why: string; note?: string }

export type Dimension = 'economy' | 'religion' | 'identity' | 'reform' | 'federalism' | 'social'
/** Editorial range on a 0–10 scale. The width of the range is the uncertainty. */
export interface Position { lo: number; hi: number; why: string }
export interface Party {
  id: string; abbr: string; name: string; malay?: string; founded: number; foundedNote?: string
  /** key(s) used in the election corpus */
  data: string[]; region: 'National' | 'Sabah' | 'Sarawak'
  summary: string; background: string[]; founders: string; historicalLeaders: string[]
  ideology: string[]; orientation: string; principles: string[]; policies: { area: string; text: string }[]
  milestones: { y: string; t: string }[]
  leader: { name: string; role: string; asOf: string; confirmed: boolean; note?: string }
  alignment: { coalition: string; note: string; asOf: string }
  support: string; controversies: string[]
  positions?: Partial<Record<Dimension, Position>>
  refs: string[]; related: string[]
  memberships: { c: string; from: number; to: number | null }[]
}
export interface PartyLink { a: string; b: string; type: 'split' | 'merger' | 'ally' | 'former' | 'rival'; year: string; note: string }

export interface Ideology {
  id: string; name: string; family: string; summary: string
  economic: string; social: string; cultural: string; institutional: string
  /** x: economic left (-10) to right (10); y: social authority (10) to liberty (-10) */
  x: number; y: number; spread: number
  origins: string; ideas: string[]; thinkers: string[]; critique: string; malaysia: string
  refs: string[]; related: string[]
}

export type Style = 'transformational' | 'transactional' | 'charismatic' | 'technocratic' | 'populist' | 'authoritarian' | 'consensus' | 'pragmatic'
export interface Leader {
  id: string; name: string; honorific: string; born: number; died?: number; category: 'Prime minister' | 'Opposition' | 'State leader' | 'Founding figure'
  offices: string[]; term?: string; party: string[]; summary: string; biography: string[]
  milestones: { y: string; t: string }[]; philosophy: string; governing: string
  economic: string; social: string; achievements: string[]; criticisms: string[]; legacy: string
  works: string[]; styles: Partial<Record<Style, { level: 1 | 2 | 3; why: string }>>
  refs: string[]; related: string[]; asOf?: string
}

export interface Dynamic extends Topic { drivers: { factor: string; how: string }[] }

export interface Issue {
  id: string; title: string; status: 'Developing' | 'Ongoing' | 'Stalled' | 'Settled for now'; updated: string; opened: string
  standfirst: string; happened: Claim[]; actors: { name: string; interest: string }[]; context: Claim[]
  implications: Claim[]; scenarios: { name: string; text: string; signs: string }[]; watch: string[]
  log: { d: string; t: string; refs: string[] }[]
  unknown: string[]; refs: string[]; related: string[]
}

export type EventCategory = 'Constitutional' | 'Electoral' | 'Party politics' | 'Economic policy' | 'Social movement' | 'Conflict and security'
export interface HistoryEvent {
  id: string; date: string; year: number; title: string; era: string; category: EventCategory; major?: boolean
  summary: string; background: string; actors: string[]; causes: string[]; consequences: string[]
  debate?: string; refs: string[]; related: string[]
}

export interface Thinker { id: string; name: string; life: string; tradition: string; summary: string; ideas: string[]; malaysia: string; axes: { q: string; a: string }[]; refs?: string[] }
export interface Book {
  id: string; title: string; author: string; year: string; category: string; thinker?: string; argument: string
  concepts: string[]; matters: string; malaysia: string; level: 'Introductory' | 'Intermediate' | 'Advanced'; link?: { label: string; url: string }; ref?: string
}
export interface Quote {
  id: string; text: string; by: string; thinker?: string; year: string; work: string; locator: string; topics: string[]
  context: string; /** primary: the wording was matched to an online text or an official copy. secondary: it was not. */
  check: 'primary' | 'secondary'; url?: string
}
export interface Misquote { text: string; attributed: string; finding: string }
export interface Term { id: string; term: string; malay?: string; def: string; example?: string; related: string[]; see?: string }
export interface CaseStudy {
  id: string; title: string; period: string; question: string; summary: string
  actors: { name: string; incentive: string; decision: string }[]; institutions: { name: string; effect: string }[]
  narrative: Section[]; consequences: Claim[]; lessons: string[]; discuss: string[]; refs: string[]; related: string[]
}
export interface Pathway {
  id: string; title: string; summary: string; level: string; time: string
  steps: { title: string; why: string; to: string }[]
  quiz: { q: string; options: string[]; answer: number; why: string }[]; related: string[]
}
