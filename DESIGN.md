# Design

Swiss editorial: white ground, dark navy ink, one muted red accent. Hairlines and space do the work that boxes would do elsewhere. The signature is the seat chart, one dot per elected member.

All values are custom properties at the top of `src/styles/base.css`. Change them there to re-skin the site.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--paper` / `--band` / `--band-2` | `#fff` / `#f2f5f8` / `#e6ebf1` | Page, full-width bands, quiet fills |
| `--ink` / `--ink-2` / `--ink-3` | `#14202e` / `#3f4e5e` / `#5a6978` | Text, secondary, captions |
| `--line` / `--line-strong` | `#d6dde5` / `#a9b4c0` | Rules, control borders |
| `--accent` | `#8f1d2c` | Current item, focus, slider, hover. Never a party |
| `--c-bn` `--c-ph` `--c-pn` `--c-gps` `--c-sabah` `--c-other` | see file | Coalition families in charts only |

Party colours identify and carry no judgement. Never use them for text, and always pair them with a label or table.

## Type

- Schibsted Grotesk for headings, controls and data.
- Source Serif 4 for leads, long reading and quotations.
- Reading measure 65 to 75 characters. Sentence case everywhere.

## Rules

- Lists use hairlines. Do not put them in cards.
- Every chart sits in `Figure`, which gives it a title, legend, source and table view.
- Marks can be reached by keyboard, or the same data is in the table.
- Motion is limited to state changes, and stops under `prefers-reduced-motion`.
- Breakpoints: 1100, 960, 820 and 700/600 px. Touch targets are 44 px on phones.
