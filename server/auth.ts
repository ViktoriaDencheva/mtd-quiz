import bcrypt from 'bcrypt'
import { Router, type RequestHandler } from 'express'
import jwt from 'jsonwebtoken'
import { MongoServerError, ObjectId } from 'mongodb'
import { getUsers, isAvatarId, toPublicUser } from './users.ts'

interface FieldErrors {
  username?: string
  email?: string
  password?: string
}

const USERNAME_PATTERN = /^[\p{L}\p{N}_]{3,20}$/u

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getSecret(): string {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error('JWT_SECRET is missing')
  }
  return secret
}

function createToken(userId: string): string {
  return jwt.sign({}, getSecret(), { subject: userId, expiresIn: '7d' })
}

// The request body can contain anything, so only accept real strings
function readText(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function validateRegistration(username: string, email: string, password: string): FieldErrors {
  const errors: FieldErrors = {}
  if (!USERNAME_PATTERN.test(username)) {
    errors.username = 'Use 3–20 letters, numbers or _.'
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
    res.status(201).json({ token: createToken(id), user: { id, username, email, avatar: null } })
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

authRouter.post('/login', async (req, res) => {
  const email = readText(req.body?.email).trim().toLowerCase()
  const password = readText(req.body?.password)

  const user = await getUsers().findOne({ email })
  const passwordMatches = user !== null && (await bcrypt.compare(password, user.passwordHash))

  // Same message for both cases, so nobody can find out which emails are registered
  if (!passwordMatches) {
    res.status(401).json({ message: 'Email or password is wrong. Please check both and try again.' })
    return
  }

  res.json({ token: createToken(user._id.toString()), user: toPublicUser(user) })
})

// Put this before every route that only logged-in users may use
export const requireAuth: RequestHandler = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '') ?? ''
  try {
    const payload = jwt.verify(token, getSecret())
    res.locals.userId = payload.sub
  } catch {
    res.status(401).json({ message: 'Please log in again.' })
    return
  }
  next()
}

// Returns the current user, e.g. after the page is reloaded
authRouter.get('/me', requireAuth, async (_req, res) => {
  const user = await getUsers().findOne({ _id: new ObjectId(String(res.locals.userId)) })
  if (!user) {
    res.status(401).json({ message: 'Please log in again.' })
    return
  }
  res.json({ user: toPublicUser(user) })
})


// Saves the avatar the user picked on the Avatar page
authRouter.patch('/me/avatar', requireAuth, async (req, res) => {
  const avatar = readText(req.body?.avatar)
  if (!isAvatarId(avatar)) {
    res.status(400).json({ message: 'Please choose one of the avatars.' })
    return
  }

  const user = await getUsers().findOneAndUpdate(
    { _id: new ObjectId(String(res.locals.userId)) },
    { $set: { avatar } },
    { returnDocument: 'after' },
  )
  if (!user) {
    res.status(401).json({ message: 'Please log in again.' })
    return
  }
  res.json({ user: toPublicUser(user) })
})