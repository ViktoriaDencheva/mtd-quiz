import { Router } from 'express'
import type { Collection, ObjectId } from 'mongodb'
import { getDb } from './db.ts'

export type QuizColor = 'peach' | 'lime' | 'lavender'
export type QuizIllustration = 'web' | 'design' | 'media' | 'motion' | 'algorithm' | 'code'

export interface Question {
  text: string
  answers: string[]
  correctIndex: number
  explanation: string
}

// How a quiz is stored in MongoDB
export interface Quiz {
  slug: string
  title: string
  topic: string
  color: QuizColor
  illustration: QuizIllustration
  questions: Question[]
}

export function getQuizzes(): Collection<Quiz> {
  return getDb().collection<Quiz>('quizzes')
}

export async function createQuizIndexes(): Promise<void> {
  await getQuizzes().createIndex({ slug: 1 }, { unique: true })
}

export const quizzesRouter = Router()

type QuizSummary = Omit<Quiz, 'questions'> & { _id: ObjectId; questionCount: number }

quizzesRouter.get('/', async (_req, res) => {
  const quizzes = await getQuizzes()
    .aggregate<QuizSummary>([
      { $sort: { _id: 1 } },
      {
        $project: {
          slug: 1,
          title: 1,
          topic: 1,
          color: 1,
          illustration: 1,
          questionCount: { $size: '$questions' },
        },
      },
    ])
    .toArray()

  res.json({
    quizzes: quizzes.map(({ _id, ...quiz }) => ({ id: _id.toString(), ...quiz })),
  })
})
