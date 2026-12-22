const paths = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4.5 4.5',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6 6 18',
  bookmark: 'M7 4h10v16l-5-4-5 4V4Z', bell: 'M6 16h12l-1.5-2V10a4.5 4.5 0 0 0-9 0v4L6 16Zm4 3h4M12 5.5V4',
  arrow: 'M5 12h14m-5-5 5 5-5 5', back: 'M19 12H5m5-5-5 5 5 5', external: 'M9 6H5v13h13v-4M13 5h6v6m0-6-8 8',
  copy: 'M9 9h10v11H9zM15 9V4H5v11h4', check: 'M5 12.5 10 17 19 7', down: 'M6 9l6 6 6-6', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14',
  table: 'M4 5h16v14H4zM4 10h16M10 5v14', chart: 'M5 19V11M12 19V5M19 19v-5', prev: 'M14.5 6 8.5 12l6 6', next: 'M9.5 6l6 6-6 6', reset: 'M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4',
} as const
export type IconName = keyof typeof paths
export function Icon({ name, size = 18, fill = false }: { name: IconName; size?: number; fill?: boolean }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
