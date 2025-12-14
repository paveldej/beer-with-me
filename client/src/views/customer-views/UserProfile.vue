<template>
  <div>
    <div class="alert-popup">
      <Alert :message="message" :variant="'info'" @close="message = ''"/>
    </div>
    <div class="main-container">
      <div>
        <h1>User Profile</h1>
      </div>

      <div>
        <h3 class="title">Name</h3>
        <div class="label-input-block" style="margin-bottom: 20px">
          <span>First name:</span>
          <input v-model="userData.firstName" type="text" class="input" />
        </div>
        <div class="label-input-block">
          <span>Last name:</span>
          <input v-model="userData.lastName" type="text" class="input" />
        </div>
      </div>

      <div>
        <h3 class="title">Email</h3>
        <div class="label-input-block">
          <span>Enter new email:</span>
          <input v-model="userData.email" type="text" class="input" />
        </div>
      </div>

      <div>
        <h3 class="title">Phone Number</h3>
        <div class="label-input-block">
          <span>Enter new phone number:</span>
          <input v-model="userData.phoneNumber" type="text" class="input" />
        </div>
      </div>

      <div>
        <h3 class="title">Password</h3>
        <div class="label-input-block" style="margin-bottom: 25px">
          <span>Enter old password:</span>
          <input v-model="userData.oldPassword" type="password" class="input" />
        </div>
        <div class="label-input-block">
          <span>Enter new password:</span>
          <input v-model="userData.newPassword" type="password" class="input" />
        </div>
        <div class="label-input-block">
          <span>Repeat new password:</span>
          <input v-model="userData.newPasswordRepeated" type="password" class="input" />
        </div>
      </div>
    </div>

    <div class="form-submit">
      <b-button v-on:click="handleDeleteAccount" class="btn-delete">
        Delete Account
      </b-button>
      <b-button v-on:click="handleSave" class="btn-save">Save Changes</b-button>
    </div>
  </div>
</template>

<script setup>
import { deleteUser, patchUser } from '@/services/UsersServices'
import { useAuthStore } from '@/stores/AuthStore'
import { storeToRefs } from 'pinia'
import { ref, onMounted, watch } from 'vue'
import Alert from '@/components/Alert.vue'
import { useRouter } from 'vue-router'
import { normalize, validateEmail, validateFirstName, validateLastName, validatePhoneNumber } from '@/utils/validator'

const AuthStore = useAuthStore()
const { user } = storeToRefs(AuthStore)
const router = useRouter()

const message = ref('')

const userData = ref({
  id: '',
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  oldPassword: '',
  newPassword: '',
  newPasswordRepeated: ''
})

const loadUserData = () => {
  if (user.value && user.value.name) {
    userData.value = {
      id: user.value._id,
      firstName: user.value.name.first_name,
      lastName: user.value.name.last_name,
      email: user.value.email,
      phoneNumber: user.value.phone_number,
      oldPassword: '',
      newPassword: '',
      newPasswordRepeated: ''
    }
  }
}

watch(
  user,
  () => {
    loadUserData()
  },
  { immediate: true }
)

onMounted(() => {
  AuthStore.checkAuth()
})

const handleSave = async () => {
  // validate user's info changes
  if (!validateFirstName(userData.value.firstName) ||
  !validateLastName(userData.value.lastName) ||
  !validateEmail(userData.value.email) ||
  !validatePhoneNumber(userData.value.phoneNumber)) {
    message.value = 'Invalid input, changes are not saved'
    return
  }

  const passwordInput = userData.value.newPassword
  const oldPasswordInput = userData.value.oldPassword
  const repeatPasswordInput = userData.value.newPasswordRepeated
  const userId = userData.value.id

  const payload = {
    name: {
      first_name: normalize(userData.value.firstName),
      last_name: normalize(userData.value.lastName)
    },
    email: normalize(userData.value.email),
    phone_number: normalize(userData.value.phoneNumber)
  }

  // validate new password
  if (
    oldPasswordInput &&
    passwordInput &&
    repeatPasswordInput
  ) {
    const success = await validateNewPassword(passwordInput, repeatPasswordInput)
    if (success) {
      payload.password = passwordInput
    } else {
      console.error('Password change failed')
      message.value = 'Invalid password input'
      return
    }
  }

  // save changes
  try {
    await patchUser(userId, payload)

    await AuthStore.checkAuth()

    message.value = 'User updated successfully'
  } catch (error) {
    console.error('Failed to update user')
    message.value = 'Failed to update user'
  }
}

const handleDeleteAccount = async () => {
  if (!confirm('Are you sure you want to delete an account?')) {
    return
  }

  try {
    await deleteUser(user.value._id)

    await AuthStore.checkAuth()
    router.push({ name: 'home' })
  } catch (error) {
    console.error('Failed to delete a user')
    message.value = 'Failed to delete user'
  }
}

const validateNewPassword = async (newPassword, newPasswordRepeated) => {
  try {
    await AuthStore.login(user.value.email, userData.value.oldPassword)

    if (newPassword === newPasswordRepeated) {
      return true
    } else {
      console.error('Passwords do not match')
      return false
    }
  } catch (error) {
    console.error('Old password incorrect')
    return false
  }
}
</script>

<style scoped>
.alert-popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
  margin-top: 80px;

  display: flex;
  justify-content: center;

  pointer-events: none;
}

.alert-popup > * {
  pointer-events: auto;
}

.main-container {
  display: flex;
  flex-direction: column;
  justify-content: left;
  gap: 40px;
  margin-top: 70px;
  margin-left: 10%;
  margin-right: 10%;
}

.title {
  margin-bottom: 20px;
}

.label-input-block {
  display: flex;
  flex-direction: column;
  margin-left: 5%;
  gap: 5px;
}

.form-submit {
  margin-top: 40px;
  display: flex;
  flex-direction: row;
  justify-content: right;
  margin-left: 5%;
  margin-right: 5%;
  gap: 10px;
}

.input {
  color: #b4befe;
  border: 2px solid #8707ff;
  border-radius: 10px;
  padding: 10px 25px;
  background: transparent;
  max-width: 300px;
  height: 40px;
}

.input:active {
  box-shadow: 2px 2px 15px #8707ff inset;
  color: #b4befe;
}

.btn-delete,
.btn-save {
  border: none;
  border-radius: 7px;
  padding: 10px 30px;
}

.btn-delete {
  color: #1F1F2F;
  background-color: #db182f;
}

.btn-save {
  color: #1F1F2F;
  background-color: #B4BEFE;
}

.btn-save:hover {
  color: #1F1F2F;
  background-color: #0ee64e;
}

.btn-delete:hover {
  color: #1F1F2F;
  background-color: #cc0205;
}
</style>
