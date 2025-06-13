<script setup lang="ts">
// import productStore from '../products/product.store';
import { Search } from '@element-plus/icons-vue'
import productStore from '../products/product.store';

const textQuery = ref('');
const router = useRouter();
const products = computed(() => productStore.getProducts());
const searchContainer = ref<HTMLElement | null>(null);
//aqui debe hacer peticion a la api para obtener los productos
//por que en la store  getProducts() no se esta cargando todas los productos de la db
//pending...
const filteredProducts = computed(() => {
  const productList = Array.isArray(products.value[0]) ? products.value[0] : [];

  if (!textQuery.value) return [];

  return productList.filter((product) => {
    const nombre = product?.Nombre || '';
    return nombre.toLowerCase().includes(textQuery.value.toLowerCase());
  });
});

const handleSelect = async (product: any) => {
  productStore.setSearchQuery(product.Nombre);
  await router.push(`/products/${product.Id}`);
  textQuery.value = '';
};


onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
});

const handleClickOutside = (event: MouseEvent) => {
  if (searchContainer.value && !searchContainer.value.contains(event.target as Node)) {
    textQuery.value = '';
  }
};

</script>


<template>
  <div class="search-container" ref="searchContainer">
    <!-- Input de búsqueda -->
    <el-input size="large" v-model="textQuery" :suffix-icon="Search" placeholder="Buscar producto..."
      class="custom-input" />

    <!-- Resultados -->
    <transition name="fade">
      <ul v-if="filteredProducts.length" class="search-results">
        <li v-for="product in filteredProducts" :key="product.Id" @click="handleSelect(product)" class="search-item">
          <img :src="product.ImagenProducto" alt="Imagen" class="product-image" />
          <span class="product-name">{{ product.Nombre }}</span>
        </li>
      </ul>
      <p v-else-if="textQuery && !filteredProducts.length" class="no-results">
        No se encontraron productos.
      </p>
    </transition>
  </div>
</template>


<style scoped>
.no-results {
  margin-top: 10px;
  padding: 12px;
  text-align: center;
  color: #999;
  font-style: italic;
}

.search-container {
  position: relative;
  max-width: 900px;
}

.custom-input {
  width: 100%;
  border-radius: 12px;
  transition: box-shadow 0.3s ease;
}

.custom-input .el-input__inner {
  border-radius: 12px;
  padding: 14px 16px;
  font-size: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}

.custom-input .el-input__inner:focus {
  box-shadow: 0 0 0 3px rgba(100, 149, 237, 0.3);
  border-color: #6495ED;
}

.search-results {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #eee;
  margin-top: 6px;
  max-height: 250px;
  overflow-y: auto;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 10;
  padding: 8px 0;
}

.search-item {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.search-item:hover {
  background-color: #f5f7fa;
}

.product-image {
  width: 36px;
  height: 36px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 12px;
}

.product-name {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

/* Fade-in animation for the results */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

@media (min-width: 768px) {
  .search-container {
    position: relative;
    max-width: 600px;
    margin: 30px auto;
    padding: 10px;
  }
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>