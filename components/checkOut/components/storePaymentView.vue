<script setup lang="ts">
import type { IKashioData } from '@/module/intarfaces';
import reserbus from '@/static/images/PNG/logo.png' 
import openpay from '@/static/images/PNG/openpay-color.png'
import yape from '@/static/images/PNG/yape.png';
import bcp from '@/static/images/SVG/bcp.svg';
import interb from '@/static/images/SVG/interbank.svg';
import bbva from '@/static/images/SVG/bbva.svg';
import kasnet from '@/static/images/SVG/kasnet.svg';
import cajaAre from '@/static/images/SVG/cajaArequipa.svg';
import checkStore from '../check.store';

const props = defineProps<{
    payment: IKashioData;
}>();

const isOpenCashPaymentDialog = computed({
    get: () => checkStore.getIsOpenModalConfirmOrder(),
    set: (value) => checkStore.setIsOpenModalConfirmOrder(value)
});

const banks = [
        {
            name: 'BBVA',
            image: bbva,
            code: '1140'
        },
        {
            name: 'BCP',
            image: bcp,
            code: '15813'
        },
        {
            name: 'Interbank',
            image: interb,
            code: '0791501'
        },
        {
            name: 'Kasnet',
            image: kasnet,
            code: '220044'
        },
        {
            name: 'Caja de Arequipa',
            image: cajaAre,
            code: ''
        },
        {
            name: 'Yape',
            image: yape,
            code: 'No es necesario'
        }
]

const copied = ref(false);
const copyReference = async () => {
  await navigator.clipboard.writeText(String(props.payment.reference));
  copied.value = true;
  setTimeout(() => copied.value = false, 2000);
};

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

const dialogWidth = computed(() => window.innerWidth < 768 ? '100vw' : '700px');

</script>

