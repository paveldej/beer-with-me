<template>
  <div>
    <form @submit.prevent="handleLogin">
      <h1>email</h1>
      <input type="email" v-model="email" required>

      <h1>password</h1>
      <input type="password" v-model="password" required>

      <p v-if="errorMessage" style="color: red">{{ errorMessage }}</p>

      <button type="submit" :disabled="isLoading">
        {{ isLoading ? 'Loading...' : 'Login' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

// has information about user after they log in
const AuthStore = useAuthStore()
const router = useRouter()

const { isAdmin } = storeToRefs(AuthStore)

const handleLogin = () => {
  isLoading.value = true
  errorMessage.value = ''

  AuthStore.login(email.value, password.value)
    .then((success) => {
      if (!success) {
        return
      }
      console.log(`is admin: ${isAdmin.value}`)
      if (isAdmin.value) {
        router.push({ name: 'adminHome' })
      } else {
        router.push({ name: 'home' })
      }
    })
    .catch((error) => {
      if (error.response && error.response.status === 404) {
        errorMessage.value = 'User not found or Invalid Credentials.'
      } else {
        errorMessage.value = 'An unexpected error occurred.'
      }
    })
    .finally(() => {
      isLoading.value = false
    })
}
</script>

<style>
</style>
