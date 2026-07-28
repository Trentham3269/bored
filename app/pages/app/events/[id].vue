<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })

const route = useRoute()
const { data: event } = await useEvent(route.params.id as string)

const headers = [
  { title: 'Athlete', key: 'athlete.name' },
  { title: 'Type', key: 'type' },
  { title: 'Place', key: 'place' }
]
</script>

<template>
  <v-card
    v-if="event"
    :title="`${event.championship.name} (${event.year})`"
    :subtitle="`${event.championship.honourBoard.name} — ${event.location}, ${event.country}`"
  >
    <v-data-table :headers="headers" :items="event.results" item-value="id" />
  </v-card>
</template>
