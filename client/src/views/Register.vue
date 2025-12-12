<style scoped>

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
    margin-top: 30vh;
    margin: 0 auto;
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
    border-radius: 20px;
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
    width: 10%;
    height: 1px;
    border: 0;
    background-color: #e8e8e8;
  }

  .note {
    font-size: 0.75rem;
    color: #8B8E98;
    text-decoration: underline;
  }

  @media only screen and (max-height: 900px) {

    .subtitle {
      display: none;
    }

    .title_container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .logo_container {
      box-sizing: border-box;
      width: 60px;
      height: 60px;
      background: linear-gradient(180deg, rgba(248, 248, 248, 0) 50%, #F8F8F888 100%);
      border: 1px solid #F7F7F8;
      filter: drop-shadow(0px 0.5px 0.5px #EFEFEF) drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
      border-radius: 11px;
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
      padding: 5px 40px 30px 40px;
      background-color: #ffffff;
      box-shadow: 0px 106px 42px rgba(0, 0, 0, 0.01),
        0px 59px 36px rgba(0, 0, 0, 0.05), 0px 26px 26px rgba(0, 0, 0, 0.09),
        0px 7px 15px rgba(0, 0, 0, 0.1), 0px 0px 0px rgba(0, 0, 0, 0.1);
      border-radius: 20px;
      font-family: "Inter", sans-serif;
      margin-top: 30vh;
      margin: 0 auto;
    }

    .registered_popup {

    }
  }

</style>

<template>
  <div>
    <form @submit.prevent="handleRegister" class="form_container">
      <Alert :message="errorMessage" :variant="'danger'" @close="errorMessage = ''" />
      <Alert :message="successMessage" :variant="'success'" @close="successMessage = ''" />
      <div class="logo_container">
        <img src="../images/bwm.png" alt="Logo" class="logo">
      </div>
      <div class="title_container">
        <p class="title">Create an Account</p>
        <span class="subtitle">Get started in seconds - create an account and start discovering new bars today.</span>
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
        <input placeholder="Password" title="Password" v-mmdel="password" name="input-name" type="password" class="input_field" id="password_field" required>
      </div>
      <div class="input_container">
        <label class="input_label" for="email_field">First Name</label>
          <img src="../images/user.svg" class="icon">
        <input placeholder="John" v-model="firstName" title="First Name" name="input-name" class="input_field" id="first_name_field" required>
      </div>

      <div class="input_container">
        <label class="input_label" for="email_field">Last Name</label>
          <img src="../images/user.svg" class="icon">
        <input placeholder="Doe" v-model="lastName" title="Last Name" name="input-name" class="input_field" id="last_name_field" required>
      </div>

      <div class="input_container">
        <label class="input_label" for="email_field">Phone number</label>
          <img src="../images/phone.svg" class="icon">
        <input placeholder="+46" v-model="phoneNumber" title="Phone Number" name="input-name" class="input_field" id="phone_number_field" required>
      </div>
      <button type="submit" class="sign-in_btn" :disabled="isLoading">
        {{ isLoading ? 'Loading...' : 'Register' }}
      </button>
      <div class="separator">
        <hr class="line">
          <span>Already have an account?</span>
        <hr class="line">
      </div>
      <button @click="$router.push('/login')" title="Log in" type="submit" class="register_btn">
        <span>Login</span>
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
const successMessage = ref('Registration successful')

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
      // push to login page 2 seconds after user registered
      setTimeout(() => {
        router.push({ name: 'login' })
      }, 2000)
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
