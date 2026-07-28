export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  return db.query.results.findMany({
    with: {
      athlete: { columns: { id: true, name: true } },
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
  })
})
