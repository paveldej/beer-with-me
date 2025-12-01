<template>
  <div>
    <BarTableAdmin />
  </div>
</template>

<script>
import BarTableAdmin from '@/components/BarTableAdmin.vue'

// nesessary user info and auth functionality
import { useAuthStore } from '@/stores/AuthStore'
// needed to retrieve the value and keep it in reactive state
import { storeToRefs } from 'pinia'

export default {
  name: 'home',

  components: {
    BarTableAdmin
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
    goToBeerwWithMe() {
      this.$router.push('/beer-with-me')
    },
    goToReviews() {
      this.$router.push('/bar-reviews')
    },
    goToBars() {
      this.$router.push('/bars')
    },
    goToUsers() {
      this.$router.push('/users')
    }
  }
}
</script>

<style>
</style>
