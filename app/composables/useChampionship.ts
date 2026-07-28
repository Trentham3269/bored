export function useChampionship(id: MaybeRefOrGetter<string | number>) {
  return useFetch(() => `/api/championships/${toValue(id)}`)
}
