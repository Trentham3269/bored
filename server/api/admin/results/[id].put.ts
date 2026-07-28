import { eq } from 'drizzle-orm'
import { results } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<{ eventId: number; athleteId: number; type: 'individual' | 'pairs'; place: string }>(event)

  const [row] = await db
    .update(results)
    .set({ eventId: body.eventId, athleteId: body.athleteId, type: body.type, place: body.place })
    .where(eq(results.id, id))
    .returning()

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
