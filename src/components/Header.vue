<template>
  <!-- Header -->
  <header
    class="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-md"
  >
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex-shrink-0">
          <a href="#" class="flex items-center space-x-2">
            <i class="pi pi-qrcode text-2xl text-primary-500"></i>
            <span class="text-xl font-bold text-gray-800 dark:text-white">QR Gen</span>
          </a>
        </div>
        <nav class="hidden md:flex items-center space-x-8">
          <router-link :to="{ name: 'landing' }">Home</router-link>
          <router-link :to="{ name: 'home' }">Qr</router-link>
          <router-link :to="{ name: '2d' }">2d Qr</router-link>
          <a
            href="#features"
            class="text-gray-600 dark:text-gray-300 hover:text-primary-500 transition-colors duration-300"
            >Features</a
          >
          <a
            href="#pricing"
            class="text-gray-600 dark:text-gray-300 hover:text-primary-500 transition-colors duration-300"
            >Pricing</a
          >
          <a
            href="#about"
            class="text-gray-600 dark:text-gray-300 hover:text-primary-500 transition-colors duration-300"
            >About</a
          >
        </nav>
        <router-link severity="primary" class="hidden md:block" :to="{ name: 'login' }">Login</router-link>
        <div class="flex items-center space-x-4">
          <ToggleButton
            v-model="isDarkMode"
            onIcon="pi pi-moon"
            offIcon="pi pi-sun"
            onLabel="Dark"
            offLabel="Light"
            class="w-24"
            @change="toggleDarkMode"
          />
        </div>
        <Button
          icon="pi pi-bars"
          text
          rounded
          class="md:hidden"
          @click="mobileMenuOpen = !mobileMenuOpen"
        />
      </div>
    </div>
    <!-- Mobile Menu -->
    <div v-if="mobileMenuOpen" class="md:hidden bg-white dark:bg-gray-900">
      <nav class="flex flex-col items-center space-y-4 p-4">
        <a href="#features" @click="mobileMenuOpen = false" class="text-gray-600 dark:text-gray-300"
          >Features</a
        >
        <a href="#pricing" @click="mobileMenuOpen = false" class="text-gray-600 dark:text-gray-300"
          >Pricing</a
        >
        <a href="#about" @click="mobileMenuOpen = false" class="text-gray-600 dark:text-gray-300"
          >About</a
        >
        <Button label="Get Started" severity="primary" class="w-full mt-4" />
      </nav>
    </div>
  </header>
  <header class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">QR Code Generator</h1>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
const isDarkMode = ref(false)
const mobileMenuOpen = ref(false)
// Toggle dark mode
const toggleDarkMode = () => {
  if (isDarkMode.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

// Initialize dark mode
onMounted(() => {
  const savedMode = localStorage.getItem('darkMode')
  if (savedMode === 'true') {
    isDarkMode.value = true
    toggleDarkMode()
  }
  document.getElementById('PageLoader').style.display = 'none'
})

// Save dark mode preference
watch(isDarkMode, (newValue) => {
  localStorage.setItem('darkMode', newValue.toString())
})
</script>
