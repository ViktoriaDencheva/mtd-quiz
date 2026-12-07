import { MongoClient, type Db } from 'mongodb'

let db: Db | null = null

// Connects once at server start and keeps the database for all routes
export async function connectDb(uri: string, dbName: string): Promise<Db> {
  const client = new MongoClient(uri)
  await client.connect()
  db = client.db(dbName)
  return db
}

// Used inside routes to get the (typed) database
export function getDb(): Db {
  if (!db) {
    throw new Error('Database not connected – call connectDb() first')
  }
  return db
}