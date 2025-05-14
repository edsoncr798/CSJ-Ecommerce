<script setup lang="ts">
import profileStorage from '@/components/auth/profile.storage';
import { removeAllFromCart } from '@/components/cart/actions/cart_actions';
import { type IUserDB } from '@/module/intarfaces';
import { apiFetch } from '@/services/apiService'

const route = useRoute();
const router = useRouter();
const userId = computed(() => profileStorage.getUsers().uid)
const orderId = route.query.order_id || localStorage.getItem('order_id')
const transactionId = route.query.transaction_id  || localStorage.getItem('transaction_id')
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
            errorMessage.value = response.message || 'No se pudo confirmar el pago.'
        }
    } catch (error) {
        errorMessage.value = 'Error al verificar el estado del pago.'
    } finally {
        isLoading.value = false
    }
}

const handleClick = async () => {
    profileStorage.setRucData({} as IUserDB);
    localStorage.removeItem('order_id');
    localStorage.removeItem('transaction_id');
    await removeAllFromCart(userId.value)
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
    <div class="h-screen w-full bg-[#001e4c] flex items-center justify-center text-white">
        <div v-if="isLoading">Verificando pago...</div>
        <div v-else>
            <div v-if="isSuccess" class="text-center">
                <h1 class="text-3xl font-bold mb-2">✅ ¡Pago confirmado!</h1>
                <p class="text-lg">Gracias por tu compra. Tu pedido ha sido procesado correctamente.</p>
                <el-button @click="handleClick">Aceptar</el-button>
            </div>
            <div v-else class="text-center">
                <h1 class="text-3xl font-bold mb-2">❌ Error al procesar el pago</h1>
                <p class="text-lg">{{ errorMessage }}</p>
                <el-button @click="() => router.push('/')" class="mt-4 bg-[#FFDB00] text-black">
                    Volver al inicio
                </el-button>
            </div>
        </div>
    </div>


</template>