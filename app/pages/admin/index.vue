<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
</script>

<template>
  <v-card title="Admin dashboard">
    <v-card-text>
      <v-btn to="/admin/athletes" color="primary" class="mr-2 mb-2">Athletes</v-btn>
      <v-btn to="/admin/honour-boards" color="primary" class="mr-2 mb-2">Honour boards</v-btn>
      <v-btn to="/admin/championships" color="primary" class="mr-2 mb-2">Championships</v-btn>
      <v-btn to="/admin/events" color="primary" class="mr-2 mb-2">Events</v-btn>
      <v-btn to="/admin/results" color="primary" class="mb-2">Results</v-btn>
    </v-card-text>
  </v-card>
</template>
