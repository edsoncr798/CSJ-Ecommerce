<script setup lang="ts">

import imgYape from '@/static/images/PNG/yape.png';
import imgCash from '@/static/images/PNG/cash.png';
import checkStore from '../check.store';


const isOpenModalVisaPay = computed({
    get: () => checkStore.getIsOpenModalVisaPayment(),
    set: (newValue) => {
        checkStore.setIsOpenModalVisaPayment(newValue)
    }
});
//Tarjetas de Crédito y Débito (Visa, Mastercard, Amex, Diners)
</script>

<template>
    <CheckOutComponentsVisaPaymentModal v-model="isOpenModalVisaPay" />
    <el-card>
        <el-tooltip effect="light" content="Tarjetas de Crédito y Débito (Visa, Mastercard, Amex, Diners)" placement="top">
            <el-button size="large" @click="() => isOpenModalVisaPay = true">
                <p class="text-blue-900 font-black">VISA</p>
            </el-button>
        </el-tooltip>

        <el-tooltip effect="light" content="Yape" placement="top">
            <el-button size="large" style="background: #8817d5;">
                <el-image class="w-[25px]" :src="imgYape" />
            </el-button>
        </el-tooltip>

        <el-tooltip effect="light" content="Pago contra entrega o efectivo" placement="top">
            <el-button size="large" style="background: #59e15c;">
                <el-image class="w-[25px]" :src="imgCash" />
            </el-button>
        </el-tooltip>
    </el-card>
</template>