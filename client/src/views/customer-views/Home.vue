<template>
  <div class="home-page">
    <div class="home-left-text">
      <h1 v-if="isAuthenticated">Welcome to BeerWithMe, {{ displayName }}!</h1>
      <h1 v-else>Welcome to BeerWithMe!</h1>
    </div>
    <div class="home-cards">
      <div class="block-bars">
        <BCard
          title="Explore bars and leave reviews"
          img-src="https://images.unsplash.com/photo-1607857530433-585362935ff9?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          img-alt="bar-image"
          img-top
          tag="article"
          style="max-width: 20rem"
        >
          <BCardText>
            Find new locations and reviews of others and leave your own feedback
            on visited place
          </BCardText>
          <BButton href="/bars" variant="primary">View Bars</BButton>
        </BCard>

        <div class="block-bars-right">
          <h2>Nearly x amount of bar locations across Sweden</h2>
          <div>
            <BSpinner v-if="loading" label="Spinning" class="mx-1" />

            <div class="bar-list-container" v-else-if="closestBars.length">
              <div v-for="bar in closestBars" :key="bar._id" class="bar-card">
                <div class="bar-info">
                  <h4>{{ bar.name }}</h4>
                  <p class="address">
                    {{ bar.address.street }} {{ bar.address.house_number }},
                    {{ bar.address.city }}
                  </p>
                </div>
                <div class="bar-distance">
                  <strong>{{ bar.distance.toFixed(1) }} km</strong>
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
        >
          <BCardText>
            Create or subscribe to "Beer with me" post and find new friends
          </BCardText>
          <BButton href="/beer-with-me" variant="primary">Go to Posts</BButton>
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

const AuthStore = useAuthStore()
const { isAuthenticated, user } = storeToRefs(AuthStore)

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
</script>

<style scoped>
.home-page {
  display: flex;
  justify-content: left;
  flex-direction: column;
}

.home-cards {
  justify-content: center;
  flex-direction: column;
  gap: 20px;
  margin-left: 10%;
}

.block-bars {
  display: flex;
  flex-direction: row;
}

.block-bars-right {
  display: flex;
  flex-direction: column;
}

.bar-list-container {
  height: 300px;
  overflow-y: auto;
  border: 1px solid #eee;
  margin-top: 10px;
}
</style>
