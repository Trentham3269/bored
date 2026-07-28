import { eq } from 'drizzle-orm'
import { users } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  const { email, password } = await readBody<{ email: string; password: string }>(event)

  const [row] = await db.select().from(users).where(eq(users.email, email))

  if (!row || !(await verifyPassword(row.passwordHash, password))) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }

  await setUserSession(event, {
    user: { id: row.id, email: row.email, role: row.role }
  })

  return { success: true }
})
