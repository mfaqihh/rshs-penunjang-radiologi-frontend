import type { ZodType } from 'zod'

/**
 * Mengubah skema Zod menjadi aturan validasi per-field untuk vee-validate.
 *
 * Dipakai sebagai pengganti `toTypedSchema` dari @vee-validate/zod, karena
 * paket itu versi 4.15.x dibuat untuk Zod 3 sedangkan proyek ini memakai Zod 4.
 * Fungsi ini hanya bergantung pada `safeParse`, jadi aman lintas versi Zod.
 */
export function zodRule(schema: ZodType) {
  return (value: unknown): true | string => {
    const result = schema.safeParse(value)
    if (result.success) return true
    return result.error.issues[0]?.message ?? 'Isian tidak valid.'
  }
}
