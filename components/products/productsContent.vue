<script setup lang="ts">
import { apiFetch } from "@/services/apiService";

const ProductCart = defineAsyncComponent(() => import('@/components/products/components/productCart.vue'));
const ProductCartSkeleton = defineAsyncComponent(() => import('@/components/skeleton/productCart-skeleton.vue'));
const ProductCartSkeletonMobile = defineAsyncComponent(() => import('@/components/skeleton/productCart-skeleton-mobile.vue'));

const isLoading = ref(true);
const productsData = ref([]);
const route = useRoute();

// Detectar si es móvil
const isMobile = ref(false);
const checkIsMobile = () => {
  isMobile.value = window.innerWidth <= 640;
};
onMounted(() => {
  checkIsMobile();
  window.addEventListener('resize', checkIsMobile);
});
onUnmounted(() => {
  window.removeEventListener('resize', checkIsMobile);
});

const fetchProducts = async (filter: string) => {
  isLoading.value = true; // Activamos el loading al inicio de la carga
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
    api_url = `/products/refrigerated`;
  } else if (filter === 'all') {
    api_url = `/products`;
  }  else if (filter === 'no-images') {
    api_url = `/products/no-image`;
  }

  try {
    const data = await apiFetch(api_url);
    if (Array.isArray(data.data) && data.data.length > 0) {
      // Esperamos un pequeño momento antes de actualizar los datos
      await new Promise(resolve => setTimeout(resolve, 100));
      productsData.value = data.data;
    } else {
      console.error("Received invalid product data");
      productsData.value = [];
    }
  } catch (error) {
    console.error('Error al obtener los productos:', error);
    productsData.value = [];
  } finally {
    // Esperamos un momento antes de ocultar el skeleton
    await new Promise(resolve => setTimeout(resolve, 150));
    isLoading.value = false;
  }
};

onMounted(async () => {
  const filter = route.query.filter as string || '';
  await fetchProducts(filter);

  const scrollY = sessionStorage.getItem('scrollPosition');
  if (scrollY) {
    window.scrollTo(0, parseInt(scrollY));
    sessionStorage.removeItem('scrollPosition');
  }
});

watch(() => route.query.filter, async (newFilter) => {
  await fetchProducts(newFilter as string);
});
</script>

<template>
  <article class=" p-4 pt-10 md:p-10 w-full flex flex-wrap gap-4 md:gap-10 justify-center bg-[#f9fafb]">
    <!-- Loading Skeleton -->
    <ProductCartSkeletonMobile v-if="isLoading && isMobile" />
    <ProductCartSkeleton v-else-if="isLoading"/>

    <!-- Products Grid -->
    <div v-show="!isLoading" class="products-list-responsive w-full flex flex-wrap gap-10 justify-center">
      <ProductCart
        v-for="(product, i) in productsData"
        :key="i"
        :arrayProducts="product"
      />
    </div>
  </article>
</template>

<style scoped>
.products-list-responsive {
  display: flex;
  flex-wrap: wrap;
  gap: 2.5rem;
  justify-content: center;
}
@media (max-width: 640px) {
  .products-list-responsive {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
}
</style>