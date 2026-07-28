<script setup lang="ts">
definePageMeta({ layout: 'public' })

const { fetch: refreshSession } = useUserSession()
const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')

async function submit() {
  error.value = ''
  try {
    await $fetch('/api/login', {
      method: 'POST',
      body: { email: email.value, password: password.value }
    })
    await refreshSession()
    await router.push((route.query.redirect as string) || '/app')
  } catch {
    error.value = 'Invalid email or password'
  }
}
</script>

<template>
  <v-form @submit.prevent="submit">
    <v-text-field v-model="email" label="Email" type="email" autocomplete="username" />
    <v-text-field v-model="password" label="Password" type="password" autocomplete="current-password" />
    <v-alert v-if="error" type="error" density="compact" class="mb-4">{{ error }}</v-alert>
    <v-btn type="submit" color="primary" block>Log in</v-btn>
  </v-form>
</template>
