<template>
  <div
    class="flex items-center justify-center min-h-[calc(100vh-65px)] bg-gray-100 dark:bg-gray-900"
  >
    <Card class="w-full max-w-md p-6 md:p-8 shadow-2xl rounded-2xl">
      <template #header>
        <div class="text-center mb-6">
          <i class="pi pi-qrcode text-5xl text-primary-500"></i>
          <h1 class="text-3xl font-bold text-gray-800 dark:text-white mt-2">Welcome Back</h1>
          <p class="text-gray-500 dark:text-gray-400">Sign in to continue</p>
        </div>
      </template>
      <template #content>
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div class="p-float-label">
            <InputText id="email" v-model="email" class="w-full" />
            <label for="email">Email</label>
          </div>

          <div class="p-float-label">
            <Password
              id="password"
              autoComplete="current-password"
              v-model="password"
              class="w-full"
              :feedback="false"
              toggleMask
            />
            <label for="password">Password</label>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <Checkbox id="remember_me" v-model="rememberMe" binary />
              <label for="remember_me" class="ml-2 text-gray-600 dark:text-gray-300"
                >Remember me</label
              >
            </div>
            <a href="#" class="font-medium text-primary-500 hover:text-primary-600"
              >Forgot password?</a
            >
          </div>

          <Button type="submit" label="Login" class="w-full" :loading="loading" />
        </form>
      </template>
      <template #footer>
        <div class="text-center mt-6">
          <p class="text-gray-600 dark:text-gray-400">
            Don't have an account?
            <router-link to="/register" class="font-medium text-primary-500 hover:text-primary-600"
              >Sign up</router-link
            >
          </p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import axios from '../axios'

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const loading = ref(false)
const errors = ref([])

const handleLogin = async () => {
  loading.value = true
  // Simulate API call
  axios.defaults.headers.common['Authorization'] = ''

  localStorage.removeItem('token')

  const formDate = {
    email: email.value,
    password: password.value,
  }

  await axios
    .post('auth/login/', formDate)
    .then((response) => {
      const token = response.data.auth_token
      // this.$store.commit('setToken', token)
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + token
      localStorage.setItem('token', token)
      const toPath = this.$route.query.to || '/home'
      this.$router.push(toPath)
    })
    .catch((error) => {
      if (error.response) {
        for (const property in error.response.data) {
          errors.value.push(`${property}: ${error.response.data[property]}`)
        }
      } else {
        errors.value.push('Something went wrong. please try again')
        console.log(JSON.stringify(error))
      }
    })
  setTimeout(() => {
    console.log('Logging in with:', email.value, password.value)
    loading.value = false
  }, 2000)
}
</script>

<style scoped>
/* Using p-float-label requires the container to have a relative position */
.p-float-label {
  position: relative;
}
</style>
