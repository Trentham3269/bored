import { relations } from 'drizzle-orm'
import { sqliteTable, text, integer, uniqueIndex, index } from 'drizzle-orm/sqlite-core'

export const athletes = sqliteTable('athletes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique()
})

export const honourBoards = sqliteTable('honour_boards', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique()
})

export const championships = sqliteTable('championships', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  honourBoardId: integer('honour_board_id').notNull().references(() => honourBoards.id),
  name: text('name').notNull()
}, (t) => ([
  uniqueIndex('championships_honour_board_id_name_unique').on(t.honourBoardId, t.name)
]))

export const events = sqliteTable('events', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  championshipId: integer('championship_id').notNull().references(() => championships.id),
  year: integer('year').notNull(),
  location: text('location').notNull(),
  country: text('country').notNull()
}, (t) => ([
  uniqueIndex('events_championship_id_year_unique').on(t.championshipId, t.year)
]))

export const results = sqliteTable('results', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  eventId: integer('event_id').notNull().references(() => events.id),
  athleteId: integer('athlete_id').notNull().references(() => athletes.id),
  type: text('type', { enum: ['individual', 'pairs'] }).notNull(),
  place: text('place').notNull()
}, (t) => ([
  index('results_event_id_idx').on(t.eventId),
  index('results_athlete_id_idx').on(t.athleteId)
]))

export const athletesRelations = relations(athletes, ({ many }) => ({
  results: many(results)
}))

export const honourBoardsRelations = relations(honourBoards, ({ many }) => ({
  championships: many(championships)
}))

export const championshipsRelations = relations(championships, ({ one, many }) => ({
  honourBoard: one(honourBoards, { fields: [championships.honourBoardId], references: [honourBoards.id] }),
  events: many(events)
}))

export const eventsRelations = relations(events, ({ one, many }) => ({
  championship: one(championships, { fields: [events.championshipId], references: [championships.id] }),
  results: many(results)
}))

export const resultsRelations = relations(results, ({ one }) => ({
  event: one(events, { fields: [results.eventId], references: [events.id] }),
  athlete: one(athletes, { fields: [results.athleteId], references: [athletes.id] })
}))

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['user', 'admin'] }).notNull().default('user')
})
