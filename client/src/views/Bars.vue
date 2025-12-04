<style scoped>
  .widget {
    box-sizing: border-box;
    width: 100vh;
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
    border: 1px solid black;
    transform: scale(1.02);
  }

  .widget:active {
    transform: scale(0.98);
  }

  .thumbnail {
    width: 180px;
    height: ;
    border-radius: 16px;
    object-fit: cover;
  }

  .bar_title {
    flex: 1;
    width: 100px;
    height: 100px;
    object-fit: cover;
  }

  .bar_description {
    width: 100px;
    height: 100px;
    object-fit: cover;
  }
</style>
<template>
  <div>
    <b-container fluid>
      <div class="widget">
        <img src="../images/thumbnail.png" class="thumbnail" alt="">
        <div class="bar_description">
          <h3>Title</h3>
          <p>Lorem ipsum description</p>
        </div>
      </div>
      <h1 class="display-5 fw-bold">Bars</h1>
      <p class="fs-4">Bars</p>
      <b-button class="btn_message" variant="primary" v-on:click="fetchAllBars()">
        Get All bars from Server
      </b-button>
      <b-button class="btn_message" variant="primary" v-on:click="removeAllBars()">
        Delete all bars from Server
      </b-button>
      <b-button class="btn_message" variant="primary" v-on:click="fetchBarById(barId)">
        Get a bar by Id from Server
      </b-button>
      <b-button class="btn_message" variant="primary" v-show=hide v-on:click="removeBarById(barId,deletePath)">
        Delete a bar by Id from Server
      </b-button>
      <b-button class="btn_message" variant="primary" v-on:click="addBar(barInfo)">
        add bar
      </b-button>
      <b-button class="btn_message" variant="primary" v-on:click="editBar(barId, barInfo)">
        edit bar info
      </b-button>

      <b-form-input v-model="barId" placeholder="BarID goes here" class="input_field"></b-form-input>
      <p class="col-xl-9">
        Message from the server:<br />
        <pre>{{ message }}</pre>
      </p>
    </b-container>
  </div>
</template>

<script setup>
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
// hardcoded value, should be removed later
const barInfo = ref({
  name: 'some new bar',
  longitude: 10.4640,
  latitude: 30.4949,
  address: {
    street: 'La Rambla',
    city: 'paris',
    house_number: '4',
    zip_code: '30953'
  }
})

const fetchAllBars = () => {
  getAllBars()
    .then((response) => {
      message.value = JSON.stringify(response, null, 2)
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
