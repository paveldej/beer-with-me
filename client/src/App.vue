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
