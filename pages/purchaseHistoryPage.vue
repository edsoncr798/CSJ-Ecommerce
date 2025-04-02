<script setup lang="ts">
definePageMeta({
  middleware: ['auth']
});

const PurchaseHistoryContent = defineAsyncComponent(() => import('@/components/purchases/PurchaseHistoryContent.vue'));
</script>

<template>
  <section class="w-full min-h-screen bg-gray-50 py-8">
    <purchase-history-content />
  </section>
</template>
