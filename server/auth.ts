import bcrypt from 'bcrypt'
import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { MongoServerError } from 'mongodb'
import { getUsers } from './users.ts'

interface FieldErrors {
  username?: string
  email?: string
  password?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function createToken(userId: string): string {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error('JWT_SECRET is missing')
  }
  return jwt.sign({}, secret, { subject: userId, expiresIn: '7d' })
}

// The request body can contain anything, so only accept real strings
function readText(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function validateRegistration(username: string, email: string, password: string): FieldErrors {
  const errors: FieldErrors = {}
  if (username.length < 3 || username.length > 20) {
    errors.username = 'Use 3 to 20 characters.'
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a full email, e.g. name@fh-ooe.at'
  }
  if (password.length < 8) {
    errors.password = 'Use at least 8 characters.'
  } else if (Buffer.byteLength(password) > 72) {
    // bcrypt ignores everything after 72 bytes
    errors.password = 'This password is too long. Use a shorter one.'
  }
  return errors
}

export const authRouter = Router()

authRouter.post('/register', async (req, res) => {
  const username = readText(req.body?.username).trim()
  const email = readText(req.body?.email).trim().toLowerCase()
  const password = readText(req.body?.password)

  const errors = validateRegistration(username, email, password)
  if (Object.keys(errors).length > 0) {
    res.status(400).json({ errors })
    return
  }

  const passwordHash = await bcrypt.hash(password, 10)

  try {
    const result = await getUsers().insertOne({
      username,
      email,
      passwordHash,
      createdAt: new Date(),
    })
    const id = result.insertedId.toString()
    res.status(201).json({ token: createToken(id), user: { id, username, email } })
  } catch (err) {
    // 11000 = a unique index already contains this value
    if (err instanceof MongoServerError && err.code === 11000) {
      const taken: FieldErrors =
        'email' in err.keyPattern
          ? { email: 'This email is already registered. Log in instead.' }
          : { username: 'This username is taken. Try another one.' }
      res.status(409).json({ errors: taken })
      return
    }
    throw err
  }
})