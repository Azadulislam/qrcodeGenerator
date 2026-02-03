import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import TwoDQrcode from '@/pages/TwoDQrcode.vue'
import Landing from '@/pages/Landing.vue'
import LoginPage from '@/pages/LoginPage.vue'
import RegistrationPage from '@/pages/RegistrationPage.vue'
import Installation from '@/pages/Installation.vue' // Import the Installation component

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
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
    },
    {
      path: '/register',
      name: 'register',
      component: RegistrationPage,
    },
    {
      path: '/installation',
      name: 'installation',
      component: Installation,
    },
  ],
})

// Add a navigation guard to check for installation
// router.beforeEach((to, from, next) => {
//   const isInstalled = localStorage.getItem('installed') === 'true';

//   if (!isInstalled && to.name !== 'installation') {
//     next({ name: 'installation' });
//   } else if (isInstalled && to.name === 'installation') {
//     next({ name: 'home' });
//   } else {
//     next();
//   }
// });

export default router
