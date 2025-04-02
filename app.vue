<script setup lang="ts">

import profileStorage from "@/components/auth/profile.storage";
import { getProductsFromDb } from "./components/products/actions/product_actions";

onMounted(() => {
  console.log('me monte')
  const user = localStorage.getItem('user');
  profileStorage.setUser( user ? JSON.parse(user) : {});
  getProductsFromDb();
});

</script>
<template>
  <NuxtLayout>
    <NuxtPage/>
  </NuxtLayout>
</template>
