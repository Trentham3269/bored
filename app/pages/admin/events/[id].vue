<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { data: event } = await useFetch(`/api/admin/events/${id}`)
const { data: championships } = await useFetch('/api/admin/championships')

const championshipId = ref(event.value?.championshipId)
const year = ref(event.value?.year)
const location = ref(event.value?.location ?? '')
const country = ref(event.value?.country ?? '')
const error = ref('')

async function submit() {
  await $fetch(`/api/admin/events/${id}`, {
    method: 'PUT',
    body: {
      championshipId: championshipId.value,
      year: year.value,
      location: location.value,
      country: country.value
    }
  })
  await router.push('/admin/events')
}

async function remove() {
  error.value = ''
  try {
    await $fetch(`/api/admin/events/${id}`, { method: 'DELETE' })
    await router.push('/admin/events')
  } catch (err: any) {
    error.value = err?.data?.statusMessage ?? 'Failed to delete event'
  }
}
</script>

<template>
  <v-card title="Edit event">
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
        <v-alert v-if="error" type="error" density="compact" class="mb-4">{{ error }}</v-alert>
        <v-btn type="submit" color="primary">Save</v-btn>
        <v-btn variant="text" color="error" @click="remove">Delete</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
