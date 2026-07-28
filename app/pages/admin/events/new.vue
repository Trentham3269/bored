<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const router = useRouter()
const { data: championships } = await useFetch('/api/admin/championships')

const championshipId = ref<number>()
const year = ref<number>()
const location = ref('')
const country = ref('')

async function submit() {
  await $fetch('/api/admin/events', {
    method: 'POST',
    body: {
      championshipId: championshipId.value,
      year: year.value,
      location: location.value,
      country: country.value
    }
  })
  await router.push('/admin/events')
}
</script>

<template>
  <v-card title="New event">
    <v-card-text>
      <v-form @submit.prevent="submit">
        <v-select
          v-model="championshipId"
          :items="championships ?? []"
          item-title="name"
          item-value="id"
          label="Championship"
        />
        <v-text-field v-model.number="year" label="Year" type="number" />
        <v-text-field v-model="location" label="Location" />
        <v-text-field v-model="country" label="Country" />
        <v-btn type="submit" color="primary">Save</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
