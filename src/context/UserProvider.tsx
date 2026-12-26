import { useEffect, useState, type ReactNode } from 'react'
import {
  fetchCurrentUser,
  loginUser,
  registerUser,
  saveAvatar,
  type AuthResponse,
  type LoginData,
  type RegisterData,
  type User,
} from '../api/auth.ts'
import type { AvatarId } from '../data/avatars.ts'
import { UserContext } from './UserContext.ts'

const TOKEN_KEY = 'mtd-quiz-token'

export default function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  // Only need to wait if there is a saved token to check
  const [isLoading, setIsLoading] = useState(() => localStorage.getItem(TOKEN_KEY) !== null)

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) return

    fetchCurrentUser(token)
      .then(setUser)
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setIsLoading(false))
  }, [])

  function saveSession({ token, user }: AuthResponse) {
    localStorage.setItem(TOKEN_KEY, token)
    setUser(user)
  }

  const value = {
    user,
    isLoading,
    login: async (data: LoginData) => saveSession(await loginUser(data)),
    register: async (data: RegisterData) => saveSession(await registerUser(data)),
    logout: () => {
      localStorage.removeItem(TOKEN_KEY)
      setUser(null)
    },
    chooseAvatar: async (avatar: AvatarId) => {
      setUser(await saveAvatar(localStorage.getItem(TOKEN_KEY) ?? '', avatar))
    },
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}