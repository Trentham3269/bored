<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const router = useRouter()

const name = ref('')

async function submit() {
  await $fetch('/api/admin/athletes', { method: 'POST', body: { name: name.value } })
  await router.push('/admin/athletes')
}
</script>

<template>
  <v-card title="New athlete">
    <v-card-text>
      <v-form @submit.prevent="submit">
        <v-text-field v-model="name" label="Name" />
        <v-btn type="submit" color="primary">Save</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
