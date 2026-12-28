import { ApiError } from './auth.ts'

export type QuizColor = 'peach' | 'lime' | 'lavender'
export type QuizIllustration =
  | 'web'
  | 'design'
  | 'media'
  | 'motion'
  | 'algorithm'
  | 'code'

export interface QuizSummary {
  id: string
  slug: string
  title: string
  topic: string
  color: QuizColor
  illustration: QuizIllustration
  questionCount: number
}

export interface QuizQuestion {
  quizId: string
  attemptId: string
  title: string
  topic: string
  question: {
    text: string
    answers: string[]
  }
  questionNumber: number
  totalQuestions: number
  progress: number
}

export interface AnswerFeedback {
  quizId: string
  attemptId: string
  title: string
  questionText: string
  answers: string[]
  selectedIndex: number
  correctIndex: number
  correct: boolean
  explanation: string
  questionNumber: number
  totalQuestions: number
  score: number
  maxScore: number
  isLast: boolean
}

export interface AnswerSubmission {
  correct: boolean
  selectedAnswer: string
  correctAnswer: string
  explanation: string
  questionNumber: number
  totalQuestions: number
  score: number
  maxScore: number
  isLast: boolean
  nextQuestionNumber: number | null
}

export interface QuizResult {
  quizId: string
  attemptId: string
  title: string
  score: number
  maxScore: number
  correctCount: number
  totalQuestions: number
  percentage: number
  completedAt: string
}

const TOKEN_KEY = 'mtd-quiz-token'

function getToken(): string {
  const token = localStorage.getItem(TOKEN_KEY)
  if (!token) {
    throw new ApiError(401, 'Please log in again.')
  }
  return token
}

async function request<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  let response: Response

  try {
    response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getToken()}`,
        ...options.headers,
      },
    })
  } catch {
    throw new ApiError(
      0,
      'We can’t reach the server. Check your connection and try again.',
    )
  }

  const data: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    const error = data as { message?: string } | null
    throw new ApiError(
      response.status,
      error?.message ?? 'Something went wrong. Please try again.',
    )
  }

  return data as T
}

export async function fetchQuizzes(): Promise<QuizSummary[]> {
  let response: Response

  try {
    response = await fetch('/api/quizzes')
  } catch {
    throw new ApiError(
      0,
      'We can’t reach the server. Check your connection and try again.',
    )
  }

  if (!response.ok) {
    throw new ApiError(response.status, 'Quizzes could not be loaded.')
  }

  const data = (await response.json()) as { quizzes: QuizSummary[] }
  return data.quizzes
}

export function startQuizAttempt(
  quizId: string,
): Promise<{ attemptId: string; quizId: string }> {
  return request(`/api/quizzes/${quizId}/attempts`, {
    method: 'POST',
    body: JSON.stringify({}),
  })
}

export function fetchCurrentQuestion(
  quizId: string,
  attemptId: string,
): Promise<QuizQuestion> {
  return request(
    `/api/quizzes/${quizId}/attempts/${attemptId}/current`,
  )
}

export function submitQuizAnswer(
  quizId: string,
  attemptId: string,
  answerIndex: number,
): Promise<AnswerSubmission> {
  return request(
    `/api/quizzes/${quizId}/attempts/${attemptId}/answer`,
    {
      method: 'POST',
      body: JSON.stringify({ answerIndex }),
    },
  )
}

export function fetchAnswerFeedback(
  quizId: string,
  attemptId: string,
): Promise<AnswerFeedback> {
  return request(
    `/api/quizzes/${quizId}/attempts/${attemptId}/feedback`,
  )
}

export function fetchQuizResult(
  quizId: string,
  attemptId: string,
): Promise<QuizResult> {
  return request(
    `/api/quizzes/${quizId}/attempts/${attemptId}/result`,
  )
}

export async function fetchLatestQuizResult(
  quizId: string,
): Promise<QuizResult | null> {
  const data = await request<{
    result: QuizResult | null
  }>(`/api/quizzes/${quizId}/latest-result`)

  return data.result
}