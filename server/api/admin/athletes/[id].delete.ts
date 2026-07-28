import { eq } from 'drizzle-orm'
import { athletes, results } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))

  const [dependent] = await db.select({ id: results.id }).from(results).where(eq(results.athleteId, id)).limit(1)
  if (dependent) {
    throw createError({ statusCode: 409, statusMessage: 'Athlete has results; delete them first' })
  }

  await db.delete(athletes).where(eq(athletes.id, id))

  return { success: true }
})
