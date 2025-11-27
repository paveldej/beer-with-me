<template>
  <div>
    <button v-on:click="handleLogout" :disabled="isLoading">
      {{ isLoading ? 'Loading...' : 'Logout' }}
    </button>
    <p v-if="errorMessage" style="color: red; font-size: 0.8rem;">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { useRouter } from 'vue-router'

const isLoading = ref(false)
const errorMessage = ref('')

const AuthStore = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  isLoading.value = true
  errorMessage.value = ''

  AuthStore.logout()
    .then(() => {
      router.push({ name: 'login' })
    })
    .catch((error) => {
      console.error(error)
      errorMessage.value = 'Logout failed'
      router.push({ name: 'login' })
    })
    .finally(() => {
      isLoading.value = false
    })
}
</script>

<style>
</style>
