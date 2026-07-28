<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const router = useRouter()

const title = ref('')
const summary = ref('')
const detail = ref('')

async function submit() {
  await $fetch('/api/admin/records', {
    method: 'POST',
    body: { title: title.value, summary: summary.value, detail: detail.value }
  })
  await router.push('/admin/records')
}
</script>

<template>
  <v-card title="New record">
    <v-card-text>
      <v-form @submit.prevent="submit">
        <v-text-field v-model="title" label="Title" />
        <v-textarea v-model="summary" label="Summary" />
        <v-textarea v-model="detail" label="Detail" />
        <v-btn type="submit" color="primary">Save</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
