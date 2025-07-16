<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'
import productStore from '../products/product.store';
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import type { Ref } from 'vue';
import { searchProducts } from '../products/actions/product_actions';

const textQuery = ref('');
const router = useRouter();
const products = computed(() => productStore.getProducts());
const searchContainer = ref<HTMLElement | null>(null);
const apiProducts = ref<any[]>([]);
const loading = ref(false);

let debounceTimeout: ReturnType<typeof setTimeout> | null = null;

watch(textQuery, (newQuery) => {
  if (debounceTimeout) clearTimeout(debounceTimeout);
  if (!newQuery.trim()) {
    apiProducts.value = [];
    loading.value = false;
    return;
  }
  loading.value = true;
  debounceTimeout = setTimeout(async () => {
    const result = await searchProducts(newQuery);
    // Si la API retorna un array anidado, aplanar el resultado
    if (Array.isArray(result.value) && Array.isArray(result.value[0])) {
      apiProducts.value = result.value[0];
    } else {
      apiProducts.value = result.value || [];
    }
    loading.value = false;
  }, 400);
});

const selectedIndex = ref(-1);
const productRefs: Ref<Array<HTMLElement | null>> = ref([]);

const handleKeyDown = (event: KeyboardEvent) => {
  if (!apiProducts.value.length) return;

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    selectedIndex.value = (selectedIndex.value + 1) % apiProducts.value.length;
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    selectedIndex.value = (selectedIndex.value - 1 + apiProducts.value.length) % apiProducts.value.length;
  } else if (event.key === 'Enter' && selectedIndex.value >= 0) {
    handleSelect(apiProducts.value[selectedIndex.value]);
  }
};

watch(selectedIndex, (newIdx) => {
  const el = productRefs.value[newIdx];
  if (newIdx >= 0 && el) {
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
});

const handleSelect = async (product: any) => {
  productStore.setSearchQuery(product.Nombre);
  await router.push(`/products/${product.Id}`);
  textQuery.value = '';
  apiProducts.value = [];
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

// Utilidad para filtrar sólo elementos HTML
function handleProductRef(el: Element | ComponentPublicInstance | null, idx: number) {
  productRefs.value[idx] = (el instanceof HTMLElement) ? el : null;
}

</script>


<template>
  <div class="search-container" ref="searchContainer">
    <!-- Input de búsqueda mejorado -->
    <el-input 
      size="large" 
      v-model="textQuery" 
      
      placeholder="Buscar producto..."
      class="search-input"
      @keydown="handleKeyDown"
    >
      <template #suffix>
        <el-icon class="search-icon">
          <Search />
        </el-icon>
      </template>
    </el-input>

    <!-- Resultados con mejor diseño -->
    <transition name="fade">
      <div v-if="textQuery" class="results-wrapper">
        <div v-if="apiProducts.length" class="results-container">
          <div 
            v-for="(product, idx) in apiProducts" 
            :key="product.Id" 
            class="product-card"
            :class="{ 'selected': idx === selectedIndex }"
            @click="handleSelect(product)"
            :ref="el => handleProductRef(el, idx)"
          >
            <img 
              :src="product.ImagenProducto || '/placeholder-product.png'" 
              alt="Producto" 
              class="product-image"
            />
            <div class="product-details">
              <h4 class="product-name">{{ product.Nombre }}</h4>
              <p class="product-category" v-if="product.Categoria">
                {{ product.Categoria }}
              </p>
            </div>
          </div>
        </div>
        <div v-else-if="textQuery && !apiProducts.length && !loading" class="no-results">
          <el-icon><Search /></el-icon>
          <p>No se encontraron productos</p>
        </div>
        <div v-if="loading" class="no-results">
          <p>Buscando productos...</p>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.search-container {
  position: relative;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
}

.search-input {
  width: 100%;
  border-radius: 28px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.search-input:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.search-icon {
  color: #666;
  font-size: 18px;
}

.results-wrapper {
  position: absolute;
  width: 100%;
  margin-top: 8px;
  z-index: 1000;
}

.results-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  max-height: 400px;
  overflow-y: auto;
  padding: 12px 0;
}

.product-card {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-bottom: 1px solid #f5f5f5;
}

.product-card:hover {
  background: #f8f9fa;
  transform: translateX(4px);
}

.product-image {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 16px;
}

.product-details {
  flex: 1;
}

.product-name {
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
  font-size: 15px;
}

.product-category {
  color: #666;
  font-size: 13px;
}

.no-results {
  padding: 24px;
  text-align: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.no-results p {
  margin-top: 12px;
  color: #666;
}

/* Animaciones */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Responsive */
@media (max-width: 768px) {
  .search-container {
    padding: 0 16px;
  }
  
  .product-card {
    padding: 10px 12px;
  }
  
  .product-image {
    width: 40px;
    height: 40px;
    margin-right: 12px;
  }
}

.product-card.selected {
  background: #e0e7ff;
  transform: translateX(8px);
}
</style>