/** Photographs supplied by the site owner, who named each person. The credits here come from the image files. An empty entry shows “Photo source not recorded”. Files: public/portraits/<leader id>.webp, 4:5. */
export interface Portrait { credit?: string; licence?: string; url?: string }
export const portraits: Record<string, Portrait> = {
  tunku: {}, razak: {}, hussein: {}, mahathir: {}, abdullah: { credit: 'Shiv Raj, 16 September 2006' }, najib: {}, muhyiddin: { credit: 'Azlandy Mohammid Ali Tuah, UNIMAS, 2021' }, 'ismail-sabri': {}, anwar: {},
  onn: {}, 'dr-ismail': {}, 'tan-cheng-lock': {}, burhanuddin: {}, 'lim-kit-siang': {}, karpal: {}, razaleigh: {},
  'wan-azizah': {}, taib: {}, 'nik-aziz': {},
}
