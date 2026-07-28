export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  const id = Number(getRouterParam(event, 'id'))
  const row = await db.query.honourBoards.findFirst({ where: (hb, { eq }) => eq(hb.id, id) })

  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return row
})
