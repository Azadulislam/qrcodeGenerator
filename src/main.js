import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import PrimeVue from 'primevue/config'
import 'primeicons/primeicons.css'
import Aura from '@primeuix/themes/aura'

import './assets/main.scss'

const app = createApp(App)

app.use(router)

app.use(PrimeVue, {
  ripple: true,
  inputStyle: 'outlined',
  theme: {
    preset: Aura,
    options: {
      prefix: 'pr',
      darkModeSelector: '.dark',
      cssLayer: false,
    },
  },
})

app.mount('#app')
