<style scoped>

.widget-list {
  height: fit-content;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
  margin: 0 auto;
}

.widget {
  box-sizing: border-box;
  min-width: 320px;
  width: 80%;
  margin: 0 auto;
  min-height: 160px;
  height: fit-content;
  background: rgba(217, 217, 217, 1);
  box-shadow: 12px 17px 51px rgba(0, 0, 0, 0.22);
  border-radius: 17px;
  text-align: center;
  transition: all 0.5s;
  display: flex;
  justify-content: flex;
  user-select: none;
  color: black;
  flex-direction: column;
  gap: 16px;
  padding: 16px
}

.widget:hover {
  transform: scale(1.02);
}

.thumbnail {
  width: 20%;
  min-width: 100px;
  height: 130px;
  border-radius: 16px;
  object-fit: cover;
}

.title {
  flex: 1;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  font-weight: bolder;
  font-size: 2.8vmin;
  top: 0;
}

.widget-body {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 20px;
}

.widget .card-body {
  margin: 0 auto;
}

.bar-description {
  width: 100%;
  min-width: fit-content;
  min-height: 10vh;
  height: 100%;
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: flex-start;
  top: 0;
  right: 0;
  padding: 6px;
  background-size: cover;
}

.address{
  max-width: 60vh;
  max-height: 20vh;
  display: flex;
  flex-direction: row;
  font-size: 2vmin;
  position: relative;
  bottom: 0;
  right: 0;
  padding: 4px;
}

.bar-description .address {
  align-self: flex-end;
}

