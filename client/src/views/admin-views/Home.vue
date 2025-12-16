<template>
  <div>
    <AdminTabs />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
// nesessary user info and auth functionality
import { useAuthStore } from '@/stores/AuthStore'
// needed to retrieve the value and keep it in reactive state
import { storeToRefs } from 'pinia'
import AdminTabs from '@/components/AdminTabs.vue'

const AuthStore = useAuthStore()
const { isAdmin } = storeToRefs(AuthStore)
const router = useRouter()

onMounted(() => {
  if (!isAdmin.value) {
    router.push({ name: 'home' })
  }
})
</script>

<style>
</style>
