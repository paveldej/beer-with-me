<template>
  <div>
    <h1>Test BeerWithMe</h1>

    <!-- ADD -->
    <h2>Add BeerWithMe</h2>
    <div>
      <label>Description:</label>
      <textarea v-model="description"></textarea>
    </div>

    <button @click="addBeer">Add Beer Invitation</button>

    <!-- GET -->
    <h2>Fetch BeerWithMe</h2>
    <input v-model="beerId" placeholder="Enter BeerWithMe ID">
    <button @click="loadBeer">Get Beer</button>

    <pre v-if="beerData">{{ beerData }}</pre>

    <!-- PATCH -->
    <h2>Patch Subscribers</h2>
    <input v-model="userId" placeholder="User ID to subscribe">
    <button @click="patchBeer">Patch Beer</button>

    <!-- DELETE -->
    <h2>Delete BeerWithMe</h2>
    <button @click="deleteBeer">Delete</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  getBeerwithme,
  addBeerWithMe,
  editBeerWithMe,
  deleteBeerWithMe
} from '@/services/BeerWithMeServices.js'

// form fields
const description = ref('grab a beer')
const beerId = ref('1234')
const userId = ref('4321')
const beerData = ref(null)

// ADD (POST)
const addBeer = async () => {
  try {
    const payload = {
      bar_id: '1234',
      creator_id: '5678',
      description: description.value,
      subscribers: []
    }

    const res = await addBeerWithMe(payload)
    console.log('POST result:', res.data)
    beerId.value = res.data._id // autoload ID
  } catch (err) {
    console.error(err)
  }
}

// GET
const loadBeer = async () => {
  try {
    const res = await getBeerwithme(beerId.value)
    console.log('GET result:', res.data)
    beerData.value = JSON.stringify(res.data, null, 2)
  } catch (err) {
    console.error(err)
  }
}

// PATCH
const patchBeer = async () => {
  try {
    const payload = {
      subscribers: [userId.value]
    }

    const res = await editBeerWithMe(beerId.value, payload)
    console.log('PATCH result:', res.data)
  } catch (err) {
    console.error(err)
  }
}

// DELETE
const deleteBeer = async () => {
  try {
    const res = await deleteBeerWithMe(beerId.value)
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
