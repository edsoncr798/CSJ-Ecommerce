<script setup lang="ts">
const registerForm = defineAsyncComponent(() => import('@/components/auth/components/RegisterForm.vue'));
const mobileRegister = defineAsyncComponent(() => import('@/components/auth/components/MobileRegisterForm.vue'));
</script>

<template>


  <section class="modal-overlay">
    <div class="block md:hidden  mx-auto">
      <mobile-register />  
    </div>

    <div class="hidden md:block">
      <register-form />
    </div>
  </section>
</template>

<style></style>