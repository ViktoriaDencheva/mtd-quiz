import { Router } from 'express'
import type { Collection, ObjectId } from 'mongodb'
import { ObjectId as MongoObjectId } from 'mongodb'
import { getDb } from './db.ts'
import { requireAuth } from './auth.ts'

export type QuizColor = 'peach' | 'lime' | 'lavender'
export type QuizIllustration =
  | 'web'
  | 'design'
  | 'media'
  | 'motion'
  | 'algorithm'
  | 'code'

export interface Question {
  text: string
  answers: string[]
  correctIndex: number
  explanation: string
}

export interface Quiz {
  slug: string
  title: string
  topic: string
  color: QuizColor
  illustration: QuizIllustration
  questions: Question[]
}

interface SubmittedAnswer {
  questionIndex: number
  answerIndex: number
  correct: boolean
}

interface QuizAttempt {
  userId: ObjectId
  quizId: ObjectId
  answers: SubmittedAnswer[]
  currentIndex: number
  score: number
  createdAt: Date
  completedAt?: Date
}

export function getQuizzes(): Collection<Quiz> {
  return getDb().collection<Quiz>('quizzes')
}

function getAttempts(): Collection<QuizAttempt> {
  return getDb().collection<QuizAttempt>('quizAttempts')
}

export async function createQuizIndexes(): Promise<void> {
  await getQuizzes().createIndex({ slug: 1 }, { unique: true })
  await getAttempts().createIndex({ userId: 1, quizId: 1, createdAt: -1 })
  await getAttempts().createIndex({ completedAt: 1 })
}

export const quizzesRouter = Router()

const validObjectId = (value: string): boolean =>
  MongoObjectId.isValid(value) && new MongoObjectId(value).toString() === value

