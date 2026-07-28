import { events } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const body = await readBody<{ championshipId: number; year: number; location: string; country: string }>(event)
  const [row] = await db
    .insert(events)
    .values({
      championshipId: body.championshipId,
      year: body.year,
      location: body.location,
      country: body.country
    })
    .returning()

  return row
})
