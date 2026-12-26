import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithUser } from '../test/renderWithUser.tsx'
import WelcomePage from './WelcomePage.tsx'

describe('WelcomePage', () => {
  it('shows links to register and log in for visitors', () => {
    renderWithUser(<WelcomePage />, '/')

    expect(screen.getByRole('heading', { name: 'How much MTD do you know?' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Register' })).toHaveAttribute('href', '/register')
    expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/login')
  })

  it('sends logged-in users straight to the home page', () => {
    renderWithUser(<WelcomePage />, '/', {
      user: { id: '1', username: 'quiz_fan', email: 'player@fh-ooe.at', avatar: null },
    })

    expect(screen.getByText('Home page')).toBeInTheDocument()
  })
})