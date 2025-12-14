import { createRouter, createWebHistory } from 'vue-router'

import UserHome from './views/customer-views/Home.vue'
import { useAuthStore } from './stores/AuthStore'
import BarReviews from './views/BarReviews.vue'
import Register from './views/Register.vue'
import BeerWithMe from './views/BeerWithMe.vue'
import Login from './views/Login.vue'
import Bars from './views/Bars.vue'
import users from './views/Users.vue'
import UserProfile from './views/customer-views/UserProfile.vue'

import AdminHome from './views/admin-views/Home.vue'

const routes = [

  {
    path: '/admin/home',
    name: 'adminHome',
    component: AdminHome,
    meta: { requiresAuth: true }
  },

  {
    path: '/',
    name: 'home',
    component: UserHome,
    meta: { requiresAuth: false }
  },

  {
    path: '/profile',
    name: 'profile',
    component: UserProfile,
    meta: { requiresAuth: true }
  },

  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: { requiresAuth: false }
  },

  {
    path: '/register',
    name: 'register',
    component: Register,
    meta: { requiresAuth: false }
  },

  {
    path: '/bars',
    name: 'bars',
    component: Bars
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
})

export default router
