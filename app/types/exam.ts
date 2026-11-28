export type ExamStatus = 'menunggu' | 'diperiksa' | 'menunggu-expertise' | 'selesai'

export type Modality = 'DX' | 'CT' | 'MRI' | 'USG'

export interface Exam {
  id: string
  /** Jam order, format HH:mm. */
  orderedAt: string
  /** Nomor rekam medis. */
  mrn: string
  patientName: string
  modality: Modality
  procedure: string
  requester: string
  status: ExamStatus
}

export interface ExamSummary {
  total: number
  counts: Record<ExamStatus, number>
}
