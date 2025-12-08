<template>
  <div class="chat-float">
    <BCard class="chat-wrapper shadow-sm" :class="{ minimized: isMinimized, closed: isClosed }">
      <!-- Header -->
      <BCardHeader class="header d-flex justify-content-between align-items-center bg-dark text-white">
        <div class="p-4">
          <label for="chatSelect" class="block mb-2 font-semibold"></label>
          <BFormSelect id="chatSelect" v-model="beerWithMePostId"
            :options="chats.map(chat => ({ value: chat.id, text: chat.label }))" class="w-100" />
        </div>
        <BButton variant="secondary" class="minimize-btn" @click="toggleMinimize">
          -
        </BButton>
        <BButton variant="secondary" class="exit-btn" @click="toggleExit">
          x
        </BButton>
      </BCardHeader>

      <!-- Messages (scrollable) -->
      <BCardBody class="messages-area" ref="messagesArea">
        <div v-for="(msg, index) in messages" :key="index" :class="[
          'message-bubble',
          msg.from === 'me' ? 'bubble-outgoing' : 'bubble-incoming'
        ]">
          {{ msg.text }}
        </div>
      </BCardBody>

      <!-- Input (fixed at bottom) -->
      <BCardFooter class="chat-input bg-dark">
        <BInputGroup>
          <BFormInput v-model="message" placeholder="Send a message..." @keyup.enter="sendMessage" />
          <BButton variant="primary" @click="sendMessage">
            <BIconSend />
          </BButton>
        </BInputGroup>
      </BCardFooter>
    </BCard>
  </div>
</template>
<script setup>
import { ref, nextTick, onMounted, watch } from 'vue'
import { io } from 'socket.io-client'
import { useAuthStore } from '@/stores/AuthStore'
import { storeToRefs } from 'pinia'
import { getBeerWithMes } from '@/services/BeerWithMeServices'
import { getBarById } from '@/services/barService'
import { useBeerWithMeStore } from '@/stores/BeerWithMeStore'
const beerStore = useBeerWithMeStore()

const socket = io('http://localhost:3000')

const messages = ref([])
const chats = ref([])

const message = ref('')
const messagesArea = ref(null)
const isMinimized = ref(true)
const isClosed = ref(false)
const beerWithMePosts = ref([])
const beerWithMePostId = ref('')

const AuthStore = useAuthStore()
const { user } = storeToRefs(AuthStore)
const filteredPosts = ref([])

watch(() => beerStore.refreshPosts, (newVal) => {
  if (newVal) {
    refreshChatsList()
    beerStore.refreshPosts = false
  }
})
watch(beerWithMePostId, (newId) => {
  console.log('Selected BeerWithMePostId:', newId)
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

onMounted(async () => {
  try {
    const res = await getBeerWithMes()
    beerWithMePosts.value = res.data.data

    filteredPosts.value = beerWithMePosts.value.filter(i =>
      i.creator_id === user.value._id ||
      i.subscribers?.includes(user.value._id)
    )

    chats.value = await retrieveChats()
    console.log('Available chats:', chats.value)

    socket.on('chatHistory', (data) => {
      console.log('chatHistory payload:', data)

      for (const msg of data.messages) {
        if (msg.sender_id === user.value._id) {
          msg.from = 'me'
        } else {
          msg.from = 'them'
        }
      }
      messages.value = data.messages

      // ensure UI scrolls to bottom after messages are set
      nextTick(() => {
        const el = messagesArea.value?.$el || messagesArea.value
        if (el) {
          el.scrollTop = el.scrollHeight
        }
      })
    })
    socket.on('newMessage', (msg) => {
      console.log('New message received:', msg)
      if (msg.userId === user.value._id) {
        msg.from = 'me'
      } else {
        msg.from = 'them'
      }
      const helperMessage = {
        text: msg.message,
        from: msg.from
      }
      messages.value.push(helperMessage)
      nextTick(() => {
        const el = messagesArea.value?.$el || messagesArea.value
        if (el) {
          el.scrollTop = el.scrollHeight
        }
      })
    })
  } catch (err) {
    console.error('Failed to load:', err)
  }
})

function toggleMinimize() {
  isMinimized.value = !isMinimized.value
  nextTick(() => {
    const el = messagesArea.value?.$el || messagesArea.value
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  })
}
async function refreshChatsList() {
  const res = await getBeerWithMes()
  beerWithMePosts.value = res.data.data

  filteredPosts.value = beerWithMePosts.value.filter(i =>
    i.creator_id === user.value._id ||
    i.subscribers?.includes(user.value._id)
  )

  chats.value = await retrieveChats()
}
function toggleExit() {
  isClosed.value = !isClosed.value
}

async function retrieveChats() {
  const arr = []
  for (const post of filteredPosts.value) {
    const helperBarId = post.bar_id

    await getBarById(helperBarId).then((res) => {
      post.label = res.name
    })

    arr.push({
      id: post._id,
      label: post.label
    })
  }
  return arr
}
</script>
<style>
.chat-wrapper.minimized {
  height: auto;
  width: auto;
}

.chat-wrapper.closed {
  display: none;
}

.chat-wrapper.minimized .messages-area,
.chat-wrapper.minimized .chat-input {
  display: none;
}

.chat-float {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 320px;
  max-width: 95vw;
  z-index: 9999;
}

/* Chat card */
.chat-wrapper {
  display: flexbox;
  height: 450px;
  width: 100%;
  background: #1e1e26;
  border-radius: 16px;
  overflow: hidden;
}

.header {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
}

.minimize-btn {

  color: white;
  /* Make icon white */
  font-size: 24px;
  /* Bigger size */
  width: 36px;
  /* Adjust button size */
  height: 36px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.exit-btn {
  color: white;
  /* Make icon white */
  font-size: 24px;
  /* Bigger size */
  width: 36px;
  /* Adjust button size */
  height: 36px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

/* Messages scroll area */
.messages-area {
  flex: 1 1 auto;
  /* Takes all space above the input */
  max-height: 320px;
  /* Fixed messages height */
  overflow-y: auto;
  /* Scrollable vertically */
  padding: 10px;
  background-color: #2c2d36;
  display: flex;
  flex-direction: column;
}

/* Input/footer stays fixed */
.chat-input {
  position: sticky;
  bottom: 0;
  flex: 0 0 auto;
  background-color: #1e1e26;
  padding-bottom: 5px;
  z-index: 10;
}

/* Message bubbles */
.message-bubble {
  max-width: 75%;
  padding: 10px 14px;
  margin: 8px 0;
  border-radius: 16px;
  font-size: 0.95rem;
  word-break: break-word;
  animation: bubblePop 0.2s ease-out;
}

.bubble-incoming {
  background-color: #3a3b46;
  color: #e3e3e3;
  margin-right: auto;
}

.bubble-outgoing {
  background-color: #0b93f6;
  color: white;
  margin-left: auto;
}

@keyframes bubblePop {
  0% {
    transform: scale(0.8);
    opacity: 0;
  }

  80% {
    transform: scale(1);
    opacity: 1;
  }
}

.chat-wrapper .b-card-header {
  display: flexbox;
  flex-wrap: wrap;
}

@media (max-width: 480px) {
  .chat-wrapper {
    width: 90vw;
    height: 70vh;
  }

  .message-bubble {
    max-width: 85%;
  }
}
</style>
