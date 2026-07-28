import { eq } from 'drizzle-orm'
import { events, results } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))

  const [dependent] = await db.select({ id: results.id }).from(results)
    .where(eq(results.eventId, id)).limit(1)
  if (dependent) {
    throw createError({ statusCode: 409, statusMessage: 'Event has results; delete them first' })
  }

  await db.delete(events).where(eq(events.id, id))

  return { success: true }
})
