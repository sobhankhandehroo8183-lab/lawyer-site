export type Role = 'guest' | 'user' | 'admin'

export interface AuthUser {
  fullName: string
  phone: string
  role: Role
}

const STORAGE_KEY = 'auth-user'

export function getAuthUser(): AuthUser | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

export function setAuthUser(user: AuthUser) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY)
}

export function isAdmin(user: AuthUser | null): boolean {
  return user?.role === 'admin'
}