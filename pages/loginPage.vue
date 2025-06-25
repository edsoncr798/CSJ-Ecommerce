<script setup lang="ts">

const LoginForm = defineAsyncComponent( () => import("@/components/auth/components/LoginForm.vue"));

</script>

<template>
  <section class="modal-overlay">
    <login-form/>
  </section>
</template>

<style>

</style>