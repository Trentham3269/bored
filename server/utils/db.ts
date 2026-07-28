import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import * as schema from '../database/schema'

const client = createClient({
  url: process.env.DATABASE_URL ?? 'file:./server/database/app.db'
})

export const db = drizzle(client, { schema })
