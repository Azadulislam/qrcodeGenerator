<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
    <div class="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
      <h1 class="text-2xl font-bold text-center text-gray-900 dark:text-white">Installation</h1>
      <p class="text-center text-gray-600 dark:text-gray-400">
        Please enter your purchase code to complete the installation.
      </p>
      <form @submit.prevent="verifyCode">
        <div class="space-y-4">
          <div>
            <label for="purchase-code" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Purchase Code
            </label>
            <InputText
              id="purchase-code"
              v-model="purchaseCode"
              placeholder="Enter your purchase code"
              class="w-full"
              :class="{ 'p-invalid': errorMessage }"
            />
            <small v-if="errorMessage" class="p-error">{{ errorMessage }}</small>
          </div>
          <Button
            type="submit"
            label="Verify"
            icon="pi pi-check"
            class="w-full"
            :loading="loading"
          />
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';

const purchaseCode = ref('');
const errorMessage = ref('');
const loading = ref(false);
const router = useRouter();

const verifyCode = () => {
  loading.value = true;
  errorMessage.value = '';

  // Simulate API call to verify purchase code
  setTimeout(() => {
    if (purchaseCode.value === 'valid-code') {
      localStorage.setItem('installed', 'true');
      router.push('/');
    } else {
      errorMessage.value = 'Invalid purchase code. Please try again.';
    }
    loading.value = false;
  }, 2000);
};
</script>

<style scoped>
.p-error {
  color: #f44336;
}
.p-invalid {
  border-color: #f44336;
}
</style>
