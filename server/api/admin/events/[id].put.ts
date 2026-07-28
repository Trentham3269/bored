import { eq } from 'drizzle-orm'
import { events } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<{ championshipId: number; year: number; location: string; country: string }>(event)

  const [row] = await db
    .update(events)
    .set({
      championshipId: body.championshipId,
      year: body.year,
      location: body.location,
      country: body.country
    })
    .where(eq(events.id, id))
    .returning()

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
