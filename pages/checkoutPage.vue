<script setup lang="ts">
import logoCsj  from '@/static/images/PNG/logoCSJ.png' 
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

definePageMeta({
  middleware: ['auth']
})
const mobileCheckout = defineAsyncComponent(() => import('@/components/checkOut/MobileCheckoutContent.vue'))
const checkoutContent = defineAsyncComponent( () => import('@/components/checkOut/checkoutContent.vue'))
</script>


<template>
    <mobile-checkout class="md:hidden"/>
    <section class="main hidden w-full bg-[#ffff] md:flex justify-center top-0 z-50 absolute">
        <header class="shadow w-full z-50 fixed h-[40px] bg-[#ffff]">
            <div class="w-[90%] mx-auto h-full flex justify-between items-center">
                <el-image @click="() => $router.push('/')" :src="logoCsj" class="w-[40px] cursor-pointer"/>
                <div class="flex items-center cursor-pointer gap-1 active-hover">
                    <font-awesome-icon :icon="faWhatsapp" class="text-green-500 bg-white" size="lg"/>
                    <p class="underline text-[12px] ">¿Necesitas ayuda?</p>
                </div>
            </div>
        </header>
        <checkoutContent />
    </section>
</template>

<style scoped>
.active-hover:hover p{
    text-decoration-line: none ;
    cursor: pointer;
}

</style>