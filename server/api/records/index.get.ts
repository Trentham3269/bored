import { records } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
  await requireUserSession(event)

  return db.select().from(records)
})
