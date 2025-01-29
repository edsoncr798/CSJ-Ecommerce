<script setup lang="ts">

const ProductCart = defineAsyncComponent(() => import('@/components/products/components/productCart.vue'));
const ProductCartSkeleton = defineAsyncComponent(() => import('@/components/skeleton/productCart-skeleton.vue'));

const isLoading = ref(false);
const productsData = ref([]);


const fetchProducts = async () => {
  const api_url = `https://c99d-132-251-65-11.ngrok-free.app/api/products`;
  try {
    const response = await fetch(api_url, { headers: { 'ngrok-skip-browser-warning': 'true' } });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
      const data = await response.json();
      if (Array.isArray(data.data) && data.data.length > 0) {  // Suponiendo que los datos están en la propiedad 'data'
        productsData.value = data.data;
      } else {
        console.error("Received invalid product data");
        productsData.value = [];
      }
    } else {
      console.error("Received content is not JSON");
      productsData.value = [];
    }
  } catch (error) {
    console.error('Error fetching products:', error);
    productsData.value = [];
  }
};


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