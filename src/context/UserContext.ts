import { createContext } from 'react'
import type { AvatarId } from '../data/avatars.ts'
import type { LoginData, RegisterData, User } from '../api/auth.ts'

export interface UserContextValue {
  user: User | null
  isLoading: boolean
  login: (data: LoginData) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  chooseAvatar: (avatar: AvatarId) => Promise<void>
}

export const UserContext = createContext<UserContextValue | null>(null)