<script setup lang="ts">
import profileStorage from '@/components/auth/profile.storage';
//import { confirmOrder } from '../actions/createOrder';
import checkStore from '../check.store';
import { removeAllFromCart } from '@/components/cart/actions/cart_actions';
import { ElMessage } from 'element-plus';
import { CircleCheckFilled } from '@element-plus/icons-vue';

const userId = computed(() => profileStorage.getUsers().uid);

interface Props {
    order_id: number;
}

const isMobile = ref(false);

const checkIsMobile = () => {
    isMobile.value = window.innerWidth < 768;
}

onMounted(() => {
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile)
});

onUnmounted(() => {
  window.removeEventListener('resize', checkIsMobile);
});



const props = defineProps<Props>();
console.log('order_id del Cp:', props.order_id);
const isCloseModal = computed({
    get: () => checkStore.getIsOpenModalConfirmOrder(),
    set: (value) => checkStore.setIsOpenModalConfirmOrder(value)
});


const handleClick = async () => {
    isCloseModal.value = false;
    //await confirmOrder(props.order_id);
    await removeAllFromCart(userId.value);
    ElMessage({
        message: '¡Pedido confirmado exitosamente!',
        type: 'success',
        duration: 2000,
    });
    navigateTo('/purchaseHistoryPage');
};
</script>

<template>
    <el-dialog
        :show-close="false"
        :before-close="() => false"
        :close-on-click-modal="false" 
        :close-on-press-escape="false"
        v-model="isCloseModal"
        :fullscreen="isMobile"
        class="max-w-md flex flex-col items-center justify-center"
    >
    <div class="flex flex-col items-center justify-center">
        <CircleCheckFilled class="text-green-500 w-1/2" />
        <h2 class="text-[#333] text-2xl font-bold mt-2">¡Pedido confirmado!</h2>
    </div>

        <div class="text-center">
            <p class="text-[0.875rem] text-[#666] mt-[8px]">Pedido <strong>#{{ order_id }}</strong></p>
            <p class="text-[1rem] text-[#444] leading-6 mb-6">
                Tu orden ha sido registrada exitosamente.<br />
                El pago se realizará al momento de la entrega.<br />
                ¡Gracias por tu compra!
            </p>

            <el-button type="primary" size="large" round class="action-button" @click="handleClick">
                Ver historial de pedidos
            </el-button>
        </div>
    </el-dialog>
</template>

<style scoped>
</style>