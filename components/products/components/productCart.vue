<script setup lang="ts">

import {faCartPlus} from "@fortawesome/free-solid-svg-icons";
const router = useRouter();

const props = defineProps({
  productData: {
    type: Object,
    required: true,
  },
})

console.log('productos', props.productData)

const goToProductDetails = async (productId: string) => {
  await router.push(`/products/${productId}`);
}


</script>

<template>
  <el-card class="w-full max-w-[300px] h-[420px] place-self-center" v-for="product in props.productData"
           :key="product.PKID">
    <div class="bg-[#f5f5f5] grid w-full h-[300px] cursor-pointer relative">
      <el-button size="default" type="primary" plain class="absolute left-3 top-3 z-40">Disponible</el-button>
      <el-image @click="goToProductDetails(product.Id)" class="w-[65%] m-auto"
                src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736226782/ace-detergente-x-4-kg-petalos-florales__1___1_-removebg-preview_viyift.png"
                alt="img"/>
      <!--      <el-image class="w-[60%] absolute top-0 left-0" src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736265159/116656__1_-removebg-preview_eqztid.png" alt="img ace"/>-->
    </div>
    <div class="pt-2 px-4 flex flex-col h-[120px]">
      <p class="flex-1 text-sm font-extrabold">{{ product.Nombre }}</p>
      <div class="flex h-20  justify-between items-center w-full">
        <ul>
          <li class="font-thin text-slate-300 text-sm">Precio:<br>
            <strong class="text-lg text-black font-extrabold">S/
              {{ product.PrecioUnidadBase }}
            </strong>
            <span class="text-slate-500"> X {{ product.UnidadBase }}</span>
          </li>
        </ul>
        <el-tooltip placement="top" effect="light" content="Agregar producto">
          <button class="bg-[#2c00d5] w-[40px] h-[40px] rounded-xl grid">
            <font-awesome-icon class="text-white m-auto" :icon="faCartPlus"/>
          </button>
        </el-tooltip>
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