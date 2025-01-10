<script setup lang="ts">
const registerForm = defineAsyncComponent(() => import('@/components/auth/components/RegisterForm.vue'));

</script>

<template>
  <section class="modal-overlay overflow-auto">
    <register-form/>
  </section>
</template>

<style>
</style>