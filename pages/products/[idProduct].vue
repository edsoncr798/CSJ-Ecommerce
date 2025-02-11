<script setup lang="ts">
import productStore from "@/components/products/product.store";
import ProductDetailsSkeleton from "@/components/skeleton/productDetails-skeleton.vue";
import {formatCurrency} from "@/composables/utils";

const isLoading = ref(false);
const {idProduct} = useRoute().params;
const product = computed(() => productStore.getProductById(Number(idProduct)));
const amount = ref(1);

const fetchData = async () => {
  try {
    // const api_url = `http://localhost:4000/api/products/${idProduct}`;
    const api_url = `https://7f9e-181-176-22-160.ngrok-free.app/api/products/${idProduct}`;
    
    const response = await fetch(api_url, {
      headers: {'ngrok-skip-browser-warning': 'true'}
    });
    
    if (!response.ok) {
      throw new Error('Error al cargar el producto');
    }
    
    const data = await response.json();
    productStore.setProducts([data]); // Asumiendo que la API devuelve un solo producto
    isLoading.value = false;
  } catch (error) {
    console.error('Error:', error);
    isLoading.value = false;
  }
}

onMounted(async () => {
  await fetchData();
  isLoading.value = true;
})

</script>

<template>

  <div class="w-full h-screen bg-[#001e4c] grid place-items-center">
    <product-details-skeleton v-if="!isLoading"/>

    <article v-else class="flex justify-center gap-8 shadow">
      <div class="h-[400px] w-[400px] bg-[#ffffff] grid rounded-sm p-2">
        <el-image class="w-full bg-auto object-cover bg-no-repeat bg-center h-full place-self-center"
                  :src="product?.ImagenProducto"/>
      </div>
      <div class="pr-5 flex flex-col gap-4">
        <ul class="text-[#FFDB00] text-2xl font-extrabold">
          <li class="w-max max-w-[400px]">{{ product?.Nombre }}</li>
          <li class="text-[20px] font-thin mb-5 text-white">SKU: {{ product?.Codigo }} </li>
          <li class="text-lg text-white">{{ formatCurrency(product?.PrecioUnidadBase) }}</li>
        </ul>

        <div class="w-[70px] text-white">
          <p>Cantidad:</p>
          <input v-model="amount" class="w-full h-[30px] pl-1 text-black focus-none" type="number"/>
        </div>

        <div class="flex w-[300px] gap-4 flex-col justify-center btn-function">
          <div class="btn_1">
            <el-button size="large" round>Agregar al carrito</el-button>
          </div>
          <el-button size="large" round class="btn_2 hover:scale-105 cursor-pointer transition duration-500 ease-in-out">Realizar
            compra
          </el-button>
        </div>
      </div>
    </article>
  </div>

</template>

<style>

.btn-function .el-button {
  width: 100%;
  border: #FFDB00 solid 2px;
  color: black !important;
  transition: 1s;
}

.btn-function .el-button:nth-child(1) {
  background: none;
  color: #FFDB00 !important;
}

.btn_1:hover .el-button {
  backdrop-filter: blur(8px);
  box-shadow: 0 0 20px rgba(93, 108, 227, 0.57);
  border: 1px solid rgba(93, 108, 227, 0.57);
  background: #253f75;
  transition: 1s;
}

.btn-function .el-button:nth-child(2) {
  background-color: #FFDB00;
  margin: 0;
}

input{
  border: black solid 1px;
}

input:focus {
  outline: none;
  box-shadow: none;
}


</style>