<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })
</script>

<template>
  <v-card title="Welcome">
    <v-card-text>
      <p class="mb-4">Browse the honour board or search athletes to see full results.</p>
      <v-btn to="/" color="primary" class="mr-2">Honour board</v-btn>
      <v-btn to="/athletes" color="primary">Athletes</v-btn>
    </v-card-text>
  </v-card>
</template>
