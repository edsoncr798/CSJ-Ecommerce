<script setup lang="ts">

const suppliersImages = [
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/UNION_DISTRIBUIDORA_INTERNACIONAL_S.A._-_UNDINTER_numjxf.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/SOFTYS_PER%C3%9A_S.A.C_ghzxxc.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408500/PHILIP_MORRIS_PERU_S.A_ddymcd.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/PAPELERA_REYES_S.A.C_lnn74c.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/MOLITALIA_S.A_oqdtx1.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/LAKASA_PERU_S.A_oo1eny.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/PERUFARMA_gqeerf.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/INDUSTRIAS_DEL_ESPINO_S.A_a9ocpn.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/NESTLE_PERU_S.A_cop7a0.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/baner_PERUFARMA_SA_wilq2g.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/CLOROX_rjjgrq.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/G.W.YICHANG_CIA_S.A_ge51xk.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408497/AGROINDUSTRIAS_OLEAGINOSAS_DEL_PERU_SA_kngmrh.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408497/JOHNSON_JOHNSON_DEL_PERU_S.A_ykbzek.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408497/ALICORP_pagwbn.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408497/COLGATE_PALMOLIVE_tdfmbd.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1756484871/laive-banner_xxgj4p.jpg',

]

// Dividir las imágenes en dos grupos para las dos filas
const firstRow = suppliersImages.slice(0, Math.ceil(suppliersImages.length / 2));
const secondRow = suppliersImages.slice(Math.ceil(suppliersImages.length / 2));
</script>

<template>
  <section class="w-full border-t-[1px] bg-white py-10">
    <h1 class="text-[#FFDB00] mb-10 mt-5 font-bold text-center text-[32px] md:text-[40px] lg:text-[46px]">
      Nuestros Proveedores
    </h1>
    <div class="suppliers-container">
      <!-- Primera fila de logos -->
      <div class="logos-slide">
        <div class="logos-slide-track">
          <div v-for="(image, i) in firstRow" :key="i" class="logo-slide">
            <el-image :src="image" class="logo-image"/>
          </div>
          <!-- Duplicar las imágenes para el efecto infinito -->
          <div v-for="(image, i) in firstRow" :key="`duplicate-${i}`" class="logo-slide">
            <el-image :src="image" class="logo-image"/>
          </div>
        </div>
      </div>

      <!-- Segunda fila de logos (dirección opuesta) -->
      <div class="logos-slide reverse">
        <div class="logos-slide-track">
          <div v-for="(image, i) in secondRow" :key="i" class="logo-slide">
            <el-image :src="image" class="logo-image"/>
          </div>
          <!-- Duplicar las imágenes para el efecto infinito -->
          <div v-for="(image, i) in secondRow" :key="`duplicate-${i}`" class="logo-slide">
            <el-image :src="image" class="logo-image"/>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.suppliers-container {
  width: 100%;
  overflow: hidden;
  padding: 20px 0;
  background: white;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.logos-slide {
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 20px 0;
}

.logos-slide-track {
  display: flex;
  animation: scroll 30s linear infinite;
  width: calc(200px * 20);
}

.reverse .logos-slide-track {
  animation: scroll-reverse 30s linear infinite;
}

.logo-slide {
  width: 200px;
  padding: 0 20px;
  flex-shrink: 0;
}

.logo-image {
  width: 100%;
  height: 100px;
  object-fit: contain;
  transition: all 0.3s ease;
  filter: grayscale(100%);
}

.logo-image:hover {
  filter: grayscale(0%);
  transform: scale(1.1);
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.4);
}

@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(calc(-200px * 10));
  }
}

@keyframes scroll-reverse {
  0% {
    transform: translateX(calc(-200px * 10));
  }
  100% {
    transform: translateX(0);
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .logo-slide {
    width: 150px;
  }
  
  .logos-slide-track {
    width: calc(150px * 20);
  }
  
  .logo-image {
    height: 80px;
    border-radius: 8px;
   filter: grayscale(0%);
  }
  
  @keyframes scroll {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(calc(-150px * 10));
    }
  }
  
  @keyframes scroll-reverse {
    0% {
      transform: translateX(calc(-150px * 10));
    }
    100% {
      transform: translateX(0);
    }
  }
}
</style>