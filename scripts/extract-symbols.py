"""Crops party symbols from the Election Commission's symbol list (PDF rendered to PNG).

pdftoppm -r 300 -png list.pdf work/hi
python3 scripts/extract-symbols.py work/hi public/symbols

Each symbol is taken from its own table cell by number, trimmed of white margin and otherwise unchanged.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

# number in the list of 28 November 2026 -> id used on this site
WANTED = {1: 'BN', 2: 'umno', 3: 'mca', 4: 'mic', 5: 'pas', 6: 'bersatu', 7: 'PH', 8: 'amanah', 9: 'pkr', 10: 'dap',
          11: 'gerakan', 14: 'psm', 22: 'wawasan', 24: 'bersama', 26: 'PN', 28: 'pejuang', 30: 'muda', 36: 'GPS', 38: 'pbb',
          39: 'supp', 40: 'pdp', 41: 'prs', 45: 'pbk', 48: 'upko', 49: 'warisan', 50: 'pbrs', 51: 'pbs', 52: 'star',
          65: 'gagasan', 66: 'GRS', 67: 'kdm'}


def lines(dark, axis, share):
    """Positions of ruled table lines along one axis."""
    on = np.where(dark.mean(axis=axis) > share)[0]
    return [g[len(g) // 2] for g in np.split(on, np.where(np.diff(on) > 3)[0] + 1) if len(g)]


def main(prefix, out):
    Path(out).mkdir(parents=True, exist_ok=True)
    number = 0
    for page in (1, 2, 3):
        im = Image.open(f'{prefix}-{page}.png').convert('RGB')
        a = np.asarray(im).astype(int)
        dark = a.max(axis=2) < 90
        rows = lines(dark, 1, 0.9)  # wider than the underlined page title
        assert len(rows) == (9, 9, 7)[page - 1], rows  # header lines, then one under each row
        body = dark[rows[1]:rows[2]]
        cols = lines(body, 0, 0.9)
        assert len(cols) == 13, cols
        for top, bottom in zip(rows[1:], rows[2:]):
            for c in range(4):
                number += 1
                if number not in WANTED:
                    continue
                x0, x1 = cols[c * 3 + 1] + 4, cols[c * 3 + 2] - 3
                cell = a[top + 4:bottom - 3, x0:x1]
                ink = cell.min(axis=2) < 236
                ys, xs = np.where(ink.any(axis=1))[0], np.where(ink.any(axis=0))[0]
                crop = Image.fromarray(cell[ys[0]:ys[-1] + 1, xs[0]:xs[-1] + 1].astype('uint8'))
                crop.save(Path(out) / f'{WANTED[number].lower()}.webp', quality=92, method=6)
    print(f'{len(WANTED)} symbols written')


main(*sys.argv[1:])
