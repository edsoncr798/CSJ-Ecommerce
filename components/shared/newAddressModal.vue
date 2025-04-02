<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { apiFetch } from '@/services/apiService';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import profileStorage from '../auth/profile.storage';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import type { IListAddress } from '@/module/intarfaces';
import checkStore from '../checkOut/check.store';

const userId = computed(() => profileStorage.getUsers().IdUsuario);
const isLoading = ref(false);
const isOpen = computed({
  get: () => checkStore.getIsOpenModalNewAddress(),
  set: (value) => {
      checkStore.setIsOpenModalNewAddress(value)
  }
});

const addressesData = ref([]);
const activeName = ref('first');

const fetchProducts = async () => {
  let api_url = `/client/address?id=${userId.value}`;

  try {
    isLoading.value = true;
    const data = await apiFetch(api_url);
    if (Array.isArray(data.data) && data.data.length > 0) {
      addressesData.value = data.data[0];
      isLoading.value = false;
    } else {
      console.error("Received invalid data ");
      addressesData.value = [];
      isLoading.value = false;
    }
  } catch (error) {
    console.error('Error al obtener las direcciones:', error);
    addressesData.value = [];
    isLoading.value = false;
  }
};

onMounted(async () => {
  await fetchProducts();
});

// Función para manejar el evento de dirección agregada
const handleAddressAdded = async () => {
  await fetchProducts(); // Vuelve a obtener la lista de direcciones
  activeName.value = 'first'; // Cambia al primer tab
};

const selectedAddress = ref({});

// Función que recibe la dirección seleccionada desde el hijo
const handleAddressSelected = (address: IListAddress) => {
    selectedAddress.value = address;
    console.log('Dirección recibida en el padre:', selectedAddress.value);
};

const confirmAddress = () => {
    isOpen.value = false;
    profileStorage.setSelectedAddress(selectedAddress.value);
    console.log('direccion de entrega enviado: ', selectedAddress.value);
};

</script>


<template>
    <el-dialog 
      width="450"
      style="height: 500px;"
      align-center
    >
      <template #header>
        <div class="flex gap-1">
            <font-awesome-icon size="lg" class="text-red-600" :icon="faLocationDot"/>
            <p>Direccion de Entrega</p>
        </div>
      </template>
      <el-tabs v-model="activeName" class="h-[calc(100vh-410px)]">
        <div v-if="isLoading" class="loading-state">
          <el-skeleton :rows="3" animated />
        </div>
        <div v-else-if="!addressesData || addressesData.length === 0" class="empty-state">
          <p>No hay direcciones registradas</p>
        </div>
        <SharedElTabListAddress @address-selected="handleAddressSelected" v-else label="Direcciones" name="first" :addresses="addressesData"/>
      
        <SharedElTabAddNewAddress 
            label="Agregar nueva Direccion"  
            name="second" 
            @address-added="handleAddressAdded"
        />
      </el-tabs>
      <template #footer>
          <div class="dialog-footer">
              <el-button @click="isOpen = false">Cancel</el-button>
              <el-button type="primary" @click="confirmAddress">
                  Confirm
              </el-button>
          </div>
      </template>
    </el-dialog>
</template>

<style>
.loading-state {
    padding: 1rem;
}
</style>