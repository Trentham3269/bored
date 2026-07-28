<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { data: championship } = await useFetch(`/api/admin/championships/${id}`)
const { data: honourBoards } = await useFetch('/api/admin/honour-boards')

const name = ref(championship.value?.name ?? '')
const honourBoardId = ref(championship.value?.honourBoardId)
const error = ref('')

async function submit() {
  await $fetch(`/api/admin/championships/${id}`, {
    method: 'PUT',
    body: { name: name.value, honourBoardId: honourBoardId.value }
  })
  await router.push('/admin/championships')
}

async function remove() {
  error.value = ''
  try {
    await $fetch(`/api/admin/championships/${id}`, { method: 'DELETE' })
    await router.push('/admin/championships')
  } catch (err: any) {
    error.value = err?.data?.statusMessage ?? 'Failed to delete championship'
  }
}
</script>

<template>
  <v-card title="Edit championship">
    <v-card-text>
      <v-form @submit.prevent="submit">
        <v-text-field v-model="name" label="Name" />
        <v-select
          v-model="honourBoardId"
          :items="honourBoards ?? []"
          item-title="name"
          item-value="id"
          label="Honour board"
        />
        <v-alert v-if="error" type="error" density="compact" class="mb-4">{{ error }}</v-alert>
        <v-btn type="submit" color="primary">Save</v-btn>
        <v-btn variant="text" color="error" @click="remove">Delete</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
