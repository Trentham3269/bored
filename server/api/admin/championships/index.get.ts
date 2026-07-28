export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  return db.query.championships.findMany({
    with: { honourBoard: { columns: { id: true, name: true } } },
    orderBy: (c, { asc }) => [asc(c.name)]
  })
})
