<script setup lang="ts">
import type { IListAddress } from '@/module/intarfaces';
import { faCity } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

const emit = defineEmits(['address-selected']);
const isCheck = ref<Record<number, boolean>>({}); // Almacenar estado de cada checkbox
const selectedAddress = ref({});

const props = defineProps<{
  addresses: IListAddress[];
}>();

console.log('Direcciones obtenidas: ', props.addresses);

// Inicializar la primera dirección como seleccionada por defecto
onMounted(() => {
  if (props.addresses.length > 0) {
    const firstAddress = props.addresses[0];
    isCheck.value[firstAddress.Id] = true;
    selectedAddress.value = firstAddress;

    // Emitir la dirección inicial al padre
    emit('address-selected', firstAddress);
    console.log('Dirección predeterminada seleccionada:', firstAddress);
  }
});

// Función para manejar la selección de una dirección
const deliveryAddress = (address: IListAddress) => {
    // Limpiar todos los checkboxes y marcar solo el seleccionado
    Object.keys(isCheck.value).forEach(id => {
        isCheck.value[parseInt(id)] = false;
    });

    isCheck.value[address.Id] = true;
    selectedAddress.value = address;

    console.log('Dirección seleccionada:', selectedAddress.value);
    emit('address-selected', selectedAddress.value);
};

</script>

<template>
    <el-tab-pane class="scroll-hidden">
      <div class="address-list">
        <div v-if="!props.addresses.length">
            <p>No hay direcciones registradas</p>
        </div>
        <el-checkbox 
            v-model="isCheck[address.Id]"
            style="height: 50px;" 
            v-for="address in props.addresses" 
            :key="address.Id" 
            :label="address"
            size="large" 
            class="address-item" 
            @change="() => deliveryAddress(address)"
        >
            <div class="address-details">
                <p class="address-description">{{ address.Descripcion }}</p>
                <div class="flex gap-1">
                    <font-awesome-icon size="xs" class="text-slate-400" :icon="faCity"/>
                    <p class="address-district">{{ address.Distrito }}</p> 
                </div>
            </div>
        </el-checkbox>
      </div>  
    </el-tab-pane>
</template>

<style scoped>
.scroll-hidden{
    overflow: auto;
    height: 100%;
}

.scroll-hidden::-webkit-scrollbar {
    scrollbar-width: none;
}

label .el-checkbox .el-checkbox--large{
    padding: 20px;
    height: 70px;
}

.address-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.address-item {
    padding: 1rem;
    width: 100%;
    padding: 0 5px 0 5px;
    border: 1px solid #eee;
    border-radius: 8px;
}

.address-details {
    display: flex;
    color: black;
    flex-direction: column;
    gap: 0.5rem;
}

.address-description {
    font-weight: 500;
    margin: 0;
}

.address-district {
    color: #666;
    font-size: 0.7rem;
    margin: 0;
}

</style>