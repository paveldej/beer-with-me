<template>
  <div>
    <AdminTabs />
  </div>
</template>

<script>
import AdminTabs from '@/components/AdminTabs.vue'

// nesessary user info and auth functionality
import { useAuthStore } from '@/stores/AuthStore'
// needed to retrieve the value and keep it in reactive state
import { storeToRefs } from 'pinia'

export default {
  name: 'home',

  components: {
    AdminTabs
  },

  setup() {
    const AuthStore = useAuthStore()
    // get the variable and keep it in reactive state
    const { isAuthenticated } = storeToRefs(AuthStore)
    return { isAuthenticated }
  },

  data() {
    return {
      message: 'none'
    }
  },

  methods: {
  }
}
</script>

<style>
</style>
