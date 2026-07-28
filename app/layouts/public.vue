<template>
  <v-app>
    <v-app-bar density="comfortable">
      <v-app-bar-title>App</v-app-bar-title>
      <v-spacer />
      <v-btn to="/login" variant="text">Log in</v-btn>
    </v-app-bar>

    <v-main>
      <v-container>
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>
