<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { data: result } = await useFetch(`/api/admin/results/${id}`)
const { data: athletes } = await useFetch('/api/admin/athletes')
const { data: events } = await useFetch('/api/admin/events')

const eventOptions = computed(() =>
  (events.value ?? []).map((e) => ({
    id: e.id,
    label: `${e.championship.name} (${e.year}) — ${e.location}, ${e.country}`
  }))
)

const athleteId = ref(result.value?.athleteId)
const eventId = ref(result.value?.eventId)
const type = ref(result.value?.type ?? 'individual')
const place = ref(result.value?.place ?? '')

async function submit() {
  await $fetch(`/api/admin/results/${id}`, {
    method: 'PUT',
    body: { athleteId: athleteId.value, eventId: eventId.value, type: type.value, place: place.value }
  })
  await router.push('/admin/results')
}

async function remove() {
  await $fetch(`/api/admin/results/${id}`, { method: 'DELETE' })
  await router.push('/admin/results')
}
</script>

<template>
  <v-card title="Edit result">
    <v-card-text>
      <v-form @submit.prevent="submit">
        <v-autocomplete
          v-model="athleteId"
          :items="athletes ?? []"
          item-title="name"
          item-value="id"
          label="Athlete"
        />
        <v-autocomplete
          v-model="eventId"
          :items="eventOptions"
          item-title="label"
          item-value="id"
          label="Event"
        />
        <v-select v-model="type" :items="['individual', 'pairs']" label="Type" />
        <v-text-field v-model="place" label="Place" />
        <v-btn type="submit" color="primary">Save</v-btn>
        <v-btn variant="text" color="error" @click="remove">Delete</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
