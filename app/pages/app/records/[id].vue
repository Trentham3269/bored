<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })

const route = useRoute()
const { data: record } = await useRecord(route.params.id as string)
</script>

<template>
  <v-card v-if="record">
    <v-card-title>{{ record.title }}</v-card-title>
    <v-card-text>{{ record.detail }}</v-card-text>
  </v-card>
</template>
