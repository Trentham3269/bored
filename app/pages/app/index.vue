<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })

const { data: records } = await useRecords()
</script>

<template>
  <v-list lines="two">
    <v-list-item
      v-for="item in records"
      :key="item.id"
      :to="`/app/records/${item.id}`"
      :title="item.title"
      :subtitle="item.summary"
    />
  </v-list>
</template>
