import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.scss'

// PrimeVue imports
import PrimeVue from 'primevue/config'
import 'primeicons/primeicons.css'
import Aura from '@primeuix/themes/aura';


const app = createApp(App)

// Use PrimeVue
app.use(PrimeVue, {
  ripple: true,
  inputStyle: 'outlined',
  theme: {
    preset: Aura,
    options: {
      prefix: 'pr',
      darkModeSelector: '.dark',
      cssLayer: false
    }
  },
})
// Register PrimeVue components
// app.component('TabPanels', TabPanels)
// app.component('TabPanel', TabPanel)
// app.component('InputText', InputText)
// app.component('Button', Button)
// app.component('FileUpload', FileUpload)
// app.component('InputGroup', InputGroup)
// app.component('InputGroupAddon', InputGroupAddon)
// app.component('ToggleButton', ToggleButton)

app.use(router)

app.mount('#app')
