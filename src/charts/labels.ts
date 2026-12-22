export type Spot = { x: number; y: number; anchor: 'start' | 'end' | 'middle'; dx: number; dy: number; show: boolean }
/** Greedy label placement: each label takes the first side that hits neither a dot nor an earlier label. */
export function placeLabels(pts: { x: number; y: number; t: string; first?: boolean }[], width: number, char = 7.1): Spot[] {
  // Points on the same spot are nudged apart so that both can be seen and clicked.
  const out: Spot[] = pts.map((p, i) => { const same = pts.slice(0, i).filter((q) => Math.hypot(q.x - p.x, q.y - p.y) < 9).length; return { x: p.x + same * 13, y: p.y, anchor: 'start', dx: 10, dy: 4, show: false } })
  const boxes = out.map((p) => [p.x - 7, p.y - 7, p.x + 7, p.y + 7])
  const hit = (b: number[]) => b[0] < 22 || b[2] > width - 12 || boxes.some((c) => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1])
  const order = pts.map((_, i) => i).sort((a, b) => Number(!!pts[b].first) - Number(!!pts[a].first))
  for (const i of order) {
    const { x, y } = out[i], w = pts[i].t.length * char
    const tries: [Spot['anchor'], number, number, number[]][] = [
      ['start', 10, 4, [x + 9, y - 7, x + 9 + w, y + 7]], ['end', -10, 4, [x - 9 - w, y - 7, x - 9, y + 7]],
      ['middle', 0, -11, [x - w / 2, y - 22, x + w / 2, y - 8]], ['middle', 0, 20, [x - w / 2, y + 9, x + w / 2, y + 23]],
      ['start', 6, -11, [x + 5, y - 22, x + 5 + w, y - 8]], ['start', 6, 20, [x + 5, y + 9, x + 5 + w, y + 23]],
      ['end', -6, -11, [x - 5 - w, y - 22, x - 5, y - 8]], ['end', -6, 20, [x - 5 - w, y + 9, x - 5, y + 23]],
    ]
    const t = tries.find((k) => !hit(k[3]))
    if (t) { Object.assign(out[i], { anchor: t[0], dx: t[1], dy: t[2], show: true }); boxes.push(t[3]) }
  }
  return out
}
