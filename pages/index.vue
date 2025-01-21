<script setup lang="ts">
import videoHome from '@/static/videos/PORTADA AMAZÓNICA CSJ2025.mp4'
const SaleSeason = defineAsyncComponent(() => import("@/components/home/components/SaleSeason.vue"));
const Suppliers = defineAsyncComponent(() => import("@/components/home/components/OurSuppliers.vue"));

</script>

<template>
  <div class="w-full">
    <section class="w-full">
      <el-carousel :motion-blur="true" :interval="10000" height="100vh" :autoplay="true" :loop="true">
        <el-carousel-item>
          <video
              autoplay
              playsinline
              muted
              loop
              controls
              type="video/mp4"
              :src="videoHome"
              class="w-full"
          >
          </video>
        </el-carousel-item>
        <el-carousel-item style="width: 100%; height: 100% " class="slider2">
          <div class="item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736973919/NUTRICAN_MIMASKOT_MOLITALINA_EP_2_i8vtbm.jpg"/>
          </div>
        </el-carousel-item>
        <el-carousel-item class="slider3">
          <div class="item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736973908/PRODUCTOS_ELITE_Y_NOBLE_PARA_LA_APP_EPP_V2_dmqszv.jpg"/>
          </div>
        </el-carousel-item>
        <el-carousel-item class="slider3">
          <div class="item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736973906/PRODUCTOS_AMAR%C3%81S_PARA_LA_APP_EPP_V2_brf8fv.jpg"/>
          </div>
        </el-carousel-item>
        <el-carousel-item class="slider3">
          <div class="item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736973906/DOFFI_PARA_LA_APP_EP_2_gvrhiy.jpg"/>
          </div>
        </el-carousel-item>
        <el-carousel-item class="slider3">
          <div class="item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736973905/ALICORP_PARA_LA_APP_EP_2_orjzjw.jpg"/>
          </div>
        </el-carousel-item>
        <el-carousel-item class="slider3">
          <div class="item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736973899/YICHANG_PARA_LA_APP_EP_2_ztn7fh.jpg"/>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>
    <sale-season/>
    <Suppliers/>
  </div>
</template>

<style>

.el-carousel__arrow{
  width: 70px;
  height: 70px;
  border-radius: 50%;
  font-size: 50px;
}

.el-carousel__arrow:hover{
  backdrop-filter: blur(8px);
  box-shadow: 0 0 30px rgba(227, 228, 237, 0.37);
  border: 2px solid rgba(255, 255, 255, 0.18);
  transition: 1s;
}


.slider2, .slider3 {
  width: 100%;
}

</style>