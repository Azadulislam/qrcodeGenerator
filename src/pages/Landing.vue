<template>
  <div class="bg-gray-50 dark:bg-gray-900">
    <!-- Header -->
    <main class="">
      <!-- Hero Section -->
      <section
        class="relative text-center py-24 sm:py-32 lg:py-40 bg-gradient-to-br from-primary-500 to-primary-700 text-white"
      >
        <div class="absolute inset-0 bg-black opacity-20"></div>
        <div class="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            Create Stunning QR Codes Instantly
          </h1>
          <p class="max-w-2xl mx-auto text-lg sm:text-xl text-primary-100 mb-8">
            The ultimate tool for generating, customizing, and managing dynamic QR codes for your
            business or personal needs.
          </p>
          <div class="flex justify-center space-x-4">
            <Button
              label="Create Your QR Code"
              size="large"
              severity="contrast"
              @click="$router.push('/')"
            />
            <Button label="Learn More" size="large" severity="contrast" outlined />
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section id="features" class="py-20 sm:py-24">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Powerful Features
          </h2>
          <p class="text-lg text-gray-600 dark:text-gray-400 mb-12">
            Everything you need in a QR code generator.
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card class="text-center">
              <template #header
                ><i class="pi pi-palette text-4xl text-primary-500 pt-6"></i
              ></template>
              <template #title><h3 class="text-xl font-semibold">Custom Designs</h3></template>
              <template #content
                ><p class="text-gray-600 dark:text-gray-400">
                  Make your QR codes unique with custom colors, logos, and shapes.
                </p></template
              >
            </Card>
            <Card class="text-center">
              <template #header
                ><i class="pi pi-chart-line text-4xl text-primary-500 pt-6"></i
              ></template>
              <template #title><h3 class="text-xl font-semibold">Analytics</h3></template>
              <template #content
                ><p class="text-gray-600 dark:text-gray-400">
                  Track scan statistics to measure the performance of your campaigns.
                </p></template
              >
            </Card>
            <Card class="text-center">
              <template #header><i class="pi pi-link text-4xl text-primary-500 pt-6"></i></template>
              <template #title><h3 class="text-xl font-semibold">Dynamic Codes</h3></template>
              <template #content
                ><p class="text-gray-600 dark:text-gray-400">
                  Update the destination URL of your QR codes anytime without reprinting.
                </p></template
              >
            </Card>
          </div>
        </div>
      </section>

      <!-- Pricing Section -->
      <section id="pricing" class="bg-white dark:bg-gray-800 py-20 sm:py-24">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Flexible Pricing
          </h2>
          <p class="text-lg text-gray-600 dark:text-gray-400 mb-12">
            Choose a plan that works for you.
          </p>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card class="border-gray-200 dark:border-gray-700 border">
              <template #title><h3 class="text-2xl font-bold text-center">Basic</h3></template>
              <template #subtitle
                ><p class="text-center text-gray-500 dark:text-gray-400">
                  For personal use
                </p></template
              >
              <template #content>
                <p class="text-4xl font-bold text-center my-4">
                  $10<span class="text-lg font-normal text-gray-500">/mo</span>
                </p>
                <ul class="space-y-2">
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> 5 Dynamic Codes
                  </li>
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> Basic Customization
                  </li>
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> 1,000 Scans/mo
                  </li>
                </ul>
                <Button label="Get Started" outlined class="w-full mt-6" />
              </template>
            </Card>
            <Card class="border-primary-500 border-2 relative">
              <div class="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                <span class="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold"
                  >Most Popular</span
                >
              </div>
              <template #title><h3 class="text-2xl font-bold text-center">Pro</h3></template>
              <template #subtitle
                ><p class="text-center text-gray-500 dark:text-gray-400">
                  For professionals
                </p></template
              >
              <template #content>
                <p class="text-4xl font-bold text-center my-4">
                  $25<span class="text-lg font-normal text-gray-500">/mo</span>
                </p>
                <ul class="space-y-2">
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> 100 Dynamic Codes
                  </li>
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> Full Customization
                  </li>
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> 25,000 Scans/mo
                  </li>
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> Analytics
                  </li>
                </ul>
                <Button label="Choose Pro" class="w-full mt-6" />
              </template>
            </Card>
            <Card class="border-gray-200 dark:border-gray-700 border">
              <template #title><h3 class="text-2xl font-bold text-center">Enterprise</h3></template>
              <template #subtitle
                ><p class="text-center text-gray-500 dark:text-gray-400">
                  For businesses
                </p></template
              >
              <template #content>
                <p class="text-4xl font-bold text-center my-4">
                  $50<span class="text-lg font-normal text-gray-500">/mo</span>
                </p>
                <ul class="space-y-2">
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> Unlimited Codes
                  </li>
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> White Labeling
                  </li>
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> 100,000 Scans/mo
                  </li>
                  <li class="flex items-center">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> Team Access
                  </li>
                </ul>
                <Button label="Contact Us" outlined class="w-full mt-6" />
              </template>
            </Card>
          </div>
        </div>
      </section>

      <!-- About Us Section -->
      <section id="about" class="py-20 sm:py-24">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            About Us
          </h2>
          <p class="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            We are a passionate team dedicated to providing the best QR code generation service. Our
            mission is to make powerful technology simple and accessible for everyone, from
            individuals to large enterprises.
          </p>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white">
      <div class="container mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; 2025 QR Gen. All rights reserved.</p>
        <div class="flex justify-center space-x-6 mt-4">
          <a href="#" class="hover:text-primary-400"><i class="pi pi-twitter"></i></a>
          <a href="#" class="hover:text-primary-400"><i class="pi pi-github"></i></a>
          <a href="#" class="hover:text-primary-400"><i class="pi pi-linkedin"></i></a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Using Tailwind utilities, so minimal custom CSS is needed */
</style>
