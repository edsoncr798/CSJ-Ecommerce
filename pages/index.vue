<script setup lang="ts">
import videoHome from '@/static/videos/PORTADA AMAZÓNICA CSJ2025.mp4'
import SaleSeason from "@/components/home/components/saleSeason.vue";
import {faWhatsappSquare} from "@fortawesome/free-brands-svg-icons";
import {generateWhatsAppLink} from "@/composables/utils";

</script>

<template>
  <div class="w-full mt-10">
    <section class="w-full">
      <el-carousel :motion-blur="true" height="100vh" :autoplay="false" :loop="true">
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
                      src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736803692/ALICORP_WEB_t9ff7k.png"/>
            <button @click="generateWhatsAppLink" class="slide-btn_info">
              <font-awesome-icon  style="color: springgreen; font-size: 30px" :icon="faWhatsappSquare"/>
              Información
            </button>
          </div>

          <div class="item-slide2">
            <el-image class="slide2_img1" src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736803699/YICHANG_WEB_njkvpv.png"/>
            <button @click="generateWhatsAppLink" class="slide-btn_info">
              <font-awesome-icon  style="color: springgreen; font-size: 30px" :icon="faWhatsappSquare"/>
              Información
            </button>
          </div>
          <div class="item-slide2">
            <el-image class="slide2_img1" src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736803676/AMARAS_WEB_ptbble.png"/>
            <button @click="generateWhatsAppLink" class="slide-btn_info">
              <font-awesome-icon  style="color: springgreen; font-size: 30px" :icon="faWhatsappSquare"/>
              Información
            </button>
          </div>
        </el-carousel-item>
        <el-carousel-item class="slider3">
          <div class="item-slide2">
            <el-image class="slide2_img1"
                      src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736803690/MOLITALIA_WEB_qkukun.png"/>
            <button @click="generateWhatsAppLink" class="slide-btn_info">
              <font-awesome-icon  style="color: springgreen; font-size: 30px" :icon="faWhatsappSquare"/>
              Información
            </button>
          </div>
          <div class="item-slide2">
            <el-image class="slide2_img1" src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736803708/DOFFI_WEB_gdvymb.png"/>
            <button @click="generateWhatsAppLink" class="slide-btn_info">
              <font-awesome-icon  style="color: springgreen; font-size: 30px" :icon="faWhatsappSquare"/>
              Información
            </button>
          </div>
          <div class="item-slide2">
            <el-image class="slide2_img1" src="https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736803649/ELITE_WEB_iwrmkm.png"/>
            <button @click="generateWhatsAppLink" class="slide-btn_info">
              <font-awesome-icon  style="color: springgreen; font-size: 30px" :icon="faWhatsappSquare"/>
              Información
            </button>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>
    <sale-season/>
  </div>
</template>

<style scoped>

.item-slide2{
  position: relative;
}

.slide2_img1{
  transition: .5s;
}

.slide-btn_info{
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
  transition: .5s;
  background: rgba(255, 255, 255, 0.66);
  position: absolute;
  opacity: 0;
  font-size: 20px;
  padding: 5px;
  backdrop-filter: blur(30px);
  box-shadow: 0 0 30px rgba(227, 228, 237, 0.37);
  border: 2px solid rgba(255, 255, 255, 0.18);
}

.item-slide2:hover .slide2_img1{
  filter: blur(1px);
  transition: 1s;
}

.item-slide2:hover button{
  opacity: 1;
  transition: 1s;
}

button:hover{
  background: white;
  transition: .5s;
}

.slider2, .slider3 {
  background: url("https://res.cloudinary.com/dgqr7wcwy/image/upload/v1736802885/FRANJA_DE_FONDO_SLIDER_f63cxm.png") no-repeat center;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-slide2:nth-child(1), .item-slide2:nth-child(2), .item-slide2:nth-child(3) {
  flex-grow: 1;
  cursor: pointer;
  border-radius: 20px;
  padding: 30px;
  width:200px;
}

.item-slide3:nth-child(1), .item-slide3:nth-child(2), .item-slide3:nth-child(3) {
  flex-grow: 1;
  border-radius: 20px;
  padding: 30px;
  width:200px;
}

</style>