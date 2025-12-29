<script setup lang="ts">
import { useRoute } from 'vue-router';
import { getProductById } from "@/components/products/actions/getProductById";
import ProductDetailsSkeleton from "@/components/skeleton/productDetails-skeleton.vue";
import { formatCurrency } from "@/composables/utils";
import { addToCart } from '@/components/cart/actions/cart_actions';
import profileStorage from '@/components/auth/profile.storage';
import type { IProduct, IWholeSalePrices } from '@/module/intarfaces';
import { faImage, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { ElMessage } from 'element-plus';
import productStore from '@/components/products/product.store';
import { getProductsWholeSalePrices } from '@/components/products/actions/product_actions';

const similarProductsCards = defineAsyncComponent(() => import('@/components/products/components/similarProductsCard.vue'))
const AddedToCartAnimation = defineAsyncComponent(() => import('@/components/shared/AddedToCartAnimation.vue'));
const isLoading = ref(false);
const { idProduct } = useRoute().params;
const userId = computed(() => profileStorage.getUsers()?.uid)
const allProducts = computed(() => productStore.getProducts());

const product = ref<IProduct | null>(null);
const productWholeSalePrices = computed(() => productStore.getWholeSalePrices());
const amount = ref(1);
const router = useRouter();
const selectedMode = ref<'base' | 'pack'>('base');
const wholeSaleList = computed<IWholeSalePrices[]>(() => {
  const data = productWholeSalePrices.value as any;
  if (Array.isArray(data)) {
    if (data.length > 0 && Array.isArray(data[0])) return data[0] as IWholeSalePrices[];
    return data as IWholeSalePrices[];
  }
  return data ? [data as IWholeSalePrices] : [];
});
const selectedVariant = computed<IWholeSalePrices | null>(() => {
  return wholeSaleList.value.length > 0 ? wholeSaleList.value[0] : null;
});
const baseLabel = computed(() => product.value?.UnidadBase);
const packLabel = computed(() => {
  const v = selectedVariant.value;
  if (!v) return product.value?.UnidadReferencia || '';
  const suffix = v.Factor && v.Factor > 1 ? ` X${v.Factor}` : '';
  return `${v.UnidadReferencia}${suffix}`;
});

const baseUnitPrice = computed(() => product.value?.PrecioUnidadBase ?? 0);
const packPriceRaw = computed<number | null>(() => {
  const v = selectedVariant.value;
  if (!v) return null;
  // Prefer pack price; support multiple API field names
  return (v as any).PrecioPorUnidadRef ?? (v as any).PrecioUnidadRef ?? null;
});
const selectedUnitId = computed<number | null>(() => {
  const v = selectedVariant.value as any;
  if (!v) return product.value?.IDUnidadBase ?? null;
  return v.IDUnidadReferencia ?? v.IdUnidadReferencia ?? v.IDUnidadBase ?? v.IdUnidadBase ?? product.value?.IDUnidadReferencia ?? null;
});
const displayPrice = computed<number>(() => {
  if (selectedMode.value === 'pack') {
    return packPriceRaw.value ?? (product.value?.PrecioUnidadRef ?? product.value?.PrecioUnidadBase ?? 0);
  }
  return product.value?.PrecioUnidadBase ?? 0;
});
const packUnitPrice = computed(() => {
  const v = selectedVariant.value;
  if (!v) return null;
  const factor = v.Factor ?? product.value?.Factor ?? 1;
  if (!factor) return null;
  const packPrice = packPriceRaw.value ?? 0;
  return packPrice / factor;
});
const isPackBetter = computed(() => {
  const p = packUnitPrice.value;
  if (p == null) return false;
  return p < baseUnitPrice.value;
});
const savingsText = computed(() => {
  const p = packUnitPrice.value;
  if (p == null) return '';
  const savings = baseUnitPrice.value - p;
  const factor = selectedVariant.value?.Factor ?? product.value?.Factor ?? 1;
  return savings > 0 ? `Ahorro por unidad S/ ${savings.toFixed(2)} (x${factor})` : '';
});
watch(selectedMode, () => {
  amount.value = 1;
});

const maxAmount = computed(() => {
  const stockFisico = product.value?.StockFisico || 0;
  const stockPorEntregar = product.value?.StockPorEntregar || 0;
  const stockDisponibleBase = Math.max(0, stockFisico - stockPorEntregar);
  if (selectedMode.value === 'pack') {
    const unitsPerPack = selectedVariant.value?.Factor ?? product.value?.Factor ?? 1;
    return Math.floor(stockDisponibleBase / unitsPerPack);
  }
  return stockDisponibleBase;
});

const displayStock = computed(() => {
  const stockFisico = product.value?.StockFisico || 0;
  const stockPorEntregar = product.value?.StockPorEntregar || 0;
  const stockDisponibleBase = Math.max(0, stockFisico - stockPorEntregar);
  if (selectedMode.value === 'pack') {
    const unitsPerPack = selectedVariant.value?.Factor ?? product.value?.Factor ?? 1;
    return Math.floor(stockDisponibleBase / unitsPerPack);
  }
  return stockDisponibleBase;
});
const canSelectPack = computed(() => {
  const stockFisico = product.value?.StockFisico || 0;
  const stockPorEntregar = product.value?.StockPorEntregar || 0;
  const stockDisponibleBase = Math.max(0, stockFisico - stockPorEntregar);
  const unitsPerPack = selectedVariant.value?.Factor ?? product.value?.Factor ?? 1;
  if (!unitsPerPack || unitsPerPack <= 0) return false;
  return Math.floor(stockDisponibleBase / unitsPerPack) >= 1;
});
watch([selectedMode, canSelectPack], () => {
  if (selectedMode.value === 'pack' && !canSelectPack.value) {
    selectedMode.value = 'base';
  }
});

const fetchData = async () => {
  isLoading.value = true;
  try {
    product.value = await getProductById(idProduct as string);
    if (product.value?.Id) {
      await getProductsWholeSalePrices(product.value.Id);
    }
    isLoading.value = false;
  } catch (error) {
    console.error('Error al cargar el producto:', error);
    isLoading.value = false;
  }
};

console.log('datos de wholeSale:', productWholeSalePrices.value);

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
  const stockDisponibleBase = Math.max(0, stockFisico - stockPorEntregar);
  if (selectedMode.value === 'pack') {
    const unitsPerPack = selectedVariant.value?.Factor ?? product.value?.Factor ?? 1;
    const packsAvailable = Math.floor(stockDisponibleBase / unitsPerPack);
    if (amount.value < packsAvailable) {
      amount.value++;
    }
    return;
  }
  if (amount.value < stockDisponibleBase) {
    amount.value++
  }
};

