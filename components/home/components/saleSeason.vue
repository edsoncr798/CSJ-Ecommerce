<script setup lang="ts">

import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {faWhatsapp} from "@fortawesome/free-brands-svg-icons";

const goToWhatsapp = () => {
  const message = `Hola, quiero mas información`;
  const url = `https://wa.me/+51982605288?text=${encodeURIComponent(message)}`;
  return window.open(url, '_blank');
}

</script>

<template>
  <section class="w-full h-screen pt-36 bg-[#0c172b]">
    <article class="max-[80%] w-[90%] mx-auto">

      <div class="mx-auto w-[950px] text-white">
        <h2 class="text-[#FFDB00] font-bold self-center text-start text-[46pt]">
          ¡Empezamos el 2025 con fuerza!
        </h2>
        <h3 class="text-[24pt]">
          ¿Estás pensando en abrir tu negocio o ya tienes uno y no sabes dónde comprar tus productos al mejor precio?
        </h3>
        <p class="text-white text-[20pt] mt-5">
          En Comercializadora San Juan te ofrecemos la mejor variedad de productos masivos a precios competitivos para
          hacer crecer tu negocio. ¡Contáctanos y conoce nuestras ofertas especiales!
        </p>
        <div class="btn-info mt-5 w-full">
          <div class="btn-content max-w-max">
            <el-button size="large" round @click="goToWhatsapp">
              <font-awesome-icon class="text-xl" :icon="faWhatsapp"/>
              Mas Información
            </el-button>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>

<style>

.btn-info .el-button{
  font-size: 20px;
  border: #FFDB00 solid 2px;
  color: #ffffff !important;
  background: none !important;
  height: 50px;
}

.btn-content:hover .el-button{
  backdrop-filter: blur(8px);
  box-shadow: 0 0 30px rgba(227, 228, 237, 0.37);
  border: 2px solid rgba(255, 255, 255, 0.18);
  transition: 1s;
}

</style>