export default defineEventHandler(async (event) => {
  await requireUserSession(event)

  const id = Number(getRouterParam(event, 'id'))

  const row = await db.query.athletes.findFirst({
    where: (a, { eq }) => eq(a.id, id),
    columns: { id: true, name: true },
    with: {
      results: {
        columns: { id: true, type: true, place: true },
        with: {
          event: {
            columns: { id: true, year: true, location: true, country: true },
            with: {
              championship: {
                columns: { id: true, name: true },
                with: { honourBoard: { columns: { id: true, name: true } } }
              }
            }
          }
        }
      }
    }
  })

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
