import { defineStore } from 'pinia'
import AuthService from '@/services/AuthService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isInitialized: false,
    loading: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    isAdmin: (state) => state.user?.is_admin === true
  },

  actions: {
    async checkAuth() {
      try {
        const response = await AuthService.getMe()
        this.user = response.data
      } catch (error) {
        this.user = null
      } finally {
        this.isInitialized = true
      }
    },

    async login(email, password) {
      this.loading = true
      try {
        const response = await AuthService.login({
          email,
          password
        })
        this.user = response.data.user
        console.log('logged in!')
        return true
      } catch (error) {
        console.error('login failed', error.response?.data?.message)
        return false
      } finally {
        this.loading = false
      }
    },

    async register(userData) {
      // eslint-disable-next-line no-useless-catch
      try {
        await AuthService.register(userData)
        console.log('user registrated')
        return true
      } catch (error) {
        console.error('registration failed', error.response?.data?.messeage)
        return false
      }
    },

    async logout() {
      try {
        await AuthService.logout()
        console.log('logged out')
        return true
      } catch (error) {
        console.error('logout failed', error)
        return false
      } finally {
        this.user = null
      }
    }
  }
})
