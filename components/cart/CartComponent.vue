<script setup lang="ts">

import type { DrawerProps } from "element-plus";
import { ElMessage } from "element-plus";
import { formatCurrency } from "@/composables/utils";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import { getCart, removeFromCart } from "./actions/cart_actions";
import cartStore from "@/components/cart/cart.store";
import ProductCartInfo from "@/components/cart/components/ProductCartInfo.vue";
import profileStorage from "../auth/profile.storage";
import emptyCart from '@/static/images/SVG/empty-cart.svg'



const isLoading = ref(false);
const isMounted = ref(false);
const isValidatingStock = ref(false);
const router = useRouter();
const userUid = computed(() => profileStorage.getUsers().uid);
const cartProducts = computed(() => cartStore.getCartProducts());
const totalPrice = computed(() => cartStore.getTotalPrice());
const minAmount = computed(() => cartStore.getMinAmount());
const isProcessingPayment = computed(() => cartStore.isProcessingPayment());
const direction = ref<DrawerProps['direction']>('rtl') 




console.log('datos del carrito: ', cartProducts.value);


const setData = async () => {
  isLoading.value = true;
  if (!userUid.value) return;

  await getCart(userUid.value);
  isLoading.value = false;
}

const isOpen = computed({
  get: () => cartStore.openCart(),
  set: (value) => {
    cartStore.setIsOpenCart(value);
  },
})

// Validar/sincronizar stock automáticamente al abrir el carrito
const validateStockOnOpen = async () => {
  try {
    isValidatingStock.value = true;
    const before = cartStore.getCartProducts().map(p => ({ id: p.id, name: p.name, quantity: p.quantity, stock: p.stock, status: p.status }));
    const { changed, adjustedCount, stockOnlyCount, zeroQtyItems } = await cartStore.syncStockFromAPI();
    if (changed) {
      if (adjustedCount > 0) {
        const after = cartStore.getCartProducts();
        const adjustedItems = after
          .filter(p => p.status !== 'processing')
          .map(p => {
            const prev = before.find(b => b.id === p.id);
            return prev && prev.quantity > p.quantity ? { name: p.name, from: prev.quantity, to: p.quantity } : null;
          })
          .filter(Boolean) as Array<{ name: string; from: number; to: number }>;
        stockAdjustItems.value = adjustedItems;
        stockRemovedItems.value = zeroQtyItems.map(i => ({ name: i.name, from: i.from }));
        showStockAdjustDialog.value = true;
      }
      if (stockOnlyCount > 0) {
        ElMessage.info(`Actualizamos el stock disponible de ${stockOnlyCount} producto(s).`);
      }
    }
  } catch (e) {
    console.error('Error al sincronizar/validar stock al abrir carrito:', e);
  } finally {
    isValidatingStock.value = false;
  }
};

watch(isOpen, async (open) => {
  if (open) await validateStockOnOpen();
});

const goToPayment = async () => {
  if (isValidatingStock.value) return;
  isOpen.value = false;
  await router.push('/checkoutPage');
}

const goToCartDetails = async () => {
  if (isValidatingStock.value) return;
  isOpen.value = false;
  await router.push('/cartDetailsPage')
}


// Añadir detección de dispositivo móvil
const isMobile = ref(false);

onMounted(async () => {
  isMounted.value = true;
  await setData();
  isMounted.value = false;
});


// Detectar si es dispositivo móvil
const checkMobile = () => {
  isMobile.value = window.innerWidth <= 768;
  direction.value = isMobile.value ? 'btt' : 'rtl';
};

checkMobile();
window.addEventListener('resize', checkMobile);

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile);
});

const showStockAdjustDialog = ref(false);
const stockAdjustItems = ref<Array<{ name: string; from: number; to: number }>>([]);
const stockRemovedItems = ref<Array<{ name: string; from: number }>>([]);
const confirmStockAdjust = async () => {
  const uid = userUid.value;
  if (!uid) {
    showStockAdjustDialog.value = false;
    return;
  }
  const zeros = cartStore.getCartProducts().filter(p => p.status !== 'processing' && p.quantity <= 0);
  for (const item of zeros) {
    await removeFromCart(uid, item.id);
  }
  showStockAdjustDialog.value = false;
  stockAdjustItems.value = [];
  stockRemovedItems.value = [];
};
</script>

