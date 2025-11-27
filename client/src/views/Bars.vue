<template>
  <div>
    <b-container fluid>
      <h1 class="display-5 fw-bold">Bars</h1>
      <p class="fs-4">Bars</p>
      <b-button class="btn_message" variant="primary" v-on:click="getAllBars()" >Get All bars from Server</b-button>
    <b-button class="btn_message" variant="primary" v-on:click="deleteAllBars()" >Delete all bars from Server</b-button>
      <b-button class="btn_message" variant="primary" v-on:click="deleteBarById(barId)" >Delete a bar by Id from Server</b-button>
      <b-button class="btn_message" variant="primary" v-on:click="getBarById(barId)" >Get a bar by Id from Server</b-button>

    <b-form-input
        v-model="barId"
        placeholder="BarID goes here"
        class="input_field"
        ></b-form-input>
      <p class="col-xl-9">Message from the server:<br/>
      {{ message }}</p>
    </b-container>
  </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'home',
  data() {
    return {
      message: 'none'
    }
  },
  methods: {
    getAllBars() {
      Api.get('/bars', { headers: { 'Cache-Control': 'no-cache' } })
        .then(response => {
          console.log(response.data)
          if (response.data.length > 0) {
            this.message = response.data
          }
        })
        .catch(error => {
          this.message = error
        })
    },
    deleteAllBars() {
      Api.delete('/bars', { headers: { 'Cache-Control': 'no-cache' } })
        .then(response => {
          this.message = response.data.message
        })
        .catch(error => {
          this.message = error
        })
    },
    deleteBarById(id) {
      Api.delete(`/bars/${id}`, { headers: { 'Cache-Control': 'no-cache' } })
        .then(response => {
          console.log(response.data)
          this.message = response.data.message
        })
        .catch(error => {
          this.message = error
        })
    },

    getBarById(id) {
      Api.get(`/bars/${id}`, { headers: { 'Cache-Control': 'no-cache' } })
        .then(response => {
          console.log(response.data)
          this.message = response.data
        })
        .catch(error => {
          this.message = error
        })
    }
  }
}
</script>
<style>
.btn_message {
  margin-bottom: 1em.message;
}
</style>
