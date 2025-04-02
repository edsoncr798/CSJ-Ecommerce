<script setup lang="ts">

definePageMeta({
    middleware: ['auth']
})

const cartDetails = defineAsyncComponent( ()=> import('@/components/cart/components/CartDetails.vue'))

</script>

<template>
    <section class="w-full top-0 z-50 fixed h-full bg-white">
        <cart-details />
    </section>
</template>