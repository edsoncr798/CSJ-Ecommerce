<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { formatCurrency } from '@/composables/utils';
import { apiFetch } from '@/services/apiService';
import profileStorage from '../auth/profile.storage';
import { ElMessage } from 'element-plus';


const userId = computed(() => profileStorage.getUsers().IdUsuario)

interface IOrderItem {
  IdProducto: number;
  Descripcion: string;
  Cantidad: number;
  Precio: number;
  Total: number;
  ImagenProducto: string;
}

interface IOrder {
  IdOrden: number;
  Fecha: string;
  Hora: string;
  TotalVenta: number;
  Estado: string;
  items?: string; // JSON string que contiene el array de items
}

const orders = ref<IOrder[]>([]);
const isLoading = ref(false);

const fetchOrderHistory = async () => {

    const api_url = `/purchases/history?id=${userId.value}`
  try {
    isLoading.value = true;
    const response = await apiFetch(api_url);
    orders.value = response.data;
    console.log('datos de historial de compras: ', orders.value)
  } catch (error) {
    console.error('Error al obtener el historial de compras:', error);
    ElMessage.error('Error al cargar el historial de compras');
  } finally {
    isLoading.value = false;
  }
};

const parseOrderItems = (itemsJson: string | undefined): IOrderItem[] => {
  if (!itemsJson) return [];
  
  try {
    const parsed = JSON.parse(itemsJson);
    const items = parsed.items || [];
    
    // Agrupar productos por IdProducto
    const groupedItems = items.reduce((acc: { [key: number]: IOrderItem }, item: IOrderItem) => {
      if (!acc[item.IdProducto]) {
        acc[item.IdProducto] = { ...item };
      } else {
        // Si el producto ya existe, sumar cantidades y totales
        acc[item.IdProducto].Cantidad += item.Cantidad;
        acc[item.IdProducto].Total += item.Total;
        // Usar el precio más reciente
        acc[item.IdProducto].Precio = item.Precio;
      }
      return acc;
    }, {});

    // Convertir el objeto agrupado en array
    return Object.values(groupedItems);
  } catch (error) {
    console.error('Error al parsear items:', error);
    return [];
  }
};

const formatDate = (dateString: string, timeString: string) => {
  const date = new Date(dateString);
  const time = new Date(timeString);
  return `${date.toLocaleDateString()} ${time.toLocaleTimeString()}`;
};

onMounted(() => {
  fetchOrderHistory();
});
</script>

<template>
  <div class="w-full max-w-4xl mx-auto p-4">
    <h1 class="text-2xl font-bold mb-6">Historial de Compras</h1>
    
    <div v-if="isLoading" class="text-center py-8">
      <el-skeleton :rows="3" animated />
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-8 text-gray-500">
      No hay compras registradas
    </div>

    <div v-else class="space-y-6">
      <el-card v-for="order in orders" :key="order.IdOrden" class="mb-4">
        <template #header>
          <div class="flex justify-between items-center">
            <div>
              <span class="font-bold">Orden #{{ order.IdOrden }}</span>
              <span class="ml-4 text-sm text-gray-500">{{ formatDate(order.Fecha, order.Hora) }}</span>
            </div>
            <el-tag :type="order.Estado === 'COMPLETADO' ? 'success' : 'danger'">
              {{ order.Estado }}
            </el-tag>
          </div>
        </template>

        <div class="space-y-4">
          <div v-for="item in parseOrderItems(order.items)" :key="item.IdProducto" class="flex items-center gap-4">
            <el-image 
              :src="item.ImagenProducto" 
              class="w-20 h-20 object-contain"
            />
            <div class="flex-1">
              <h3 class="font-semibold">{{ item.Descripcion }}</h3>
              <div class="flex justify-between text-sm text-gray-600">
                <span>Cantidad: {{ item.Cantidad }}</span>
                <span>Precio: {{ formatCurrency(item.Precio) }}</span>
                <span>Total: {{ formatCurrency(item.Total) }}</span>
              </div>
            </div>
          </div>

          <div class="border-t pt-4 flex justify-end">
            <span class="text-lg font-bold">Total: {{ formatCurrency(order.TotalVenta) }}</span>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<style scoped>
.el-card {
  transition: all 0.3s ease;
}

.el-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
</style>