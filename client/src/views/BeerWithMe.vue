<template>
  <div>
    <h1>Test BeerWithMe</h1>

    <!-- ADD -->
    <h2>Add BeerWithMe</h2>
    <div>
      <label>Description:</label>
      <textarea v-model="description"></textarea>
      <input v-model="barId" placeholder="Enter bar ID">
      <input v-model="userId" placeholder="Enter user ID">
    </div>

    <button @click="addBeerWithMeHelper">Add BeerWithMe</button>
    <button @click="goToChats">Chat</button>

    <!-- GET -->
    <h2>Fetch BeerWithMe</h2>
    <input v-model="beerWithMeId" placeholder="Enter BeerWithMe ID">
    <button @click="loadBeerWithMeHelper">Get BeerWithMe</button>
    <h2>Fetch BeerWithMes with paginate and filter</h2>
    <input v-model="barId" placeholder="Enter Bar ID">
    <input v-model="page" placeholder="Enter Page">
    <input v-model="limit" placeholder="Enter Limit">
    <button @click="loadBeerWithMesHelper">Get BeerWithMe</button>

    <pre v-if="beerWithMeData">{{ beerWithMeData }}</pre>

    <!-- PATCH -->
    <h2>Patch Subscribers</h2>
    <input v-model="userId" placeholder="User ID to subscribe">
    <button @click="patchBeerWithMeHelper">Patch BeerWithMe</button>

    <!-- DELETE -->
    <h2>Delete BeerWithMe</h2>
    <button @click="deleteBeerWithMeHelper">Delete</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  getBeerwithme,
  addBeerWithMe,
  editBeerWithMe,
  deleteBeerWithMe,
  getBeerWithMes
} from '@/services/BeerWithMeServices.js'

// form fields
const description = ref('grab a beer')
const beerWithMeId = ref('1234')
const userId = ref('4321')
const barId = ref('4321')
const beerWithMeData = ref(null)
const limit = ref(20)
const page = ref(1)
const router = useRouter()

// go to chat
const goToChats = () => {
  router.push({ name: 'chat' })
}
// ADD (POST)
const addBeerWithMeHelper = async () => {
  try {
    const payload = {
      bar_id: barId.value,
      creator_id: userId.value,
      description: description.value,
      subscribers: []
    }

    const res = await addBeerWithMe(payload)
    console.log('POST result:', res.data)
    beerWithMeId.value = res.data._id // autoload ID
  } catch (err) {
    console.error(err)
  }
}

// GET
const loadBeerWithMeHelper = async () => {
  try {
    const res = await getBeerwithme(beerWithMeId.value)
    console.log('GET result:', res.data)
    beerWithMeData.value = JSON.stringify(res.data, null, 2)
  } catch (err) {
    console.error(err)
  }
}
const loadBeerWithMesHelper = async () => {
  try {
    const data = {
      page: page.value,
      limit: limit.value,
      bar_id: barId
    }
    const res = await getBeerWithMes(data)
    console.log('GET result:', res.data)
    beerWithMeData.value = JSON.stringify(res.data, null, 2)
  } catch (err) {
    console.error(err)
  }
}

// PATCH
const patchBeerWithMeHelper = async () => {
  try {
    const payload = {
      subscribers: [userId.value]
    }

    const res = await editBeerWithMe(beerWithMeId.value, payload)
    console.log('PATCH result:', res.data)
  } catch (err) {
    console.error(err)
  }
}

// DELETE
const deleteBeerWithMeHelper = async () => {
  try {
    const res = await deleteBeerWithMe(beerWithMeId.value)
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
