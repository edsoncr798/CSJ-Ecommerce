<script setup lang="ts">
import logo from '@/static/images/PNG/LOGOTIPO AL MARGEN.png'
</script>

<template>
<footer class="border-[1px] border-[#FFDB00] gap-10 mb-1 w-full gap-20 flex justify-between items-center p-5 h-[200px]">
  <el-image :src="logo" class="w-[10%]"/>
  <div class="container no-underline list-none decoration-none text-white flex justify-around">
    <div>
      <p class="text-[#FFDB00]">Menu</p>
      <u class="no-underline text-sm">
        <li>Inicio</li>
        <li>Acerca de</li>
        <li>Tienda</li>
        <li>Blog</li>
      </u>
    </div>
    <div>
      <p class="text-[#FFDB00]">Politicas</p>
      <u class="no-underline text-sm">
        <li>FAQ</li>
        <li>Politica de la Tienda</li>
        <li>Envio y Devoluciones</li>
      </u>
    </div>
    <div>
      <p class="text-[#FFDB00]">Contacto</p>
      <u class="no-underline text-sm">
        <li>982 605 288</li>
        <li>AV. Freyre, Iquitos-Peru</li>
      </u>
    </div>
  </div>
</footer>
</template>

<style scoped>

</style>