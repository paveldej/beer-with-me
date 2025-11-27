import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import BarReviews from './views/BarReviews.vue'
import BeerWithMe from './views/BeerWithMe.vue'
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
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})
export default router
