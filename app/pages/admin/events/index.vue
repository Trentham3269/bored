<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data: events, refresh } = await useFetch('/api/admin/events')

const headers = [
  { title: 'Year', key: 'year' },
  { title: 'Championship', key: 'championship.name' },
  { title: 'Location', key: 'location' },
  { title: 'Country', key: 'country' },
  { title: '', key: 'actions', sortable: false }
]

const error = ref('')

async function remove(id: number) {
  error.value = ''
  try {
    await $fetch(`/api/admin/events/${id}`, { method: 'DELETE' })
    await refresh()
  } catch (err: any) {
    error.value = err?.data?.statusMessage ?? 'Failed to delete event'
  }
}
</script>

<template>
  <v-card title="Events">
    <template #text>
      <v-btn to="/admin/events/new" color="primary" prepend-icon="mdi-plus">New event</v-btn>
      <v-alert v-if="error" type="error" density="compact" class="mt-4">{{ error }}</v-alert>
    </template>

    <v-data-table :headers="headers" :items="events ?? []" item-value="id">
      <template #item.actions="{ item }">
        <v-btn :to="`/admin/events/${item.id}`" icon="mdi-pencil" variant="text" size="small" />
        <v-btn icon="mdi-delete" variant="text" size="small" @click="remove(item.id)" />
      </template>
    </v-data-table>
  </v-card>
</template>
