/**
 * Photographs supplied by the site owner, who named each person. Files: public/portraits/<leader id>.webp, 4:5.
 * Credits come from the Wikimedia Commons file with the same proportions and subject. An empty entry shows
 * “Photo source not recorded”.
 */
export interface Portrait { credit?: string; licence?: string; url?: string }
export const portraits: Record<string, Portrait> = {
  'tunku': { credit: 'Harry Pot / Anefo, Nationaal Archief, 1960', licence: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Aankomst_van_premier_van_Malakka_Abdul_Rahman,_Bestanddeelnr_911-2803.jpg' },
  'razak': { credit: 'Ron Kroon / Anefo, Nationaal Archief, 1968', licence: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Tun_Abdul_Razak_1968.jpg' },
  'mahathir': { credit: 'Syrenn, 2003', licence: 'public domain', url: 'https://commons.wikimedia.org/wiki/File:Mahathir_Mohamad_addressing_the_United_Nations_General_Assembly_(September_25_2003).jpg' },
  'abdullah': { credit: 'Shiv Raj, Prime Minister’s Office, Government of India, 2006', licence: 'GODL-India', url: 'https://commons.wikimedia.org/wiki/File:Abdullah_Ahmad_Badawi_at_the_XIVth_Non-Aligned_Movement_Summit_at_Havana,_Cuba_on_September_16,_2006.jpg' },
  'najib': { credit: 'Government of Malaysia, 2008', licence: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Najib_Razak_2008-08-21.jpg' },
  'muhyiddin': { credit: 'Azlandy Mohammid Ali Tuah, Universiti Malaysia Sarawak, 2021', licence: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Muhyiddin_Yassin_(51087589446)_(cropped).jpg' },
  'ismail-sabri': { credit: 'Laily Rachev, BPMI Setpres, 2022', licence: 'public domain in Indonesia', url: 'https://commons.wikimedia.org/wiki/File:Ismail_Sabri_Yaakob_01042022_(cropped).jpg' },
  'anwar': { credit: 'Prime Minister’s Office of Japan, 2024', licence: 'Government of Japan Standard Terms of Use 2.0', url: 'https://commons.wikimedia.org/wiki/File:PM_of_Malaysia_Anwar_Ibrahim_meeting_with_PM_of_Japan_Fumio_Kishida_(2024)_(cropped).jpg' },
  'onn': { credit: 'The National Archives (UK), CO 1069/504, 1948', url: 'https://commons.wikimedia.org/wiki/File:Onnjaafarportrait.jpg' },
  'lim-kit-siang': { credit: 'Firdaus Latif', licence: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Lim_Kit_Siang_cropped.jpg' },
  'karpal': { credit: '__earth, 2011', licence: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:Karpal_Singh_in_Kuching,_2011.jpg' },
  'wan-azizah': { credit: 'Pocket News, 2015', licence: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Wan_Azizah.jpg' },
  'taib': { credit: 'Universiti Malaysia Sarawak, 2022', licence: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:MKUNIMAS26_Abdul_Taib_Mahmud_(cropped).jpg' },
  'hussein': {},
  'dr-ismail': {},
  'tan-cheng-lock': {},
  'burhanuddin': {},
  'razaleigh': {},
  'nik-aziz': {},
}
