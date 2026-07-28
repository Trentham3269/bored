import { records } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const body = await readBody<{ title: string; summary: string; detail: string }>(event)
  const now = new Date()

  const [row] = await db
    .insert(records)
    .values({ title: body.title, summary: body.summary, detail: body.detail, createdAt: now, updatedAt: now })
    .returning()

  return row
})
