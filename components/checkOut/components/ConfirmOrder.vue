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
console.log('order_id del Cp:', props.order_id);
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
        :before-close="() => false"
        :close-on-click-modal="false" 
        :close-on-press-escape="false"
        v-model="isCloseModal"
        class="responsive-dialog">
        <template #header>
            <div class="dialog-header">
                <CircleCheckFilled class="success-icon" />
                <h2 class="dialog-title">¡Pedido confirmado!</h2>
            </div>
        </template>

        <div class="dialog-content">
            <p class="order-number">Pedido #<strong>{{ order_id }}</strong></p>
            <p class="confirmation-message">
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
/* Estilos base para todos los dispositivos */
.responsive-dialog {
    border-radius: 16px;
    max-width: 95%;
    width: 400px;
    margin: 20px auto;
}

.dialog-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16px 0 0;
}

.success-icon {
    color: #4CAF50;
    font-size: 3rem;
}

.dialog-title {
    font-size: 1.25rem;
    font-weight: 600;
    margin-top: 8px;
    color: #333;
}

.dialog-content {
    padding: 0 24px 24px;
    text-align: center;
}

.order-number {
    font-size: 0.875rem;
    color: #666;
    margin-bottom: 8px;
}

.confirmation-message {
    font-size: 1rem;
    color: #444;
    line-height: 1.5;
    margin-bottom: 24px;
}

.action-button {
    width: 100%;
    font-weight: 500;
}

/* Estilos para móviles (ancho menor a 768px) */
@media (max-width: 768px) {
    .responsive-dialog {
        width: 90%;
        max-width: 100%;
        margin: 0;
        border-radius: 0;
        height: 100vh;
    }
    
    .fullscreen-dialog {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        max-height: 100vh;
    }

    .dialog-header {
        padding-top: 24px;
    }

    .success-icon {
        font-size: 2.5rem;
    }

    .dialog-title {
        font-size: 1.1rem;
    }

    .dialog-content {
        padding: 0 16px 16px;
    }

    .confirmation-message {
        font-size: 0.9rem;
        margin-bottom: 20px;
    }
}

/* Estilos para tablets (768px a 1024px) */
@media (min-width: 768px) and (max-width: 1024px) {
    .responsive-dialog {
        width: 70%;
        max-width: 500px;
    }
}

/* Ajustes específicos para Element Plus */
.el-dialog__header {
    padding-bottom: 0;
    border-bottom: none;
}

.el-dialog__body {
    padding-top: 0;
}
</style>