import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchQuizzes, type QuizSummary } from '../api/quizzes.ts'
import { renderWithUser } from '../test/renderWithUser.tsx'
import HomePage from './HomePage.tsx'

// Replace the real server call with a fake one in these tests
vi.mock('../api/quizzes.ts', () => ({ fetchQuizzes: vi.fn() }))

const user = { id: '1', username: 'quiz_fan', email: 'player@fh-ooe.at', avatar: null }

const quiz: QuizSummary = {
  id: 'abc123',
  slug: 'web-fundamentals',
  title: 'Web Fundamentals',
  topic: 'Web',
  color: 'peach',
  illustration: 'web',
  questionCount: 8,
}

afterEach(() => {
  vi.mocked(fetchQuizzes).mockReset()
})

describe('HomePage', () => {
  it('shows the quizzes from the server', async () => {
    vi.mocked(fetchQuizzes).mockResolvedValue([quiz])
    renderWithUser(<HomePage />, '/home', { user })

    expect(screen.getByText('Hi, quiz_fan')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Web Fundamentals' })).toBeInTheDocument()
    expect(screen.getByText('8 questions · 80 pts')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Start quiz Web Fundamentals' })).toHaveAttribute('href', '/quiz/abc123')
  })

  it('shows an error and loads again after "Try again"', async () => {
    vi.mocked(fetchQuizzes).mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce([quiz])
    renderWithUser(<HomePage />, '/home', { user })

    expect(await screen.findByText('Quizzes could not be loaded')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))

    expect(await screen.findByRole('heading', { name: 'Web Fundamentals' })).toBeInTheDocument()
    expect(fetchQuizzes).toHaveBeenCalledTimes(2)
  })
})
