import { Link } from 'react-router-dom'
import { StatusTag, statusText, PageHead, useTitle } from '../components/ui'
import { snapshotDate } from '../content/monitor'
import type { Status } from '../content/types'
import data from '../data/federal.json'
import { date } from '../lib/format'

export default function About() {
  useTitle('Method and sources')
  return (
    <div className="wrap page about">
      <PageHead title="Method and sources" lead="What this site is, how it handles evidence and where it may be wrong." />
      <section><h2>Purpose</h2><div className="prose"><p>Peta Politik is an educational resource. It explains how Malaysian politics works and does not tell anyone how to vote. It supports no party, coalition or candidate.</p><p>Text was written with AI assistance from published scholarship, official documents and news reports. It has not been peer reviewed. Use it to find your way to the sources, and cite those.</p></div></section>
      <section className="section"><h2>Four kinds of statement</h2><dl className="labels">{(Object.keys(statusText) as Status[]).map((s) => <div key={s}><dt><StatusTag s={s} /></dt><dd>{statusText[s].about}</dd></div>)}</dl></section>
      <section className="section"><h2>How current is it?</h2><div className="prose"><p>Current affairs are a hand-edited snapshot of {date(snapshotDate)}. Leadership posts carry their own verification date. Events moved quickly in the days before that date, so check the linked reports.</p><p>Election data run to {date(data.latest)}. They are a static copy, and the election explorer can ask the source whether anything newer exists.</p></div></section>
      <section className="section"><h2>Election data</h2><div className="prose"><p>Results come from the Malaysian Election Corpus by Thevesh Thevananthan, released under a CC0 licence. Constituency boundaries come from the Department of Statistics Malaysia under CC BY 4.0, simplified for the web.</p><p>We made three choices worth knowing about. Candidates outside a coalition are counted under their own party. MUDA and UPKO are counted with Pakatan Harapan where the corpus does so. We corrected two polling dates in the corpus, 27 July 1955 and 19 August 1959, to match published histories.</p></div></section>
      <section className="section"><h2>Colours</h2><p className="prose">Party colours identify, and nothing more. Predecessor coalitions share a hue so that long-run trends can be read. The palette was checked for common forms of colour blindness, and each chart has a table or labels as well.</p></section>
      <section className="section" id="positions"><h2>Party positions and leadership styles</h2><div className="prose"><p>Positions on the six party questions, and coordinates on the compass, are editorial estimates. They draw on manifestos, conduct in government and scholarship. We give ranges because parties contain factions and change over time. No expert survey was used, and none of these numbers should be cited as data.</p><p>Leadership styles describe conduct in office using concepts from political science. They are not psychological assessments.</p></div></section>
      <section className="section"><h2>Quotations and citations</h2><div className="prose"><p>Every quotation names a work. “Wording checked” means we matched it to an online or official text. The rest should be checked against the edition named before you use them. Popular lines with no traceable source are listed separately as misattributions.</p><p>Every entry in the <Link to="/research">research centre</Link> was matched to a library, publisher, journal or official record in December 2026. That confirms the source exists as cited. The summaries are ours, and most were written without reading the full work, so check the source before you rely on one. Web links were collected in December 2026 and may move.</p></div></section>
      <section className="section"><h2>Known gaps</h2><ul className="prose bullets"><li>Parties outside the 26 profiled, and most local movements.</li><li>Gender, labour and Orang Asli politics deserve fuller treatment than they get here.</li><li>Most sources are in English. Malay, Chinese and Tamil scholarship is under-represented.</li><li>Ethnic voting figures are estimates from area data, never records of how anyone voted.</li><li>Many files on May 1969 remain closed.</li></ul></section>
      <section className="section"><h2>Privacy</h2><p className="prose">Saved items, followed issues and pathway progress stay in your browser. There are no accounts, cookies or trackers.</p></section>
    </div>
  )
}
