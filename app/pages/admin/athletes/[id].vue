<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { data: athlete } = await useFetch(`/api/admin/athletes/${id}`)

const name = ref(athlete.value?.name ?? '')
const error = ref('')

async function submit() {
  await $fetch(`/api/admin/athletes/${id}`, { method: 'PUT', body: { name: name.value } })
  await router.push('/admin/athletes')
}

async function remove() {
  error.value = ''
  try {
    await $fetch(`/api/admin/athletes/${id}`, { method: 'DELETE' })
    await router.push('/admin/athletes')
  } catch (err: any) {
    error.value = err?.data?.statusMessage ?? 'Failed to delete athlete'
  }
}
</script>

<template>
  <v-card title="Edit athlete">
    <v-card-text>
      <v-form @submit.prevent="submit">
        <v-text-field v-model="name" label="Name" />
        <v-alert v-if="error" type="error" density="compact" class="mb-4">{{ error }}</v-alert>
        <v-btn type="submit" color="primary">Save</v-btn>
        <v-btn variant="text" color="error" @click="remove">Delete</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
