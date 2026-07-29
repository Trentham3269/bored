export function useHonourBoards() {
  return useFetch('/api/honour-boards')
}

export function useHonourBoard(id: MaybeRefOrGetter<string | number>) {
  return useFetch(() => `/api/honour-boards/${toValue(id)}`)
}
