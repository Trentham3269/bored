import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import * as schema from '../database/schema'

const client = createClient({
  url: process.env.DATABASE_URL ?? 'file:./server/database/app.db'
})

// libsql/SQLite doesn't enforce foreign keys per-connection by default.
// Not awaited at module scope: top-level await isn't supported by Nitro's
// production build target (es2019). For a local file client this resolves
// well before the first request is handled.
client.execute('PRAGMA foreign_keys = ON').catch((err) => {
  console.error('Failed to enable foreign_keys pragma:', err)
})

export const db = drizzle(client, { schema })
