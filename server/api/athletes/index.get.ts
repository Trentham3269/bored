import { eq } from 'drizzle-orm'
import { athletes, results, events, championships, honourBoards } from '~~/server/database/schema'

export default defineEventHandler(async () => {
  // UI-only narrowing to Kings/Queens "for now" — see CLAUDE.md.
  return db
    .selectDistinct({ id: athletes.id, name: athletes.name })
    .from(athletes)
    .innerJoin(results, eq(results.athleteId, athletes.id))
    .innerJoin(events, eq(events.id, results.eventId))
    .innerJoin(championships, eq(championships.id, events.championshipId))
    .innerJoin(honourBoards, eq(honourBoards.id, championships.honourBoardId))
    .where(eq(honourBoards.name, 'Kings/Queens'))
    .orderBy(athletes.name)
})
