<script setup lang="ts">

const productsContent = defineAsyncComponent(() => import('@/components/products/productsContent.vue'));

</script>

<template>
  <section class="w-full">
    <products-content/>
  </section>
</template>

<style scoped>

</style>