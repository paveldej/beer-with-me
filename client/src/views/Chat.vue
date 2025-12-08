<template>
  <div class="v-div">
    <h2>Select a BeerWithMe</h2>

    <select v-model="beerWithMePostId">
      <option disabled value="">-- choose a post--</option>
      <option
        v-for="i in filteredPosts"
        :key="i._id"
        :value="i._id"
      >
        {{ i._id }}
      </option>
    </select>

    <div v-if="beerWithMePostId">
      <h3>You selected:</h3>
      <pre>{{ beerWithMePostId }}</pre>
    </div>

    <h1>Test Chat</h1>
    <pre v-if="messages">{{ messages }}</pre>
    <input v-model="message" placeholder="write message">
    <button @click="sendMessage">Send Message</button>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { io } from 'socket.io-client'
import { useAuthStore } from '@/stores/AuthStore'
import { storeToRefs } from 'pinia'
import { getBeerWithMes } from '@/services/BeerWithMeServices'

const socket = io('http://localhost:3000')

const message = ref('')
const messages = ref([])
const beerWithMePosts = ref([])
const beerWithMePostId = ref('')

const AuthStore = useAuthStore()
const { user } = storeToRefs(AuthStore)

const filteredPosts = computed(() => {
  if (!user.value) return []
  return beerWithMePosts.value.filter(i =>
    i.creator_id === user.value._id ||
    i.subscribers?.includes(user.value._id)
  )
})

onMounted(async () => {
  try {
    const res = await getBeerWithMes()
    beerWithMePosts.value = res.data.data
  } catch (err) {
    console.error('Failed to load:', err)
  }

  socket.on('chatHistory', (data) => {
    messages.value = data.messages
  })

  socket.on('newMessage', (msg) => {
    messages.value.push(msg)
  })
})

watch(beerWithMePostId, (newId) => {
  if (newId) {
    socket.emit('joinChat', {
      BeerWithMePostId: newId,
      userId: user.value._id
    })
  }
})

const sendMessage = () => {
  if (!message.value.trim() || !beerWithMePostId.value) return
  socket.emit('sendMessage', {
    BeerWithMePostId: beerWithMePostId.value,
    message: message.value,
    userId: user.value._id
  })
  message.value = ''
}
</script>
