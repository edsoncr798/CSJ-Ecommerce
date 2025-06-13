<script setup lang="ts">
import cartStore from '../cart.store';
import { formatCurrency } from '@/composables/utils';
import logoSanjuan from '@/static/images/PNG/logoCSJ.png';
import { useRouter } from 'vue-router';

const router = useRouter();
const productCartInfo = defineAsyncComponent(() => import('@/components/cart/components/ProductCartInfo.vue'))
const totalPrice = computed(() => cartStore.getTotalPrice());
const productCart = computed(() => cartStore.getCartProducts());
const activeTab = ref('products');

const continueShopping = () => {
  router.push('/products?filter=all');
};

const goToCheckout = () => {
  router.push('/checkoutPage');
};

const goBack = () => {
  router.push('/');
};
</script>

<template>
  <article class="mobile-cart-container">
    <!-- Header fijo -->
    <div class="cart-header">
      <button @click="goBack" class="back-button">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <div class="header-section">
        <el-image class="w-[40px]" :src="logoSanjuan" alt="Logo San Juan"/>
        <h1>Carro de compras</h1>
      </div>
    </div>

    <!-- Tabs móviles -->
    <div class="mobile-tabs">
      <button 
        :class="['tab-button', { active: activeTab === 'products' }]"
        @click="activeTab = 'products'"
      >
        Productos ({{ productCart.length }})
      </button>
      <button 
        :class="['tab-button', { active: activeTab === 'summary' }]"
        @click="activeTab = 'summary'"
      >
        Resumen
      </button>
    </div>

    <!-- Contenido de las tabs -->
    <div class="tab-content">
      <div v-show="activeTab === 'products'" class="products-content">
        <div class="products-list">
          <product-cart-info v-for="(product, i) in productCart" :key="i" :productItem="product" />
        </div>
      </div>

      <div v-show="activeTab === 'summary'" class="summary-content">
        <h1>Resumen de compra</h1>
        <ul class="summary-list">
          <li><span>Subtotal</span><span>{{ formatCurrency(totalPrice) }}</span></li>
          <li class="shipping"><span>Envío</span><span>Gratis</span></li>
          <p v-if="totalPrice < 50" class="min-amount-warning">
            Estimado cliente el monto mínimo de venta es 50 soles.
          </p>
          <li class="total"><span>Total normal</span><span>{{ formatCurrency(totalPrice) }}</span></li>
        </ul>
        <div class="actions-section">
          <el-button 
            :disabled="totalPrice <= 50"
            :class="{'btn-enabled': totalPrice > 50}"
            @click="goToCheckout"
            size="large"
            type="primary"
            round
          >
            Comprar
          </el-button>
          <button @click="continueShopping" class="continue-shopping">
            Continuar comprando
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.mobile-cart-container {
  @apply w-full min-h-screen bg-white;
}

.cart-header {
  @apply fixed top-0 left-0 w-full bg-white z-20 px-4 py-2;
}

.back-button {
  @apply text-gray-600 hover:text-gray-800 transition-colors;
}

.header-section {
  @apply bg-[#1679e252] p-4 rounded-md flex items-center gap-5 mt-2;
}

.header-section h1 {
  @apply text-xl font-semibold;
}

.mobile-tabs {
  @apply fixed top-[120px] left-0 w-full bg-white z-10 flex border-b border-gray-200;
}

.tab-button {
  @apply flex-1 py-3 text-center text-gray-600 font-medium;
}

.tab-button.active {
  @apply text-blue-600 border-b-2 border-blue-600;
}

.tab-content {
  @apply pt-[180px] px-4 pb-20;
}

.products-content {
  @apply h-[calc(100vh-200px)] overflow-y-auto;
}

.products-list {
  @apply space-y-4;
}

.summary-content {
  @apply bg-[#1679e21b] rounded-md p-4;
}

.summary-content h1 {
  @apply text-2xl font-semibold mb-4;
}

.summary-list {
  @apply space-y-3;
}

.summary-list li {
  @apply flex justify-between text-[#707070];
}

.shipping {
  @apply pb-3 border-b border-[#e0e0e0];
}

.total {
  @apply font-semibold text-black mt-3;
}

.min-amount-warning {
  @apply text-yellow-500 text-sm my-2;
}

.actions-section {
  @apply mt-6 space-y-4;
}

.btn-enabled {
  @apply bg-[#1554db] hover:bg-[#2f58ae] transition-colors duration-300;
}

.continue-shopping {
  @apply w-full text-[#1554db] hover:text-[#2f58ae] transition-colors duration-300 underline text-center;
}

:deep(.el-button) {
  @apply w-full;
}
</style>