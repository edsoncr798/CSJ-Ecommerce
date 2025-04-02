
<script setup lang="ts">
// import productStore from '../products/product.store';
import {Search} from '@element-plus/icons-vue'
import productStore from '../products/product.store';

const textQuery = ref('');

// Simulación de productos
const products = computed(() => productStore.getProducts());

const filteredProducts = computed(() =>
textQuery.value
    ? products.value.filter((product) =>
        product.Nombre.toLowerCase().includes(textQuery.value.toLowerCase())
      )
    : []
);

const handleSelect = (product: any) => {
  console.log("Producto seleccionado:", product);
  textQuery.value = product.Nombre; // Se llena el input con el producto seleccionado
};

</script>


<template>

    <div class="search-container">
      <!-- Input de búsqueda -->  
      <el-input
              size="large"
              style="width: 600px; margin: 0 auto;"
              class="input_search"
              v-model="textQuery"
              :suffix-icon="Search"
              placeholder="Buscar producto..."
          />
      <!-- Resultados -->
      <ul v-if="filteredProducts.length" class="search-results">
        <li
          v-for="product in filteredProducts"
          :key="product.Id"
          @click="handleSelect(product)"
          class="search-item"
        >
          <img :src="product.ImagenProducto" alt="Imagen" class="product-image" />
          <span>{{ product.Nombre }}</span>
        </li>
      </ul>
  </div>
</template>

<style>
.search-container {
  position: relative;
  width: 250px;
}

.search-input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.search-results {
  position: absolute;
  width: 100%;
  border: 1px solid #ddd;
  background: white;
  list-style: none;
  padding: 0;
  margin: 5px 0 0;
  max-height: 150px;
  overflow-y: auto;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.search-item {
  padding: 8px;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.search-item:hover {
  background: #f0f0f0;
}

.product-image {
  width: 30px;
  height: 30px;
  margin-right: 10px;
}
</style>