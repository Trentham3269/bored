import { honourBoards } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const body = await readBody<{ name: string }>(event)
  const [row] = await db.insert(honourBoards).values({ name: body.name }).returning()

  return row
})
