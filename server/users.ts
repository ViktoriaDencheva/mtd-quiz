import type { Collection } from 'mongodb'
import { getDb } from './db.ts'

// How a user is stored in MongoDB
export interface User {
  username: string
  email: string
  passwordHash: string
  createdAt: Date
}

export function getUsers(): Collection<User> {
  return getDb().collection<User>('users')
}

// Unique indexes: MongoDB itself refuses a second user with the same email or username
export async function createUserIndexes(): Promise<void> {
  await getUsers().createIndex({ email: 1 }, { unique: true })
  // strength: 2 ignores upper/lower case, so "Viki" and "viki" count as the same name
  await getUsers().createIndex(
    { username: 1 },
    { unique: true, collation: { locale: 'en', strength: 2 } },
  )
}