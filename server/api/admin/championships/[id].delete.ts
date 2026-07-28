import { eq } from 'drizzle-orm'
import { championships, events } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))

  const [dependent] = await db.select({ id: events.id }).from(events)
    .where(eq(events.championshipId, id)).limit(1)
  if (dependent) {
    throw createError({ statusCode: 409, statusMessage: 'Championship has events; delete them first' })
  }

  await db.delete(championships).where(eq(championships.id, id))

  return { success: true }
})
