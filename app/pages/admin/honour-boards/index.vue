<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data: honourBoards, refresh } = await useFetch('/api/admin/honour-boards')

const headers = [
  { title: 'Name', key: 'name' },
  { title: '', key: 'actions', sortable: false }
]

const error = ref('')

async function remove(id: number) {
  error.value = ''
  try {
    await $fetch(`/api/admin/honour-boards/${id}`, { method: 'DELETE' })
    await refresh()
  } catch (err: any) {
    error.value = err?.data?.statusMessage ?? 'Failed to delete honour board'
  }
}
</script>

<template>
  <v-card title="Honour Boards">
    <template #text>
      <v-btn to="/admin/honour-boards/new" color="primary" prepend-icon="mdi-plus">New honour board</v-btn>
      <v-alert v-if="error" type="error" density="compact" class="mt-4">{{ error }}</v-alert>
    </template>

    <v-data-table :headers="headers" :items="honourBoards ?? []" item-value="id">
      <template #item.actions="{ item }">
        <v-btn :to="`/admin/honour-boards/${item.id}`" icon="mdi-pencil" variant="text" size="small" />
        <v-btn icon="mdi-delete" variant="text" size="small" @click="remove(item.id)" />
      </template>
    </v-data-table>
  </v-card>
</template>
