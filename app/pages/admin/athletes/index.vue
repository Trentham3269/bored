<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data: athletes, refresh } = await useFetch('/api/admin/athletes')

const headers = [
  { title: 'Name', key: 'name' },
  { title: '', key: 'actions', sortable: false }
]

const error = ref('')

async function remove(id: number) {
  error.value = ''
  try {
    await $fetch(`/api/admin/athletes/${id}`, { method: 'DELETE' })
    await refresh()
  } catch (err: any) {
    error.value = err?.data?.statusMessage ?? 'Failed to delete athlete'
  }
}
</script>

<template>
  <v-card title="Athletes">
    <template #text>
      <v-btn to="/admin/athletes/new" color="primary" prepend-icon="mdi-plus">New athlete</v-btn>
      <v-alert v-if="error" type="error" density="compact" class="mt-4">{{ error }}</v-alert>
    </template>

    <v-data-table :headers="headers" :items="athletes ?? []" item-value="id">
      <template #item.actions="{ item }">
        <v-btn :to="`/admin/athletes/${item.id}`" icon="mdi-pencil" variant="text" size="small" />
        <v-btn icon="mdi-delete" variant="text" size="small" @click="remove(item.id)" />
      </template>
    </v-data-table>
  </v-card>
</template>
