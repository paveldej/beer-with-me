<template>
  <div id="app">
    <BackGround />
    <div id="nav">
      <Navbar />
    </div>
    <!-- Render the content of the current page view -->
    <router-view/>
  </div>
</template>

<script setup>
import BackGround from './components/BackGround.vue'
import Navbar from '@/components/NavBar.vue'
import { useAuthStore } from './stores/AuthStore'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { onMounted, ref } from 'vue'

const router = useRouter()
const route = useRoute()
const AuthStore = useAuthStore()
const { isAdmin, isAuthenticated } = storeToRefs(AuthStore)

const isAuthReady = ref(false)

onMounted(async () => {
  try {
    await AuthStore.checkAuth()
  } finally {
    isAuthReady.value = true
  }

  if (isAuthenticated.value) {
    if (route.path === '/' || route.path === '/login') {
      if (isAdmin.value) {
        router.push({ name: 'adminHome' })
      } else {
        router.push({ name: 'home' })
      }
    }
  }
})
</script>

<style>
#app {
  font-family: "M PLUS Rounded 1c", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #B4BEFE;
}
#nav {
  margin-bottom: 55px;
}
</style>
