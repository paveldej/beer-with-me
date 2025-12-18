<template>
  <div>
    <BNavbar toggleable="sm" class="nav-bar" fixed="top">
      <BNavbarBrand v-if="!isAdmin" href="/" class="nav-brand">BeerWithMe</BNavbarBrand>
      <BNavbarBrand v-else href="/admin/home" class="nav-brand">BeerWithMe Admin</BNavbarBrand>

      <BNavbarToggle target="nav-collapse" class="custom-toggler border-0">
        <template #default>
          <img :src="hamburgerIcon" alt="Menu" class="hamburger-img" />
        </template>
      </BNavbarToggle>

      <BCollapse id="nav-collapse" is-nav>
        <BNavbarNav class="ms-auto">
          <!-- <BNavText>{{ displayName }}</BNavText> -->
          <BNavItemDropdown :text="displayName" right>
            <BDropdownItem v-if="isAuthenticated" v-on:click="handleUserProfile()" class="dropdown-item">Profile</BDropdownItem>

            <BDropdownItem v-if="isAuthenticated" v-on:click="handleLogout()" class="dropdown-item">Sign Out
            </BDropdownItem>

            <BDropdownItem v-if="!isAuthenticated" v-on:click="handleLogin()" class="dropdown-item">Log in
            </BDropdownItem>

            <BDropdownItem v-if="!isAuthenticated" v-on:click="handleRegister()" class="dropdown-item">Sign up
            </BDropdownItem>
          </BNavItemDropdown>
        </BNavbarNav>
      </BCollapse>
    </BNavbar>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/AuthStore'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

import hamburgerIcon from '@/images/hamburger.png'

const router = useRouter()
const AuthStore = useAuthStore()
const { isAuthenticated, isAdmin, user } = storeToRefs(AuthStore)

// correct name to display
const displayName = computed(() => {
  if (!isAuthenticated.value || !user.value) {
    return 'Guest'
  }

  const n = user.value.name
  return `${n.first_name} ${n.last_name}`
})

const errorMessage = ref('')

const handleLogin = () => {
  router.push({ name: 'login' })
}

const handleRegister = () => {
  router.push({ name: 'register' })
}

const handleUserProfile = () => {
  router.push({ name: 'profile' })
}

const handleLogout = () => {
  errorMessage.value = ''

  AuthStore.logout()
    .then(() => {
      router.push({ name: 'login' })
    })
    .catch((error) => {
      console.error(error)
      errorMessage.value = 'Logout failed'
      router.push({ name: 'login' })
    })
}
</script>

<style scoped>

:root {
  --dark-bg: #445069;
  --darker-bg: #252B48;
  --darkest-bg: #1e1e30;
  --lighter-bg: #F7E987;
  --light-bg: #5B9A8B;
}

.nav-bar {
  background-color: #1e1e30 !important;
  border-bottom: 1px solid #333;
}

.nav-brand {
  color: #B4BEFE !important;
}

:deep(.nav-link) {
  color: #b4befe !important;
}

:deep(.dropdown-menu) {
  background-color: var(--dark-bg) !important;
  border: 1px solid #444;
}

:deep(.dropdown-item) {
  background-color: var(--dark-bg) !important;
  color: #1E1E30 !important;
}

:deep(.dropdown-item:hover),
:deep(.dropdown-item:focus) {
  background-color: var(--dark-bg) !important;
  color: white !important;
}

.hamburger-img {
  width: 30px;
  height: 30px;
}

.custom-toggler:focus {
  box-shadow: none !important;
}
</style>
