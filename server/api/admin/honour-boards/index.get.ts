export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  return db.query.honourBoards.findMany({
    orderBy: (hb, { asc }) => [asc(hb.name)]
  })
})
