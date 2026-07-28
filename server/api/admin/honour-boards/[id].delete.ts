import { eq } from 'drizzle-orm'
import { honourBoards, championships } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))

  const [dependent] = await db.select({ id: championships.id }).from(championships)
    .where(eq(championships.honourBoardId, id)).limit(1)
  if (dependent) {
    throw createError({ statusCode: 409, statusMessage: 'Honour board has championships; delete them first' })
  }

  await db.delete(honourBoards).where(eq(honourBoards.id, id))

  return { success: true }
})
