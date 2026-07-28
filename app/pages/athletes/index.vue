<script setup lang="ts">
definePageMeta({ layout: 'public' })

const { data: athletes } = await useAthletes()
</script>

<template>
  <v-list>
    <v-list-item
      v-for="athlete in athletes"
      :key="athlete.id"
      :to="`/app/athletes/${athlete.id}`"
      :title="athlete.name"
    />
  </v-list>
</template>
