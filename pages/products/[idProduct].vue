<script setup lang="ts">
import { useRoute } from 'vue-router';
import { getProductById } from "@/components/products/actions/getProductById";
import ProductDetailsSkeleton from "@/components/skeleton/productDetails-skeleton.vue";
import { formatCurrency } from "@/composables/utils";
import { addToCart } from '@/components/cart/actions/cart_actions';
import profileStorage from '@/components/auth/profile.storage';
import type { IProduct } from '@/module/intarfaces';
import { faImage, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { ElMessage } from 'element-plus';
import productStore from '@/components/products/product.store';

const similarProductsCards = defineAsyncComponent(() => import('@/components/products/components/similarProductsCard.vue'))
const AddedToCartAnimation = defineAsyncComponent(() => import('@/components/shared/AddedToCartAnimation.vue'));
const isLoading = ref(false);
const { idProduct } = useRoute().params;
const userId = computed(() => profileStorage.getUsers()?.uid)
const allProducts = computed(() => productStore.getProducts());

const product = ref<IProduct | null>(null);
const amount = ref(1);
const router = useRouter();

const fetchData = async () => {
  isLoading.value = true;
  try {
    product.value = await getProductById(idProduct as string);
    isLoading.value = false;
  } catch (error) {
    console.error('Error al cargar el producto:', error);
    isLoading.value = false;
  }
};

const similarProducts = computed(() => {
  if (!product.value) return [];
  //aqui se debe hacer una peticion a la api para obtener los productos similares al que se esta viendo en el detalle del producto
  //por que en la store  getProducts() no se esta cargando todas los productos de la db
  //pending...
  const flatProducts = Array.isArray(allProducts.value[0]) ? allProducts.value[0] : allProducts.value;
  return flatProducts.filter(p =>
    p.Id !== product.value?.Id && p.IDMarca === product.value?.IDMarca
  );
});

const goToProductDetails = async (id: number) => {
  await router.push(`/products/${id}`);
};

const decrementQuantity = () => {
  if (amount.value > 1) {
    amount.value--
  }
};


const incrementQuantity = () => {
  if (!product.value) return;
  const stockFisico = product.value?.StockFisico || 0;
  const stockPorEntregar = product.value?.StockPorEntregar || 0;
  const stockDisponible = Math.max(0, stockFisico - stockPorEntregar);
  if (amount.value < stockDisponible) {
    amount.value++
  }
};

// Agregar estado para la animación
const showAddedAnimation = ref(false);
const addedProduct = ref<{ name: string; image: string } | null>(null);

const addProductToCart = async () => {
  if (userId.value && product.value) {
    const stockDisponible = Math.max(0, (product.value?.StockFisico || 0) - (product.value?.StockPorEntregar || 0));
    const cartProducts = {
      id: product.value?.Id,
      image: product.value?.ImagenProducto,
      name: product.value?.Nombre,
      price: product.value?.PrecioUnidadBase,
      stock: stockDisponible,
      idUnidad: product.value.IDUnidadBase,
      weight: product.value.Peso,
      quantity: Math.min(amount.value, stockDisponible),
      status: 'active' as const,
      processingOrderId: null,
    };

    // Mostrar la animación
    addedProduct.value = {
      name: product.value.Nombre,
      image: product.value.ImagenProducto
    };
    showAddedAnimation.value = true;

    await addToCart(userId.value, cartProducts, amount.value);

    // Ocultar la animación después de la duración total
    setTimeout(() => {
      showAddedAnimation.value = false;
      addedProduct.value = null;
    }, 2000);

    console.log('agregado:', cartProducts);
  } else {
    ElMessage.warning('Estimado cliente debe inciar sesion para continuar con su compra')
  }
};

const goBack = () => {
  window.history.back();
};

onMounted(async () => {
  await fetchData();
});

</script>


<template>
  <div class="w-full bg-[#f0f4f8] grid place-items-center relative">
    <div class="hidden md:block">
      <el-button @click="goBack"
        class="fixed left-0 top-28 mt-[8px] md:mt-[45px] z-50 md:left-6 px-4 py-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors flex  items-center gap-2 border border-gray-200">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        <span class="hidden sm:inline">Volver</span>
      </el-button>
    </div>
    <!-- Agregar el componente de animación -->
    <AddedToCartAnimation :show-modal="showAddedAnimation" :product="addedProduct" />
    <product-details-skeleton v-if="isLoading" class="animate-fade-in-card opacity-0 translate-y-4" />

    <article v-else class="transition-all duration-700 ease-out opacity-0 translate-y-5 animate-fade-in
        flex flex-col md:flex-row items-center justify-center gap-10 shadow bg-white mt-8 p-4 md:p-6 rounded-lg">
      <!-- Imagen del producto -->
      <div
        class="img-color w-full md:w-[500px] p-2 h-[300px] md:h-[400px] grid place-content-center rounded-md border border-gray-200 overflow-hidden shadow-sm">
        <el-image class="max-w-full h-auto object-cover" :src="product?.ImagenProducto" fit="cover"
          :style="{ objectFit: 'cover' }"> <!-- Aquí aseguramos que cubra el área sin deformarse -->
          <template #error>
            <div class="w-full h-full flex flex-col items-center justify-center bg-gray-100 text-gray-500">
              <font-awesome-icon :icon="faImage" class="text-5xl mb-2" />
              <p class="text-sm px-4 text-center">Imagen no disponible</p>
            </div>
          </template>
        </el-image>
      </div>

      <!-- Detalle del producto -->
      <div class="w-full max-w-[400px] flex flex-col gap-5 text-black">
        <ul class="text-[#FFDB00] text-2xl font-extrabold">
          <li class="w-full break-words">{{ product?.Nombre }}</li>
          <li class="text-base font-thin text-slate-500 mt-1">SKU: {{ product?.Codigo }}</li>
          <li class="text-2xl text-black mt-1">{{ formatCurrency(product?.PrecioUnidadBase) }}</li>
        </ul>

        <!-- Cantidad -->
        <div>
          <p class="text-slate-700 mb-1">Cantidad:</p>
          <div class="flex w-[120px] justify-between h-[40px] items-center border-2 rounded-lg bg-white">
            <button :class="amount <= 1 ? 'cursor-not-allowed opacity-50' : ''"
              class="bg-slate-200 h-full text-black w-8 rounded-l-sm" @click="decrementQuantity">
              <font-awesome-icon size="xs" :icon="faMinus" />
            </button>
            <span class="text-center w-8">{{ amount }}</span>
            <button :class="amount >= Math.max(0, (product?.StockFisico || 0) - (product?.StockPorEntregar || 0)) ? 'cursor-not-allowed opacity-50' : ''"
              class="bg-slate-200 h-full text-black w-8 rounded-r-sm" @click="incrementQuantity">
              <font-awesome-icon size="xs" :icon="faPlus" />
            </button>
          </div>
        </div>

        <!-- Botones -->
        <div class="flex flex-col gap-4 mt-4 w-full btn_pay">
          <el-button :disabled="(product?.StockFisico ?? 0) <= (product?.StockPorEntregar ?? 0)"
            @click="addProductToCart" size="large" round class="w-full">
            Agregar al carrito
          </el-button>
        </div>
      </div>
    </article>


    <similar-products-cards v-if="!isLoading" :products="similarProducts" @go-to-product="goToProductDetails" />

  </div>
</template>

<style>
.img-color .el-image{
  mix-blend-mode: multiply;
}

input {
  border: black solid 1px;
}

input:focus {
  outline: none;
  box-shadow: none;
}

@keyframes fade-in {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.6s ease-out forwards;
}
</style>