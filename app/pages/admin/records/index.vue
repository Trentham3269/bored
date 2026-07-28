<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data: records, refresh } = await useRecords()

const headers = [
  { title: 'Title', key: 'title' },
  { title: 'Summary', key: 'summary' },
  { title: '', key: 'actions', sortable: false }
]

async function remove(id: number) {
  await $fetch(`/api/admin/records/${id}`, { method: 'DELETE' })
  await refresh()
}
</script>

<template>
  <v-card title="Records">
    <template #text>
      <v-btn to="/admin/records/new" color="primary" prepend-icon="mdi-plus">New record</v-btn>
    </template>

    <v-data-table :headers="headers" :items="records ?? []" item-value="id">
      <template #item.actions="{ item }">
        <v-btn :to="`/admin/records/${item.id}`" icon="mdi-pencil" variant="text" size="small" />
        <v-btn icon="mdi-delete" variant="text" size="small" @click="remove(item.id)" />
      </template>
    </v-data-table>
  </v-card>
</template>
