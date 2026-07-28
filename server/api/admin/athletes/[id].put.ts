import { eq } from 'drizzle-orm'
import { athletes } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<{ name: string }>(event)

  const [row] = await db.update(athletes).set({ name: body.name }).where(eq(athletes.id, id)).returning()

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
