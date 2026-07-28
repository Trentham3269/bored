<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })

const route = useRoute()
const { data: championship } = await useChampionship(route.params.id as string)
</script>

<template>
  <v-card v-if="championship" :title="championship.name" :subtitle="championship.honourBoard.name">
    <v-list lines="two">
      <v-list-item
        v-for="evt in championship.events"
        :key="evt.id"
        :to="`/app/events/${evt.id}`"
        :title="String(evt.year)"
        :subtitle="`${evt.location}, ${evt.country}`"
      />
    </v-list>
  </v-card>
</template>
