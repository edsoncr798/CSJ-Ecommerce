<script setup lang="ts">

import ProductCart from "@/components/products/components/productCart.vue";

const productsData = ref({});
const fetchProducts = async () => {
  const api_url = 'http://localhost:4000/api/products';
  const response = await fetch(api_url);
  if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  const data = await response.json();
  productsData.value = data;
  console.log('Datos:', data);
}

onMounted(async () => {
  await fetchProducts();
})

</script>

<template>
  <article class="p-10 w-full flex flex-wrap gap-10 justify-center ">
    <ProductCart v-for="(product, i) in productsData" :key="i" :productData="product"/>
  </article>
</template>

<style scoped>

</style>