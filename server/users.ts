import type { Collection, WithId } from 'mongodb'
import { getDb } from './db.ts'

// The avatars a user can pick on the Avatar page (same ids as in src/data/avatars.ts)
export const AVATARS = ['beats', 'cozy', 'peace', 'varsity', 'chill', 'curls'] as const
export type AvatarId = (typeof AVATARS)[number]

export function isAvatarId(value: string): value is AvatarId {
  return (AVATARS as readonly string[]).includes(value)
}

// How a user is stored in MongoDB
export interface User {
  username: string
  email: string
  passwordHash: string
  createdAt: Date
  avatar?: AvatarId
}

export function toPublicUser(user: WithId<User>) {
  return {
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    avatar: user.avatar ?? null,
  }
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