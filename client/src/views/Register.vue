<template>
  <div>
    <form @submit.prevent="handleRegister">
      <h1>email</h1>
      <input type="email" v-model="email" required>

      <h1>password</h1>
      <input type="password" v-model="password" required>

      <h1>first name</h1>
      <input type="text" v-model="firstName" required>

      <h1>last name</h1>
      <input type="text" v-model="lastName" required>

      <h1>phone number</h1>
      <input type="text" v-model="phoneNumber" required>

      <p v-if="errorMessage" style="color: red">{{ errorMessage }}</p>

      <button type="submit" :disabled="isLoading">
        {{ isLoading ? 'Loading...' : 'Register' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const firstName = ref('')
const lastName = ref('')
const phoneNumber = ref('')

const isLoading = ref(false)
const errorMessage = ref('')

const AuthStore = useAuthStore()
const router = useRouter()

const handleRegister = () => {
  isLoading.value = true
  errorMessage.value = ''

  AuthStore.register({
    name: {
      first_name: firstName.value,
      last_name: lastName.value
    },
    email: email.value,
    phone_number: phoneNumber.value,
    password: password.value
  })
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
