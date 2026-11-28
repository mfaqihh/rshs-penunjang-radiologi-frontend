import type { UserRole } from '~/types/auth'

export interface NavItem {
  label: string
  to: string
  /** Kelas ikon PrimeIcons, misalnya `pi pi-home`. */
  icon: string
  /** Peran yang boleh melihat menu ini. */
  roles: readonly UserRole[]
  /** Menu yang halamannya belum dibuat tampil redup dan tidak bisa diklik. */
  disabled?: boolean
}
