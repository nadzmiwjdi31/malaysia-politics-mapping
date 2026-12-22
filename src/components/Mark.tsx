/** The mark: a small parliament, seen from the public gallery. */
const dots = ([[13, 9], [8.4, 6], [4, 3]] as const).flatMap(([r, n]) => Array.from({ length: n }, (_, i) => {
  const t = i / (n - 1), a = Math.PI * (1 - t)
  return { x: 16 + r * Math.cos(a), y: 17 - r * Math.sin(a), t }
}))
export const Mark = () => (
  <svg className="mark" viewBox="1 2 30 17" width="38" height="22" aria-hidden="true">
    {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="1.75" fill={d.t < 0.4 ? 'var(--accent)' : 'currentColor'} />)}
  </svg>
)
