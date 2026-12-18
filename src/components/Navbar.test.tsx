import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithUser } from '../test/renderWithUser.tsx'
import Navbar from './Navbar.tsx'

describe('Navbar', () => {
  it('shows only the logo before login', () => {
    renderWithUser(<Navbar />, '/')

    expect(screen.getByRole('link', { name: 'MTD Quiz' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Log out' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Leaderboard' })).not.toBeInTheDocument()
  })

  it('shows the username and logs the user out', async () => {
    const { logout } = renderWithUser(<Navbar />, '/', {
      user: { id: '1', username: 'quiz_fan',email: 'player@fh-ooe.at', avatar: null },
    })

    expect(screen.getByText('quiz_fan')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Log out' }))

    expect(logout).toHaveBeenCalled()
  })
})