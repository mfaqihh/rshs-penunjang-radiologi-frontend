import { FILM_PALETTE, SAFELIGHT } from '~/theme/film-palette'
import type { ExamStatus, Modality } from '~/types/exam'

/** Urutan alur kerja: dari order masuk sampai hasil selesai. */
export const EXAM_STATUS_ORDER: readonly ExamStatus[] = [
  'menunggu',
  'diperiksa',
  'menunggu-expertise',
  'selesai',
]

export const EXAM_STATUS_LABEL: Record<ExamStatus, string> = {
  menunggu: 'Menunggu',
  diperiksa: 'Sedang diperiksa',
  'menunggu-expertise': 'Menunggu expertise',
  selesai: 'Selesai',
}

/** Warna segmen pada bilah ringkasan. Amber untuk status yang menunggu dokter. */
export const EXAM_STATUS_COLOR: Record<ExamStatus, string> = {
  menunggu: '#9AA8B3',
  diperiksa: FILM_PALETTE['500'],
  'menunggu-expertise': SAFELIGHT,
  selesai: FILM_PALETTE['800'],
}

export type TagSeverity = 'secondary' | 'info' | 'warn' | 'success'

export const EXAM_STATUS_SEVERITY: Record<ExamStatus, TagSeverity> = {
  menunggu: 'secondary',
  diperiksa: 'info',
  'menunggu-expertise': 'warn',
  selesai: 'success',
}

export const MODALITY_LABEL: Record<Modality, string> = {
  DX: 'Rontgen',
  CT: 'CT scan',
  MRI: 'MRI',
  USG: 'USG',
}
