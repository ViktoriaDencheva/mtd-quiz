import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithUser } from '../test/renderWithUser.tsx'
import Navbar from './Navbar.tsx'

describe('Navbar', () => {
  it('shows only the logo before login', () => {
    renderWithUser(<Navbar />, '/')

    expect(screen.getByRole('link', { name: 'MTD Quiz' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Account menu' })).not.toBeInTheDocument()
  })

  it('opens the account menu and logs the user out', async () => {
    const { logout } = renderWithUser(<Navbar />, '/', {
      user: { id: '1', username: 'quiz_fan',email: 'player@fh-ooe.at', avatar: null },
    })

    expect(screen.getByRole('link', { name: 'Leaderboard' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Account menu' }))
    expect(screen.getByText('quiz_fan')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Log out' }))
    expect(logout).toHaveBeenCalled()
    
  })
})