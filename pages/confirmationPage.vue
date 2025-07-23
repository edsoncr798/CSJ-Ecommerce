<script setup lang="ts">
import profileStorage from '@/components/auth/profile.storage';
import { removeAllFromCart } from '@/components/cart/actions/cart_actions';
import cartStore from '@/components/cart/cart.store';
import { type IUserDB } from '@/module/intarfaces';
import { apiFetch } from '@/services/apiService'

const route = useRoute();
const router = useRouter();
const userId = computed(() => profileStorage.getUsers().uid);
const orderId = route.query.order_id || localStorage.getItem('order_id');
const transactionId = route.query.transaction_id  || localStorage.getItem('transaction_id');
const isLoading = ref(true);
const isSuccess = ref(false);
const errorMessage = ref('');

const api_url = `/payment/openpay/confirm?order_id=${orderId}&transaction_id=${transactionId}`

// Simula llamada al backend para confirmar el estado
const confirmPayment = async () => {
    try {
        const response = await apiFetch(api_url);

        if (response.success) {
            isSuccess.value = true
        } else {
            cartStore.setProductsActive();
            cartStore.setProcessingPayment(false);
            errorMessage.value = response.message || 'No se pudo confirmar el pago.'
        }
    } catch (error) {
        cartStore.setProductsActive();
        cartStore.setProcessingPayment(false);
        errorMessage.value = 'Error al verificar el estado del pago.'
    } finally {
        isLoading.value = false
    }
}

const handleClick = async () => {
    profileStorage.setRucData({} as IUserDB);
    localStorage.removeItem('order_id');
    localStorage.removeItem('transaction_id');
    await removeAllFromCart(userId.value);
    cartStore.setProcessingPayment(false);
    navigateTo('/purchaseHistoryPage')
}


onMounted(() => {
    if (!orderId ) {
        router.push('/')
        console.log('error de compra')
    } else {
        confirmPayment()
    }
})


</script>

<template>
    <div class="h-[calc(100vh-150px)] w-full bg-gradient-to-br from-white via-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div class="max-w-md w-full bg-white rounded-xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100">
            <div v-if="isLoading" class="text-center">
                <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p class="text-xl text-gray-700">Verificando pago...</p>
            </div>
            <div v-else>
                <div v-if="isSuccess" class="text-center">
                    <div class="mb-6">
                        <div class="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
                            <div class="absolute inset-0 bg-green-100 animate-pulse"></div>
                            <svg class="w-12 h-12 text-green-500 relative z-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <h1 class="text-3xl font-bold mb-4 text-gray-900">¡Pago confirmado!</h1>
                        <p class="text-lg mb-6 text-gray-600">Gracias por tu compra. Tu pedido ha sido procesado correctamente.</p>
                    </div>
                    <el-button 
                        @click="handleClick"
                        class="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center gap-2 mx-auto shadow-lg shadow-blue-100"
                    >
                        Ver mis compras
                    </el-button>
                </div>
                <div v-else class="text-center">
                    <div class="mb-6">
                        <div class="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
                            <div class="absolute inset-0 bg-red-100 animate-pulse"></div>
                            <svg class="w-12 h-12 text-red-500 relative z-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                                <path d="M15 9L9 15M9 9L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </div>
                        <h1 class="text-3xl font-bold mb-4 text-gray-900">Error al procesar el pago</h1>
                        <p class="text-lg mb-6 text-gray-600">{{ errorMessage }}</p>
                    </div>
                    <el-button 
                        @click="() => router.push('/checkoutPage')"
                        class="w-full md:w-auto px-8 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors duration-300 flex items-center justify-center gap-2 mx-auto shadow-lg shadow-gray-100"
                    >
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none">
                            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Volver a comprar
                    </el-button>
                </div>
            </div>
        </div>
    </div>
</template>