.bar-description .icon_button {
  right: 0;
  max-width: 60px;
  min-width: 40px;
  width: 10%;
  height: 30%;
  border-radius: 10px;
  outline: none;
  border: 1px solid #e5e5e5;
  filter: drop-shadow(0px 1px 0px #efefef) drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
  transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
  top: 20%;
  position: relative;
}

.distance {
  flex: 1;
  display: flex;
  flex-direction: row;
  font-weight: bolder;
  font-size: 2.2vmin;
  top: 0;
}

.input_container {
  max-width: 30%;
  min-width: 250px;
  height: fit-content;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: 0 auto;
  flex: 1;
}

.input_field {
  width: 100%;
  height: 40px;
  padding: 0 0 0 40px;
  border-radius: 20px;
  outline: none;
  border: 1px solid #e5e5e5;
  transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
  justify-content: center;
}

.input_field:focus {
  border: 1px solid transparent;
  box-shadow: 0px 0px 0px 2px #242424;
}

.icon_button {
  max-width: 40px;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  outline: none;
  border: 1px solid #e5e5e5;
  filter: drop-shadow(0px 1px 0px #efefef) drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
  transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.options_bar {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 80%;
  padding: 16px;
  position: relative;
  margin: 0 auto;
  justify-content: flex-start;
}

.input_icon {
  width: 20px;
  position: absolute;
  z-index: 99;
  left: 12px;
  bottom: 9px;
}

.button_icon {
  max-width: 100%;
  object-fit: cover;
}

.filter_options_box {
  max-height: 80vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/*
   pagination for bars START
*/

.pagination_bar {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 80%;
  padding: 16px;
  position: relative;

  justify-content: center;
  margin: 0 auto;
  flex: 1;
}

.pagination_bar :deep(.page-link) {
  background-color: white;
  color: #202030;
  border: none;
}

.pagination_bar :deep(.page-item.active .page-link) {
  background-color: var(--lighter-bg);
  color: #202030;
  outline: none !important;
  box-shadow: none !important;
}

.pagination_bar :deep(.page-link:hover) {
  background-color: var(--dark-bg);
  color: white;
  outline: none !important;
  box-shadow: none !important;
}

.pagination_bar :deep(.page-item.disabled .page-link) {
  background-color: var(--dark-bg);
  color: #B4BEFE;
}

/*
   pagination for bars END
*/

.no_result {
  max-height: 80vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
}

.icon {
  height: auto;
  max-height: 300px;
  max-width: 300px;
  display: block;
  margin: 0 auto;
}

.bar-description .icon {
  max-height: 3vh;
  max-width: 4vw;
  display: block;
  margin: 0 auto;

}

@media only screen and (max-width: 600px) {
  .options_bar .icon_button {
    max-width: 40px;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    outline: none;
    border: 1px solid #e5e5e5;
    filter: drop-shadow(0px 1px 0px #efefef) drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
    transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
    position: relative;
    transform: translateX(-30%);
  }

  .options_bar .button_icon {
    min-width: 20px;
    z-index: 99;
    left: 12px;
    bottom: 9px;
  }
}

.showPosts,
.createPost {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(20, 20, 20, 0.45);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9998;
  padding: 20px;
}

.popupBox {
   position: relative;
  background: rgba(255, 255, 255, 0.7);
  background-color: var(--darker-bg);
  backdrop-filter: blur(10px);
  border-radius: 25px;
  overflow: hidden;
  width: 100%;
  max-width: 450px;
  min-height: 450px;
  animation: popupIn 0.25s ease-out;
  display: flex;
  flex-direction: column;
  gap: 50px;
  padding: 20px;
}

.postsListHorizontal {
  display: flex;
  flex-direction: row;
  gap: 16px;
  overflow-x: auto;
  overflow-y: hidden;
  justify-content: flex-start;
  align-items: center;
  padding-bottom: 10px;
  scroll-behavior: smooth;
}

.popupButtons {
  width: 80%;
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  justify-content: center;
  gap: 10px;
  align-items: center;
}

@keyframes popupIn {
  from {
    transform: scale(0.93);
    opacity: 0;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}

.popupBox .input_field {
  width: 100%;
  height: 45px;
  border-radius: 14px;
  font-size: 15px;
  padding-left: 14px;
  border: 1px solid #e5e5e5;
  filter: drop-shadow(0px 1px 0px #efefef) drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
  transition: all 0.25s ease;
}

.popupBox .input_field:focus {
  border-color: transparent;
  box-shadow: 0px 0px 0px 2px #242424;
}

.popupBox button {
  width: 100%;
  height: 42px;
  border-radius: 12px;
  font-size: 16px;
  margin-top: 6px;
  transition: 0.2s ease;
  background-color: var(--dark-bg) !important;
}

.popupBox button:hover {
  transform: scale(1.03);
  background-color: var(--lighter-bg) !important;
  color: black !important;
}

.popupBox button:active {
  transform: scale(0.97);
}

@media only screen and (max-width: 600px) {
  .popupBox {
    padding: 18px;
    max-width: 90%;
    gap: 12px;
  }

  .popupBox button {
    height: 40px;
    font-size: 15px;
  }

  .popupBox .input_field {
    height: 40px;
    font-size: 14px;
  }
}

.postsListHorizontal::-webkit-scrollbar {
  height: 8px;
}

.postsListHorizontal::-webkit-scrollbar-thumb {
  background: rgba(100, 100, 100, 0.5);
  border-radius: 4px;
}

.postsListHorizontal::-webkit-scrollbar-track {
  background: transparent;
}

.review {
  overflow-y: auto;
}

.review_content{
  border-radius: 20px;
  border: #ccc solid 1px;
  padding: 10px;
  font-size: 1.2vw;
  margin: 0 20px
}

.review_poster{
  flex: 1;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  font-weight: bolder;
  font-size: 2vmin;
  top: 0;
}

.dropdown_bar{
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 16px;
}

.card-body {
  color: black !important;
  margin-inline: 15vw;
}

.form-range::-webkit-slider-thumb {
  background-color: var(--lighter-bg);
}

.form-range::-moz-range-thumb {
  background-color: var(--lighter-bg);
}

.form-range::-webkit-slider-thumb {
  border: none;
  outline: none !important;
  box-shadow: none !important;

}

.form-range::-moz-range-thumb {
  border: none;
  outline: none !important;
  box-shadow: none !important;

}

.form-range::-webkit-slider-thumb:active {
  background-color: var(--lighter-bg);
}

.form-range::-moz-range-thumb:active {
  background-color: var(--lighter-bg);
}

</style>
<template>

  <div>
    <Alert :message="errorMessage" :variant="'danger'" @close="errorMessage = ''" />
    <ChatBars />
    <div class="showPosts" v-if="showPosts">
      <div class="popupBox">
        <div class="showPosts" v-if="showPosts">
          <div class="postsListHorizontal" v-if="posts.length > 0">
            <PostComponent v-for="post in posts" :key="post._id" :beerWithMeId="post._id"  @refreshPosts="refreshPosts"/>
          </div>
            <div class="postsListHorizontal" v-else>
            <span>No posts available.</span>
          </div>
          <div class="popupButtons">
            <BButton class="post_button" :disabled= "allowCreate" @click="showPosts = false, showCreatePost = true">Create Post</BButton>
            <BButton class="post_button" @click="closePosts()">Close Posts</BButton>
          </div>
        </div>
      </div>
    </div>
    <div class="createPost" v-if="showCreatePost">
      <div class="popupBox">
        <div class="createPost" v-if="showCreatePost">
          <input type="text" v-model="description" placeholder="Describe your post here" class="input_field" />
          <div class="popupButtons">
            <BButton variant="secondary" @click="createPost()">Submit</BButton>
            <BButton variant="secondary" @click="closeCreatePost()">Close</BButton>
          </div>
        </div>
      </div>
    </div>
    <h1 class="display-5 fw-bold" style="text-align: center">Bars</h1>
    <div class="options_bar">
      <div class="input_container">
        <img src="../images/search.svg" class="input_icon">
        <b-form-input v-model="searchTerm" @keydown.enter.prevent="fetchAllBars" placeholder="Search for a bar here"
          class="input_field"></b-form-input>
      </div>
      <button class="icon_button" :pressed="false" data-bs-toggle="collapse" data-bs-target="#collapseExample"
        aria-expanded="false" aria-controls="collapseExample">
        <img src="../images/filter.svg" class="button_icon">
      </button>
    </div>
    <div class="collapse" id="collapseExample">
      <div class="card card-body">
        <label for="customRange1" class="form-label">Distance</label>
        <input type="range" class="form-range" id="distanceRange" v-model="distance" @click.stop="fetchAllBars" min="1"
          max="50">
        <div id="rangeValue" class="mt-2">{{ distance }} km</div>
      </div>
    </div>

    <div class="widget-list">
      <div v-for="bar in bars"
        :key="bar._id"
        class="widget">
        <div class="widget-body">
          <img v-if="bar.image_url" :src="bar.image_url" class="thumbnail" />
          <img v-else src="../images/bwm.png" class="thumbnail" />
            <div class="bar-description">
              <div class="title">{{ bar.name }}</div>
              <div class="distance">
                <!--We truncate the bars' distance to two digits-->
                {{ Math.round(bar.distance * 100) / 100}} km
              </div>
              <div v-if="isAuthenticated" class="bar-beer-with-me">
                <button class="icon_button" @click.stop="openBeerWithMes(bar._id)">
                <img src="../images/mug.svg" class="button_icon">
                </button>
              </div>
              <div v-else >
                <button class="icon_button" @click.stop="errorMessage='You have to be signed in to access this feature'">
                <img src="../images/mug.svg" class="button_icon">
                </button>
              </div>
              <div class="address">
                <img src="../images/location.svg" class="icon">
                {{ bar.address.city }}, {{ bar.address.street }}, {{ bar.address.house_number }}
              </div>

          </div>
        </div>
        <div class="dropdown_bar">
          <Chevron
            :data-bs-target="'#collapse-' + bar._id"
            @click.stop="fetchReviews(bar._id)"
            data-bs-toggle="collapse"/>
        </div>
        <div v-show="selectedBar === bar._id" :id="'collapse-' + bar._id" class="collapse extra-content">
          <div v-if="reviews && reviews.length" class="card card-body">
            <div v-for="review in reviews" :key="review._id" class="review">
              <div v-if="review.creator_id._id === UserStore.user?._id" class="review_poster">You</div>
              <div v-else class="review_poster">{{ review.creator_id.name.first_name }} {{review.creator_id.name.last_name}}</div>
              <span style="font-size: 0.9vw">{{ formatTimestamp(review.timestamp) }}</span>
              <div class="review_content">"{{ review.description }}"</div>
              <span style="font-size: 1.3vw">{{ review.rating }}/5</span>
              <hr style="border: none; border-top: 2px solid #bbb; margin: 1em 0;">
            </div>
            <!--Only display the box to write your review in if logged in-->
            <div v-if="isAuthenticated && !userHasReview">
              <StarRating v-model="rating"/>
              <br>
              <b-form-textarea type="text" v-model="reviewText" @keydown.enter.prevent="postReview(selectedBar, reviewText, rating)" placeholder="Write something about this bar" rows="4">
                </b-form-textarea>
            </div>
          </div>
          <div v-else class="card card-body">
            <p>No reviews yet.</p>
            <!--Only display the box to write your review in if logged in-->
            <div v-if="isAuthenticated && !userHasReview">
              <StarRating v-model="rating"/>
              <br>
              <div class=input-container>
                <b-form-textarea type="text" v-model="reviewText" @keydown.enter.prevent="postReview(selectedBar, reviewText, rating)" placeholder="Write something about this bar" rows="4">
                </b-form-textarea>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="!bars.length" class="no_result">
      <img src="../images/spill.png" class="icon">
      <p style="text-align: center">No bars found.</p>
    </div>
    <br>

    <div class="pagination_bar">
      <BPagination pills v-model="currentPage" :total-rows="totalRows" :per-page="limit" class="pagination" />
    </div>
  </div>
</template>

<script setup>
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { BButton } from 'bootstrap-vue-next'

import { useAuthStore } from '@/stores/AuthStore'
import { storeToRefs } from 'pinia'
import { ref, onMounted, computed, watch } from 'vue'

// requests
import {
  getAllBars
} from '@/services/barService'
import { getBeerWithMes, addBeerWithMe } from '@/services/BeerWithMeServices'
import { getBarReviews, addBarReview } from '@/services/BarReviewsServices'

// component imports
import PostComponent from '@/components/ViewPostComponent.vue'
import ChatBars from '@/components/ChatBars.vue'
import Chevron from '@/components/Chevron.vue'
import StarRating from '@/components/StarRating.vue'
import Alert from '@/components/Alert.vue'

const UserStore = useAuthStore()
const { isAuthenticated } = storeToRefs(UserStore)

// coordinates fall back to central Gothenburg
const clientLatitude = ref(57.700436)
const clientLongitude = ref(11.973252)
const message = ref('')
const bars = ref([])

// reviews of an inspected bar
const reviews = ref([])
const rating = ref(3)
const reviewText = ref('')
// the bar that is currently selected
const selectedBar = ref('')

// pagination
const currentPage = ref(1)
const limit = ref(5)
const totalRows = ref(0)
const showPosts = ref(false)
const showCreatePost = ref(false)

// filtering
const searchTerm = ref('')
const distance = ref(10)
const posts = ref([])
const barId = ref('')
const description = ref('')

const errorMessage = ref('')

const allowCreate = computed(() => {
  return posts.value.map(p => p.creator_id._id).includes(UserStore.user?._id)
})

const userHasReview = computed(() => {
  if (!reviews.value.length || !UserStore.user?._id) return false
  return reviews.value.some(r => r.creator_id._id === UserStore.user._id)
})

const refreshPosts = async () => {
  if (!barId.value) return
  try {
    const res = await getBeerWithMes({ barId: barId.value })
    posts.value = res.data?.data || []
  } catch (err) {
    console.error(err)
  }
}

const openBeerWithMes = async (barID) => {
  const res = await getBeerWithMes({ barId: barID })
  posts.value = res.data.data || []
  barId.value = barID
  showPosts.value = true
}

const closeCreatePost = () => {
  showCreatePost.value = false
  description.value = ''
}

const createPost = () => {
  addBeerWithMe({
    description: description.value,
    bar_id: barId.value,
    creator_id: UserStore.user?._id || '',
    subscribers: []
  }).then((response) => {
    closeCreatePost()
    openBeerWithMes(barId.value)
    console.log('Post created:', response)
  }).catch((error) => {
    console.error('Error creating post:', error)
  })
}

const closePosts = () => {
  showPosts.value = false
  posts.value = []
  barId.value = ''
}

const postReview = (barID, text, rating) => {
  // constructing the payload with the user from the AuthStore as the sender
  const data = {
    bar_id: barID,
    creator_id: UserStore.user._id,
    rating,
    description: text
  }

  addBarReview(barID, data)
    .then((response) => {
      fetchReviews(barID)
    })
    .catch((error) => {
      message.value = error.message
    })
}

const fetchReviews = (barID) => {
  selectedBar.value = barID
  getBarReviews(barID)
    .then((response) => {
      reviews.value = response.data
      console.log(selectedBar.value)
    })
    .catch((error) => {
      reviews.value = []
      message.value = error.message
    })
}
const formatTimestamp = (ts) => {
  if (typeof ts === 'string') {
    return new Date(ts).toLocaleString()
  }
}

watch(currentPage, () => {
  fetchAllBars()
})

const fetchAllBars = () => {
  getAllBars({
    name: searchTerm.value,
    lng: clientLongitude.value,
    lat: clientLatitude.value,
    distance: distance.value,
    page: currentPage.value,
    limit: limit.value
  })
    .then((response) => {
      bars.value = response.data.data
      totalRows.value = response.data.meta.totalItems
      currentPage.value = response.data.meta.currentPage
    })
    .catch((error) => {
      message.value = error.message
      throw error
    })
}

// Gets client position from the navigator attribute in the browser
const getClientLocation = () => {
  return new Promise((resolve, reject) => {
    if ('geolocation' in navigator) {
    // Request the user's current position
      navigator.geolocation.getCurrentPosition(
        (position) => {
          clientLatitude.value = position.coords.latitude
          clientLongitude.value = position.coords.longitude
          resolve(position)
        },
        (error) => {
          message.value = `Error: ${error.message}`
          reject(error)
        }
      )
    } else {
      message.value = 'Geolocation is not supported by your browser.'
      reject(new Error('Geolocation is not supported by your browser.'))
    }
  })
}

// loads all bars upon page
onMounted(async () => {
  await getClientLocation()
  fetchAllBars()
  // poll location every 60 seconds
  setInterval(getClientLocation, 60_000)
})

</script>
