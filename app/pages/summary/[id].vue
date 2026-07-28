<script setup lang="ts">
definePageMeta({ layout: 'public' })

const route = useRoute()
const { data: summary } = await useSummary(route.params.id as string)
</script>

<template>
  <v-card v-if="summary">
    <v-card-title>{{ summary.title }}</v-card-title>
    <v-card-text>{{ summary.summary }}</v-card-text>
  </v-card>
</template>
