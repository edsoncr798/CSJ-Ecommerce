<script setup lang="ts">
import type { IProduct } from '@/module/intarfaces';
import { faBoxOpen, faImage } from '@fortawesome/free-solid-svg-icons';



defineProps({
  products: {
    type: Array as PropType<Array<IProduct>>,
    required: true
  }
})



defineEmits(['go-to-product'])

</script>

<template>
  <div v-if="products?.length" class="similar-products mt-10 px-4 pb-10 w-full">
    <h2 class="text-2xl font-semibold mb-6">Productos similares</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
      <div @click="$emit('go-to-product', similar.Id)" v-for="(similar, index) in products" :key="similar.Id"
        class="p-4 border border-gray-200 rounded-xl bg-white shadow-sm opacity-0 translate-y-4 animate-fade-in-card transition duration-500 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
        :style="{ animationDelay: `${index * 100}ms` }">
        <el-button size="default" :type="similar.StockFisico > similar.StockPorEntregar ? 'primary' : 'danger'" plain
          class="absolute left-3 top-3 z-40 truncate">
          {{ similar.StockFisico > similar.StockPorEntregar ? 'Disponible' : 'No disponible' }}
        </el-button>
        <div v-if="!similar.ImagenProducto"
          class="w-full h-32 flex items-center gap-1 justify-center bg-gray-100 text-gray-500 text-sm border-b border-gray-200 rounded">
          <font-awesome-icon :icon="faImage" size="2x" class="text-gray-400 mb-2" />
          <span>Sin imagen</span>
        </div>
        <img v-else :src="similar.ImagenProducto" alt="Imagen del producto"
          class="w-full h-40 object-contain bg-white p-4 border-b border-gray-200 rounded" />

        <div class="p-4 flex flex-col justify-between h-[160px]">
          <h3 @click="$emit('go-to-product', similar.Id)" class="text-sm font-semibold text-[#001e4c] mb-1">{{
            similar.Nombre }}</h3>
          <p class="text-gray-700 text-sm mb-2">Stock disponible: {{ similar.StockFisico - similar.StockPorEntregar}}</p>
          <p class="text-yellow-600 font-bold mb-3">{{ formatCurrency(similar.PrecioUnidadBase) }}</p>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="text-center mt-10 animate-fade-in-card opacity-0 scale-95 transition-all duration-500">
    <font-awesome-icon :icon="faBoxOpen" class="text-5xl mb-2 text-gray-300" />
    <p class="text-lg">No se encontraron productos similares</p>
  </div>
</template>

<style>
@keyframes fade-in-card {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-card {
  animation: fade-in-card 0.6s ease-out forwards;
}
</style>