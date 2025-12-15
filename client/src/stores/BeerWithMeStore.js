import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBeerWithMeStore = defineStore('BeerWithMe', () => {
  const refreshPosts = ref(false)

  // Add chat state here
  const chatOpen = ref(false)

  // Action to toggle chat
  const toggleChat = () => {
    chatOpen.value = !chatOpen.value
    console.log('Chat open state:', chatOpen.value)
  }

  return { refreshPosts, chatOpen, toggleChat }
})
