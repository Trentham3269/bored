import { eq } from 'drizzle-orm'
import { records } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))

  const [row] = await db
    .select({ id: records.id, title: records.title, summary: records.summary })
    .from(records)
    .where(eq(records.id, id))

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
