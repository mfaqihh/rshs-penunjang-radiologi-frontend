import { defineStore } from 'pinia'
import { authService } from '~/services/auth.service'
import type { AuthSession, LoginPayload } from '~/types/auth'

const SESSION_COOKIE = 'rad_session'
const SECONDS_PER_MINUTE = 60
const MINUTES_PER_HOUR = 60
const SHIFT_HOURS = 8
// Satu shift kerja. Sengaja tanpa "ingat saya": komputer di unit radiologi dipakai bergantian.
const SESSION_MAX_AGE_SECONDS = SECONDS_PER_MINUTE * MINUTES_PER_HOUR * SHIFT_HOURS

export const useAuthStore = defineStore('auth', () => {
  // Disimpan di cookie supaya middleware bisa membacanya saat SSR.
  const session = useCookie<AuthSession | null>(SESSION_COOKIE, {
    default: () => null,
    maxAge: SESSION_MAX_AGE_SECONDS,
    sameSite: 'lax',
  })

  const user = computed(() => session.value?.user ?? null)
  const isAuthenticated = computed(() => Boolean(session.value?.token))

  async function login(payload: LoginPayload) {
    session.value = await authService.login(payload)
  }

  function logout() {
    session.value = null
  }

  return { user, isAuthenticated, login, logout }
})
