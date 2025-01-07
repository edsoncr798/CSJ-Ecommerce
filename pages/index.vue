<script setup lang="ts">
import videoHome from '@/static/videos/AMAZONIA 4K CSAN JUAN.mp4'
import SaleSeason from "@/components/home/components/saleSeason.vue";

</script>

<template>
  <div class="w-full mt-10">
    <section class="w-full h-screen">
      <video
          type="video/mp4"
          autoplay
          playsinline
          muted
          loop
          controls
          :src="videoHome"
          class="w-full">
      </video>
    </section>
    <sale-season/>
  </div>
</template>

<style scoped>

</style>