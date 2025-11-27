<template>
  <div>
    <b-container fluid>
      <h1 class="display-5 fw-bold">DIT342 Frontend</h1>
      <p class="fs-4">Welcome to your DIT342 Frontend Vue.js App</p>
      <b-button class="btn_message" variant="primary" v-on:click="goToBars()" >View bars</b-button>
      <p class="col-xl-9">Message from the server:<br/>
      {{ message }}</p>
    </b-container>
  </div>
</template>

<script>
export default {
  name: 'home',
  data() {
    return {
      message: 'none'
    }
  },
  methods: {
    goToBars() {
      this.$router.push('/bars')
    }
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em.message;
}
</style>
