<script setup lang="ts">

import {faCartPlus} from "@fortawesome/free-solid-svg-icons";

const props = defineProps({
  productData: {
    type: Object,
    required: true,
  },
})

console.log('productos', props.productData)


</script>

<template>
  <el-card class="w-full max-w-[300px] h-[320px] place-self-center" v-for="product in props.productData" :key="product.PKID">
    <div class="bg-[#f5f5f5] grid w-full h-[200px]">
      <el-image class="w-1/2 m-auto"
                src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736226782/ace-detergente-x-4-kg-petalos-florales__1___1_-removebg-preview_viyift.png"
                alt="img"/>
<!--      <el-image class="w-[60%] absolute top-0 left-0" src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736265159/116656__1_-removebg-preview_eqztid.png" alt="img ace"/>-->
    </div>
    <div class="pt-2 px-4 flex flex-col h-[120px]">
      <p class="flex-1 text-sm font-bold">{{ product.Nombre }}</p>
      <div class="flex h-20  justify-between items-center w-full">
        <ul>
          <li>Precio:<br> <strong class="font-extrabold">S/
            {{ product.PrecioUnidadBase }}
          </strong></li>
        </ul>
        <button class="bg-[#2c00d5] w-[40px] h-[40px] rounded-full grid">
          <font-awesome-icon class="text-white m-auto" :icon="faCartPlus" />
        </button>
      </div>
    </div>
  </el-card>

</template>

<style>
.el-card {
  border-radius: 15px;
}

.el-card__body {
  padding: 0;
}

</style>