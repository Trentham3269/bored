export function useRecords() {
  return useFetch('/api/records')
}

export function useRecord(id: MaybeRefOrGetter<string | number>) {
  return useFetch(() => `/api/records/${toValue(id)}`)
}
