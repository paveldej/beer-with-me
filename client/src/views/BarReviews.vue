<template>
  <div>
    <h1>Test Bar Review</h1>

    <button @click="loadReviews">Get Reviews</button>

    <h2>Add Review</h2>

    <div>
      <label>Rating:</label>
      <input type="number" v-model="rating" min="1" max="5" />
    </div>

    <div>
      <label>Description:</label>
      <textarea v-model="description"></textarea>
    </div>

    <button @click="submitReview">Submit Review</button>

    <h2 v-if="reviews.length">Reviews:</h2>
     <ul>
      <li v-for="(review, idx) in reviews.data" :key="review._id || idx">

        <strong>Bar:</strong> {{ review.bar_id.name }} <br>
        <strong>Rating:</strong> {{ review.rating }}/5 <br>
        <strong>Description:</strong> {{ review.description }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getBarReviews, addBarReview } from '@/services/BarReviewsServices.js'

const barID = ref('692438888996d8ae395536fe')
const rating = ref(5)
const description = ref('')
const reviews = ref([])

// Fetch Reviews
const loadReviews = async () => {
  try {
    const res = await getBarReviews(barID.value)
    console.log('Reviews fetched:', res.data) // <-- log actual data
    reviews.value = res.data
    reviews.value = res
  } catch (err) {
    console.error('Error fetching reviews:', err)
  }
}

// Add Review
const submitReview = async () => {
  try {
    const res = await addBarReview(barID.value, {
      bar_id: barID.value,
      creator_id: '69242e9a471304fe203893f4',
      rating: rating.value,
      description: description.value
    })
    console.log('Review added:', res)
    loadReviews()
  } catch (err) {
    console.error('Error adding review:', err)
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
