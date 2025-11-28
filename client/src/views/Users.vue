<template>
  <div>
    <h1>Test users</h1>

    <!-- ADD -->
    <h2>Add user</h2>
    <button @click="addUserHandler">Add User</button>

    <!-- GET -->
    <h2>Fetch user</h2>
    <input v-model="userId" placeholder="Enter user ID" />
    <button @click="loadUser">Get User</button>
    <h2>Get all users</h2>
    <button @click="loadUsers">Get User</button>

    <pre v-if="userData">{{ userData }}</pre>

    <!-- PATCH -->
    <h2>Patch User</h2>
    <input v-model="usersEmail" placeholder="email adress" type="email" />
    <button @click="patchUserHandler">Patch User</button>

    <h2>Put user</h2>
    <button @click="putUserHandler">Put user</button>

    <!-- DELETE -->
    <h2>Delete user</h2>
    <button @click="deleteUserHandler">Delete</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  addUser,
  getUser,
  getUsers,
  putUser,
  patchUser,
  deleteUser
} from '@/services/UsersServices'

// form fields
const usersEmail = ref('')
const userData = ref(null)
const userId = ref('69287d744d3b17770f7066b7')

// ADD (POST)
const addUserHandler = async () => {
  try {
    const payload = {
      name: { first_name: 'Liam', last_name: 'Andi' },
      phone_number: '+321XXXXXXXX',
      email: 'li@stu.ge',
      password: '1234',
      is_admin: false
    }

    const res = await addUser(payload)
    console.log('POST result:', res.data)
  } catch (err) {
    console.error(err)
  }
}

// GET
const loadUser = async () => {
  try {
    const res = await getUser(userId.value)
    console.log('GET result:', res.data)

    userData.value = JSON.stringify(res.data, null, 2)
  } catch (err) {
    console.error(err)
  }
}
const loadUsers = async () => {
  try {
    const res = await getUsers()
    console.log('GET result:', res.data)

    userData.value = JSON.stringify(res.data, null, 2)
  } catch (err) {
    console.error(err)
  }
}

// PATCH
const patchUserHandler = async () => {
  try {
    const payload = {
      email: usersEmail.value
    }

    const res = await patchUser(userId.value, payload)
    console.log('PATCH result:', res.data)
  } catch (err) {
    console.error(err)
  }
}
// PUT
const putUserHandler = async () => {
  try {
    const payload = {
      name: {
        first_name: 'Mát',
        last_name: 'Johan'
      },
      phone_number: '+47XXXXXXXXX',
      email: 'm@gmail.com'
    }

    const res = await putUser(userId.value, payload)
    console.log('put result:', res.data)
  } catch (err) {
    console.error(err)
  }
}
// DELETE
const deleteUserHandler = async () => {
  try {
    const res = await deleteUser(userId.value)
    console.log('DELETE result:', res.data)
  } catch (err) {
    console.error(err)
  }
}
</script>

<style>
textarea {
  width: 300px;
  height: 80px;
}
</style>
