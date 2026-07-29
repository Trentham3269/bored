<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })

const route = useRoute()
const { data: event } = await useEvent(route.params.id as string)

const headers = [
  { title: 'Athlete', key: 'athlete.name' },
  { title: 'Type', key: 'type' },
  { title: 'Place', key: 'place' }
]

const breadcrumbs = computed(() => [
  { title: 'Honour Boards', to: '/' },
  { title: event.value?.championship.honourBoard.name, to: `/honour-boards/${event.value?.championship.honourBoard.id}` },
  { title: event.value?.championship.name, to: `/app/championships/${event.value?.championship.id}` },
  { title: String(event.value?.year), disabled: true }
])
</script>

<template>
  <v-breadcrumbs v-if="event" :items="breadcrumbs" />
  <v-card
    v-if="event"
    :title="`${event.championship.name} (${event.year})`"
    :subtitle="`${event.championship.honourBoard.name} — ${event.location}, ${event.country}`"
  >
    <v-data-table :headers="headers" :items="event.results" item-value="id" />
  </v-card>
</template>
