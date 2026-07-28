export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')

  return db.query.athletes.findMany({
    orderBy: (a, { asc }) => [asc(a.name)]
  })
})
