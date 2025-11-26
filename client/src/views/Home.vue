<template>
  <div>
    <b-container fluid>
      <h1 class="display-5 fw-bold">DIT342 Frontend</h1>
      <p class="fs-4">Welcome to your DIT342 Frontend Vue.js App</p>
      <b-button class="btn_message" variant="primary" v-on:click="getMessage()" >Get Message from Server</b-button>
      <p class="col-xl-9">Message from the server:<br/>
      {{ message }}</p>
    </b-container>
    <LogoutButton v-if="isAuthenticated" />
  </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'
import LogoutButton from '@/components/Logout.vue'

import { mapState } from 'pinia'
import { useAuthStore } from '@/stores/AuthStore'

export default {
  name: 'home',

  components: {
    LogoutButton
  },

  data() {
    return {
      message: 'none'
    }
  },

  computed: {
    ...mapState(useAuthStore, ['isAuthenticated'])
  },

  methods: {
    getMessage() {
      Api.get('/')
        .then(response => {
          this.message = response.data.message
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
  margin-bottom: 1em;
}
</style>
