export type UserRole = 'admin' | 'radiografer' | 'radiolog'

export interface AuthUser {
  id: string
  username: string
  name: string
  role: UserRole
}

export interface LoginPayload {
  username: string
  password: string
}

export interface AuthSession {
  token: string
  user: AuthUser
}
