import { athletes } from '~~/server/database/schema'

export default defineEventHandler(async () => {
  return db.select({ id: athletes.id, name: athletes.name }).from(athletes).orderBy(athletes.name)
})
