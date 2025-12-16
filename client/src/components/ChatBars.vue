<template>
  <div class="chat-float" v-if="chats.length > 0">
    <BCard class="chat-wrapper shadow-sm" :class="{ minimized: isMinimized, closed: isClosed }">
      <BCardHeader class="header d-flex justify-content-between align-items-center text-white">
        <div class="p-4">
          <label for="chatSelect" class="block mb-2 font-semibold"></label>
          <BFormSelect id="chatSelect" v-model="beerWithMePostId"
            :options="chats.map(chat => ({ value: chat.id, text: chat.label }))" class="w-100" />
        </div>
        <button class="minimize-btn" @click="toggleMinimize">-</button>
        <button class="minimize-btn" @click="beerStore.toggleChat">x</button>
      </BCardHeader>

      <BCardBody class="messages-area" ref="messagesArea">
      <div
          v-for="(msg, index) in messages"
          :key="index"
          class="message-wrapper"
          :class="msg.from === 'me' ? 'align-right' : 'align-left'"
          >
          <div class="sender-name">{{ msg.senderName }}</div>

          <div
              :class="[
                      'message-bubble',
                      msg.from === 'me' ? 'bubble-outgoing' : 'bubble-incoming'
                      ]"
              >
              {{ msg.text }}
          </div>

            <div class="timestamp">{{ msg.formattedTime }}</div>
      </div>
      </BCardBody>

      <BCardFooter class="chat-input">
      <BInputGroup>
      <BFormInput v-model="message" class="input-field" placeholder="Send a message..." @keyup.enter="sendMessage" />
      <BButton style="background-color: var(--lighter-bg)" @click="sendMessage"><BIconSend /></BButton>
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
import { getUser } from '@/services/UsersServices'

const chatUrl = import.meta.env.VITE_CHAT_URL
const beerStore = useBeerWithMeStore()
const socket = io(chatUrl || 'http://localhost:3000')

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

watch(() => beerStore.refreshPosts, async newVal => {
  if (newVal) {
    await refreshChatsList()
    beerStore.refreshPosts = false
  }
})

watch(beerWithMePostId, newId => {
  if (newId) {
    socket.emit('joinChat', {
      BeerWithMePostId: newId,
      userId: user.value._id
    })
  }
})
watch(
  () => beerStore.chatOpen,
  (newVal) => {
    isClosed.value = !newVal
    console.log('Chat closed state:', isClosed.value)
  },
  { immediate: true } // optional: run once initially
)
const resolveUserName = async (id) => {
  const res = await getUser(id)
  console.log('Resolved user:', res)
  return res.data.name.first_name || 'Unknown'
}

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
  const res = await getBeerWithMes()
  beerWithMePosts.value = res.data.data

  filteredPosts.value = beerWithMePosts.value.filter(i =>
    i.creator_id === user.value._id ||
    i.subscribers?.includes(user.value._id)
  )

  chats.value = await retrieveChats()

  socket.on('chatHistory', async data => {
    const arr = []
    for (const msg of data.messages) {
      const isMe = msg.sender_id === user.value._id
      const senderName = isMe
        ? user.value.name.first_name
        : await resolveUserName(msg.sender_id)

      arr.push({
        text: msg.text,
        from: isMe ? 'me' : 'them',
        senderName,
        timestamp: msg.timestamp,
        formattedTime: formatTimestamp(msg.timestamp)
      })
    }

    messages.value = arr

    nextTick(() => {
      const el = messagesArea.value?.$el || messagesArea.value
      if (el) el.scrollTop = el.scrollHeight
    })
  })

  socket.on('newMessage', async msg => {
    const isMe = msg.userId === user.value._id
    const senderName = isMe
      ? user.value.name.first_name
      : await resolveUserName(msg.userId)

    messages.value.push({
      text: msg.message,
      from: isMe ? 'me' : 'them',
      senderName,
      timestamp: msg.timestamp,
      formattedTime: formatTimestamp(msg.timestamp)
    })

    nextTick(() => {
      const el = messagesArea.value?.$el || messagesArea.value
      if (el) el.scrollTop = el.scrollHeight
    })
  })
})

function toggleMinimize() {
  isMinimized.value = !isMinimized.value
  nextTick(() => {
    const el = messagesArea.value?.$el || messagesArea.value
    if (el) el.scrollTop = el.scrollHeight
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

async function retrieveChats() {
  const arr = []
  for (const post of filteredPosts.value) {
    const bar = await getBarById(post.bar_id)
    arr.push({
      id: post._id,
      label: bar.name
    })
  }
  return arr
}
function formatTimestamp(ts) {
  if (typeof ts === 'number') {
    return new Date(ts).toLocaleString()
  }

  if (typeof ts === 'string') {
    return new Date(ts).toLocaleString()
  }

  return ''
}
</script>
<style>

:root {
  --dark-bg: #445069;
  --darker-bg: #252B48;
  --lighter-bg: #F7E987;
  --light-bg: #5B9A8B;
}
.chat-wrapper.minimized { height: auto; width: auto; }
.chat-wrapper.closed { display: none; }
.chat-wrapper.minimized .messages-area,
.chat-wrapper.minimized .chat-input { display: none; }

.align-left { text-align: left; }
.align-right { text-align: right; }

.message-wrapper { margin-bottom: 12px; }
.sender-name { font-size: 0.8rem; color: #aaa; margin-bottom: 2px; }
.timestamp { font-size: 0.7rem; color: #777; margin-top: 2px; }

.chat-float {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 320px;
  max-width: 95vw;
  z-index: 9999;
}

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
  background-color: var(--dark-bg);
  font-size: 24px;
  border: 0;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: 10px;
}

.messages-area {
  flex: 1 1 auto;
  max-height: 320px;
  overflow-y: auto;
  padding: 10px;
  background-color: var(--dark-bg);
  display: flex;
  flex-direction: column;
}

.chat-input {
  position: sticky;
  bottom: 0;
  flex: 0 0 auto;
  background-color: #1e1e26;
  padding-bottom: 5px;
  z-index: 10;
}

.message-bubble {
  max-width: 75%;
  padding: 10px 14px;
  margin: 8px 0;
  border-radius: 16px;
  font-size: 0.95rem;
  word-break: break-word;
  animation: bubblePop 0.2s ease-out;
}

.bubble-incoming { background-color: var(--darker-bg); color: #e3e3e3; margin-right: auto; }
.bubble-outgoing { background-color: var(--lighter-bg); color: black; margin-left: auto; }

@keyframes bubblePop {
  0% { transform: scale(0.8); opacity: 0; }
  80% { transform: scale(1); opacity: 1; }
}

@media (max-width: 480px) {
  .chat-wrapper { width: 90vw; height: 70vh; }
  .message-bubble { max-width: 85%; }
}

.chat-wrapper .header {
  background-color: var(--darker-bg);
}

.chat-wrapper .chat-input {
  background-color: var(--darker-bg);
}

.input_field {
  width: 100%;
  height: 40px;
  padding: 0 0 0 40px;
  border-radius: 20px;
  outline: none;
  border: 1px solid #e5e5e5;
  transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
  justify-content: center;
}

.input_field:focus {
  border: 1px solid transparent;
  box-shadow: 0px 0px 0px 2px #242424;
}

</style>
