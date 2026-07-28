export function useAthletes() {
  return useFetch('/api/athletes')
}

export function useAthlete(id: MaybeRefOrGetter<string | number>) {
  return useFetch(() => `/api/athletes/${toValue(id)}`)
}
