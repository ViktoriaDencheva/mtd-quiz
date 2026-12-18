export interface User {
  id: string
  username: string
  email: string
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