<script setup lang="ts">

import imgYape from '@/static/images/PNG/yape.png';
import imgCash from '@/static/images/PNG/cash.png';
import checkStore from '../check.store';
import { EPaymentMethod } from '@/module/intarfaces';

const selectedPaymentMethod = computed(() => checkStore.getSelectedPaymentType());

const isOpenModalVisaPay = computed({
    get: () => checkStore.getIsOpenModalVisaPayment(),
    set: (newValue) => {
        checkStore.setIsOpenModalVisaPayment(newValue)
    }
});

const selectPayment = (method: EPaymentMethod) => {
    checkStore.setSelectedPaymentType(method);
    console.log('tipo de pago elejido:', checkStore.getSelectedPaymentType())
};


//Tarjetas de Crédito y Débito (Visa, Mastercard, Amex, Diners)
</script>

<template>
    <CheckOutComponentsVisaPaymentModal v-model="isOpenModalVisaPay" />
    <el-card class="flex gap-4 justify-center p-4">

        <!-- VISA -->
        <el-tooltip effect="light" content="Tarjetas de Crédito y Débito" placement="top">
            <el-button size="large" @click="selectPayment(EPaymentMethod.visa)" :class="[
                'transition-all duration-300 ease-in-out transform',
                selectedPaymentMethod === EPaymentMethod.visa
                    ? 'bg-blue-100 border-4 border-blue-500 shadow-xl scale-105'
                    : 'bg-white hover:bg-blue-50 hover:scale-105 hover:shadow-md'
            ]">
                <p class="text-blue-900 font-black">VISA</p>
            </el-button>

        </el-tooltip>

        <!-- YAPE (Kashio) -->
        <el-tooltip effect="light" content="Yape" placement="top">
            <el-button size="large" @click="selectPayment(EPaymentMethod.kashio)" :class="[
                'transition-all duration-300 ease-in-out transform bg-[#8817d5]',
                selectedPaymentMethod === EPaymentMethod.kashio
                    ? 'border-4 border-purple-500 shadow-xl scale-105'
                    : 'hover:scale-105 hover:shadow-md'
            ]">
                <el-image class="w-[25px]" :src="imgYape" />
            </el-button>

        </el-tooltip>

        <!-- CASH -->
        <el-tooltip effect="light" content="Pago contra entrega o efectivo" placement="top">
            <el-button size="large" @click="selectPayment(EPaymentMethod.cash)" :class="[
                'transition-all duration-300 ease-in-out transform bg-[#59e15c]',
                selectedPaymentMethod === EPaymentMethod.cash
                    ? 'border-4 border-green-500 shadow-xl scale-105'
                    : 'hover:scale-105 hover:shadow-md'
            ]">
                <el-image class="w-[25px]" :src="imgCash" />
            </el-button>
        </el-tooltip>

    </el-card>
</template>