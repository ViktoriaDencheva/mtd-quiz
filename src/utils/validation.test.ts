import { describe, expect, it } from 'vitest'
import { validateEmail, validateLoginPassword, validateNewPassword, validateUsername } from './validation.ts'

describe('validateUsername', () => {
  it('accepts letters, numbers and _', () => {
    expect(validateUsername('quiz_fan')).toBeUndefined()
    expect(validateUsername('player2027')).toBeUndefined()
  })

  it('asks for a username when the field is empty', () => {
    expect(validateUsername('   ')).toBe('Enter a username.')
  })

  it('rejects names that are too short, too long or contain spaces', () => {
    expect(validateUsername('vi')).toBe('Use 3–20 letters, numbers or _.')
    expect(validateUsername('a'.repeat(21))).toBe('Use 3–20 letters, numbers or _.')
    expect(validateUsername('quiz fan')).toBe('Use 3–20 letters, numbers or _.')
  })
})

describe('validateEmail', () => {
  it('accepts a full email', () => {
    expect(validateEmail('name@fh-ooe.at')).toBeUndefined()
  })

  it('rejects an email without a domain ending', () => {
    expect(validateEmail('player@fh-ooe')).toBe('Enter a full email, e.g. name@fh-ooe.at')
  })

  it('asks for an email when the field is empty', () => {
    expect(validateEmail('')).toBe('Enter your email.')
  })
})

describe('validateNewPassword', () => {
  it('needs at least 8 characters', () => {
    expect(validateNewPassword('1234567')).toBe('Use at least 8 characters.')
    expect(validateNewPassword('12345678')).toBeUndefined()
  })

  it('rejects passwords longer than bcrypt can handle', () => {
    expect(validateNewPassword('a'.repeat(73))).toBe('This password is too long. Use a shorter one.')
  })
})

describe('validateLoginPassword', () => {
  it('only checks that a password was entered', () => {
    expect(validateLoginPassword('')).toBe('Enter your password.')
    expect(validateLoginPassword('short')).toBeUndefined()
  })
})