<template>
    <el-dialog v-model="isOpenCashPaymentDialog" :title="'Información de Pago'" :width="dialogWidth"
        :close-on-click-modal="false" class="payment-dialog" :modal-class="'custom-fullscreen-modal'">
        <div class="whitepaper p-2 sm:p-3 md:p-6 min-h-screen md:min-h-0 flex flex-col justify-between">
            <!-- Header con Logos -->
            <div class="flex flex-col md:flex-row justify-between items-center mb-4 md:mb-8 border-b pb-2 md:pb-4 gap-2 md:gap-0">
                <div class="logo-empresa">
                    <img :src="reserbus" alt="Logo Empresa" class="h-8 md:h-12" />
                </div>
                <div class="logo-kashio">
                    <img :src="openpay" alt="Logo Kashio" class="h-5 md:h-8" />
                </div>
            </div>

            <!-- Información Principal -->
            <div class="bg-gray-50 rounded-lg p-2 sm:p-3 md:p-6 mb-4 md:mb-8">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8">
                    <div class="reference-section flex flex-col items-center md:items-start">
                        <h3 class="text-sm md:text-lg font-semibold mb-1 md:mb-2">Número de Referencia</h3>
                        <div class="flex items-center gap-1 w-full">
                          <div class="text-base md:text-2xl font-bold text-center py-2 px-2 bg-white rounded border flex-1 select-all break-words">
                              {{ props.payment.reference }}
                          </div>
                          <button @click="copyReference" class="ml-1 px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded transition text-xs md:text-sm">
                            Copiar
                          </button>
                        </div>
                        <transition name="fade">
                          <span v-if="copied" class="text-green-600 text-xs mt-1">¡Copiado!</span>
                        </transition>
                        <p class="text-xs md:text-sm mt-2 text-red-600 font-semibold text-center md:text-left">
                            Pagar antes del {{ formatDate(props.payment.due_date) }}
                        </p>
                    </div>
                    <div class="amount-section text-center md:text-right mt-2 md:mt-0">
                        <h2 class="text-sm md:text-lg font-semibold mb-1 md:mb-2">Total a pagar</h2>
                        <div class="text-lg md:text-3xl font-bold text-blue-700">
                            S/ {{ props.payment.amount }}<span class="text-xs md:text-sm ml-1">PEN</span>
                        </div>
                        <p class="text-xs mt-2 text-gray-500">
                            La comisión varía según los términos y condiciones de cada establecimiento.
                        </p>
                    </div>
                </div>
            </div>

            <!-- Códigos de Agencia -->
            <div class="bg-white rounded-lg shadow-sm p-2 sm:p-3 md:p-6 mb-4 md:mb-8">
                <h3 class="text-sm md:text-lg font-semibold mb-2 md:mb-4">Códigos de Agencia</h3>
                <div class="grid grid-cols-2 gap-1 md:gap-4">
                    <div v-for="(bank, i) in banks" :key="i"
                        class="flex justify-between items-center p-1 md:p-3 bg-gray-50 rounded">
                        <span class="font-medium text-xs md:text-base">{{ bank.name }}:</span>
                        <span class="font-bold text-blue-600 text-xs md:text-base">{{ bank.code }}</span>
                    </div>
                </div>
            </div>

            <!-- Instrucciones de Pago -->
            <!-- <div class="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 mb-4 md:mb-8">
                <div class="instruction-section">
                    <h3 class="text-sm md:text-lg font-semibold mb-2 md:mb-4">Pago por Web o App de Banco</h3>
                    <ol class="list-decimal list-inside space-y-1 md:space-y-2 text-xs md:text-sm">
                        <li>Ingresa a tu banca desde web o móvil dentro de la fecha límite de pago.</li>
                        <li>Selecciona <strong>pago de servicio</strong>, elige <strong>KASHIO PERÚ</strong> e ingresa
                            el número de referencia.</li>
                        <li class="text-red-600">Antes de pagar verifica que los datos coincidan con este recibo.</li>
                        <li>Realiza el pago por el total indicado.</li>
                        <li>Conserva el comprobante de pago.</li>
                    </ol>
                </div>
                <div class="instruction-section mt-2 md:mt-0">
                    <h3 class="text-sm md:text-lg font-semibold mb-2 md:mb-4">Pago en Agencias y Agentes</h3>
                    <ol class="list-decimal list-inside space-y-1 md:space-y-2 text-xs md:text-sm">
                        <li>Acércate al agente o agencia autorizada dentro de la fecha límite.</li>
                        <li>Indica que realizarás un <strong>pago de servicio KASHIO</strong> y brinda el número de
                            referencia.</li>
                        <li class="text-red-600">Antes de pagar verifica que los datos coincidan con este recibo.</li>
                        <li>Realiza el pago por el total indicado.</li>
                        <li>Conserva el comprobante de pago.</li>
                    </ol>
                </div>
            </div> -->

            <!-- Bancos Disponibles -->
            <div class="bank-logos grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-1 md:gap-4 items-center justify-items-center mb-4 md:mb-8 p-1 md:p-4 bg-gray-50 rounded-lg">
                <div v-for="bank in banks" :key="bank.name" class="flex flex-col items-center gap-1 md:gap-2">
                    <img :src="bank.image" :alt="bank.name" class="h-5 md:h-8 object-contain" />
                    <!-- <span v-if="bank.code" class="text-[10px] md:text-xs text-gray-600">{{ bank.code }}</span> -->
                </div>
            </div>

            <!-- Footer -->
            <div class="flex flex-col md:flex-row justify-between items-center pt-2 md:pt-4 border-t gap-2 md:gap-0">
                <div class="flex items-center gap-2 text-xs md:text-sm text-gray-600">
                    <span>Powered by</span>
                    <img :src="openpay" alt="Kashio" class="h-4 md:h-6" />
                </div>
                <div class="flex gap-2 md:gap-4 w-full md:w-auto justify-center md:justify-end">
                    <el-button type="primary" @click="openPDF(props.payment.pdf_url)" class="w-full md:w-auto text-xs md:text-base">
                        Imprimir
                    </el-button>
                    <el-button @click="() => $router.push('/products?filter=all')" class="w-full md:w-auto text-xs md:text-base">
                        Seguir comprando
                    </el-button>
                </div>
            </div>
        </div>
    </el-dialog>
</template>

<style scoped>
.payment-dialog :deep(.el-dialog) {
    @apply max-w-4xl;
}

.payment-dialog :deep(.el-dialog__header) {
    @apply bg-gray-50 border-b;
}

.payment-dialog :deep(.el-dialog__body) {
    @apply p-0;
}

.whitepaper {
    @apply bg-white rounded-lg;
    min-height: 100vh;
}

.custom-fullscreen-modal .el-dialog {
  width: 100vw !important;
  max-width: 100vw !important;
  margin: 0 !important;
  top: 0 !important;
  left: 0 !important;
  border-radius: 0 !important;
  height: 100vh !important;
  display: flex;
  flex-direction: column;
  justify-content: stretch;
}

.custom-fullscreen-modal .el-dialog__body {
  height: 100%;
  padding: 0 !important;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
