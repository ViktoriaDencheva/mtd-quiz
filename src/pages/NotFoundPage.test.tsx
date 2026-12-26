import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithUser } from '../test/renderWithUser.tsx'
import NotFoundPage from './NotFoundPage.tsx'

describe('NotFoundPage', () => {
  it('sends logged-in users back to the quizzes', () => {
    renderWithUser(<NotFoundPage />, '/does-not-exist', {
      user: { id: '1', username: 'quiz_fan', email: 'player@fh-ooe.at', avatar: 'peace' },
    })

    expect(screen.getByRole('heading', { name: 'This page does not exist.' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to quizzes' })).toHaveAttribute('href', '/home')
  })

  it('sends visitors back to the start page', () => {
    renderWithUser(<NotFoundPage />, '/does-not-exist')

    expect(screen.getByRole('link', { name: 'Back to start' })).toHaveAttribute('href', '/')
  })
})
