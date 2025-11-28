<template>
  <div>
    <b-container fluid>
      <h1 class="display-5 fw-bold">Bars</h1>
      <p class="fs-4">Bars</p>
      <b-button class="btn_message" variant="primary" v-on:click="fetchAllBars()">
        Get All bars from Server
      </b-button>
      <b-button class="btn_message" variant="primary" v-on:click="removeAllBars()">
        Delete all bars from Server
      </b-button>
      <b-button class="btn_message" variant="primary" v-on:click="fetchBarById(barId)">
        Get a bar by Id from Server
      </b-button>
      <b-button class="btn_message" variant="primary" v-show=hide v-on:click="removeBarById(barId,deletePath)">
        Delete a bar by Id from Server
      </b-button>
      <b-button class="btn_message" variant="primary" v-on:click="addBar(barInfo)">
        add bar
      </b-button>
      <b-button class="btn_message" variant="primary" v-on:click="editBar(barId, barInfo)">
        edit bar info
      </b-button>

      <b-form-input v-model="barId" placeholder="BarID goes here" class="input_field"></b-form-input>
      <p class="col-xl-9">
        Message from the server:<br />
        <pre>{{ message }}</pre>
      </p>
    </b-container>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  getBarById,
  getAllBars,
  deleteAllBars,
  deleteBarById,
  postBar,
  putBar
} from '@/services/barService'

const message = ref('')
const barId = ref('')
const hide = ref(false)
const deletePath = ref('')
// hardcoded value, should be removed later
const barInfo = ref({
  name: 'some new bar',
  longitude: 10.4640,
  latitude: 30.4949,
  address: {
    street: 'La Rambla',
    city: 'paris',
    house_number: '4',
    zip_code: '30953'
  }
})

const fetchAllBars = () => {
  getAllBars()
    .then((response) => {
      message.value = JSON.stringify(response, null, 2)
      console.log(response)
    })
    .catch((error) => {
      message.value = error.message
    })
}
const CreateDeleteButton = (links) => {
  hide.value = true
  deletePath.value = links.delete.href
  console.log(deletePath.value)
}

const fetchBarById = (barId) => {
  getBarById(barId)
    .then((response) => {
      message.value = JSON.stringify(response, null, 2)
      console.log(response)
      CreateDeleteButton(response._links)
    })
    .catch((error) => {
      message.value = error.message
    })
}

const removeAllBars = () => {
  deleteAllBars()
    .then((response) => {
      message.value = JSON.stringify(response, null, 2)
      console.log(response)
    })
    .catch((error) => {
      message.value = error.message
    })
}

const removeBarById = (barId, path) => {
  deleteBarById(barId, path)
    .then((response) => {
      message.value = JSON.stringify(response, null, 2)
      hide.value = false
    })
    .catch((error) => {
      message.value = error.message
    })
}

const addBar = (barInfo) => {
  postBar(barInfo)
    .then((response) => {
      message.value = JSON.stringify(response, null, 2)
      console.log(response)
    })
    .catch((error) => {
      message.value = error.message
    })
}

const editBar = (barId, barInfo) => {
  putBar(barId, barInfo)
    .then((response) => {
      message.value = JSON.stringify(response, null, 2)
      console.log(`bar ${barId} was edited`)
      console.log(response)
    })
    .catch((error) => {
      message.value = error.message
    })
}
</script>

<style></style>
