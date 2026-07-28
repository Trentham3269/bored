export function useSummaries() {
  return useFetch('/api/summaries')
}

export function useSummary(id: MaybeRefOrGetter<string | number>) {
  return useFetch(() => `/api/summaries/${toValue(id)}`)
}
