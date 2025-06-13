<script setup lang="ts">

const goToWhatsapp = () => {
  const message = `Hola, quiero mas información`;
  const url = `https://wa.me/+51982605288?text=${encodeURIComponent(message)}`;
  return window.open(url, '_blank');
}

</script>

<template>
  <section class="w-full py-12 md:py-24 lg:py-36">
    <article class="w-[90%] mx-auto">
      <div class="mx-auto max-w-[950px] text-white px-4 md:px-6 lg:px-0">
        <h2 class="text-[#FFDB00] font-bold self-center text-start text-[28px] md:text-[36px] lg:text-[46px] leading-tight">
          ¡Empezamos el 2025 con fuerza!
        </h2>
        <h3 class="text-[18px] md:text-[20px] lg:text-[24px] mt-4 md:mt-6">
          ¿Estás pensando en abrir tu negocio o ya tienes uno y no sabes dónde comprar tus productos al mejor precio?
        </h3>
        <p class="text-white text-[16px] md:text-[17px] lg:text-[18px] max-w-[700px] mt-4 md:mt-5">
          En Comercializadora San Juan te ofrecemos la mejor variedad de productos masivos a precios competitivos para
          hacer crecer tu negocio. ¡Contáctanos y conoce nuestras ofertas especiales!
        </p>
        <div class="btn-info mt-4 md:mt-5 w-full">
          <div class="btn-content max-w-max">
            <el-button size="large" round @click="goToWhatsapp" class="responsive-button">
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
  font-size: 16px;
  border: #FFDB00 solid 2px;
  color: #ffffff !important;
  background: none !important;
  height: 45px;
  padding: 0 1.5rem;
}

@media (min-width: 768px) {
  .btn-info .el-button {
    font-size: 18px;
    height: 48px;
    padding: 0 2rem;
  }
}

@media (min-width: 1024px) {
  .btn-info .el-button {
    font-size: 20px;
    height: 50px;
    padding: 0 2.5rem;
  }
}

.btn-content:hover .el-button{
  backdrop-filter: blur(8px);
  box-shadow: 0 0 30px rgba(227, 228, 237, 0.37);
  border: 2px solid rgba(255, 255, 255, 0.18);
  transition: 1s;
}

/* Ajustes adicionales para dispositivos móviles */
@media (max-width: 640px) {
  .btn-info .el-button {
    min-width: 160px;
  }
}
</style>