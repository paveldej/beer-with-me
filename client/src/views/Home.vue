<template>
  <div>
    <h1>Home page</h1>
    <button @click="goToReviews">Go to Reviews</button>
  </div>

</template>
<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
<script>
export default {
  methods: {
    goToReviews() {
      this.$router.push('/bar-reviews')
    }
  }
}
</script>
