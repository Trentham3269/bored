<script setup lang="ts">
const { clear } = useUserSession()
</script>

<template>
  <v-app>
    <v-app-bar density="comfortable">
      <v-app-bar-title>App</v-app-bar-title>
      <v-spacer />
      <v-btn variant="text" @click="clear">Log out</v-btn>
    </v-app-bar>

    <v-main>
      <v-container>
        <slot />
      </v-container>
    </v-main>

    <v-bottom-navigation grow>
      <v-btn to="/app" value="home">
        <v-icon>mdi-home</v-icon>
        Home
      </v-btn>
    </v-bottom-navigation>
  </v-app>
</template>
