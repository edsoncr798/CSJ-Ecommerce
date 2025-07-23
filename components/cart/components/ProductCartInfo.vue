<script setup lang="ts">
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {faMinus, faPlus, faTrashCan} from "@fortawesome/free-solid-svg-icons";
import type { ICartProduct } from "@/module/intarfaces";
import profileStorage from "@/components/auth/profile.storage";
import { removeFromCart, updateProductQuantity } from "../actions/cart_actions";

const RemoveFromCartAnimation = defineAsyncComponent(() => import('@/components/shared/RemoveFromCartAnimation.vue'));

const isLoading = ref(false);
const userId = computed(() => profileStorage.getUsers().uid)

const props = defineProps({
  productItem: {
    type: Object as PropType<ICartProduct>,
    required: true,
  },
  isProcessing: {
    type: Boolean,
    default: false
  }
});

// ✅ Computed para verificar si ESTE producto específico está en procesamiento
const isThisProductProcessing = computed(() => props.productItem.status === 'processing');

const incrementQuantity = async () => {
  if (isThisProductProcessing.value) return; // ✅ Bloquear solo si ESTE producto está procesando
  const newQuantity = props.productItem.quantity + 1;
  await updateProductQuantity(userId.value, props.productItem, newQuantity)
};

const decrementQuantity = async() => {
  if (isThisProductProcessing.value) return; // ✅ Bloquear solo si ESTE producto está procesando
  const newQuantity = props.productItem.quantity - 1;
  if(newQuantity >= 1){
    await updateProductQuantity(userId.value, props.productItem, newQuantity)
  }
};

// Agregar estado para la animación de eliminación
const showRemoveAnimation = ref(false);
const removedProduct = ref<{ name: string; image: string } | null>(null);

const removeProduct = async () => {
  if(!userId.value || isThisProductProcessing.value) return; // ✅ Bloquear solo si ESTE producto está procesando
  
  // Configurar la animación
  removedProduct.value = {
    name: props.productItem.name,
    image: props.productItem.image
  };
  showRemoveAnimation.value = true;

  // Esperar a que inicie la animación antes de eliminar
  setTimeout(async () => {
    isLoading.value = true;
    const status = await removeFromCart(userId.value, props.productItem.id);
    isLoading.value = false;

    if(!status) {
      showRemoveAnimation.value = false;
      removedProduct.value = null;
      return;
    }

    // Ocultar la animación después de eliminar
    setTimeout(() => {
      showRemoveAnimation.value = false;
      removedProduct.value = null;
    }, 800);
  }, 200);
};
</script>

<template>
  <!-- Agregar el componente de animación -->
  <RemoveFromCartAnimation 
    :show-modal="showRemoveAnimation"
    :product="removedProduct"
  />
  
  <article 
    class="w-full flex gap-1 py-2 border-b border-gray-200 relative"
    :class="{ 'opacity-60': isThisProductProcessing }"
  >
    <!-- ✅ Overlay de procesamiento solo para productos en processing -->
    <div 
      v-if="isThisProductProcessing" 
      class="absolute inset-0 bg-blue-50 bg-opacity-80 flex items-center justify-center z-10 rounded-lg"
    >
      <div class="flex items-center gap-2 bg-white px-3 py-1 rounded-full shadow-sm border border-blue-200">
        <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
        <span class="text-xs text-blue-700 font-medium">Procesando...</span>
      </div>
    </div>

    <div class="bg-white p-2 w-[100px] cursor-pointer h-[150px] flex items-center justify-center">
      <NuxtLink :to="`/products/${productItem.id}`" :class="{ 'pointer-events-none': isThisProductProcessing }">
        <el-image :src="productItem.image" class="w-full object-contain bg-fixed" alt="cart-info-img" />
      </NuxtLink>
    </div>
    <div class="flex flex-col w-full justify-between">
      <div class="flex justify-between px-1">
        <p class="max-w-[200px] font-semibold text-[12px]">{{ productItem.name }}</p>
        <font-awesome-icon 
          @click="removeProduct" 
          :icon="faTrashCan" 
          class="hover:text-red-600 text-[#e0e0e0] transition-colors"
          :class="{ 
            'cursor-pointer': !isThisProductProcessing, 
            'cursor-not-allowed opacity-50': isThisProductProcessing 
          }"
        />
      </div>
      <div class="">
        <p class="text-[12px] pl-1">{{ formatCurrency(productItem.price) }}</p>

        <div class="flex justify-between items-center px-1">
          <div class="flex justify-between w-[80px] items-center border-2 rounded-lg">
            <button 
              class="bg-slate-200 text-black rounded-l-md w-5 transition-colors"
              :class="{ 
                'hover:bg-slate-300 cursor-pointer': !isThisProductProcessing,
                'cursor-not-allowed opacity-50': isThisProductProcessing 
              }"
              @click="decrementQuantity"
              :disabled="isThisProductProcessing"
            >
              <font-awesome-icon size="xs" :icon="faMinus"/>
            </button>
            <span class="px-2">{{ productItem.quantity }}</span>
            <button 
              class="bg-slate-200 text-black rounded-r-md w-5 transition-colors"
              :class="{ 
                'hover:bg-slate-300 cursor-pointer': !isThisProductProcessing,
                'cursor-not-allowed opacity-50': isThisProductProcessing 
              }"
              @click="incrementQuantity"
              :disabled="isThisProductProcessing"
            >
              <font-awesome-icon size="xs" :icon="faPlus"/>
            </button>
          </div>

          <div>
            <p class="text-sm">{{ formatCurrency(productItem.price * productItem.quantity) }}</p>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
/* Estilos para botones deshabilitados */
button:disabled {
  cursor: not-allowed;
}
</style>
