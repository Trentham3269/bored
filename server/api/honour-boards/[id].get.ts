export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))

  const row = await db.query.honourBoards.findFirst({
    where: (hb, { eq }) => eq(hb.id, id),
    columns: { id: true, name: true },
    with: {
      championships: {
        columns: { id: true, name: true },
        orderBy: (c, { asc }) => [asc(c.name)]
      }
    }
  })

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
