<template>
  <div class="beer-card" v-if="beerWithMeData">
    <p>{{ beerWithMeData.description }}</p>
    <p>Subscribers: {{ beerWithMeData.subscribers.length }}</p>
    <button @click="subscribe" :disabled="isSubscribed">
      {{ isSubscribed ? 'Subscribed' : 'Subscribe' }}
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { getBeerwithme, editBeerWithMe } from '@/services/BeerWithMeServices.js'
import { useAuthStore } from '@/stores/AuthStore'

// Receive the ID as a prop
const props = defineProps({
  beerWithMeId: {
    type: String,
    required: true
  }
})

const AuthStore = useAuthStore()
const userId = computed(() => AuthStore.user?._id || '')
const barId = ref('')

const beerWithMeData = ref({ description: 'Loading...', subscribers: [], _id: '' })

// Computed: check if user already subscribed
const isSubscribed = computed(() => {
  return beerWithMeData.value.subscribers.includes(userId.value)
})

// Subscribe user
const subscribe = async () => {
  if (!beerWithMeData.value._id || isSubscribed.value) return
  try {
    const payload = { subscribers: [...beerWithMeData.value.subscribers, userId.value] }
    await editBeerWithMe(beerWithMeData.value._id, payload)
    beerWithMeData.value.subscribers.push(userId.value)
  } catch (err) {
    console.error(err)
  }
}

// Fetch the post on mount
onMounted(async () => {
  try {
    const res = await getBeerwithme(props.beerWithMeId)
    beerWithMeData.value = res.data || { description: 'No post found', subscribers: [], _id: '' }
    barId.value = res.data.barId
  } catch (err) {
    console.error(err)
    beerWithMeData.value = { description: 'Error loading post', subscribers: [], _id: '' }
  }
})
</script>

<style scoped>
.beer-card {
  max-width: 400px;
  background: #f5f5f5;
  padding: 20px;
  border-radius: 12px;
  margin: 20px auto;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  text-align: center;
  font-family: sans-serif;
}

button {
  margin-top: 15px;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: #5f72ff;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

button:disabled {
  background: #888;
  cursor: not-allowed;
}
</style>
