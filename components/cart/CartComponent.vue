<script setup lang="ts">

import cartStore from "@/components/cart/cart.store";
import {formatCurrency} from "@/composables/utils";
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {faLock} from "@fortawesome/free-solid-svg-icons";
import ProductCartInfo from "@/components/cart/components/ProductCartInfo.vue";
import { getCart } from "./actions/cart_actions";
import profileStorage from "../auth/profile.storage";

const isLoading = ref(false);
const isMounted = ref(false);
const userUid = computed(() => profileStorage.getUsers().uid);
const cartProducts = computed(() => cartStore.getProductCart());
const totalPrice = computed(() => cartStore.getTotalPrice());




console.log('datos del carrito: ', cartProducts.value);


const setData =  async() => {
  isLoading.value = true;
  await getCart(userUid.value);
  isLoading.value = false;
}

const isOpen = computed({
  get: () => cartStore.openCart(),
  set: (value) => {
    cartStore.setIsOpenCart(value);
  },
})


onMounted( async() =>{
  isMounted.value = true;
  await setData();
  isMounted.value = false;
})


</script>

<template>
  <section :class="isOpen === true ? 'cart-container': ''">
    <transition name="slide">
      <article
          v-if="isOpen"
          class="fixed font-sans text-white z-50 p-4 overflow-auto right-0 top-0 h-full bg-[#0371ab]">
        <div>
          <div class="flex pb-2 justify-between items-center">
            <h1 class="font-medium">Carrito de Productos</h1>
            <p @click="() => isOpen = false"
               class="cursor-pointer p-[4px] font-medium text-white"
            >
              X
            </p>
          </div>
          <div v-if="cartProducts.length === 0">
            <p>No hay productos en el carrito.</p>
          </div>
          <div class="w-[350px] border-t-2 pt-1 border-slate-300"></div>
        </div>
        <div class="cart-content border-b-[1px] border-slate-300 overflow-auto h-[calc(100vh-257px)]">
          <product-cart-info v-for="(product, i) in cartProducts" :key="i" :productItem="product" />
        </div>

        <div class="pt-1 flex flex-col gap-2">
          <div class="flex justify-between items-center">
            <strong>Subtotal:</strong>
            <p>{{ formatCurrency(totalPrice) }}</p>
          </div>
          <p class="max-w-[350px] text-[13px]">Los impuestos y costos de envío se calculan en la página de pago.</p>

          <div class="flex flex-col gap-1 btn_cart">
              <el-button class="btn_1" size="default">Página de pago</el-button>
              <el-button class="btn_2" size="default"
              >
                Ver carrito
              </el-button>
          </div>

          <div class="w-full flex items-center justify-center gap-1 font-thin text-sm">
            <font-awesome-icon class="text-white" :icon="faLock"/>
            <p>Pago seguro</p>
          </div>
        </div>
      </article>
    </transition>
  </section>
</template>

<style scoped>
.btn_cart .el-button {
  width: 100%;
  border: #FFDB00 solid 2px;
  border-radius: 0;
  color: black !important;
  transition: 1s;
}

.btn_cart .btn_1 {
  background-color: #FFDB00;
}

.btn_cart .btn_2 {
  background: none;
  margin: 0;
  border-width: 1px;
  color: #FFDB00 !important;
}

.btn_1:hover{
  backdrop-filter: blur(30px);
  box-shadow: 0 0 20px rgba(125, 167, 245, 0.73);
  transition: 1s;
}

.btn_2:hover{
  backdrop-filter: blur(8px);
  box-shadow: 0 0 20px rgba(227, 228, 237, .37);
  border: 1px solid rgba(93, 108, 227, 0.57);
  background: rgba(41, 21, 100, 0.95) !important;
  transition: 1s;
}




.cart-content::-webkit-scrollbar {
  @apply bg-slate-200 rounded-lg w-1;
}

.cart-content::-webkit-scrollbar-thumb {
  @apply bg-blue-600 rounded-lg;
}

.cart-container {
  display: flex;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  z-index: 60;
  transition: right 1s ease;
}

.cart-container::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.84);
  z-index: -1;
  transition: 1s ease;
}

.slide-enter-active,
.slide-leave-active {
  transition: max-width 1s ease;
}

.slide-enter-from,
.slide-leave-to {
  max-width: 0;
  padding: 0;
  transition: 1s ease;
}

.slide-enter-to,
.slide-leave-from {
  max-width: 400px;
}

</style>