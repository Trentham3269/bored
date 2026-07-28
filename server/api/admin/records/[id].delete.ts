import { eq } from 'drizzle-orm'
import { records } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))
  await db.delete(records).where(eq(records.id, id))

  return { success: true }
})
