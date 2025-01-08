<script setup lang="ts">

import ProductCart from "@/components/products/components/productCart.vue";
import ProductCartSkeleton from "@/components/skeleton/productCart-skeleton.vue";

const isLoading = ref(false);

const productsData = ref({});
const fetchProducts = async () => {
  const api_url = 'https://0931-181-176-22-66.ngrok-free.app/api/products';
  const response = await fetch(api_url, {headers: {'ngrok-skip-browser-warning': 'true'}});
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.indexOf("application/json") !== -1) {
    productsData.value = await response.json();
  } else {
    console.error("Received content is not JSON");
  }
}


// const fetchProducts = async () => {
//   const api_url = 'https://0931-181-176-22-66.ngrok-free.app/api/products';
//   const response = await fetch(api_url);
//   if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
//   productsData.value = await response.json();
// }

onMounted(async () => {
  await fetchProducts();
  isLoading.value = true;
})

</script>

<template>
  <article class="p-10 w-full flex flex-wrap gap-10 justify-center ">
    <product-cart-skeleton v-if="!isLoading"/>
    <ProductCart v-else v-for="(product, i) in productsData" :key="i" :productData="product"/>
  </article>
</template>

<style scoped>

</style>