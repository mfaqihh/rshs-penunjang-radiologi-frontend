import type { AuthSession, LoginPayload } from '~/types/auth'

export class AuthError extends Error {
  constructor(message = 'Kredensial tidak valid') {
    super(message)
    this.name = 'AuthError'
  }
}

/**
 * HANYA UNTUK DEMO. Akun dan kata sandi di bawah ikut terkirim ke browser.
 * Saat backend Elysia siap, ganti isi `login` dengan pemanggilan Eden, misalnya:
 *
 *   const { $api } = useNuxtApp()
 *   const { data, error } = await $api.auth.login.post(payload)
 *   if (error) throw new AuthError()
 *   return data
 *
 * Bentuk `AuthSession` yang dikembalikan tidak perlu berubah.
 */

const DEMO_ACCOUNTS = [
  {
    username: 'admin',
    password: 'admin123',
    user: { id: '1', username: 'admin', name: 'Admin Radiologi', role: 'admin' },
  },
  {
    username: 'radiografer',
    password: 'radio123',
    user: { id: '2', username: 'radiografer', name: 'Rina Radiografer', role: 'radiografer' },
  },
  {
    username: 'dokter',
    password: 'dokter123',
    user: { id: '3', username: 'dokter', name: 'dr. Budi, Sp.Rad', role: 'radiolog' },
  },
] as const satisfies ReadonlyArray<{ username: string; password: string; user: AuthSession['user'] }>

const FAKE_LATENCY_MS = 700

export const authService = {
  async login({ username, password }: LoginPayload): Promise<AuthSession> {
    await new Promise((resolve) => setTimeout(resolve, FAKE_LATENCY_MS))

    const account = DEMO_ACCOUNTS.find(
      (item) => item.username === username.trim().toLowerCase() && item.password === password,
    )
    if (!account) throw new AuthError()

    return { token: `demo-token-${account.user.id}`, user: { ...account.user } }
  },
}
