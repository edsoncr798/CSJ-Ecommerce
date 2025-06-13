<script setup lang="ts">
import cartStore from '../cart.store';
import { formatCurrency } from '@/composables/utils';
import logoSanjuan from '@/static/images/PNG/logoCSJ.png';

const productCartInfo = defineAsyncComponent(() => import('@/components/cart/components/ProductCartInfo.vue'))
const mobileCartDetails = defineAsyncComponent(() => import('@/components/cart/components/MobileCartDetails.vue'))
const totalPrice = computed(() => cartStore.getTotalPrice());
const productCart = computed(() => cartStore.getCartProducts());

</script>

<template>
  <!-- Vista móvil -->
  <mobile-cart-details class="md:hidden" />

  <!-- Vista desktop -->
  <article class="h-screen w-[80%] mx-auto gap-5 mt-1 flex">
        <div class="w-[60%]">
            <div class="bg-[#1679e252] p-4 rounded-md flex items-center gap-5">
                <el-image
                    class="w-[70px]" 
                    :src="logoSanjuan" 
                    alt="imagen"/>
                <h1 class="text-3xl">Carro de compras</h1>
            </div>
            <div class="scroll-hidden">
                <product-cart-info v-for="(product, i) in productCart" :key="i" :productItem="product" />
            </div>
        </div>
        <div class="bg-[#1679e21b] w-[40%] flex flex-col rounded-md">
            <h1 class="p-4 text-3xl">Resumen</h1>
            <ul class="p-4">
                <li class="text-[#707070] flex justify-between"><p>Subtotal</p> <p>{{ formatCurrency(totalPrice) }}</p></li>
                <li class="text-[#707070] pb-2 border-b-[1px] border-[#e0e0e0] flex justify-between"><p>Envio</p><p>Gratis</p></li>
                <p
                    v-if="totalPrice < 50" 
                    class="text-yellow-500 text-sm"
                >
                    Estimado cliente el monto minimo de venta es 50 soles.
                </p>
                <li class="mt-2 flex justify-between font-semibold"><p>Total normal</p><p>{{ formatCurrency(totalPrice) }}</p></li>
            </ul>
            <div
                :class="totalPrice <= 50 ? '': 'btn_by'" 
                class="px-4"
            >
                <el-button 
                    :disabled="totalPrice <= 50"
                    size="large"
                    @click="() => $router.push('/checkoutPage')" 
                    class="w-full"
                    type="primary"
                    round
                >
                    Comprar
                </el-button>
            </div>
            <p
                @click="() => $router.push('/products?filter=all')" 
                class="text-[#1554db] mt-2 cursor-pointer text-center underline">
                Continuar comprando
            </p>
        </div>        
    </article>
</template>

<style>
.btn_by .el-button{
    transition: 1s;
    color: aliceblue;
    border: none;
    background: #1554db;
}
.btn_by .el-button:hover {
  background: #2f58ae;
  transition: 1s;
}


.scroll-hidden{
    overflow: auto;
    margin-top: 16px;
    height: calc(100vh - 150px);
}

.scroll-hidden::-webkit-scrollbar {
    scrollbar-width: none;
}
</style>