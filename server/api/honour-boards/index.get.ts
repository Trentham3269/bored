export default defineEventHandler(async () => {
  return db.query.honourBoards.findMany({
    columns: { id: true, name: true },
    orderBy: (hb, { asc }) => [asc(hb.name)],
    with: {
      championships: {
        columns: { id: true, name: true },
        orderBy: (c, { asc }) => [asc(c.name)]
      }
    }
  })
})
