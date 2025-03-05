<script setup lang="ts">

import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {faTrashCan} from "@fortawesome/free-solid-svg-icons";
import type { ICartProduct } from "@/module/intarfaces";


const props = defineProps({
  productItem: {
    type: Object as PropType<ICartProduct>,
    required: true,
  }
});

console.log('productos: ', props.productItem)


</script>

<template>
<article class="w-full flex gap-1 py-2 border-b border-gray-200">
  <div class="bg-white w-[100px] h-[100px]">
    <el-image :src="productItem.image" alt="cart-info-img" />
  </div>
  <div class="relative flex-1">
    <font-awesome-icon class="absolute top-2 right-2" :icon="faTrashCan"/>
    <p class="max-w-[200px] text-black">{{ productItem.name }}</p>
    <div>
      <p>{{ formatCurrency(productItem.price) }}</p>

      <div class="flex">
        <div>
          <button @click="() => productItem.quantity--">-</button>
          {{ productItem.quantity }}
          <button @click="() => productItem.quantity++">+</button>
        </div>
        <div class="flex justify-between">
          <p>Total:</p>
          <strong>{{ formatCurrency(productItem.price * productItem.quantity) }}</strong>
        </div>
      </div>
    </div>
  </div>
</article>
</template>

<style scoped>

</style>