import { ApiError } from './auth.ts'

export type QuizColor = 'peach' | 'lime' | 'lavender'
export type QuizIllustration = 'web' | 'design' | 'media' | 'motion' | 'algorithm' | 'code'

export interface QuizSummary {
  id: string
  slug: string
  title: string
  topic: string
  color: QuizColor
  illustration: QuizIllustration
  questionCount: number
}

export async function fetchQuizzes(): Promise<QuizSummary[]> {
  let response: Response
  try {
    response = await fetch('/api/quizzes')
  } catch {
    throw new ApiError(0, 'We can’t reach the server. Check your connection and try again.')
  }
  if (!response.ok) {
    throw new ApiError(response.status, 'Quizzes could not be loaded.')
  }
  const data = (await response.json()) as { quizzes: QuizSummary[] }
  return data.quizzes
}
