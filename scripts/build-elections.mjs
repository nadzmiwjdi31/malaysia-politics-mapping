/**
 * Rebuilds the election datasets from the Malaysian Election Corpus (MECo, CC0)
 * and the DOSM constituency boundaries (CC BY 4.0).
 *
 *   npm run data:elections                     download from GitHub
 *   MECO_DIR=/path GEO_FILE=/path npm run …    use local copies
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { csvParse } from 'd3-dsv'
import { topology } from 'topojson-server'
import { presimplify, simplify, quantile } from 'topojson-simplify'

const RAW = 'https://raw.githubusercontent.com/Thevesh/paper-malaysian-election-corpus/main/data'
const GEO = 'https://raw.githubusercontent.com/dosm-malaysia/data-open/main/datasets/geodata/electoral_0_parlimen.geojson'
const { MECO_DIR, GEO_FILE } = process.env

const text = async (local, url) => {
  if (local) return readFile(local, 'utf8')
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url} responded ${res.status}`)
  return res.text()
}
const csv = async (name) => csvParse(await text(MECO_DIR && `${MECO_DIR}/${name}.csv`, `${RAW}/${name}.csv`))

const [ballots, stats] = await Promise.all([csv('consol_ballots'), csv('consol_stats')])

const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d
const won = (r) => r.result.startsWith('won')
const partyKey = (r) => r.party_uid.replace(/^\d+-/, '')
/** Candidates outside a coalition are grouped under their own party. */
const blocOf = (r) => (r.coalition === 'ALONE' ? r.party : r.coalition)
const groupBy = (rows, f) => rows.reduce((m, r) => { const k = f(r); (m.get(k) ?? m.set(k, []).get(k)).push(r); return m }, new Map())

function summarise(rows, st) {
  const valid = rows.reduce((s, r) => s + +r.votes, 0)
  const polled = st.filter((s) => +s.votes_valid > 0)
  const tally = (key) => [...groupBy(rows, key)].map(([k, rs]) => ({
    k,
    seats: rs.filter(won).length,
    contested: rs.length,
    votes: rs.reduce((s, r) => s + +r.votes, 0),
    share: round((rs.reduce((s, r) => s + +r.votes, 0) / valid) * 100),
  })).sort((a, b) => b.seats - a.seats || b.votes - a.votes)
  const blocs = tally(blocOf)
  return {
    date: rows.map((r) => r.date).sort()[0],
    lastDate: rows.map((r) => r.date).sort().at(-1),
    seats: st.length,
    uncontested: rows.filter((r) => r.result === 'won_uncontested').length,
    electorate: st.reduce((s, r) => s + +r.voters_total, 0),
    validVotes: valid,
    turnout: round((polled.reduce((s, r) => s + +r.ballots_issued, 0) / polled.reduce((s, r) => s + +r.voters_total, 0)) * 100, 1),
    // Blocs with neither a seat nor 0.3% of the vote are folded into one row.
    blocs: fold(blocs),
    parties: tally((r) => `${partyKey(r)}|${blocOf(r)}`).filter((p) => p.seats || p.share >= 0.1)
      .map(({ k, ...p }) => ({ p: k.split('|')[0], b: k.split('|')[1], ...p })),
  }
}
function fold(blocs) {
  const keep = blocs.filter((b) => b.seats || b.share >= 0.3)
  const rest = blocs.filter((b) => !(b.seats || b.share >= 0.3))
  if (rest.length) keep.push({ k: 'OTHERS', seats: 0, contested: rest.reduce((s, b) => s + b.contested, 0), votes: rest.reduce((s, b) => s + b.votes, 0), share: round(rest.reduce((s, b) => s + b.share, 0)) })
  return keep
}

const seatStats = new Map(stats.map((s) => [`${s.election}|${s.state}|${s.seat}|${s.date}`, s]))
await rm('public/data/seats', { recursive: true, force: true })
await mkdir('public/data/seats', { recursive: true })
await mkdir('public/data/geo', { recursive: true })

// The corpus lists 20 May 1959 (a state election date) for the first federal election and
// 25 July 1955 for the pre-independence one. Published histories give the dates below.
const DATE_FIX = {
  'GE-00': { date: '1955-07-27', lastDate: '1955-07-27' },
  'GE-01': { date: '1959-08-19', lastDate: '1959-08-19' },
}
const federal = []
for (const [id, rows] of [...groupBy(ballots.filter((r) => r.election.startsWith('GE-')), (r) => r.election)].sort()) {
  const st = stats.filter((s) => s.election === id)
  federal.push({ id, ...summarise(rows, st), ...DATE_FIX[id] })
  const seats = [...groupBy(rows, (r) => `${r.state}|${r.seat}|${r.date}`)].map(([key, rs]) => {
    const s = seatStats.get(`${id}|${key}`)
    const ranked = [...rs].sort((a, b) => +a.rank - +b.rank)
    const w = ranked.find(won)
    return {
      code: w.seat.split(' ')[0], name: w.seat.split(' ').slice(1).join(' '), state: w.state,
      electors: +s.voters_total, turnout: s.voter_turnout ? round(+s.voter_turnout, 1) : null,
      majority: +s.majority, uncontested: w.result === 'won_uncontested',
      c: ranked.map((r) => [r.name, partyKey(r), blocOf(r), +r.votes, r.votes_perc ? round(+r.votes_perc, 1) : null]),
    }
  }).sort((a, b) => a.code.localeCompare(b.code))
  if (seats.length !== st.length) throw new Error(`${id}: ${seats.length} seats but ${st.length} stat rows`)
  await writeFile(`public/data/seats/${id}.json`, JSON.stringify(seats))
}

const states = []
for (const [state, rows] of [...groupBy(ballots.filter((r) => r.election.startsWith('SE-')), (r) => r.state)].sort()) {
  const elections = [...groupBy(rows, (r) => r.election)].sort().map(([id, rs]) => ({
    id, ...summarise(rs, stats.filter((s) => s.election === id && s.state === state)),
  }))
  states.push({ state, elections })
}

const latest = ballots.map((r) => r.date).sort().at(-1)
await writeFile('src/data/federal.json', JSON.stringify({ latest, contests: stats.length, federal }))
await writeFile('src/data/states.json', JSON.stringify({ latest, states }))

const geo = JSON.parse(await text(GEO_FILE, GEO))
geo.features = geo.features.map((f) => ({ type: 'Feature', id: f.properties.code_parlimen, properties: { state: f.properties.state }, geometry: f.geometry }))
let topo = presimplify(topology({ seats: geo }))
topo = simplify(topo, quantile(topo, 0.9))
topo = topology({ seats: (await import('topojson-client')).feature(topo, topo.objects.seats) }, 1e4)
await writeFile('public/data/geo/parlimen.json', JSON.stringify(topo))
console.log(`${federal.length} federal elections, ${states.reduce((s, x) => s + x.elections.length, 0)} state elections, latest contest ${latest}`)