// Agregar estado para la animación
const showAddedAnimation = ref(false);
const addedProduct = ref<{ name: string; image: string } | null>(null);

const addProductToCart = async () => {
  if (userId.value && product.value) {
    const stockDisponibleBase = Math.max(0, (product.value?.StockFisico || 0) - (product.value?.StockPorEntregar || 0));
    let cartProducts: {
      id: number;
      image: string;
      name: string;
      price: number;
      stock: number;
      idUnidad: number;
      weight: number;
      quantity: number;
      status?: 'active' | 'processing' | 'completed' | 'failed';
      processingOrderId?: string | null;
    };
    if (selectedMode.value === 'pack') {
      const unitsPerPack = (selectedVariant.value?.Factor ?? product.value.Factor ?? 1);
      const packsAvailable = Math.floor(stockDisponibleBase / unitsPerPack);
      const idUnidadPack = selectedUnitId.value ?? product.value.IDUnidadReferencia;
      const precioPack = packPriceRaw.value ?? product.value.PrecioUnidadRef ?? selectedVariant.value?.PrecioPorUnidadRef ?? product.value.PrecioUnidadBase;
      cartProducts = {
        id: product.value.Id,
        image: product.value.ImagenProducto,
        name: product.value.Nombre,
        price: precioPack,
        stock: packsAvailable,
        idUnidad: idUnidadPack,
        weight: (selectedVariant.value?.Peso ?? (product.value.Peso || 0) * unitsPerPack),
        quantity: Math.min(amount.value, packsAvailable),
        status: 'active' as const,
        processingOrderId: null,
      };
    } else {
      cartProducts = {
        id: product.value.Id,
        image: product.value.ImagenProducto,
        name: product.value.Nombre,
        price: product.value.PrecioUnidadBase,
        stock: stockDisponibleBase,
        idUnidad: product.value.IDUnidadBase,
        weight: product.value.Peso,
        quantity: Math.min(amount.value, stockDisponibleBase),
        status: 'active' as const,
        processingOrderId: null,
      };
    }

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
        <div class="price-block">
          <div class="product-title text-[#FFDB00] text-2xl font-extrabold break-words">
            {{ product?.Nombre }}
          </div>
          <div class="text-base font-thin text-slate-500 mt-1">SKU: {{ product?.Codigo }}</div>
          <div class="text-2xl text-black mt-1 flex items-center gap-2">
            {{ formatCurrency(displayPrice) }}
            <el-tooltip v-if="isPackBetter" content="Mejor precio por caja: el costo por unidad dentro del pack es menor que el precio por unidad suelta" placement="top">
              <span class="badge-better">Mejor precio por caja</span>
            </el-tooltip>
          </div>
          <div class="price-meta">
            <div v-if="selectedMode === 'pack' && packUnitPrice !== null" class="chip chip-muted responsive-text">
              {{ formatCurrency(packUnitPrice as number) }} x {{ baseLabel }}
            </div>
            <div v-if="selectedMode === 'pack' && savingsText" class="chip chip-success responsive-text">
              {{ savingsText }}
            </div>
          </div>
        </div>

        <!-- Cantidad -->
        <div class="flex flex-col gap-2 relative">
          <div>
            <p class="text-slate-700 mb-1">Cantidad:</p>
            <div class="flex w-[120px] justify-between h-[40px] items-center border-2 rounded-lg bg-white">
              <button :class="amount <= 1 ? 'cursor-not-allowed opacity-50' : ''"
                class="bg-slate-200 h-full text-black w-8 rounded-l-sm" @click="decrementQuantity">
                <font-awesome-icon size="xs" :icon="faMinus" />
              </button>
              <span class="text-center w-8">{{ amount }}</span>
              <button :class="amount >= maxAmount ? 'cursor-not-allowed opacity-50' : ''"
                class="bg-slate-200 h-full text-black w-8 rounded-r-sm" @click="incrementQuantity">
                <font-awesome-icon size="xs" :icon="faPlus" />
              </button>
            </div>
          </div>

          <div>
            <p class="text-slate-700 mb-1">Compras por:</p>
            <div class="unit-toggle">
              <button
                :class="selectedMode === 'base' ? 'unit-chip active' : 'unit-chip'"
                @click="selectedMode = 'base'">
                {{ baseLabel }}
              </button>
              <button
                :disabled="!selectedVariant"
                :class="selectedMode === 'pack' ? 'unit-chip active' : 'unit-chip'"
                @click="selectedMode = 'pack'">
                {{ packLabel }}
              </button>
            </div>
          </div>
          <!-- Mostrar stock disponible -->
          <p class="text-sm text-slate-500 mt-1">
            Stock disponible: {{ displayStock }} {{ selectedMode === 'pack' ? 'packs' : '' }}
          </p>
          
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

.unit-toggle {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.unit-chip {
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #111827;
  font-weight: 600;
  line-height: 1;
  min-width: 96px;
  text-align: center;
}
.unit-chip.active {
  background: #2563EB;
  color: #ffffff;
  border-color: #2563EB;
}
.unit-chip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.responsive-text {
  word-break: break-word;
  overflow-wrap: anywhere;
  white-space: normal;
  line-height: 1.25;
}
.price-block {
  display: flex;
  flex-direction: column;
}
.badge-better {
  padding: 2px 8px;
  font-size: 12px;
  border-radius: 6px;
  background: #FDE68A;
  color: #111827;
  border: 1px solid #FCD34D;
}
.price-meta {
  min-height: 40px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
.chip {
  padding: 4px 8px;
  border-radius: 9999px;
  font-size: 12px;
  line-height: 1;
  border: 1px solid transparent;
}
.chip-muted {
  background: #F3F4F6;
  color: #374151;
  border-color: #E5E7EB;
}
.chip-success {
  background: #DCFCE7;
  color: #166534;
  border-color: #86EFAC;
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
