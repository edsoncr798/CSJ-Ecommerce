<script setup lang="ts">
import logo from '@/static/images/PNG/logoCSJ.png'
import libro from '@/static/images/PNG/libro.png'
</script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-brand">
        <el-image :src="logo" class="footer-logo"/>
        <p class="footer-description">
          Comercializadora San Juan, tu socio confiable en productos de calidad.
        </p>
      </div>
      <div class="footer-links">
        <div class="footer-section">
          <p class="footer-title">Menu</p>
          <ul class="footer-list">
            <li>
              <NuxtLink to="/">Inicio</NuxtLink>
            </li>
            <li>Acerca de</li>
          </ul>
        </div>
        <div class="footer-section">
          <p class="footer-title">Politicas</p>
          <ul class="footer-list">
            <li>
              <NuxtLink to="https://www.comsanjuan.com/Privacidad/PoliticaPrivacidad.html" target="blank">
                Politica de privacidad
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div class="footer-section">
          <p class="footer-title">Contacto</p>
          <ul class="footer-list">
            <li>965 877 767</li>
            <li>AV. Freyre, Iquitos-Peru</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="flex flex-col md:flex-row justify-center items-center gap-4 mb-4">
        <a href="https://librorec.comsanjuan.com/" target="_blank" class="flex items-center gap-2 text-gray-300 hover:text-[#FFDB00] transition-colors duration-300">
          <img :src="libro" alt="Libro de Reclamaciones" class="w-6 h-6"/>
          Libro de Reclamaciones
        </a>
      </div>
      <p>© 2025 Comercializadora San Juan. Todos los derechos reservados.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  @apply w-full bg-transparent border-t border-gray-700;
}

.footer-content {
  @apply max-w-7xl mx-auto py-12 px-6 lg:px-8 
         grid grid-cols-1 lg:grid-cols-12 gap-8;
}

.footer-brand {
  @apply lg:col-span-4 flex flex-col items-center lg:items-start gap-4;
}

.footer-logo {
  @apply w-[150px] lg:w-[200px] transition-transform duration-300 hover:scale-105;
}

.footer-description {
  @apply text-gray-300 text-sm text-center lg:text-left max-w-xs;
}

.footer-links {
  @apply lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12;
}

.footer-section {
  @apply flex flex-col items-center lg:items-start;
}

.footer-title {
  @apply text-[#FFDB00] font-semibold text-lg mb-4 
         relative after:content-[''] after:absolute after:bottom-[-8px] 
         after:left-0 after:w-12 after:h-[2px] after:bg-[#FFDB00];
}

.footer-list {
  @apply list-none p-0 m-0 flex flex-col items-center lg:items-start gap-2;
}

.footer-list li {
  @apply text-gray-300 hover:text-[#FFDB00] transition-colors duration-300 
         cursor-pointer text-sm lg:text-base;
}

.footer-bottom {
  @apply border-t border-gray-700 py-6 px-6 lg:px-8;
}

.footer-bottom p {
  @apply text-center text-gray-400 text-sm;
}

@screen lg {
  .footer-content {
    @apply items-start;
  }
  
  .footer-section {
    @apply items-start;
  }
  
  .footer-list {
    @apply items-start;
  }
}
</style>