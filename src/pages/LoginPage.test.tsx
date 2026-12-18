import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/auth.ts'
import { renderWithUser } from '../test/renderWithUser.tsx'
import LoginPage from './LoginPage.tsx'

async function logIn(email: string, password: string) {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Email'), email)
  await user.type(screen.getByLabelText('Password'), password)
  await user.click(screen.getByRole('button', { name: 'Log in' }))
}

describe('LoginPage', () => {
  it('shows a clear message when email or password is wrong', async () => {
    renderWithUser(<LoginPage />, '/login', {
      login: vi
        .fn()
        .mockRejectedValue(new ApiError(401, 'Email or password is wrong. Please check both and try again.')),
    })

    await logIn('viktoria@fh-ooe.at', 'wrongpass')

    expect(await screen.findByRole('alert')).toHaveTextContent('Email or password is wrong')
    expect(screen.getByLabelText('Password')).toHaveAttribute('aria-invalid', 'true')
  })

  it('logs in and opens the home page', async () => {
    const { login } = renderWithUser(<LoginPage />, '/login', {
      login: vi.fn().mockResolvedValue(undefined),
    })

    await logIn('viktoria@fh-ooe.at', 'password123')

    expect(login).toHaveBeenCalledWith({ email: 'viktoria@fh-ooe.at', password: 'password123' })
    expect(await screen.findByText('Home page')).toBeInTheDocument()
  })
})