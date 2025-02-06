<script setup lang="ts">

import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {faTrashCan} from "@fortawesome/free-solid-svg-icons";
</script>

<template>
<article class="w-full flex gap-1 py-2 border-b border-gray-200">
  <div class="bg-white w-[100px] h-[100px]">
    <el-image src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737060865/csj-productImages/052054.jpg" alt="cart-info-img" />
  </div>
  <div class="relative flex-1">
    <font-awesome-icon class="absolute top-2 right-2" :icon="faTrashCan"/>
    <p class="max-w-[200px]">titulo o descripcion asd asd del producto</p>
    <div>

    </div>
  </div>
</article>
</template>

<style scoped>

</style>