<script setup lang="ts">
import checkStore from '../check.store';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { faClipboardList, faPenToSquare } from '@fortawesome/free-solid-svg-icons';

const isOpen = computed({
    get: () => checkStore.getIsInvoceDataModalOpen(),
    set: (newValue) => {
        checkStore.setIsInvoceDataModalOpen(newValue)
    }
});

</script>

<template>
    <el-card style="position: relative;">
        <div class="flex gap-2">
            <font-awesome-icon size="lg" class="text-slate-400" :icon="faClipboardList"/>
            <h1 class="font-semibold text-[16px]">Boleta</h1>
        </div>
        <p>Su boleta se le enviara con el personal de servicio de entrega a domicilio.</p>
        <div @click="() => isOpen = true" class="flex cursor-pointer items-center gap-1 absolute right-0 mr-5 top-0 mt-5">
            <p class="underline hover:no-underline text-[10px] lg:text-sm">¿Necesitas una factura?</p>
            <font-awesome-icon size="sm" :icon="faPenToSquare"/>
        </div>
    </el-card>   
    <check-out-components-invoice-data-modal v-model="isOpen" />
</template>