<script setup lang="ts">

const HelpContent = defineAsyncComponent(() => import('@/components/help/helpContent.vue'));
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-12">
    <div class="container mx-auto px-4">
      <h1 class="text-4xl font-bold text-center text-gray-900 mb-8">Centro de Ayuda</h1>
      <HelpContent />
    </div>
  </div>
</template>