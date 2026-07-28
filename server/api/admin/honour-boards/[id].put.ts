import { eq } from 'drizzle-orm'
import { honourBoards } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<{ name: string }>(event)

  const [row] = await db.update(honourBoards).set({ name: body.name }).where(eq(honourBoards.id, id)).returning()

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
