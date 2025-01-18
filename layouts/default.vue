<script setup lang="ts">

import CustomHeader from "@/components/sharep/customHeader.vue";
import CustomFooter from "@/components/sharep/customFooter.vue";
</script>

<template>
  <div class="common-layout">
    <custom-header/>
    <el-main style="padding: 0">
      <slot/>
    </el-main>
    <custom-footer/>
  </div>
</template>

<style scoped>

</style>