<script setup lang="ts">
definePageMeta({ layout: 'public' })

const { data: honourBoards } = await useHonourBoards()
</script>

<template>
  <v-expansion-panels>
    <v-expansion-panel v-for="board in honourBoards" :key="board.id" :title="board.name">
      <v-expansion-panel-text>
        <v-list>
          <v-list-item
            v-for="championship in board.championships"
            :key="championship.id"
            :to="`/app/championships/${championship.id}`"
            :title="championship.name"
          />
        </v-list>
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>
