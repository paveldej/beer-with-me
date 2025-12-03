<template>
  <div id="app">
    <div id="nav">
      <Navbar />
    </div>
    <!-- Render the content of the current page view -->
    <router-view/>
  </div>
</template>

<script setup>
import Navbar from '@/components/NavBar.vue'
import { useAuthStore } from './stores/AuthStore'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { onMounted } from 'vue'

const router = useRouter()
const route = useRoute()
const AuthStore = useAuthStore()
const { isAdmin, isAuthenticated } = storeToRefs(AuthStore)

onMounted(async () => {
  await AuthStore.checkAuth()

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
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
