<style scoped>
  body {
    padding: 40px;
  }
  .widget-list{
  max-height: 80vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
}
  .widget {
    box-sizing: border-box;
    width: 100vh;
    max-width: 100%;
    min-width: 80%;
    height: 160px;
    background: rgba(217, 217, 217, 0.58);
    box-shadow: 12px 17px 51px rgba(0, 0, 0, 0.22);
    backdrop-filter: blur(6px);
    border-radius: 17px;
    text-align: center;
    cursor: pointer;
    transition: all 0.5s;
    display: flex;
    align-items: center;
    justify-content: flex;
    user-select: none;
    color: black;
    flex-direction: row;
    gap: 16px;
    padding: 16px
  }

  .widget:hover {
    transform: scale(1.02);
  }

  .widget:active {
    transform: scale(0.98);
  }

  .thumbnail {
    max-width: 40%;
    min-width: 20%;
    height: 130px;
    border-radius: 16px;
    object-fit: cover;

  }

  .bar-title{
    flex: 1;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    font-weight: bolder;
    font-size: 2.8vmin;
  }

  .bar-description{
    max-width: 60vh;
    max-height: 20vh;
    display: flex;
    flex-direction: row;
    font-size: 2vmin;
    position: absolute;
    bottom: 0;
    right: 0;
    padding: 20px;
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
    filter: drop-shadow(0px 1px 0px #efefef)
      drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
    transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
    justify-content: center;
  }

  .input_field:focus {
    border:1px solid transparent;
    box-shadow: 0px 0px 0px 2px #242424;
    background-color: transparent;
  }

  .filter_button {
    max-width: 40px;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    outline: none;
    border: 1px solid #e5e5e5;
    filter: drop-shadow(0px 1px 0px #efefef)
      drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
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
    width: 20px;
  }

  .filter_options_box {
    max-height: 80vh;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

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

  .page_number_container {
    min-width: 30px;
    min-height: 30px;
    border-radius: 50%;
    border: 1px solid #000;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background-color: #fff;
  }

  .page_navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 80%;
    padding: 16px;
    margin: 0 auto;
  }

  .nav_button {
    max-width: 30%;
    min-width: 15%;
    max-height: 15%;
    min-height: 10%;
  }

</style>
<template>

  <body>
    <h1 class="display-5 fw-bold">Bars</h1>
    <div class="options_bar">
      <div class="input_container">
        <img src="../images/search.svg" class="input_icon">
        <b-form-input v-model="searchTerm" placeholder="Search for a bar here" class="input_field"></b-form-input>
      </div>
      <button class="filter_button" :pressed="false" data-bs-toggle="collapse" data-bs-target="#collapseExample" aria-expanded="false" aria-controls="collapseExample">
      <img src="../images/filter.svg" class="button_icon">
      </button>
    </div>
      <div class="collapse" id="collapseExample">
        <div class="card card-body">
          <label for="customRange1" class="form-label">Distance</label>
          <input type="range" class="form-range" id="distanceRange" v-model="distance" min="1" max="50">
          <div id="rangeValue" class="mt-2">{{ distance }} km</div>
        </div>
      </div>
      <div class="widget-list">
        <div v-for="bar in bars" :key="bar._id" class="widget" @click="goToBarPage(bar._id)">
          <img src="../images/thumbnail.png" class="thumbnail" alt="">
            <div class="bar-title">{{ bar.name }}</div>
            <div class="bar-description">
              <img src="../images/location.svg" class="button_icon">
              <div>{{ bar.address.city }},</div>
              <div>{{ bar.address.street }}, </div>
              <div>{{ bar.address.house_number }}</div>
            </div>
        </div>
      </div>
      <br>
      <div class="page_navbar">
        <b-button class="nav_button" @click="backPage()">Back</b-button>
        <div class="page_number_container">{{currentPage}}</div>
        <b-button class="nav_button" @click="nextPage()">Next</b-button>
      </div>
  </body>
</template>

<script setup>
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { useRouter } from 'vue-router'
import { ref, onMounted, watch } from 'vue'
import {
  getAllBars,
  getBarsWithName,
  getBarsWithAttribute
} from '@/services/barService'

// coordinates fall back to central Gothenburg
const clientLongitude = ref(57.700436)
const clientLatitude = ref(11.973252)
const message = ref('')
const bars = ref([])
const router = useRouter()

// pagination
const currentPage = ref(1)
const limit = ref(2)

// filtering
const searchTerm = ref('')
const distance = ref(10)

const goToBarPage = (barID) => {
  router.push({ url: `bars/${barID}` })
  console.log(barID)
}

const fetchAllBars = () => {
  getAllBars()
    .then((response) => {
      bars.value = response
      console.log(response)
    })
    .catch((error) => {
      message.value = error.message
    })
}

const fetchBarsByName = (name) => {
  getBarsWithName(name)
    .then((response) => {
      bars.value = response
      console.log(response)
    })
    .catch((error) => {
      message.value = error.message
    })
}

const fetchBarsWithAttribute = (name, lng, lat, distance, page, limit) => {
  getBarsWithAttribute(name, lng, lat, distance, page, limit)
    .then((response) => {
      bars.value = response
      console.log(response)
    })
    .catch((error) => {
      message.value = error.message
    })
}

// Shows the next 'limit' amount of results
const nextPage = () => {
  currentPage.value++
  if (bars.value.length >= limit.value) {
    fetchBarsWithAttribute(
      searchTerm.value,
      clientLongitude.value,
      clientLatitude.value,
      distance.value,
      currentPage.value,
      limit.value
    )
  }
}

// Jumps back to the previous batch of result
const backPage = () => {
  currentPage.value--
  if (currentPage.value > 1) {
    fetchBarsWithAttribute(
      searchTerm.value,
      clientLongitude.value,
      clientLatitude.value,
      distance.value,
      currentPage.value,
      limit.value
    )
  }
}

// Gets client position from the navigator attribute in the browser (not continuous)
// TODO: periodically poll location to avoid stale position
const getClientLocation = () => {
  if ('geolocation' in navigator) {
    // Request the user's current position
    navigator.geolocation.getCurrentPosition(
      (position) => {
        clientLatitude.value = position.coords.latitude
        clientLongitude.value = position.coords.longitude
        console.log(clientLatitude.value, clientLongitude.value)
      },
      (error) => {
        message.value = `Error: ${error.message}`
        console.log(error)
      }
    )
  } else {
    message.value = 'Geolocation is not supported by your browser.'
  }
}

// loads all bars upon page
// TODO: use pagination and only load in the first 10 or so
onMounted(() => {
  fetchAllBars()
  getClientLocation()
})

// watches input to the input field, queries backend each time for all bars with a given name
// TODO: make a onSearch function that uses a timeout for typing, to optimize querying
watch(searchTerm, async (newSearch) => {
  try {
    bars.value = await fetchBarsByName(newSearch)
  } catch (err) {
    console.error(err)
  }
})

watch([distance, searchTerm, currentPage], async () => {
  try {
    bars.value = await fetchBarsWithAttribute(
      searchTerm.value,
      clientLongitude.value,
      clientLatitude.value,
      distance.value,
      currentPage.value,
      limit.value
    )
  } catch (err) {
    console.error(err)
  }
})

watch(currentPage, async (newSearch) => {
  try {
    bars.value = await fetchBarsByName(newSearch)
  } catch (err) {
    console.error(err)
  }
})

</script>

<style></style>
