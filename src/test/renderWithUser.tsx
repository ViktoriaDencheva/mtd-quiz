import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { vi } from 'vitest'
import { UserContext, type UserContextValue } from '../context/UserContext.ts'

// Renders a page with a fake UserContext and a small router,
// so tests can check where the page navigates without a real server.
export function renderWithUser(page: ReactNode, path: string, overrides: Partial<UserContextValue> = {}) {
  const userContext: UserContextValue = {
    user: null,
    isLoading: false,
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
    chooseAvatar: vi.fn(),
    ...overrides,
  }

  render(
    <UserContext.Provider value={userContext}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path={path} element={page} />
          <Route path="/home" element={<p>Home page</p>} />
          <Route path="/avatar" element={<p>Avatar page</p>} />
        </Routes>
      </MemoryRouter>
    </UserContext.Provider>,
  )

  return userContext
}