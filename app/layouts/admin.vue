<script setup lang="ts">
const { clear } = useUserSession()
</script>

<template>
  <v-app>
    <v-navigation-drawer permanent>
      <v-list nav>
        <v-list-item to="/admin" title="Dashboard" />
        <v-list-item to="/admin/records" title="Records" />
      </v-list>
    </v-navigation-drawer>

    <v-app-bar density="comfortable">
      <v-app-bar-title>Admin</v-app-bar-title>
      <v-spacer />
      <v-btn variant="text" @click="clear">Log out</v-btn>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>
