<script setup lang="ts">

import profileStorage from "@/components/auth/profile.storage";
import { getProductsFromDb } from "./components/products/actions/product_actions";
// import { NuxtLoadingIndicator } from "./.nuxt/components";

const SplashScreen = defineAsyncComponent(() => import('@/pages/splashScreenPage.vue'))

onMounted(() => {
  console.log('me monte')
  const user = localStorage.getItem('user');
  profileStorage.setUser( user ? JSON.parse(user) : {});
  getProductsFromDb();
});

</script>
<template>
  <div>
    <SplashScreen />
    <NuxtLoadingIndicator color="#2563eb" :height="3" />
    <NuxtLayout>
      <NuxtPage/>
    </NuxtLayout>
  </div>
</template>
