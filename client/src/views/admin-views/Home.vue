<template>
  <div>
    <AdminTabs />
    <ChatBars />
  </div>
</template>

<script>
import AdminTabs from '@/components/AdminTabs.vue'
import ChatBars from '@/components/ChatBars.vue'

// nesessary user info and auth functionality
import { useAuthStore } from '@/stores/AuthStore'
// needed to retrieve the value and keep it in reactive state
import { storeToRefs } from 'pinia'

export default {
  name: 'home',

  components: {
    AdminTabs,
    ChatBars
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
