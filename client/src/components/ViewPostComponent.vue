<template>
  <div class="beer-card" v-if="beerWithMeData">
    <p>{{ beerWithMeData.description }}</p>
    <p>Subscribers: {{ beerWithMeData.subscribers.length }}</p>
    <BButton variant="secondary" @click="subscribe" v-if = "beerWithMeData.creator_id != userId">
      {{ isSubscribed ? 'Unsubscribe' : 'Subscribe' }}
    </BButton>
    <BButton class="button" @click="deleteBeerWithMeHelper" v-if="beerWithMeData.creator_id == userId">
      Delete Post
    </BButton>
    <BButton class="button" @click="beerWithMeStore.toggleChat">
      {{ !beerWithMeStore.chatOpen ? 'Open Chat' : 'Close Chat' }}
      </BButton>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { getBeerwithme, editBeerWithMe, deleteBeerWithMe } from '@/services/BeerWithMeServices.js'
import { useAuthStore } from '@/stores/AuthStore'
import { BButton } from 'bootstrap-vue-next'
import { useBeerWithMeStore } from '@/stores/BeerWithMeStore'

const beerWithMeStore = useBeerWithMeStore()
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
const emit = defineEmits(['refreshPosts'])
const isSubscribed = computed(() => {
  return beerWithMeData.value.subscribers.includes(userId.value)
})
// Delete post
const deleteBeerWithMeHelper = async () => {
  if (!beerWithMeData.value._id) return
  try {
    await deleteBeerWithMe(beerWithMeData.value._id)
    emit('refreshPosts')
    beerWithMeData.value = null
  } catch (err) {
    console.error(err)
  }
}

// Subscribe user
const subscribe = async () => {
  if (!beerWithMeData.value._id) return

  const currentSubs = beerWithMeData.value.subscribers || []

  if (isSubscribed.value) {
    // UNSUBSCRIBE
    try {
      const updated = currentSubs.filter(id => id !== userId.value)

      await editBeerWithMe(beerWithMeData.value._id, { subscribers: updated })

      beerWithMeData.value.subscribers = updated
      isSubscribed.value = false
    } catch (err) {
      console.error(err)
    }
  } else {
    // SUBSCRIBE
    try {
      // avoid duplicates
      const updated = currentSubs.includes(userId.value)
        ? currentSubs
        : [...currentSubs, userId.value]

      await editBeerWithMe(beerWithMeData.value._id, { subscribers: updated })

      beerWithMeData.value.subscribers = updated
      isSubscribed.value = true
    } catch (err) {
      console.error(err)
    }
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

:root {
  --dark-bg: #445069;
  --darker-bg: #252B48;
  --lighter-bg: #F7E987;
  --light-bg: #5B9A8B;
}

.beer-card {
  max-width: 400px;
  background: var(--dark-bg);
  border-radius: 25px;
  padding: 20px;
  margin: 10px auto;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 15px;
  font-family: 'Segoe UI', sans-serif;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.beer-card:hover {
  transform: scale(1.02);
  box-shadow: 0 12px 25px rgba(0,0,0,0.25);
}

.beer-card p {
  margin: 0;
  font-size: 14px;
  color: white;
}

button {
  width: 100%;
  height: 42px;
  border-radius: 12px;
  font-size: 16px;
  margin-top: 6px;
  transition: 0.2s ease;
  background-color: var(--darker-bg);
}

.popupBox button:hover {
  transform: scale(1.03);
  background-color: var(--lighter-bg);
  color: black;
}

.popupBox button:active {
  transform: scale(0.97);
}

button:disabled {
  background: #e0e0e0; /* gray for disabled */
  cursor: not-allowed;
  color: #888; /* optional darker text */
  box-shadow: none;
}
/* Make multiple cards scroll horizontally in popup */
.postsListHorizontal {
  display: flex;
  flex-direction: row;
  gap: 16px;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 10px;
  scroll-behavior: smooth;
}

.postsListHorizontal::-webkit-scrollbar {
  height: 8px;
}

.postsListHorizontal::-webkit-scrollbar-thumb {
  background: rgba(100, 100, 100, 0.5);
  border-radius: 4px;
}

.postsListHorizontal::-webkit-scrollbar-track {
  background: transparent;
}

@media only screen and (max-width: 600px) {
  .beer-card {
    max-width: 90%;
    padding: 16px;
    gap: 10px;
  }

  button {
    font-size: 14px;
    padding: 8px 16px;
  }
}
</style>
