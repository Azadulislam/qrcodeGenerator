<template>
  <div class="flex items-center justify-center min-h-[calc(100vh-65px)] bg-gray-100 dark:bg-gray-900">
    <Card class="w-full max-w-md p-6 md:p-8 shadow-2xl rounded-2xl">
      <template #header>
        <div class="text-center mb-6">
          <i class="pi pi-user-plus text-5xl text-primary-500"></i>
          <h1 class="text-3xl font-bold text-gray-800 dark:text-white mt-2">Create an Account</h1>
          <p class="text-gray-500 dark:text-gray-400">Join us today!</p>
        </div>
      </template>
      <template #content>
        <form @submit.prevent="handleRegister" class="space-y-6">
          <div class="p-float-label">
            <InputText id="fullname" v-model="fullName" class="w-full" />
            <label for="fullname">Full Name</label>
          </div>

          <div class="p-float-label">
            <InputText id="email" v-model="email" class="w-full" />
            <label for="email">Email</label>
          </div>

          <div class="p-float-label">
            <Password id="password" v-model="password" class="w-full" toggleMask>
              <template #header><h6>Pick a password</h6></template>
              <template #footer>
                <Divider />
                <p class="mt-2">Suggestions</p>
                <ul class="pl-2 ml-2 mt-0 leading-normal">
                    <li>At least one lowercase</li>
                    <li>At least one uppercase</li>
                    <li>At least one numeric</li>
                    <li>Minimum 8 characters</li>
                </ul>
              </template>
            </Password>
            <label for="password">Password</label>
          </div>

           <div class="p-float-label">
            <Password id="confirmPassword" v-model="confirmPassword" class="w-full" :feedback="false" toggleMask />
            <label for="confirmPassword">Confirm Password</label>
          </div>

          <Button type="submit" label="Register" class="w-full" :loading="loading" />
        </form>
      </template>
      <template #footer>
        <div class="text-center mt-6">
          <p class="text-gray-600 dark:text-gray-400">
            Already have an account?
            <router-link to="/login" class="font-medium text-primary-500 hover:text-primary-600">Sign in</router-link>
          </p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import Divider from 'primevue/divider';

const fullName = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const loading = ref(false);

const handleRegister = () => {
  if (password.value !== confirmPassword.value) {
    // You can replace this with a more user-friendly notification (e.g., a Toast)
    alert("Passwords do not match!");
    return;
  }
  loading.value = true;
  // Simulate API call
  setTimeout(() => {
    console.log('Registering with:', fullName.value, email.value);
    loading.value = false;
  }, 2000);
};
</script>

<style scoped>
.p-float-label {
    position: relative;
}
</style>
