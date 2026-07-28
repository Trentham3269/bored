import { eq } from 'drizzle-orm'
import { records } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<{ title: string; summary: string; detail: string }>(event)

  const [row] = await db
    .update(records)
    .set({ title: body.title, summary: body.summary, detail: body.detail, updatedAt: new Date() })
    .where(eq(records.id, id))
    .returning()

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
