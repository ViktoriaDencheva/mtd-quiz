import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/auth.ts'
import { renderWithUser } from '../test/renderWithUser.tsx'
import RegisterPage from './RegisterPage.tsx'

async function fillForm(username: string, email: string, password: string) {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Username'), username)
  await user.type(screen.getByLabelText('Email'), email)
  await user.type(screen.getByLabelText('Password'), password)
  await user.click(screen.getByRole('button', { name: 'Create account' }))
}

describe('RegisterPage', () => {
  it('shows an error for every empty field and does not send the form', async () => {
    const { register } = renderWithUser(<RegisterPage />, '/register')

    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))

    expect(screen.getByText('Enter a username.')).toBeInTheDocument()
    expect(screen.getByText('Enter your email.')).toBeInTheDocument()
    expect(screen.getByText('Use at least 8 characters.')).toBeInTheDocument()
    expect(screen.getByLabelText('Username')).toHaveFocus()
    expect(register).not.toHaveBeenCalled()
  })

  it('removes an error as soon as the field is fixed', async () => {
    renderWithUser(<RegisterPage />, '/register')
    const user = userEvent.setup()

    await user.type(screen.getByLabelText('Email'), 'viktoria@fh-ooe')
    await user.tab()
    expect(screen.getByText('Enter a full email, e.g. name@fh-ooe.at')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Email'), '.at')
    expect(screen.queryByText('Enter a full email, e.g. name@fh-ooe.at')).not.toBeInTheDocument()
  })

  it('shows the server error under the right field', async () => {
    renderWithUser(<RegisterPage />, '/register', {
      register: vi.fn().mockRejectedValue(
        new ApiError(409, 'Conflict', { username: 'This username is taken. Try another one.' }),
      ),
    })

    await fillForm('viki', 'viktoria@fh-ooe.at', 'password123')

    expect(await screen.findByText('This username is taken. Try another one.')).toBeInTheDocument()
    expect(screen.getByLabelText('Username')).toHaveAttribute('aria-invalid', 'true')
  })

  it('registers the user and opens the avatar page', async () => {
    const { register } = renderWithUser(<RegisterPage />, '/register', {
      register: vi.fn().mockResolvedValue(undefined),
    })

    await fillForm('viki_d', 'viktoria@fh-ooe.at', 'password123')

    expect(register).toHaveBeenCalledWith({
      username: 'viki_d',
      email: 'viktoria@fh-ooe.at',
      password: 'password123',
    })
    expect(await screen.findByText('Avatar page')).toBeInTheDocument()
  })
})