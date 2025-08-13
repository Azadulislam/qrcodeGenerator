import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import TwoDQrcode from '@/pages/TwoDQrcode.vue'
import Landing from '@/pages/Landing.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Landing,
      name: 'landing',
    },
    {
      path: '/home',
      component: Home,
      name: 'home',
    },
    {
      path: '/2dqr',
      component: TwoDQrcode,
      name: '2d',
    },
  ],
})

export default router
