export function useEvent(id: MaybeRefOrGetter<string | number>) {
  return useFetch(() => `/api/events/${toValue(id)}`)
}
