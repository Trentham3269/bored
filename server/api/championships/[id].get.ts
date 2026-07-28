export default defineEventHandler(async (event) => {
  await requireUserSession(event)

  const id = Number(getRouterParam(event, 'id'))

  const row = await db.query.championships.findFirst({
    where: (c, { eq }) => eq(c.id, id),
    columns: { id: true, name: true },
    with: {
      honourBoard: { columns: { id: true, name: true } },
      events: {
        columns: { id: true, year: true, location: true, country: true },
        orderBy: (e, { asc }) => [asc(e.year)]
      }
    }
  })

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