<template>
  <el-dialog 
    v-model="showStockAdjustDialog" 
    title="Ajuste por stock insuficiente" 
    :width="isMobile ? '90%' : '520px'" 
    :close-on-click-modal="false"
    align-center
  >
    <div class="space-y-2">
      <p class="text-sm">Por stock insuficiente, modificamos la cantidad de:</p>
      <ul class="text-sm list-disc pl-5">
        <li v-for="item in stockAdjustItems" :key="item.name">
          {{ item.name }} ({{ item.from }} → {{ item.to }})
        </li>
      </ul>
      <p v-if="stockRemovedItems.length" class="text-sm mt-2">Se eliminarán del carrito por falta de stock:</p>
      <ul v-if="stockRemovedItems.length" class="text-sm list-disc pl-5">
        <li v-for="item in stockRemovedItems" :key="item.name">
          {{ item.name }} ({{ item.from }} → 0)
        </li>
      </ul>
    </div>
    <template #footer>
      <el-button type="primary" @click="confirmStockAdjust" class="!text-sm md:!text-base">Entendido</el-button>
    </template>
  </el-dialog>
  <el-drawer 
    class="drawer" 
    v-model="isOpen" 
    :direction="direction" 
    :size="isMobile ? '90%' : '400px'"
    style="background: #f5f5f5;"
  >
    <template #header>
      <div class="flex items-center justify-between">
        <h2 class="font-bold text-black text-base md:text-lg">
          Carrito de productos
        </h2>
      </div>
    </template>

    <template #default>
      <div class="w-full border-t-2 pt-1 border-slate-300"></div>
      

      
      <!-- Mensaje de procesamiento más elegante -->
      <div v-if="isProcessingPayment" class="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-4">
        <div class="flex items-start gap-3">
          <div class="flex-shrink-0">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          </div>
          <div>
            <h3 class="text-sm font-semibold text-blue-900 mb-1">Procesando tu pedido</h3>
            <p class="text-xs text-blue-700">Los productos están siendo procesados. No puedes modificar el carrito en este momento.</p>
          </div>
        </div>
      </div>

      <div class="cart-content border-b-[1px] border-slate-300 overflow-auto" :class="isMobile ? 'h-[calc(100vh-330px)]' : 'h-[calc(100vh-265px)]'">
        <div v-if="cartProducts.length === 0" class="h-full grid place-items-center">
          <div class="text-center">
            <el-image :src="emptyCart" class="w-[50px] md:w-[70px]" />
            <p class="text-[10px] md:text-[11px]">No tienes productos agregados en tu carrito.</p>
          </div>
        </div>
        <product-cart-info 
          v-for="(product, i) in cartProducts" 
          :key="i" 
          :productItem="product"
        />
      </div>
    </template>

    <template #footer>
      <div class="flex flex-col gap-2 relative mt-5">
        <p v-if="totalPrice < minAmount && !isProcessingPayment" class="text-start text-yellow-500 text-sm absolute left-0 -top-10 md:mt-4">
          Estimado cliente el monto minimo de venta es S/. 50
        </p>

        <div class="flex justify-between items-center">
          <strong class="text-xs md:text-sm">Total Normal</strong>
          <p class="text-base md:text-lg font-bold">{{ formatCurrency(totalPrice) }}</p>
        </div>

        <div :class="totalPrice <= minAmount || isProcessingPayment ? '' : 'btn_pay1'" class="flex flex-col gap-1">
          <el-button 
            :disabled="totalPrice <= minAmount || isProcessingPayment || isValidatingStock" 
            :loading="isProcessingPayment || isValidatingStock"
            @click="goToPayment" 
            size="large" 
            type="primary"
            class="!text-sm md:!text-base"
          >
            {{ isProcessingPayment ? 'Procesando pago...' : 'Página de pago' }}
          </el-button>
          <el-button 
            :disabled="!userUid || isProcessingPayment || isValidatingStock" 
            @click="goToCartDetails" 
            class="btn_pay2 !text-sm md:!text-base" 
            size="large" 
            style="margin: 0;"
          >
            Ver carrito
          </el-button>
        </div>

        <div class="w-full cursor-default flex items-center justify-center gap-1 font-thin text-xs md:text-sm">
          <font-awesome-icon size="sm" :icon="faLock" />
          <p>Pago seguro</p>
        </div>
      </div>
    </template>
  </el-drawer>
</template>

<style>
.el-drawer__body {
  padding-bottom: 0;
}

.el-drawer__footer {
  padding-top: 0;
}

.el-drawer__header {
  margin-bottom: 0px;
  color: #9bd4f4d7;
}

.btn_pay1 .el-button {
  transition: 1s;
  color: aliceblue;
  border: none;
  background: #1554db;
}

.btn_pay1 .el-button:hover {
  background: #2f58ae;
  transition: 1s;
}

.btn_pay1 .el-button:nth-child(2) {
  transition: 1s;
  background: #fff;
  color: #1554db;
  border: 1px solid #1554db;
}

.btn_pay1 .el-button:nth-child(2):hover {
  color: aliceblue;
  border: none;
  background: #2f58ae;
  border: 1px solid #1554db;
  transition: 1s;
}

.drawer .el-icon svg {
  font-size: x-large;
  color: black;
}

.cart-content::-webkit-scrollbar {
  @apply bg-slate-200 rounded-lg w-1;
}

.cart-content::-webkit-scrollbar-thumb {
  @apply bg-blue-600 rounded-lg;
}

/* Ajustes responsive */
@media (max-width: 768px) {
  .el-drawer__header {
    padding: 12px !important;
    margin-bottom: 0 !important;
  }

  .el-drawer__body {
    padding: 12px !important;
  }

  .el-drawer__footer {
    padding: 12px !important;
  }

  .btn_pay1 .el-button {
    height: 40px !important;
  }
}

/* Ajuste para la transición del drawer en móvil */
.el-drawer.btt {
  @apply !rounded-t-2xl;
}
</style>