// Checks for the Login and Register forms.

const USERNAME_PATTERN = /^[\p{L}\p{N}_]{3,20}$/u
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateUsername(value: string): string | undefined {
  const username = value.trim()
  if (username === '') return 'Enter a username.'
  if (!USERNAME_PATTERN.test(username)) return 'Use 3–20 letters, numbers or _.'
  return undefined
}

export function validateEmail(value: string): string | undefined {
  const email = value.trim()
  if (email === '') return 'Enter your email.'
  if (!EMAIL_PATTERN.test(email)) return 'Enter a full email, e.g. name@fh-ooe.at'
  return undefined
}

export function validateNewPassword(value: string): string | undefined {
  if (value.length < 8) return 'Use at least 8 characters.'
  if (new TextEncoder().encode(value).length > 72) return 'This password is too long. Use a shorter one.'
  return undefined
}

export function validateLoginPassword(value: string): string | undefined {
  if (value === '') return 'Enter your password.'
  return undefined
}