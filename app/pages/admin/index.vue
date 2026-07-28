<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
</script>

<template>
  <v-card title="Admin dashboard">
    <v-card-text>
      <v-btn to="/admin/records" color="primary">Manage records</v-btn>
    </v-card-text>
  </v-card>
</template>
