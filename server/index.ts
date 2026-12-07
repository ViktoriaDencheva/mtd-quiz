import 'dotenv/config'
import express from 'express'
import { connectDb, getDb } from './db.ts'

const PORT = Number(process.env.PORT ?? 3000)
const MONGODB_URI = process.env.MONGODB_URI
const DB_NAME = process.env.DB_NAME ?? 'mtd_quiz'

if (!MONGODB_URI) {
  console.error('MONGODB_URI is missing – copy .env.example to .env and fill it in')
  process.exit(1)
}

const app = express()
app.use(express.json())

// Simple test route: checks that the server and the database work
app.get('/api/health', async (_req, res) => {
  await getDb().command({ ping: 1 })
  res.json({ status: 'ok', database: DB_NAME })
})

try {
  await connectDb(MONGODB_URI, DB_NAME)
  console.log(`Connected to MongoDB database "${DB_NAME}"`)
} catch (err) {
  console.error('Could not connect to MongoDB – check MONGODB_URI in .env and Network Access in Atlas')
  console.error(err)
  process.exit(1)
}

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`)
})