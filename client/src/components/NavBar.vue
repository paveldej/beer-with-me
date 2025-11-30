<template>
  <div>
    <BNavbar v-b-color-mode="'dark'" toggleable="sm" variant="primary">
      <BNavbarBrand v-if="!isAdmin" href="/">BeerWithMe</BNavbarBrand>
      <BNavbarBrand v-else href="/admin/home">BeerWithMe Admin</BNavbarBrand>

      <BNavbarToggle target="nav-collapse" />
      <!-- wrapper to make navbar responsive -->
      <BCollapse id="nav-collapse" is-nav>
        <BNavbarNav class="userDropDown">
          <!-- <BNavText>{{ displayName }}</BNavText> -->
          <BNavItemDropdown :text="displayName" right>
            <!-- TODO: add profile handler-->
            <BDropdownItem v-if="isAuthenticated">Profile</BDropdownItem>
            <BDropdownItem v-if="isAuthenticated" v-on:click="handleLogout()">Sign Out</BDropdownItem>
            <BDropdownItem v-if="!isAuthenticated" v-on:click="handleLogin()">Log in</BDropdownItem>
            <BDropdownItem v-if="!isAuthenticated" v-on:click="handleRegister()">Sign up</BDropdownItem>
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

<style></style>
