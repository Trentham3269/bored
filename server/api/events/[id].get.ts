export default defineEventHandler(async (event) => {
  await requireUserSession(event)

  const id = Number(getRouterParam(event, 'id'))

  const row = await db.query.events.findFirst({
    where: (e, { eq }) => eq(e.id, id),
    columns: { id: true, year: true, location: true, country: true },
    with: {
      championship: {
        columns: { id: true, name: true },
        with: { honourBoard: { columns: { id: true, name: true } } }
      },
      results: {
        columns: { id: true, type: true, place: true },
        with: { athlete: { columns: { id: true, name: true } } }
      }
    }
  })

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
