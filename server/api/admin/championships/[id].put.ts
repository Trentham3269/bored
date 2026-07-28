import { eq } from 'drizzle-orm'
import { championships } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<{ name: string; honourBoardId: number }>(event)

  const [row] = await db
    .update(championships)
    .set({ name: body.name, honourBoardId: body.honourBoardId })
    .where(eq(championships.id, id))
    .returning()

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