function readId(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function getUserId(res: { locals: Record<string, unknown> }): ObjectId {
  return new MongoObjectId(String(res.locals.userId))
}

quizzesRouter.get('/', async (_req, res) => {
  const quizzes = await getQuizzes()
    .aggregate<Quiz & { _id: ObjectId; questionCount: number }>([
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
    quizzes: quizzes.map(({ _id, ...quiz }) => ({
      id: _id.toString(),
      ...quiz,
    })),
  })
})

/**
 * Start a new attempt.
 * Correct answers are never sent to the browser.
 */
quizzesRouter.post('/:quizId/attempts', requireAuth, async (req, res) => {
  const quizId = readId(req.params.quizId)

  if (!validObjectId(quizId)) {
    res.status(400).json({ message: 'Invalid quiz.' })
    return
  }

  const quiz = await getQuizzes().findOne({
    _id: new MongoObjectId(quizId),
  } as never)

  if (!quiz || quiz.questions.length === 0) {
    res.status(404).json({ message: 'Quiz not found.' })
    return
  }

  const attempt: QuizAttempt = {
    userId: getUserId(res),
    quizId: new MongoObjectId(quizId),
    answers: [],
    currentIndex: 0,
    score: 0,
    createdAt: new Date(),
  }

  const result = await getAttempts().insertOne(attempt)

  res.status(201).json({
    attemptId: result.insertedId.toString(),
    quizId,
  })
})

/**
 * Fetch the current unanswered question.
 */
quizzesRouter.get(
  '/:quizId/attempts/:attemptId/current',
  requireAuth,
  async (req, res) => {
    const quizId = readId(req.params.quizId)
    const attemptId = readId(req.params.attemptId)

    if (!validObjectId(quizId) || !validObjectId(attemptId)) {
      res.status(400).json({ message: 'Invalid quiz attempt.' })
      return
    }

    const attempt = await getAttempts().findOne({
      _id: new MongoObjectId(attemptId),
      quizId: new MongoObjectId(quizId),
      userId: getUserId(res),
    } as never)

    if (!attempt) {
      res.status(404).json({ message: 'Quiz attempt not found.' })
      return
    }

    const quiz = await getQuizzes().findOne({
      _id: attempt.quizId,
    } as never)

    if (!quiz) {
      res.status(404).json({ message: 'Quiz not found.' })
      return
    }

    if (attempt.completedAt || attempt.currentIndex >= quiz.questions.length) {
      res.status(409).json({ message: 'This quiz has already been completed.' })
      return
    }

    const question = quiz.questions[attempt.currentIndex]

    res.json({
      quizId,
      attemptId,
      title: quiz.title,
      topic: quiz.topic,
      question: {
        text: question.text,
        answers: question.answers,
      },
      questionNumber: attempt.currentIndex + 1,
      totalQuestions: quiz.questions.length,
      progress: Math.round(
        (attempt.currentIndex / quiz.questions.length) * 100,
      ),
    })
  },
)

/**
 * Submit an answer. Correctness is checked on the server.
 */
quizzesRouter.post(
  '/:quizId/attempts/:attemptId/answer',
  requireAuth,
  async (req, res) => {
    const quizId = readId(req.params.quizId)
    const attemptId = readId(req.params.attemptId)
    const answerIndex = req.body?.answerIndex

    if (
      !validObjectId(quizId) ||
      !validObjectId(attemptId) ||
      !Number.isInteger(answerIndex) ||
      answerIndex < 0 ||
      answerIndex > 3
    ) {
      res.status(400).json({ message: 'Please select a valid answer.' })
      return
    }

    const attempt = await getAttempts().findOne({
      _id: new MongoObjectId(attemptId),
      quizId: new MongoObjectId(quizId),
      userId: getUserId(res),
    } as never)

    if (!attempt || attempt.completedAt) {
      res.status(404).json({ message: 'Active quiz attempt not found.' })
      return
    }

    const quiz = await getQuizzes().findOne({
      _id: attempt.quizId,
    } as never)

    if (!quiz) {
      res.status(404).json({ message: 'Quiz not found.' })
      return
    }

    const questionIndex = attempt.currentIndex
    const question = quiz.questions[questionIndex]

    if (!question) {
      res.status(409).json({ message: 'There are no more questions.' })
      return
    }

    const correct = answerIndex === question.correctIndex
    const nextScore = attempt.score + (correct ? 10 : 0)
    const nextIndex = questionIndex + 1
    const isLast = nextIndex >= quiz.questions.length

    const update: {
      $push: { answers: SubmittedAnswer }
      $set: Record<string, unknown>
    } = {
      $push: {
        answers: {
          questionIndex,
          answerIndex,
          correct,
        },
      },
      $set: {
        currentIndex: nextIndex,
        score: nextScore,
      },
    }

    if (isLast) {
      update.$set.completedAt = new Date()
    }

    const saved = await getAttempts().updateOne(
      {
        _id: new MongoObjectId(attemptId),
        userId: getUserId(res),
        currentIndex: questionIndex,
        completedAt: { $exists: false },
      } as never,
      update as never,
    )

    if (saved.modifiedCount !== 1) {
      res.status(409).json({
        message: 'This answer was already submitted. Please continue.',
      })
      return
    }

    res.json({
      correct,
      selectedAnswer: question.answers[answerIndex],
      correctAnswer: question.answers[question.correctIndex],
      explanation: question.explanation,
      questionNumber: questionIndex + 1,
      totalQuestions: quiz.questions.length,
      score: nextScore,
      maxScore: quiz.questions.length * 10,
      isLast,
      nextQuestionNumber: isLast ? null : nextIndex + 1,
    })
  },
)

/**
 * Feedback for the most recently answered question.
 */
quizzesRouter.get(
  '/:quizId/attempts/:attemptId/feedback',
  requireAuth,
  async (req, res) => {
    const quizId = readId(req.params.quizId)
    const attemptId = readId(req.params.attemptId)

    if (!validObjectId(quizId) || !validObjectId(attemptId)) {
      res.status(400).json({ message: 'Invalid quiz attempt.' })
      return
    }

    const attempt = await getAttempts().findOne({
      _id: new MongoObjectId(attemptId),
      quizId: new MongoObjectId(quizId),
      userId: getUserId(res),
    } as never)

    if (!attempt || attempt.answers.length === 0) {
      res.status(404).json({ message: 'Feedback not found.' })
      return
    }

    const quiz = await getQuizzes().findOne({
      _id: attempt.quizId,
    } as never)

    if (!quiz) {
      res.status(404).json({ message: 'Quiz not found.' })
      return
    }

    const submitted = attempt.answers[attempt.answers.length - 1]
    const question = quiz.questions[submitted.questionIndex]

    res.json({
      quizId,
      attemptId,
      title: quiz.title,
      questionText: question.text,
      answers: question.answers,
      selectedIndex: submitted.answerIndex,
      correctIndex: question.correctIndex,
      correct: submitted.correct,
      explanation: question.explanation,
      questionNumber: submitted.questionIndex + 1,
      totalQuestions: quiz.questions.length,
      score: attempt.score,
      maxScore: quiz.questions.length * 10,
      isLast: Boolean(attempt.completedAt),
    })
  },
)

/**
 * Final result for the authenticated user.
 */
quizzesRouter.get(
  '/:quizId/attempts/:attemptId/result',
  requireAuth,
  async (req, res) => {
    const quizId = readId(req.params.quizId)
    const attemptId = readId(req.params.attemptId)

    if (!validObjectId(quizId) || !validObjectId(attemptId)) {
      res.status(400).json({ message: 'Invalid quiz attempt.' })
      return
    }

    const attempt = await getAttempts().findOne({
      _id: new MongoObjectId(attemptId),
      quizId: new MongoObjectId(quizId),
      userId: getUserId(res),
    } as never)

    if (!attempt || !attempt.completedAt) {
      res.status(404).json({ message: 'Completed result not found.' })
      return
    }

    const quiz = await getQuizzes().findOne({
      _id: attempt.quizId,
    } as never)

    if (!quiz) {
      res.status(404).json({ message: 'Quiz not found.' })
      return
    }

    const correctCount = attempt.answers.filter((answer) => answer.correct).length
    const maxScore = quiz.questions.length * 10

    res.json({
      quizId,
      attemptId,
      title: quiz.title,
      score: attempt.score,
      maxScore,
      correctCount,
      totalQuestions: quiz.questions.length,
      percentage: Math.round((attempt.score / maxScore) * 100),
      completedAt: attempt.completedAt,
    })
  },
)

/**
 * Latest completed result for the authenticated user and quiz.
 */
quizzesRouter.get(
  '/:quizId/latest-result',
  requireAuth,
  async (req, res) => {
    const quizId = readId(req.params.quizId)

    if (!validObjectId(quizId)) {
      res.status(400).json({ message: 'Invalid quiz.' })
      return
    }

    const attempt = await getAttempts().findOne(
      {
        quizId: new MongoObjectId(quizId),
        userId: getUserId(res),
        completedAt: { $exists: true },
      } as never,
      {
        sort: { createdAt: -1 },
      },
    )

    if (!attempt) {
      res.json({ result: null })
      return
    }

    const quiz = await getQuizzes().findOne({
      _id: new MongoObjectId(quizId),
    } as never)

    if (!quiz) {
      res.status(404).json({ message: 'Quiz not found.' })
      return
    }

    const correctCount = attempt.answers.filter(
      (answer) => answer.correct,
    ).length

    const maxScore = quiz.questions.length * 10

    res.json({
      result: {
        quizId,
        attemptId: attempt._id.toString(),
        title: quiz.title,
        score: attempt.score,
        maxScore,
        correctCount,
        totalQuestions: quiz.questions.length,
        percentage: Math.round(
          (attempt.score / maxScore) * 100,
        ),
        completedAt: attempt.completedAt,
      },
    })
  },
)
