<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const router = useRouter()
const { data: honourBoards } = await useFetch('/api/admin/honour-boards')

const name = ref('')
const honourBoardId = ref<number>()

async function submit() {
  await $fetch('/api/admin/championships', {
    method: 'POST',
    body: { name: name.value, honourBoardId: honourBoardId.value }
  })
  await router.push('/admin/championships')
}
</script>

<template>
  <v-card title="New championship">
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
        <v-btn type="submit" color="primary">Save</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
