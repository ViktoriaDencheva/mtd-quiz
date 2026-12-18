import { useContext } from 'react'
import { UserContext, type UserContextValue } from './UserContext.ts'

export function useUser(): UserContextValue {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used inside <UserProvider>')
  }
  return context
}