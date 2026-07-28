<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { data: record } = await useRecord(id)

const title = ref(record.value?.title ?? '')
const summary = ref(record.value?.summary ?? '')
const detail = ref(record.value?.detail ?? '')

async function submit() {
  await $fetch(`/api/admin/records/${id}`, {
    method: 'PUT',
    body: { title: title.value, summary: summary.value, detail: detail.value }
  })
  await router.push('/admin/records')
}

async function remove() {
  await $fetch(`/api/admin/records/${id}`, { method: 'DELETE' })
  await router.push('/admin/records')
}
</script>

<template>
  <v-card title="Edit record">
    <v-card-text>
      <v-form @submit.prevent="submit">
        <v-text-field v-model="title" label="Title" />
        <v-textarea v-model="summary" label="Summary" />
        <v-textarea v-model="detail" label="Detail" />
        <v-btn type="submit" color="primary">Save</v-btn>
        <v-btn variant="text" color="error" @click="remove">Delete</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
