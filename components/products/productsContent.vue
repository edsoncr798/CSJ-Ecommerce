<script setup lang="ts">
import { apiFetch } from "@/services/apiService";
import productStore from "./product.store";

const ProductCart = defineAsyncComponent(() => import('@/components/products/components/productCart.vue'));
const ProductCartSkeleton = defineAsyncComponent(() => import('@/components/skeleton/productCart-skeleton.vue'));

const isLoading = ref(false);
const productsData = ref([]);
const route = useRoute();
const text = computed(() => productStore.getSearchQuery());

const fetchProducts = async (filter: string) => {
  let api_url = '';

  if (filter === 'essential') {
    api_url = `/products/essential`;
  } else if (filter === 'cleaning') {
    api_url = `/products/category?id=04`;
  } else if (filter === 'care') {
    api_url = `/products/category?id=51`;
  } else if (filter === 'confectionery') {
    api_url = `/products/confectionery`;
  } else if (filter === 'new') {
    api_url = `/products/new`;
  } else if (filter === 'search'){
    api_url = `/products/search?text=${text.value}`
  } else if (filter === 'all') {
    api_url = `/products`;
  } 

  try {
    const data = await apiFetch(api_url);
    if (Array.isArray(data.data) && data.data.length > 0) {
      productsData.value = data.data;
    } else {
      console.error("Received invalid product data");
      productsData.value = [];
    }
  } catch (error) {
    console.error('Error al obtener los productos:', error);
    productsData.value = [];
  }
};

onMounted(async () => {
  const filter = route.query.filter as string || '';
  await fetchProducts(filter).then(() => {
    isLoading.value = true;
  });
});

watch(() => route.query.filter, (newFilter) => {
  fetchProducts(newFilter as string);
})

</script>

<template>
  <article class="p-10 w-full flex flex-wrap gap-10 justify-center ">
    <product-cart-skeleton v-if="!isLoading"/>
    <ProductCart v-else v-for="(product, i) in productsData" :key="i" :arrayProducts="product"/>
  </article>
</template>

<style scoped>

</style>