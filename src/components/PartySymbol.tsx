/**
 * Symbols registered with the Election Commission, from its list of 28 November 2026.
 * Files live in public/symbols, named by party or coalition id in lower case.
 */
const coalitions = new Set(['BN', 'PH', 'PN', 'GPS', 'GRS'])
export const symbolSrc = (id: string) => `${import.meta.env.BASE_URL}symbols/${id.toLowerCase()}.webp`
/** Older coalitions are not on the current list, so they have no symbol. */
export const hasSymbol = (coalition: string) => coalitions.has(coalition)

/** Leave `alt` out when the party's name is beside the symbol, so screen readers do not hear it twice. */
export const PartySymbol = ({ id, size = 's', alt = '' }: { id: string; size?: 's' | 'm' | 'l'; alt?: string }) => (
  <span className={`sym sym-${size}`}><img src={symbolSrc(id)} alt={alt} loading={size === 'l' ? 'eager' : 'lazy'} decoding="async" /></span>
)
