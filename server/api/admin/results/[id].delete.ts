import { eq } from 'drizzle-orm'
import { results } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))
  await db.delete(results).where(eq(results.id, id))

  return { success: true }
})
