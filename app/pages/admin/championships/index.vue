<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data: championships, refresh } = await useFetch('/api/admin/championships')

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Honour Board', key: 'honourBoard.name' },
  { title: '', key: 'actions', sortable: false }
]

const error = ref('')

async function remove(id: number) {
  error.value = ''
  try {
    await $fetch(`/api/admin/championships/${id}`, { method: 'DELETE' })
    await refresh()
  } catch (err: any) {
    error.value = err?.data?.statusMessage ?? 'Failed to delete championship'
  }
}
</script>

<template>
  <v-card title="Championships">
    <template #text>
      <v-btn to="/admin/championships/new" color="primary" prepend-icon="mdi-plus">New championship</v-btn>
      <v-alert v-if="error" type="error" density="compact" class="mt-4">{{ error }}</v-alert>
    </template>

    <v-data-table :headers="headers" :items="championships ?? []" item-value="id">
      <template #item.actions="{ item }">
        <v-btn :to="`/admin/championships/${item.id}`" icon="mdi-pencil" variant="text" size="small" />
        <v-btn icon="mdi-delete" variant="text" size="small" @click="remove(item.id)" />
      </template>
    </v-data-table>
  </v-card>
</template>
