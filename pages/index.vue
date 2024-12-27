<script setup lang="ts">
import videoHome from '@/static/videos/AMAZONIA 4K CSAN JUAN.mp4'

</script>

<template>
  <div class="w-full">
    <section class=" w-full h-screen">
      <video
          type="video/mp4"
          autoplay
          controls
          :src="videoHome"
          class="w-full p-0 m-0 h-screen">
      </video>
    </section>

  </div>
</template>

<style scoped>

</style>