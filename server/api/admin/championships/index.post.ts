import { championships } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const body = await readBody<{ name: string; honourBoardId: number }>(event)
  const [row] = await db
    .insert(championships)
    .values({ name: body.name, honourBoardId: body.honourBoardId })
    .returning()

  return row
})
