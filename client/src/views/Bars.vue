<style scoped>

  .widget-list{
  max-height: 80vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 30px;
}
  .widget {
    box-sizing: border-box;
    width: 100vh;
    max-width: 100%;
    min-width: 80%;
    height: 160px;
    background: rgba(217, 217, 217, 0.58);
    border: 1px solid white;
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
    font-weight: bolder;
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
    width: 100px;
    height: 100px;
    object-fit: cover;
    display: flex;
    flex-direction: row
  }

  .bar-description{
    max-width: 60vh;
    max-height: 20vh;
    object-fit: cover;
    display: flex;
    flex-direction: row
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
  }

  .input_field {
    width: auto;
    height: 40px;
    padding: 0 0 0 40px;
    border-radius: 10px;
    outline: none;
    border: 1px solid #e5e5e5;
    filter: drop-shadow(0px 1px 0px #efefef)
      drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
    transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
  }

  .input_field:focus {
    border:1px solid transparent;
    box-shadow: 0px 0px 0px 2px #242424;
    background-color: transparent;
  }

  .filter_button {
    max-width: 40px;
    height: 40px;
    border-radius: 10px;
    outline: none;
    border: 1px solid #e5e5e5;
    filter: drop-shadow(0px 1px 0px #efefef)
      drop-shadow(0px 1px 0.5px rgba(239, 239, 239, 0.5));
    transition: all 0.3s cubic-bezier(0.15, 0.83, 0.66, 1);
    flex-shrink: 0;
    position: absolute;
    left: 16px;
  }

  .options_bar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: 80%;
    padding: 16px;
  }

  .icon {
    width: 20px;
    position: absolute;
    z-index: 99;
    left: 12px;
    bottom: 9px;
  }

</style>
<template>

  <div>
    <h1 class="display-5 fw-bold">Bars</h1>
    <div class="options_bar">
      <div class="input_container">
        <img src="../images/search.svg" class="icon">
        <b-form-input v-model="barId" placeholder="Search for a bar here" class="input_field"></b-form-input>
      </div>
      <button class="filter_button" :pressed="false" data-bs-toggle="collapse" data-bs-target="#collapseExample" aria-expanded="false" aria-controls="collapseExample">
      <img src="../images/filter.svg" class="icon">
      </button>
    </div>
      <div class="collapse" id="collapseExample">
        <div class="card card-body">
          <label for="customRange1" class="form-label">Distance</label>
          <input type="range" class="form-range" id="customRange1">
        </div>
      </div>
      <div class="widget-list">
        <div v-for="bar in bars" :key="bar._id" class="widget" @click="goToBarPage(bar._id)">
          <img src="../images/thumbnail.png" class="thumbnail" alt="">
            <div class="bar-title">{{ bar.name }}</div>
            <div class="bar-description">{{ bar.address.city }}</div>
            <div class="bar-description">{{ bar.address.street }}</div>
            <div class="bar-description">{{ bar.address.house_number }}</div>
        </div>
     <b-button class="btn_message" variant="primary" v-on:click="fetchAllBars()">
        Get All bars from Server
      </b-button>
    </div>
  </div>
</template>

<script setup>
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { useRouter } from 'vue-router'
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
const bars = ref([])
const router = useRouter()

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
