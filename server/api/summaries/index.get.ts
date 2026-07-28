import { records } from '~~/server/database/schema'

export default defineEventHandler(async () => {
  return db
    .select({ id: records.id, title: records.title, summary: records.summary })
    .from(records)
})
