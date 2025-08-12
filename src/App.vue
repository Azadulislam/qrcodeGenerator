<template>
  <div :class="['min-h-screen transition-colors duration-300', isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900']">
    <!-- Header -->
    <header class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
              QR Code Generator
            </h1>
          </div>
          <nav class="flex gap-4">
            <router-link :to="{name: 'home'}">Home</router-link>
            <router-link :to="{name: '2d'}">2d Qr</router-link>
          </nav>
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
        </div>
      </div>
    </header>

    <router-view></router-view>
  </div>
</template>


<script setup>
import { ref, computed, onMounted, watch } from 'vue'
const isDarkMode = ref(false)
const loading = ref(true)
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
  document.getElementById('PageLoader').style.display = 'none';
})


// Save dark mode preference
watch(isDarkMode, (newValue) => {
  localStorage.setItem('darkMode', newValue.toString())
})
</script>