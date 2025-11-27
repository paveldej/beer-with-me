import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import { useAuthStore } from './stores/AuthStore'
import BarReviews from './views/BarReviews.vue'
import BeerWithMe from './views/BeerWithMe.vue'
import users from './views/Users.vue'
import login from './views/Login.vue'
const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: { requiresAuth: false }
  },
  {
    path: '/bar-reviews',
    name: 'BarReviews',
    component: BarReviews,
    meta: { requiresAuth: false }
  },
  {
    path: '/beer-with-me',
    name: 'BeerWithMe',
    component: BeerWithMe,
    meta: { requiresAuth: false }
  },
  {
    path: '/users',
    name: 'users',
    component: users,
    meta: { requiresAuth: false }
  },
  {
    path: '/login',
    name: 'login',
    component: login,
    meta: { requiresAuth: false }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  const AuthStore = useAuthStore()

  if (!AuthStore.isInitialized) {
    await AuthStore.checkAuth()
  }

  if (to.meta.requiresAuth && !AuthStore.isAuthenticated) {
    next('/login')
  } else {
    next()
  }
  if (to.meta.requiresAuth && !AuthStore.isAuthenticated) {
    next('/bars')
  } else {
    next()
  }
})

export default router
