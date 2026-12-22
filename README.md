# Peta Politik

An interactive knowledge base on Malaysian politics: institutions, parties, ideas, leaders, elections, history and current issues, with sources.

It is a static site built with Vite, React and TypeScript. There is no server or database to run, and it works from any static host or subfolder.

## Run it

Needs Node 22.18 or later.

```bash
npm install
```

```bash
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Checks types and content, then writes the site to `dist/` |
| `npm run check` | Types, plus every cross-link, reference and constitutional article in the content |
| `npm run test:e2e` | Opens every route on desktop and mobile and exercises each tool. Build first. Needs Playwright with Chromium |
| `npm run data:elections` | Rebuilds the election files from a checkout of the source corpus |

## Update the content

All text lives in `src/content/`, one file per subject. `types.ts` describes each field, and your editor will flag anything missing. Nothing else needs changing: directories, search, cross-links and filters are built from these files.

| To change | Edit |
| --- | --- |
| Current issues and their date | `monitor.ts`. Set `updated` on the issue and `snapshotDate` for the site. Readers who follow an issue see that it changed |
| Party facts, positions and coalition history | `parties.ts` |
| Leaders and leadership styles | `leaders.ts` |
| Political system topics and constitutional articles | `system.ts` |
| Timeline, case studies, learning pathways | `history.ts`, `cases.ts`, `pathways.ts` |
| Books, thinkers, quotations, glossary | `books.ts`, `thinkers.ts`, `quotes.ts`, `glossary.ts` |
| Leader photographs | Add a 4:5 WebP to `public/portraits/`, then its id and credit to `portraits.ts`. Leaders without one keep the plain layout |
| Sources | `references.ts`. Other files cite these by `id` |

Editorial rules:

- Label each claim on the monitor as `fact`, `position`, `analysis` or `projection`.
- Set `check: 'primary'` on a quotation only after matching its wording to a published text.
- Set `check: 'confirmed'` on a reference only after finding the record itself.
- Give party positions as ranges with a reason. They are estimates.

## Update the election data

Clone the [Malaysian Election Corpus](https://github.com/Thevesh/paper-malaysian-election-corpus), then point the script at its `data` folder. `GEO_FILE` is the parliamentary boundary GeoJSON from the Department of Statistics Malaysia.

```bash
MECO_DIR=path/to/corpus/data GEO_FILE=path/to/electoral_0_parlimen.geojson npm run data:elections
```

The election explorer has a “Check for newer data” button that compares this copy with the corpus.

## Hosting

`.github/workflows/pages.yml` checks and builds every pull request, and deploys `main` to GitHub Pages after each merge.

It needs one setting, once: in the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**. The site then appears at <https://nadzmiwjdi31.github.io/malaysia-politics-mapping/>. To redeploy by hand, run the **Pages** workflow from the Actions tab.

Asset paths are relative and routes use the URL hash, so a custom domain or another static host needs no code change.

## Structure

```
src/content/     text and data, no layout
src/pages/       one file per section
src/tools/       institution map, bill stepper, majority calculator, seat map
src/charts/      seat chart, lines, bars, shared frame with table view
src/components/  shell, search, citations, buttons, filters
src/lib/         search index, reading list, formatting, election types
src/styles/      base.css (tokens), layout.css, pages.css
public/symbols/  party and coalition symbols, named by id
public/data/     constituency results and boundaries, loaded on demand
scripts/         data builder, content checker, browser test
```

Design tokens and rules are in [DESIGN.md](DESIGN.md).

## Data and licences

- Election results: Malaysian Election Corpus by Thevesh Thevananthan, CC0. Two polling dates are corrected here (27 July 1955 and 19 August 1959).
- Constituency boundaries: Department of Statistics Malaysia, CC BY 4.0, simplified.
- Party and coalition symbols: Election Commission of Malaysia, list of 28 November 2026. They belong to the parties and are used here only to identify them. Rebuild with `scripts/extract-symbols.py`.
- Photographs of leaders: supplied by the site owner, credited in `src/content/portraits.ts`. Six have no recorded source, and the source of one is disputed.
- Fonts: Schibsted Grotesk and Source Serif 4, SIL Open Font License.

## Limits

- Current affairs are a snapshot of 22 December 2026 and do not update themselves.
- Party positions, compass coordinates and leadership styles are editorial estimates. Do not cite them as data.
- References were matched to a catalogue, publisher or official record. Their summaries were mostly written without reading the full work.
- Two quotations are still labelled “Wording not checked”.
- The text was written with AI assistance and has not been peer reviewed.
