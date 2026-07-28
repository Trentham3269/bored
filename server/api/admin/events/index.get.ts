export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  return db.query.events.findMany({
    with: {
      championship: {
        columns: { id: true, name: true },
        with: { honourBoard: { columns: { id: true, name: true } } }
      }
    },
    orderBy: (e, { desc }) => [desc(e.year)]
  })
})
