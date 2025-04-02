<script setup lang="ts">

import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {faMinus, faPlus, faTrashCan} from "@fortawesome/free-solid-svg-icons";
import type { ICartProduct } from "@/module/intarfaces";
import profileStorage from "@/components/auth/profile.storage";
import { removeFromCart, updateProductQuantity } from "../actions/cart_actions";
import { ElMessage } from "element-plus";
import cartStore from "../cart.store";

const isLoading = ref(false);
const userId = computed(() => profileStorage.getUsers().uid)
const router = useRouter();

const props = defineProps({
  productItem: {
    type: Object as PropType<ICartProduct>,
    required: true,
  }
});

const isOpenCart = computed({
  get: () => cartStore.openCart(),
  set: (value) => {
    cartStore.setIsOpenCart(value)
  }
  
})


const incrementQuantity = async () => {
  const newQuantity = props.productItem.quantity + 1;
  await updateProductQuantity(userId.value, props.productItem, newQuantity)
};

const decrementQuantity = async() => {
  const newQuantity = props.productItem.quantity - 1;
  if(newQuantity >= 1){
    await updateProductQuantity(userId.value, props.productItem, newQuantity)
  }
};

const removeProduct = async () => {

  if(!userId.value) return;
  isLoading.value = true;
  const status = await removeFromCart(userId.value, props.productItem.id);

  isLoading.value = false;
  if(!status){
    return;
  }
  ElMessage.success('Producto Eliminado');
}

const goToProductDetails = async () => {
  isOpenCart.value = false;
  await router.push(`/products/${props.productItem.id}`);
}


</script>

<template>
<article class="w-full flex gap-1 py-2 border-b border-gray-200">
  <div @click="goToProductDetails"  class="bg-white p-2 w-[90px] cursor-pointer h-[90px] flex items-center justify-center">
    <el-image :src="productItem.image" class="w-full object-cover" alt="cart-info-img" />
  </div>
  <div class="flex flex-col w-full justify-between">
    <div class="flex justify-between px-1">
      <p class="max-w-[200px] font-semibold text-[12px]">{{ productItem.name }}</p>
      <font-awesome-icon @click="removeProduct" :icon="faTrashCan" class="hover:text-red-600 text-[#e0e0e0] cursor-pointer"/>
    </div>
    <div class="">

      <p class="text-[12px] pl-1">{{ formatCurrency(productItem.price) }}</p>

      <div class="flex justify-between items-center px-1">
        <div class="flex justify-between w-[80px] items-center border-2 rounded-lg">
          <button class="bg-slate-200 text-black rounded-l-md w-5" @click="decrementQuantity">
            <font-awesome-icon size="xs" :icon="faMinus"/>
          </button>
            {{ productItem.quantity }}
          <button class="bg-slate-200 text-black rounded-r-md w-5" @click="incrementQuantity">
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

</style>