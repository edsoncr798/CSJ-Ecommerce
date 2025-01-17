<script setup lang="ts">
import productStore from "@/components/products/product.store";

const isLoading = ref(false);
const product = computed(() => productStore.getProducts())
const amount = ref(1)

const fetchData = async () => {
  const {idProduct} = useRoute().params;
  const api_url = `https://3040-181-176-22-191.ngrok-free.app/api/products/${idProduct}`;


    const response = await fetch(api_url, {headers: {'ngrok-skip-browser-warning': 'true'}});
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
      const data = await response.json();
      productStore.setProducts(data);
    } else {
      console.error("Received content is not JSON");
    }
  }
  onMounted(async () => {
    await fetchData();
    isLoading.value = true;
  })



</script>

<template>
  <article class="w-full flex justify-center items-center h-full mt-10 gap-8">
    <div class="bg-[#f5f5f5] h-[400px] w-[400px] grid">
      <el-image class="w-1/2 bg-auto bg-no-repeat bg-center h-full place-self-center"
                :src="product.ImagenProducto"/>
    </div>
    <div class="self-start pr-5 flex flex-col justify-between gap-10">
      <ul class="text-[#FFDB00] text-2xl font-extrabold">
        <li class="w-max whitespace-pre-wrap max-w-[400px]"><i>{{ product.Nombre }}</i></li>
        <li class="text-sm mb-10 text-white"><i>SKU: {{ product.Codigo }}</i></li>
        <li class="text-sm text-white"><i>S/ {{ product.PrecioUnidadBase }}</i></li>
      </ul>

      <div class="w-[70px] text-white">
        <p>Cantidad:</p>
        <input v-model="amount" class="w-full h-[30px] pl-1 text-black focus-none" type="number"/>
      </div>

      <div class="flex w-[200px] gap-4 flex-col justify-center btn-function">
        <div class="btn_1">
          <el-button size="large" round>Agregar al carrito</el-button>
        </div>
        <el-button size="large" round class="btn_2 hover:scale-105 transition duration-500 ease-in-out">Realizar
          compra
        </el-button>
      </div>
    </div>
  </article>

</template>

<style>

.btn-function .el-button {
  width: 200px;
  border: #FFDB00 solid 2px;
  color: black !important;
}

.btn-function .el-button:nth-child(1) {
  background: none;
  color: #FFDB00 !important;
}

.btn_1:hover .el-button {
  backdrop-filter: blur(8px);
  box-shadow: 0 0 30px rgba(227, 228, 237, 0.37);
  border: 2px solid rgba(255, 255, 255, 0.18);
  transition: 1s;
}

.btn-function .el-button:nth-child(2) {
  background-color: #FFDB00;
  margin: 0;
}

input:focus {
  outline: none;
  box-shadow: none;
}


</style>