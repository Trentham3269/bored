import { results } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const body = await readBody<{ eventId: number; athleteId: number; type: 'individual' | 'pairs'; place: string }>(event)
  const [row] = await db
    .insert(results)
    .values({ eventId: body.eventId, athleteId: body.athleteId, type: body.type, place: body.place })
    .returning()

  return row
})
