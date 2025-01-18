<script setup lang="ts">
import imgStorage from '@/static/images/JPG/img-storage.jpg'

const goToWhatsapp = () => {
  const message = `Hola, quiero mas información`;
  const url = `https://wa.me/+51982605288?text=${encodeURIComponent(message)}`;
  return window.open(url, '_blank');
}

</script>

<template>
  <section class="w-full border-t-[1px] border-[#FFDB00] mt-10 bg-[#0c172b]">
    <article class="flex w-full gap-4">
      <div class="w-[30%] pl-5">
        <h1 class="text-[#FFDB00] text-[46px]">Importante</h1>
        <p class="text-[18px] text-white">
          En Comercializadora San Juan, nuestra prioridad es ofrecerte productos de la más alta calidad y en condiciones
          óptimas. Para garantizar que cada artículo mantenga sus propiedades intactas, contamos con almacenes
          especializados diseñados específicamente para cada tipo de producto.
          <br>
          <br>
          ​Nuestros espacios de almacenamiento están adaptados para controlar factores como la temperatura, humedad y
          ventilación necesarios para conservar la frescura, seguridad y durabilidad de los productos que ofrecemos. Desde
          alimentos hasta materiales delicados, cada categoría de productos recibe el trato adecuado para asegurarnos de
          que lleguen a ti en excelentes condiciones y con todas sus propiedades originales.
        </p>
        <div class="btn-info mt-5 w-full">
          <div class="btn-content max-w-max">
            <el-button size="large" round @click="goToWhatsapp">
              Mas Información
            </el-button>
          </div>
        </div>
      </div>
      <div class="w-[70%]">
        <el-image :src="imgStorage" />
      </div>
    </article>
  </section>
</template>

<style>

</style>