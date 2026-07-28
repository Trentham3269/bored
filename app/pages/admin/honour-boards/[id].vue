<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { data: honourBoard } = await useFetch(`/api/admin/honour-boards/${id}`)

const name = ref(honourBoard.value?.name ?? '')
const error = ref('')

async function submit() {
  await $fetch(`/api/admin/honour-boards/${id}`, { method: 'PUT', body: { name: name.value } })
  await router.push('/admin/honour-boards')
}

async function remove() {
  error.value = ''
  try {
    await $fetch(`/api/admin/honour-boards/${id}`, { method: 'DELETE' })
    await router.push('/admin/honour-boards')
  } catch (err: any) {
    error.value = err?.data?.statusMessage ?? 'Failed to delete honour board'
  }
}
</script>

<template>
  <v-card title="Edit honour board">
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
