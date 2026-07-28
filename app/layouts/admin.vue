<script setup lang="ts">
const { clear } = useUserSession()
</script>

<template>
  <v-app>
    <v-navigation-drawer permanent>
      <v-list nav>
        <v-list-item to="/admin" title="Dashboard" />
        <v-list-item to="/admin/athletes" title="Athletes" />
        <v-list-item to="/admin/honour-boards" title="Honour Boards" />
        <v-list-item to="/admin/championships" title="Championships" />
        <v-list-item to="/admin/events" title="Events" />
        <v-list-item to="/admin/results" title="Results" />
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
