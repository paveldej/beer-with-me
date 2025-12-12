<style scoped>

  body {
    margin: 0;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background-image: url("../images/bar.avif");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}
  .form_container {
    width: 400px;
    max-width: 90vw;
    min-width: 300px;
    height: fit-content;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    padding: 50px 40px 20px 40px;
    background-color: #ffffff;
    box-shadow: 0px 106px 42px rgba(0, 0, 0, 0.01),
      0px 59px 36px rgba(0, 0, 0, 0.05), 0px 26px 26px rgba(0, 0, 0, 0.09),
      0px 7px 15px rgba(0, 0, 0, 0.1), 0px 0px 0px rgba(0, 0, 0, 0.1);
    border-radius: 20px;
    font-family: "Inter", sans-serif;
  }

  .logo_container {
    box-sizing: border-box;
    width: 80px;
    height: 80px;
    background: linear-gradient(180deg, rgba(248, 248, 248, 0) 50%, #F8F8F888 100%);
    border: 1px solid #F7F7F8;
    filter: drop-shadow(0px 0.5px 0.5px #EFEFEF) drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
    border-radius: 11px;
  }

  .logo {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
}
  .title_container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .title {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 700;
    color: #202030;
  }

  .subtitle {
    font-size: 0.725rem;
    max-width: 80%;
    text-align: center;
    line-height: 1.1rem;
    color: #8B8E98
  }

  .input_container {
    width: 100%;
    height: fit-content;
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .icon {
    width: 20px;
    position: absolute;
    z-index: 99;
    left: 12px;
    bottom: 9px;
  }

  .input_label {
    font-size: 0.75rem;
    color: #8B8E98;
    font-weight: 600;
  }

  .input_field {
    width: auto;
    height: 40px;
    padding: 0 0 0 40px;
    border-radius: 7px;
    outline: none;
    border: 1px solid #e5e5e5;
    filter: drop-shadow(0px 1px 0px #efefef)
      drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
    transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
  }

  .input_field:focus {
    border: 1px solid transparent;
    box-shadow: 0px 0px 0px 2px #242424;
    background-color: transparent;
  }

  .sign-in_btn {
    width: 100%;
    height: 40px;
    border: 0;
    background: #202030;
    border-radius: 7px;
    outline: none;
    color: #B4BEFE;
    cursor: pointer;
  }

  .register_btn{
    width: 100%;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    background: #F38BA8;
    border-radius: 7px;
    outline: none;
    color: #202030;
    border: none;
    filter: drop-shadow(0px 1px 0px #F38BA8)
      drop-shadow(0px 1px 0.5px rgba(0, 0, 0, 0.5));
    cursor: pointer;
  }

  .separator {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 30px;
    color: #8B8E98;
  }

  .separator .line {
    display: block;
    width: 100%;
    height: 1px;
    border: 0;
    background-color: #e8e8e8;
  }

  .note {
    font-size: 0.75rem;
    color: #8B8E98;
    text-decoration: underline;
  }
</style>

<template>
  <body>
  <div>
    <Alert :message="errorMessage" :variant="'danger'" @close="errorMessage = ''" />
    <form @submit.prevent="handleLogin" class="form_container">
      <div class="logo_container">
        <img src="../images/bwm.png" alt="Logo" class="logo">
      </div>
      <div class="title_container">
        <p class="title">Login to your Account</p>
        <span class="subtitle">Welcome back!<br>Log in to continue.</span>
      </div>
      <br>
      <div class="input_container">
        <label class="input_label" for="email_field">Email</label>
          <img src="../images/email.svg" class="icon">
        <input placeholder="name@mail.com" v-model="email" title="Email" name="input-name" type="email" class="input_field" id="email_field" required>
      </div>
      <div class="input_container">
        <label class="input_label" for="password_field">Password</label>
          <img src="../images/password.svg" class="icon">
        <input placeholder="Password" title="Password" v-model="password" name="input-name" type="password" class="input_field" id="password_field" required>
      </div>
      <button type="submit" class="sign-in_btn" :disabled="isLoading">
        {{ isLoading ? 'Loading...' : 'Login' }}
      </button>
      <div class="separator">
        <hr class="line">
        <span>Or</span>
        <hr class="line">
      </div>
      <button @click="$router.push('/register')" title="Register" type="submit" class="register_btn">
        <span>Register here</span>
      </button>
    </form>
  </div>
  </body>
</template>
<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import Alert from '../components/Alert.vue'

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
    .then(() => {
      console.log(`is admin: ${isAdmin.value}`)
      if (isAdmin.value) {
        router.push({ name: 'adminHome' })
      } else {
        router.push({ name: 'home' })
      }
    })
    .catch((error) => {
      if (error.response && error.response.status === 401) {
        errorMessage.value = 'Incorrect password'
      } else if (error.response && error.response.status === 404) {
        errorMessage.value = 'User not found'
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
