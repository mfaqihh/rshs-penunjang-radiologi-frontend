import type { UserRole } from '~/types/auth'

// Dipakai bersama oleh middleware, composable, dan halaman (auto-import dari utils/).

export const DEFAULT_HOME = '/dashboard'

export const ROLE_LABEL: Record<UserRole, string> = {
  admin: 'Admin',
  radiografer: 'Radiografer',
  radiolog: 'Dokter radiolog',
}

/**
 * Hanya menerima path internal untuk query `?redirect=`.
 * Menolak URL luar seperti `//evil.com` atau `/\evil.com` (open redirect).
 */
export function safeRedirectPath(target: unknown): string {
  if (typeof target !== 'string') return DEFAULT_HOME
  const isInternal =
    target.startsWith('/') && !target.startsWith('//') && !target.startsWith('/\\')
  return isInternal ? target : DEFAULT_HOME
}
