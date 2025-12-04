<template>
    <div class="v-div">
        <h1>Test Chat</h1>
        <pre v-if="messages">{{ messages }}</pre>
        <input v-model="message" placeholder="write message">
        <button @click="sendMessage">Send Message</button>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { io } from 'socket.io-client'
import { useAuthStore } from '@/stores/AuthStore'
import { storeToRefs } from 'pinia'

// Automatically uses same host as your app
const socket = io()
const message = ref('')
const messages = ref([])
const AuthStore = useAuthStore()
const { user } = storeToRefs(AuthStore)

onMounted(() => {
  socket.on('chatHistory', (data) => {
    messages.value = data.messages
  })

  socket.on('newMessage', (msg) => {
    messages.value.push(msg)
  })
})

const sendMessage = () => {
  console.log(messages)
  if (!message.value.trim()) return

  socket.emit('sendMessage', {
    text: message.value,
    sender_id: user.value._id
  })

  message.value = ''
}
</script>
