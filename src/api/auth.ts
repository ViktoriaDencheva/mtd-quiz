import type { AvatarId } from '../data/avatars.ts'

export interface User {
  id: string
  username: string
  email: string
  avatar: AvatarId | null
}

export interface AuthResponse {
  token: string
  user: User
}

export interface RegisterData {
  username: string
  email: string
  password: string
}

export type FieldErrors = Partial<Record<keyof RegisterData, string>>

// Thrown when the server answers with an error (e.g. 400, 401, 409)
export class ApiError extends Error {
  status: number
  fieldErrors: FieldErrors

  constructor(status: number, message: string, fieldErrors: FieldErrors = {}) {
    super(message)
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

interface ErrorBody {
  message?: string
  errors?: FieldErrors
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  let response: Response
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    // fetch only throws when the server cannot be reached at all
    throw new ApiError(0, 'We can’t reach the server. Check your connection and try again.')
  }

  const data: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    const error = (data ?? {}) as ErrorBody
    throw new ApiError(
      response.status,
      error.message ?? 'Something went wrong on our side. Please try again.',
      error.errors,
    )
  }
  return data as T
}

export function registerUser(data: RegisterData): Promise<AuthResponse> {
  return postJson<AuthResponse>('/api/auth/register', data)
}


export interface LoginData {
  email: string
  password: string
}

export function loginUser(data: LoginData): Promise<AuthResponse> {
  return postJson<AuthResponse>('/api/auth/login', data)
}

// Asks the server who belongs to a saved token (used after a page reload)
export async function fetchCurrentUser(token: string): Promise<User> {
  const response = await fetch('/api/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) {
    throw new ApiError(response.status, 'Please log in again.')
  }
  const data = (await response.json()) as { user: User }
  return data.user
}

export async function saveAvatar(token: string, avatar: AvatarId): Promise<User> {
  let response: Response
  try {
    response = await fetch('/api/auth/me/avatar', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ avatar }),
    })
  } catch {
    throw new ApiError(0, 'We can’t reach the server. Check your connection and try again.')
  }
  if (!response.ok) {
    throw new ApiError(response.status, 'Your avatar could not be saved. Please try again.')
  }
  const data = (await response.json()) as { user: User }
  return data.user
}