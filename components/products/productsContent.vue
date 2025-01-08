<script setup lang="ts">

import ProductCart from "@/components/products/components/productCart.vue";
import ProductCartSkeleton from "@/components/skeleton/productCart-skeleton.vue";

const isLoading = ref(false);

const productsData = ref({});
const fetchProducts = async () => {
  const api_url = 'http://localhost:4000/api/products';
  const response = await fetch(api_url);
  if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  productsData.value = await response.json();
}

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