<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })

const route = useRoute()
const { data: athlete } = await useAthlete(route.params.id as string)

const headers = [
  { title: 'Year', key: 'event.year' },
  { title: 'Championship', key: 'event.championship.name' },
  { title: 'Honour Board', key: 'event.championship.honourBoard.name' },
  { title: 'Type', key: 'type' },
  { title: 'Place', key: 'place' }
]

const breadcrumbs = computed(() => [
  { title: 'Athletes', to: '/athletes' },
  { title: athlete.value?.name, disabled: true }
])
</script>

<template>
  <v-breadcrumbs v-if="athlete" :items="breadcrumbs" />
  <v-card v-if="athlete" :title="athlete.name">
    <v-data-table :headers="headers" :items="athlete.results" item-value="id" />
  </v-card>
</template>
