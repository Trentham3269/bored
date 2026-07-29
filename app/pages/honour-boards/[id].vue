<script setup lang="ts">
definePageMeta({ layout: 'public' })

const route = useRoute()
const { data: honourBoard } = await useHonourBoard(route.params.id as string)
</script>

<template>
  <v-card v-if="honourBoard" :title="honourBoard.name">
    <v-list>
      <v-list-item
        v-for="championship in honourBoard.championships"
        :key="championship.id"
        :to="`/app/championships/${championship.id}`"
        :title="championship.name"
      />
    </v-list>
  </v-card>
</template>
