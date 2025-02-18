<script setup lang="ts">

const ProductCart = defineAsyncComponent(() => import('@/components/products/components/productCart.vue'));
const ProductCartSkeleton = defineAsyncComponent(() => import('@/components/skeleton/productCart-skeleton.vue'));

const isLoading = ref(false);
const productsData = ref([]);
const route = useRoute();





const fetchProducts = async (filter: string) => {
  // const urlBase = 'http://localhost:4000/api/products';
  const urlBase = 'https://e6b7-181-176-22-208.ngrok-free.app/api/products';
  let api_url = '';

  if (filter === 'essential') {
    api_url = `${urlBase}/essential`;
  } else if (filter === 'cleaning') {
    api_url = `${urlBase}/category?id=04`;
  } else if (filter === 'care') {
    api_url = `${urlBase}/category?id=51`;
  } else if (filter === 'confectionery') {
    api_url = `${urlBase}/confectionery`;
  } else if (filter === 'new') {
    api_url = `${urlBase}/new`;
  } else if (filter === 'all') {
    api_url = `${urlBase}`;
  }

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
  const filter = route.query.filter as string || '';
  await fetchProducts(filter).then(() => {
    isLoading.value = true;
  });
})

watch(() => route.query.filter, (newFilter) => {
  fetchProducts(newFilter as string);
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