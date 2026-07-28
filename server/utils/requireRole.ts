import type { H3Event } from 'h3'

const levels = { user: 1, admin: 2 } as const
type Role = keyof typeof levels

export async function requireRole(event: H3Event, role: Role) {
  const { user } = await requireUserSession(event)

  if (!user || levels[user.role] < levels[role]) {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
  }

  return user
}
