<script setup lang="ts">
import kashio from '@/static/images/PNG/kashio.png';
import imgCash from '@/static/images/PNG/cash.png';
import checkStore from '../check.store';
import { EPaymentMethod } from '@/module/intarfaces';
import yape from '@/static/images/PNG/yape.png';
import openPay from '@/static/images/PNG/openpay-color.png';
import bcp from '@/static/images/SVG/bcp.svg';
import interb from '@/static/images/SVG/interbank.svg';
import bbva from '@/static/images/SVG/bbva.svg';
import kasnet from '@/static/images/SVG/kasnet.svg';
import cajaAre from '@/static/images/SVG/cajaArequipa.svg';

const selectedPaymentMethod = computed(() => checkStore.getSelectedPaymentType());

const isOpenModalVisaPay = computed({
    get: () => checkStore.getIsOpenModalVisaPayment(),
    set: (newValue) => {
        checkStore.setIsOpenModalVisaPayment(newValue)
    }
});

const selectPayment = (method: EPaymentMethod) => {
    checkStore.setSelectedPaymentType(method);
};

// Agregar estas funciones para manejar la transición
const onEnter = (el: Element) => {
    const height = el.scrollHeight;
    (el as HTMLElement).style.height = '0';
    requestAnimationFrame(() => {
        (el as HTMLElement).style.height = `${height}px`;
    });
};

const afterEnter = (el: Element) => {
    (el as HTMLElement).style.height = 'auto';
};

const onLeave = (el: Element) => {
    const height = el.scrollHeight;
    (el as HTMLElement).style.height = `${height}px`;
    requestAnimationFrame(() => {
        (el as HTMLElement).style.height = '0';
    });
};



const paymentInstructions = {
    [EPaymentMethod.visa]: {
        title: 'Pago con Tarjeta',
        steps: [
            'Ingresa los datos de tu tarjeta de crédito o débito.',
            'Verifica que los datos sean correctos.',
            'Confirma el pago en la pasarela segura.',
            'Espera la confirmación de tu compra.'
        ],
        images: []
    },
    [EPaymentMethod.kashio]: {
        title: 'Pago por Servicio Kashio Perú',
        steps: [
            'Ingresa a tu banca desde web o móvil dentro de la fecha límite de pago.',
            'Selecciona pago de servicio, elige KASHIO PERÚ e ingresa todos los dígitos del número de referencia.',
            'Antes de pagar verifica que los datos coincidan con los de este recibo de pago.',
            'Realiza el pago por el total a pagar, este se reflejará al instante.'
        ],
        images: [yape, openPay, bcp, interb, bbva, kasnet, cajaAre]
    },
    [EPaymentMethod.cash]: {
        title: 'Pago en Efectivo',
        steps: [
            'El pago se realizará al momento de la entrega.',
            'Ten el monto exacto preparado.',
            'Recibirás un comprobante de pago.',
            'No se aceptan billetes de alta denominación.'
        ],
        images: []
    }
};
</script>

<template>
    <CheckOutComponentsVisaPaymentModal v-model="isOpenModalVisaPay" />
    <div class="space-y-4 p-4">
        <el-card class="flex gap-4  justify-center p-2 sticky top-0">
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

            <!-- KASHIO PERÚ -->
            <el-tooltip effect="light" content="Servicio Kashio Perú" placement="top">
                <el-button size="large" @click="selectPayment(EPaymentMethod.kashio)" :class="[
                    'transition-all duration-300 ease-in-out transform bg-[#003087]',
                    selectedPaymentMethod === EPaymentMethod.kashio
                        ? 'border-4 border-blue-700 shadow-xl scale-105'
                        : 'hover:scale-105 hover:shadow-md'
                ]">
                    <el-image class="w-[45px] object-contain"  :src="kashio" />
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

        <!-- Instrucciones desplegables -->
        <Transition
            name="expand"
            @enter="onEnter"
            @after-enter="afterEnter"
            @leave="onLeave">
            <div v-if="selectedPaymentMethod" class="mt-4 mb-7 scroll-hidden">
                <el-card class="instruction-card">
                    <h3 class="text-lg font-semibold mb-4">{{ paymentInstructions[selectedPaymentMethod as keyof typeof paymentInstructions].title }}</h3>
                    <ul class="space-y-3">
                        <li v-for="(step, index) in paymentInstructions[selectedPaymentMethod as keyof typeof paymentInstructions].steps"
                            :key="index"
                            class="flex items-start gap-3 instruction-item"
                            :style="{ animationDelay: `${index * 0.1}s` }">
                            <div class="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                {{ index + 1 }}
                            </div>
                            <span class="text-gray-700">{{ step }}</span>
                        </li>
                    </ul>
                    <!-- Imágenes -->
                    <div class="flex gap-2 mt-4 space-y-4">
                        <div v-for="(image, index) in paymentInstructions[selectedPaymentMethod as keyof typeof paymentInstructions].images"
                             :key="index"
                             class="flex items-center gap-2">
                            <img :src="image" alt="Image" class="w-10">
                        </div>
                    </div>
                </el-card>
            </div>
        </Transition>
    </div>
</template>

<style scoped>
.scroll-hidden {
    overflow-y: auto;
    margin-top: 16px;
    max-height: calc(100vh - 400px);
    padding-right: 8px;
}

.scroll-hidden::-webkit-scrollbar {
    scrollbar-width: none;
}

.instruction-card {
    @apply bg-white rounded-lg overflow-hidden;
}

.instruction-item {
    @apply opacity-0;
    animation: fadeInUp 0.5s ease forwards;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Transición para el contenedor expandible */
.expand-enter-active,
.expand-leave-active {
    transition: all 0.3s ease-in-out;
    overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
    opacity: 0;
    height: 0;
}
</style>