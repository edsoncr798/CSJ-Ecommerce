<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const CustomHeader = defineAsyncComponent(() => import("@/components/shared/customHeader.vue"));
const CustomFooter = defineAsyncComponent( () => import("@/components/shared/customFooter.vue"));
</script>

<template>
  <div class="common-layout">
    <custom-header/>
    <cart-component/>
    <el-main style="padding: 0;">
      <slot/>
    </el-main>
    <custom-footer />
  </div>
</template>

<style scoped>

</style>