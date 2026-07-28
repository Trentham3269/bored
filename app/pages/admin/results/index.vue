<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data: results, refresh } = await useFetch('/api/admin/results')

const headers = [
  { title: 'Athlete', key: 'athlete.name' },
  { title: 'Championship', key: 'event.championship.name' },
  { title: 'Year', key: 'event.year' },
  { title: 'Type', key: 'type' },
  { title: 'Place', key: 'place' },
  { title: '', key: 'actions', sortable: false }
]

async function remove(id: number) {
  await $fetch(`/api/admin/results/${id}`, { method: 'DELETE' })
  await refresh()
}
</script>

<template>
  <v-card title="Results">
    <template #text>
      <v-btn to="/admin/results/new" color="primary" prepend-icon="mdi-plus">New result</v-btn>
    </template>

    <v-data-table :headers="headers" :items="results ?? []" item-value="id">
      <template #item.actions="{ item }">
        <v-btn :to="`/admin/results/${item.id}`" icon="mdi-pencil" variant="text" size="small" />
        <v-btn icon="mdi-delete" variant="text" size="small" @click="remove(item.id)" />
      </template>
    </v-data-table>
  </v-card>
</template>
