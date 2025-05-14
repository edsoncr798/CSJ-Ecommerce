<script setup lang="ts">
import type { IKashioData } from '@/module/intarfaces';
import checkStore from '../check.store';


const props = defineProps<{
    payment: IKashioData;
}>();

const isOpenCashPaymentDialog = computed({
    get: () => checkStore.getIsOpenModalConfirmOrder(),
    set: (value) => checkStore.setIsOpenModalConfirmOrder(value)
});

const openPDF = (url?: string) => {
  if (url) window.open(url, '_blank');
};



const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleString('es-PE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })
}
</script>


<template>
    <el-dialog v-model="isOpenCashPaymentDialog" title="Información de pago en efectivo" width="500px"
        :close-on-click-modal="false">
        <template #default>
            <div class="flex flex-col gap-4">
                <p><strong>Monto:</strong> S/ {{ props.payment.amount }}</p>
                <p><strong>Referencia:</strong> {{ props.payment.reference }}</p>
                <p><strong>Fecha límite de pago:</strong> {{ formatDate(props.payment.due_date) }}</p>
                <div class="text-center">
                    <img :src="props.payment.barcode_url" alt="Código de barras" class="mx-auto" />
                </div>
                <div class="text-center">
                    <el-button type="primary" @click="openPDF(props.payment.pdf_url)">
                        Descargar PDF
                    </el-button>
                </div>
            </div>
        </template>
    </el-dialog>

</template>

