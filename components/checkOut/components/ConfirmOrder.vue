<script setup lang="ts">
import profileStorage from '@/components/auth/profile.storage';
import { confirmOrder } from '../actions/createOrder';
import checkStore from '../check.store';
import { removeAllFromCart } from '@/components/cart/actions/cart_actions';
import { ElMessage } from 'element-plus';
import { CircleCheckFilled } from '@element-plus/icons-vue';

const userId = computed(() => profileStorage.getUsers().uid);

interface Props {
    order_id: number;
}

const props = defineProps<Props>();

const isCloseModal = computed({
    get: () => checkStore.getIsOpenModalConfirmOrder(),
    set: (value) => checkStore.setIsOpenModalConfirmOrder(value)
});

const handleClick = async () => {
    isCloseModal.value = false;
    await confirmOrder(props.order_id);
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
        :close-on-click-modal="false" 
        :close-on-press-escape="false" width="400px" v-model="isCloseModal"
        class="rounded-2xl">
        <template #header>
            <div class="flex items-center justify-center flex-col">
                <CircleCheckFilled class="text-green-500" style="font-size: 48px" />
                <h2 class="text-xl font-semibold mt-2">¡Pedido confirmado!</h2>
            </div>
        </template>

        <div class="text-center px-6 py-4">
            <p class="text-sm text-gray-500 mb-2">Pedido #<strong>{{ order_id }}</strong></p>
            <p class="text-base text-gray-700 mb-4">
                Tu orden ha sido registrada exitosamente.<br />
                El pago se realizará al momento de la entrega.<br />
                ¡Gracias por tu compra!
            </p>

            <el-button type="primary" size="large" round class="w-full" @click="handleClick">
                Ver historial de pedidos
            </el-button>
        </div>
    </el-dialog>
</template>

<style scoped>
.el-dialog__header {
    padding-bottom: 0;
    border-bottom: none;
}

.el-dialog__body {
    padding-top: 0;
}
</style>
