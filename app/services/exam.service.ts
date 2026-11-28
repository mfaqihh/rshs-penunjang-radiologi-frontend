import type { Exam } from '~/types/exam'

/**
 * DATA CONTOH untuk demo. Nama pasien dan nomor RM fiktif.
 * Saat backend siap, ganti isi `listToday` dengan pemanggilan Eden:
 *
 *   const { $api } = useNuxtApp()
 *   const { data } = await $api.exams.today.get()
 *
 * Bentuk `Exam[]` yang dikembalikan tidak perlu berubah.
 */
const MOCK_EXAMS: readonly Exam[] = [
  { id: 'ord-001', orderedAt: '07:40', mrn: '0012345', patientName: 'Siti Aminah', modality: 'DX', procedure: 'Thorax PA', requester: 'Poli Paru', status: 'selesai' },
  { id: 'ord-002', orderedAt: '08:05', mrn: '0023871', patientName: 'Budi Hartono', modality: 'DX', procedure: 'Lumbosacral AP/Lateral', requester: 'Poli Saraf', status: 'menunggu-expertise' },
  { id: 'ord-003', orderedAt: '08:30', mrn: '0031122', patientName: 'Rahmat Hidayat', modality: 'CT', procedure: 'Kepala tanpa kontras', requester: 'IGD', status: 'diperiksa' },
  { id: 'ord-004', orderedAt: '08:55', mrn: '0045098', patientName: 'Dewi Lestari', modality: 'USG', procedure: 'Abdomen atas', requester: 'Poli Penyakit Dalam', status: 'menunggu-expertise' },
  { id: 'ord-005', orderedAt: '09:10', mrn: '0052764', patientName: 'Agus Salim', modality: 'DX', procedure: 'Genu kanan AP/Lateral', requester: 'Poli Bedah Ortopedi', status: 'diperiksa' },
  { id: 'ord-006', orderedAt: '09:25', mrn: '0067319', patientName: 'Nurhayati', modality: 'MRI', procedure: 'Lumbal dengan kontras', requester: 'Poli Bedah Saraf', status: 'menunggu' },
  { id: 'ord-007', orderedAt: '09:40', mrn: '0078450', patientName: 'Teguh Prasetyo', modality: 'DX', procedure: 'Thorax AP', requester: 'Ruang Rawat Inap', status: 'menunggu' },
  { id: 'ord-008', orderedAt: '09:52', mrn: '0081937', patientName: 'Lina Marlina', modality: 'CT', procedure: 'Thorax dengan kontras', requester: 'Poli Onkologi', status: 'menunggu' },
]

export const examService = {
  async listToday(): Promise<Exam[]> {
    return MOCK_EXAMS.map((exam) => ({ ...exam }))
  },
}
