import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBeerWithMeStore = defineStore('BeerWithMe', () => {
  const refreshPosts = ref(false)
  return { refreshPosts }
})
