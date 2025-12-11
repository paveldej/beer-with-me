<template>
  <div class="home-page">
        <ChatBars />
    <div class="home-cards">
      <div class="block-bars">
        <BCard
          title="Explore bars and leave reviews"
          img-src="https://images.unsplash.com/photo-1607857530433-585362935ff9?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          img-alt="bar-image"
          img-top
          tag="article"
          style="max-width: 20rem"
          class="bar-card"
        >
          <BCardText>
            Find new locations and reviews of others and leave your own feedback
            on visited place
          </BCardText>
          <BButton v-on:click="handleBarsRouter()" variant="primary" class="card-button"
            >View Bars</BButton
          >
        </BCard>

        <div class="nearest-bars">
          <div class="welcome-text">
            <h1 v-if="isAuthenticated">
              Welcome to BeerWithMe, {{ displayName }}!
            </h1>
            <h1 v-else>Welcome to BeerWithMe!</h1>
          </div>
          <div>
            <h4>Nearest bars to you:</h4>
            <BSpinner v-if="loading" label="Spinning" class="mx-1" />

            <div class="bar-list-container" v-else-if="closestBars.length">
              <div
                v-for="bar in closestBars"
                :key="bar._id"
                class="bar-list-item"
              >
                <div class="bar-list-item-left">
                  <div class="bar-info">
                    <h4>{{ bar.name }}</h4>
                    <p class="address">
                      {{ bar.address.street }} {{ bar.address.house_number }},
                      {{ bar.address.city }}
                    </p>
                  </div>
                </div>
                <div class="bar-list-item-right">
                  <div class="bar-distance">
                    <strong>{{ bar.distance.toFixed(1) }} km</strong>
                  </div>
                  <div class="bar-ref">
                    <!-- TODO: add a reference to specific bar page -->
                    <b-button href="" class="list-button"> View bar </b-button>
                  </div>
                </div>
              </div>
            </div>

            <div v-else>No bars found</div>
          </div>
        </div>
      </div>

      <div class="block-posts">
        <BCard
          title="Meet new people with BwMe"
          img-src="https://images.unsplash.com/photo-1568644396922-5c3bfae12521?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          img-alt="bar-image"
          img-top
          tag="article"
          style="max-width: 20rem"
          class="posts-card"
        >
          <BCardText>
            Create or subscribe to "Beer with me" post and find new friends
          </BCardText>
          <BButton v-on:click="handlePostsRouter()" variant="primary" class="card-button"
            >Go to Posts</BButton
          >
        </BCard>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/AuthStore'
import { storeToRefs } from 'pinia'
import { computed, ref, onMounted } from 'vue'
import { getClosestBars } from '@/services/barService'
import { useRouter } from 'vue-router'
import ChatBars from '@/components/ChatBars.vue'

const AuthStore = useAuthStore()
const { isAuthenticated, user } = storeToRefs(AuthStore)
const router = useRouter()

const closestBars = ref([])

const message = ref('')
const loading = ref(false)

// correct name to display
const displayName = computed(() => {
  const n = user.value.name
  return `${n.first_name} ${n.last_name}`
})

onMounted(() => {
  const devCoordinates = {
    latitude: 57.7089, // Central Gothenburg
    longitude: 11.9746,
    MaxDist: 5000
  }

  const fetchBars = (lat, lng) => {
    loading.value = true
    const params = { lat, lng, maxDist: 50000 }

    getClosestBars(params)
      .then((data) => {
        if (Array.isArray(data)) {
          closestBars.value = data
        } else {
          closestBars.value = data.bars || []
        }
      })
      .catch((err) => {
        message.value = 'Failed to load bars'
        console.error(err)
      })
      .finally(() => {
        loading.value = false
      })
  }

  // if the browser does not support geolocation, it will use hardcoded coords
  if (
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'
  ) {
    console.log('DEV MODE: Using hardcoded Gothenburg location.')
    fetchBars(devCoordinates.latitude, devCoordinates.longitude)
  } else {
    if (!navigator.geolocation) {
      message.value = 'Geolocation not supported'
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchBars(position.coords.latitude, position.coords.longitude)
      },
      (err) => {
        console.error(err)
        message.value = 'Could not locate you. Showing default Gothenburg bars.'
        fetchBars(devCoordinates.latitude, devCoordinates.longitude)
      }
    )
  }
})

const handleBarsRouter = () => {
  router.push({ name: 'bars' })
}

const handlePostsRouter = () => {
  router.push({ name: 'BeerWithMe' })
}
</script>

<style scoped>
.home-page {
  display: flex;
  justify-content: center;
  flex-direction: column;
  margin-top: 80px;
}

.home-cards {
  justify-content: center;
  flex-direction: column;
  gap: 20px;
  margin-left: 10%;
}

.bar-card,
.posts-card {
  color: #b4befe;
  background-color: rgba(0, 0, 0, 0.6);
  border: none;
}

.card-button {
  color: #B4BEFE;
  background-color: #202030;
  border: none;
}

.card-button:hover {
  color: #202030;
  background-color: #B4BEFE;
  border: none;
}

/*
    horisontal block of bar card + nearest bars list
*/
.block-bars {
  display: flex;
  flex-direction: row;
  margin-bottom: 40px;
}

.nearest-bars {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-left: 10%;
  margin-right: 10%;
  margin-top: 10%;
  gap: 10%;
}

.bar-list-container {
  height: 300px;
  width: 100%;
  overflow-y: auto;
  border: 2px solid #b4befe;
  margin-top: 10px;
  border-radius: 10px;
  background-color: rgba(0, 0, 0, 0.3);
}

.bar-list-item {
  display: flex;
  flex-direction: row;
  margin: 10px;
  border-top-width: 2px;
  align-items: center;
  justify-content: space-between;
}

.bar-list-item-right {
  margin-bottom: 10px;
}

.list-button {
  color: #B4BEFE;
  background-color: #202030;
  border: none;
}

.list-button:hover {
  color: #202030;
  background-color: #B4BEFE;
  border: none;
}
/*
    horisontal block of post card + something else(not yet defined)
*/
</style>
