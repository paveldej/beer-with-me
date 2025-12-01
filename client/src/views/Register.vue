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
import { normalize, validateFirstName, validateLastName, validateEmail, validatePhoneNumber } from '@/utils/validator'

const email = ref('')
const password = ref('')
const firstName = ref('')
const lastName = ref('')
const phoneNumber = ref('+46 ')

const isLoading = ref(false)
const errorMessage = ref('')

// stores the nesessary information about user, such as isAuthenticated and user info
const AuthStore = useAuthStore()
const router = useRouter()

const handleRegister = () => {
  isLoading.value = true
  errorMessage.value = ''
  const normalizedPhoneNumber = normalize(phoneNumber.value)

  console.log('Name: ', name.value)
  const firstNameTrimmed = firstName.value.trim()
  const lastNameTrimmed = lastName.value.trim()

  if (!validatePhoneNumber(normalizedPhoneNumber)) {
    console.error(`Incorrect format for phone number ${phoneNumber.value}`)

    errorMessage.value = 'Incorrect format for phone number'
    router.push({ name: 'register' })
    isLoading.value = false
    return
  }

  if (!validateEmail(email.value)) {
    console.error(`Incorrect format for email address ${email.value}`)
    errorMessage.value = 'Incorrect email format '
    router.push({ name: 'register' })
    isLoading.value = false
    return
  }

  if (!validateFirstName(firstNameTrimmed)) {
    console.error(`Incorrect format for name ${firstNameTrimmed}`)
    errorMessage.value = 'Incorrect format for first name'
    router.push({ name: 'register' })
    isLoading.value = false
    return
  }

  if (!validateLastName(lastNameTrimmed)) {
    console.error(`Incorrect format for name ${lastNameTrimmed}`)
    errorMessage.value = 'Incorrect format for last name'
    router.push({ name: 'register' })
    isLoading.value = false
    return
  }

  AuthStore.register({
    name: {
      first_name: firstNameTrimmed,
      last_name: lastNameTrimmed
    },
    email: email.value,
    phone_number: normalizedPhoneNumber,
    password: password.value
  })
    .then(() => {
      // push to login page after user registered
      router.push({ name: 'login' })
    })
    .catch((error) => {
      console.error(error)
      errorMessage.value = 'Registration failed'
      // force push to register page
      router.push({ name: 'register' })
    })
    .finally(() => {
      isLoading.value = false
    })
}
</script>

<style>

</style>
