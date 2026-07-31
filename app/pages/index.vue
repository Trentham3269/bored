<script setup lang="ts">
definePageMeta({ layout: 'public' })

const { data: honourBoards } = await useHonourBoards()

// UI-only narrowing to Kings/Queens "for now" — see CLAUDE.md.
const kingsQueens = computed(() => honourBoards.value?.find((b) => b.name === 'Kings/Queens'))
</script>

<template>
  <v-card v-if="kingsQueens" :title="kingsQueens.name">
    <v-list>
      <v-list-item
        v-for="championship in kingsQueens.championships"
        :key="championship.id"
        :to="`/app/championships/${championship.id}`"
        :title="championship.name"
      />
    </v-list>
  </v-card>
</template>
