import 'dotenv/config'
import { connectDb } from './db.ts'
import { createQuizIndexes, getQuizzes, type Quiz } from './quizzes.ts'
import { SEED_QUIZZES } from './seedQuizzes.ts'


const MONGODB_URI = process.env.MONGODB_URI
const DB_NAME = process.env.DB_NAME ?? 'mtd_quiz'

function checkQuiz(quiz: Quiz): void {
  if (quiz.questions.length < 6 || quiz.questions.length > 8) {
    throw new Error(`"${quiz.title}" needs 6–8 questions, it has ${quiz.questions.length}`)
  }
  quiz.questions.forEach((question, index) => {
    const where = `"${quiz.title}", question ${index + 1}`
    if (question.answers.length !== 4) {
      throw new Error(`${where} needs exactly 4 answers`)
    }
    if (question.correctIndex < 0 || question.correctIndex > 3) {
      throw new Error(`${where}: correctIndex must be 0, 1, 2 or 3`)
    }
  })
}

if (!MONGODB_URI) {
  console.error('MONGODB_URI is missing – copy .env.example to .env and fill it in')
  process.exit(1)
}

SEED_QUIZZES.forEach(checkQuiz)

await connectDb(MONGODB_URI, DB_NAME)
await createQuizIndexes()
for (const quiz of SEED_QUIZZES) {
  await getQuizzes().replaceOne({ slug: quiz.slug }, quiz, { upsert: true })
}
console.log(`Saved ${SEED_QUIZZES.length} quizzes in "${DB_NAME}"`)
process.exit(0)
