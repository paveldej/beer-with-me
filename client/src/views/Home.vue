<template>
  <div>
    <b-container fluid>
      <h1 class="display-5 fw-bold">DIT342 Frontend</h1>
      <p class="fs-4">Welcome to your DIT342 Frontend Vue.js App</p>
      <b-button class="btn_message" variant="primary" v-on:click="goToBars()" >View bars</b-button>
      <p class="col-xl-9">Message from the server:<br/>
      {{ message }}</p>
      <b-button v-on:click="goToBeerwWithMe()">Go to BeerWithMe page</b-button>
      <b-button v-on:click="goToReviews()">Go to reviews page</b-button>
      <b-button v-on:click="goToUsers()">Go to users page</b-button>
    </b-container>
    <LogoutButton v-if="isAuthenticated" />
  </div>

</template>
<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
<script>
import LogoutButton from '@/components/Logout.vue'

// nesessary user info and auth functionality
import { useAuthStore } from '@/stores/AuthStore'
// needed to retrieve the value and keep it in reactive state
import { storeToRefs } from 'pinia'

export default {
  name: 'home',

  components: {
    LogoutButton
  },

  setup() {
    const AuthStore = useAuthStore()
    // get the variable and keep it in reactive state
    const isAuthenticated = storeToRefs(AuthStore)
    return { isAuthenticated }
  },

  data() {
    return {
      message: 'none'
    }
  },

  methods: {
    goToBeerwWithMe() {
      this.$router.push('/beer-with-me')
    },
    goToReviews() {
      this.$router.push('/bar-reviews')
    },
    goToBars() {
      this.$router.push('/bars')
    },
    goToUsers() {
      this.$router.push('/users')
    }
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
