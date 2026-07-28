<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const router = useRouter()
const { data: athletes } = await useFetch('/api/admin/athletes')
const { data: events } = await useFetch('/api/admin/events')

const eventOptions = computed(() =>
  (events.value ?? []).map((e) => ({
    id: e.id,
    label: `${e.championship.name} (${e.year}) — ${e.location}, ${e.country}`
  }))
)

const athleteId = ref<number>()
const eventId = ref<number>()
const type = ref<'individual' | 'pairs'>('individual')
const place = ref('')

async function submit() {
  await $fetch('/api/admin/results', {
    method: 'POST',
    body: { athleteId: athleteId.value, eventId: eventId.value, type: type.value, place: place.value }
  })
  await router.push('/admin/results')
}
</script>

<template>
  <v-card title="New result">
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
      </v-form>
    </v-card-text>
  </v-card>
</template>
