<template>
  <div class="p-4 bg-gray-100 rounded-lg">
    <h3 class="text-lg font-bold mb-4">Prueba de Validación de Stock</h3>
    
    <div class="space-y-4">
      <div>
        <button 
          @click="testStockValidation" 
          class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          :disabled="isValidating"
        >
          {{ isValidating ? 'Validando...' : 'Validar Stock del Carrito' }}
        </button>
      </div>
      
      <div v-if="validationResult" class="bg-white p-4 rounded border">
        <h4 class="font-semibold mb-2">Resultado de la Validación:</h4>
        <p :class="validationResult.valid ? 'text-green-600' : 'text-red-600'">
          {{ validationResult.valid ? '✅ Todo el stock está disponible' : '❌ Hay productos con stock insuficiente' }}
        </p>
        
        <div v-if="!validationResult.valid && validationResult.invalidItems.length > 0" class="mt-4">
          <h5 class="font-medium mb-2">Productos con problemas de stock:</h5>
          <ul class="space-y-2">
            <li v-for="item in validationResult.invalidItems" :key="item.productId" class="text-sm">
              Producto ID: {{ item.productId }} - 
              Solicitado: {{ item.requestedQuantity }} - 
              Disponible: {{ item.availableStock }}
            </li>
          </ul>
          
          <button 
            @click="adjustQuantities" 
            class="bg-orange-500 text-white px-3 py-1 rounded text-sm hover:bg-orange-600 mt-3"
          >
            Ajustar cantidades al stock disponible
          </button>
        </div>
      </div>
      
      <div v-if="adjustmentResult" class="bg-green-50 p-3 rounded border border-green-200">
        <p class="text-green-700 text-sm">✅ Las cantidades han sido ajustadas correctamente</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import cartStore from '@/components/cart/cart.store'

const isValidating = ref(false)
const validationResult = ref<{
  valid: boolean;
  invalidItems: Array<{productId: number, requestedQuantity: number, availableStock: number}>
} | null>(null)

const adjustmentResult = ref(false)

const testStockValidation = async () => {
  isValidating.value = true
  validationResult.value = null
  adjustmentResult.value = false
  
  try {
    // Obtener el resultado de la validación
    const result = await cartStore.validateStockAvailability()
    validationResult.value = result
    
    console.log('Resultado de validación:', result)
  } catch (error) {
    console.error('Error al validar stock:', error)
  } finally {
    isValidating.value = false
  }
}

const adjustQuantities = () => {
  if (validationResult.value && !validationResult.value.valid) {
    // Preparar los datos para el ajuste
    const invalidItems = validationResult.value.invalidItems.map(item => ({
      productId: item.productId,
      availableStock: item.availableStock
    }))
    
    // Aplicar el ajuste
    cartStore.adjustQuantitiesToStock(invalidItems)
    
    adjustmentResult.value = true
    
    // Limpiar el resultado después de un tiempo
    setTimeout(() => {
      adjustmentResult.value = false
      validationResult.value = null
    }, 3000)
    
    console.log('Cantidades ajustadas:', invalidItems)
  }
}
</script>