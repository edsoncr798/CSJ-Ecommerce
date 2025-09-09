<script setup lang="ts">
import videoHome from '@/static/videos/VIDEO 4K INTRO CSJ.mp4';
const SaleSeason = defineAsyncComponent(() => import("@/components/home/components/SaleSeason.vue"));
const Suppliers = defineAsyncComponent(() => import("@/components/home/components/OurSuppliers.vue"));

// Altura responsive del carousel
const screenHeight = computed(() => {
  if (process.client) {
    return window.innerWidth <= 768 ? '50vh' : '100vh';
  }
  return '100vh';
});
</script>

<template>
  <div class="w-full">
    <section class="w-full carousel-container">
      <el-carousel 
        :motion-blur="true" 
        :interval="21000" 
        :height="screenHeight" 
        :autoplay="true" 
        indicator-position="none"
        :loop="true">
        <el-carousel-item class="carousel-item">
          <video
              autoplay
              playsinline
              muted
              loop
              controls
              type="video/mp4"
              :src="videoHome"
              class="w-full h-full object-cover"
          >
          </video>
        </el-carousel-item>
        
        <!-- Aplicar la misma estructura a todos los items -->
          <el-carousel-item class="carousel-item">
          <div class="carousel-content">
            <el-image 
              class="h-full carousel-image"
              src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1757435088/live-banner-2_fo1eqi.jpg"
              fit="cover"
            />
          </div>
        </el-carousel-item>
        <el-carousel-item class="carousel-item">
          <div class="carousel-content">
            <el-image 
              class="h-full carousel-image"
              src="https://res.cloudinary.com/dtenasiya/image/upload/v1749921645/4_dvweqm.jpg"
              fit="cover"
            />
          </div>
        </el-carousel-item>
        <el-carousel-item class="slider3">
          <div class="h-full item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dtenasiya/image/upload/v1749921644/1_c5rvfu.jpg"/>
          </div>
        </el-carousel-item>
        <el-carousel-item class="slider3">
          <div class="h-full item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dtenasiya/image/upload/v1749921643/5_hkslbd.jpg"/>
          </div>
        </el-carousel-item>
        <el-carousel-item class="slider3">
          <div class="h-full item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dtenasiya/image/upload/v1749921642/3_oeuumv.jpg"/>
          </div>
        </el-carousel-item>
        <!-- <el-carousel-item class="slider3">
          <div class="h-full item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dgqr7wcwy/image/uploa"/>
          </div>
        </el-carousel-item> -->
        <el-carousel-item class="slider3">
          <div class="h-full item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dtenasiya/image/upload/v1749921646/2_rypser.jpg"/>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>
    <sale-season/>
    <Suppliers/>
  </div>
</template>

<style>
/* Estilos base del carousel */
.carousel-container {
  position: relative;
  width: 100%;
}

/* Asegurar que todos los items del carousel tengan la misma altura */
.carousel-item {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.carousel-content {
  width: 100%;
  height: 100%;
  position: relative;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

image.el-image__inner {
  height: 100%!important;
}

div el-carousel__item is-active is-animating slider3 {
  height: 100%!important;
}

/* Centrar los botones de navegación verticalmente */
.el-carousel__arrow {
  @apply w-12 h-12 md:w-16 md:h-16 lg:w-[70px] lg:h-[70px] rounded-full;
  font-size: 24px;
  @apply md:text-3xl lg:text-[50px];
  top: 50% !important;
  transform: translateY(-50%) !important;
}

.el-carousel__arrow--left {
  left: 15px !important;
}

.el-carousel__arrow--right {
  right: 15px !important;
}

.el-carousel__arrow:hover {
  backdrop-filter: blur(8px);
  box-shadow: 0 0 30px rgba(227, 228, 237, 0.37);
  border: 2px solid rgba(255, 255, 255, 0.18);
  transition: 1s;
}

@media (max-width: 768px) {
  .el-carousel {
    height: 50vh !important;
  }
  
  .el-carousel__arrow {
    transform: translateY(-50%) scale(0.8) !important;
  }
}

@media (max-width: 480px) {
  .el-carousel {
    height: 40vh !important;
  }
  
  .el-carousel__arrow {
    transform: translateY(-50%) scale(0.6) !important;
  }
}
</style>