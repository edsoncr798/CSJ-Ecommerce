<script setup lang="ts">

import type { DrawerProps } from "element-plus";
import { formatCurrency } from "@/composables/utils";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import { getCart } from "./actions/cart_actions";
import cartStore from "@/components/cart/cart.store";
import ProductCartInfo from "@/components/cart/components/ProductCartInfo.vue";
import profileStorage from "../auth/profile.storage";
import emptyCart from '@/static/images/SVG/empty-cart.svg'


const isLoading = ref(false);
const isMounted = ref(false);
const router = useRouter();
const userUid = computed(() => profileStorage.getUsers().uid);
const cartProducts = computed(() => cartStore.getCartProducts());
const totalPrice = computed(() => cartStore.getTotalPrice());
const minAmount = computed(() => cartStore.getMinAmount());
const direction = ref<DrawerProps['direction']>('rtl')




console.log('datos del carrito: ', cartProducts.value);


const setData = async () => {
  isLoading.value = true;
  if(!userUid.value) return;

  await getCart(userUid.value);
  isLoading.value = false;
}

const isOpen = computed({
  get: () => cartStore.openCart(),
  set: (value) => {
    cartStore.setIsOpenCart(value);
  },
})

const goToPayment = async () => {
  isOpen.value = false;
  await router.push('/checkoutPage');
}

const goToCartDetails = async () => {
  isOpen.value = false;
  await router.push('/cartDetailsPage')
}


onMounted(async () => {
  isMounted.value = true;
  await setData();
  isMounted.value = false;
});


</script>

<template>
  <el-drawer class="drawer" v-model="isOpen" :direction="direction" style="background: #f5f5f5;">
    <template #header>
      <h2 class="font-bold text-black">Carrito de productos</h2>
    </template>

    <template #default>
      <div class="w-full border-t-2 pt-1 border-slate-300"></div>
      <div class="cart-content border-b-[1px] border-slate-300 overflow-auto h-[calc(100vh-245px)]">
        <div v-if="cartProducts.length === 0" class="h-full grid place-items-center">
          <div class="text-center">
            <el-image :src="emptyCart" class="w-[70px]" />
            <p class="text-[11px]">No tienes productos agregados en tu carrito.</p>
          </div>
        </div>
        <product-cart-info v-for="(product, i) in cartProducts" :key="i" :productItem="product" />
      </div>
    </template>

    <template #footer>
      <div class="flex flex-col gap-2 relative">
        <p v-if="totalPrice < minAmount" class="text-yellow-500 text-sm absolute left-0 -top-10">
          Estimado cliente el monto minimo de venta es 50 soles.
        </p>

        <div class="flex justify-between items-center">
          <strong class="text-sm">Total Normal</strong>
          <p class="text-lg font-bold">{{ formatCurrency(totalPrice) }}</p>
        </div>

        <div :class="totalPrice <= minAmount ? '' : 'btn_pay1'" class="flex flex-col gap-1">
          <el-button :disabled="totalPrice <= minAmount" @click="goToPayment" size="large" type="primary">
            Página de pago
          </el-button>
          <el-button :disabled="!userUid" @click="goToCartDetails" class="btn_pay2" size="large" style="margin: 0;">
            Ver carrito
          </el-button>
        </div>

        <div class="w-full cursor-default flex items-center justify-center gap-1 font-thin text-sm">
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
</style>