<script setup lang="ts">
definePageMeta({ layout: 'public' })

const { data: summaries } = await useSummaries()
</script>

<template>
  <v-list lines="two">
    <v-list-item
      v-for="item in summaries"
      :key="item.id"
      :to="`/summary/${item.id}`"
      :title="item.title"
      :subtitle="item.summary"
    />
  </v-list>
</template>
