<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const router = useRouter()

const name = ref('')

async function submit() {
  await $fetch('/api/admin/honour-boards', { method: 'POST', body: { name: name.value } })
  await router.push('/admin/honour-boards')
}
</script>

<template>
  <v-card title="New honour board">
    <v-card-text>
      <v-form @submit.prevent="submit">
        <v-text-field v-model="name" label="Name" />
        <v-btn type="submit" color="primary">Save</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
