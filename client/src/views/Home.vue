<template>
  <div>
    <h1>Test Bar Review</h1>
    <button @click="loadReviews">Get Reviews</button>
  </div>
</template>

<script>
<<<<<<< HEAD
import Api from '@/Api.js'
=======
import { Api } from '@/Api.js'
>>>>>>> 764979040853fc1d4bef166491d7bacfc3373060

export default {
  name: 'home',
  data() {
    return {
      barID: '692438888996d8ae395536fe'
    }
  },
  methods: {
    loadReviews() {
      Api.getBarReviews('692438888996d8ae395536fe')
        .then(res => {
          console.log('Reviews fetched:', res)
        })
        .catch(err => console.error('Error fetching reviews:', err))
    }
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
