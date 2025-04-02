<script setup lang="ts">
import { useRoute } from 'vue-router';
import { getProductById } from "@/components/products/actions/getProductById";
import ProductDetailsSkeleton from "@/components/skeleton/productDetails-skeleton.vue";
import { formatCurrency } from "@/composables/utils";
import { addToCart } from '@/components/cart/actions/cart_actions';
import profileStorage from '@/components/auth/profile.storage';
import type { IProduct } from '@/module/intarfaces';
import {faMinus, faPlus} from "@fortawesome/free-solid-svg-icons";
import { ElMessage } from 'element-plus';


const isLoading = ref(false);
const { idProduct } = useRoute().params;
const userId = computed(() => profileStorage.getUsers()?.uid)
const product = ref<IProduct | null>(null);
const amount = ref(1);
const router = useRouter();

const fetchData = async () => {
  isLoading.value = true;
  try {
    product.value = await getProductById(idProduct as string);
    isLoading.value = false;
  } catch (error) {
    console.error('Error al cargar el producto:', error);
    isLoading.value = false;
  }
};

const decrementQuantity = () => {
  if(amount.value > 1){
    amount.value--
  }
}

const incrementQuantity = () => {
  if(!product.value) return;
  if(amount.value < product.value?.StockFisico){
    amount.value++
  }
}

const addProductToCart = async () => {
  if(userId.value && product.value){
    const cartProducts = {
      id: product.value?.Id,
      image: product.value?.ImagenProducto,
      name: product.value?.Nombre,
      price: product.value?.PrecioUnidadBase,
      stock: product.value?.StockFisico,
      idUnidad: product.value.IDUnidadBase,
      weight: product.value.Peso,
      quantity: amount.value
    };
    await addToCart(userId.value, cartProducts, amount.value);
    console.log('agregado:', cartProducts);
  } else{
    ElMessage.warning('Estimado cliente debe inciar sesion para continuar con su compra')
  } 

};

const goToPaymentPage = async () => {
  router.push('/paymentPage')
}

onMounted(async () => {
  await fetchData();
});

</script>

<template>
  <div class="w-full h-screen bg-[#001e4c] grid place-items-center">
    <product-details-skeleton v-if="isLoading"/>

    <article v-else class="flex justify-center gap-8 shadow">
      <div class="h-[400px] w-[400px] bg-[#ffffff] grid rounded-sm p-2">
        <el-image 
          class="w-full bg-auto object-cover bg-no-repeat bg-center h-full place-self-center"
          :src="product?.ImagenProducto"
        />
      </div>
      <div class="pr-5 flex flex-col gap-4">
        <ul class="text-[#FFDB00] text-2xl font-extrabold">
          <li class="w-max max-w-[400px]">{{ product?.Nombre }}</li>
          <li class="text-[20px] font-thin mb-5 text-white">SKU: {{ product?.Codigo }} </li>
          <li class="text-lg text-white">{{ formatCurrency(product?.PrecioUnidadBase) }}</li>
        </ul>

        <div class="w-[70px] text-white">
          <p>Cantidad:</p>
          <div class="flex w-[100px] justify-between h-[40px] items-center border-2 rounded-lg">
            <button 
              :class="amount <= 1 ? 'cursor-default': ''"
               class="bg-slate-200 h-full text-black rounded-l-sm w-6" 
               @click="decrementQuantity">
              <font-awesome-icon size="xs" :icon="faMinus"/>
            </button>
              {{ amount }}
            <button
              :class="amount <= (product?.StockFisico || 0) ? '' : 'bg-slate-600' " 
              class="bg-slate-200 h-full text-black rounded-r-sm -mr-[.5px] w-6" @click="incrementQuantity">
              <font-awesome-icon size="xs" :icon="faPlus"/>
            </button>
          </div>
        </div>

        <div class="flex w-[300px] gap-4 flex-col justify-center btn-function">
          <div class="btn_1">
            <el-button 
              :disabled="(product?.StockFisico ?? 0) <= (product?.StockPorEntregar ?? 0)"
              @click="addProductToCart" 
              size="large" 
              round
            >
            Agregar al carrito
          </el-button>
          </div>
          <el-button @click="goToPaymentPage" size="large" round class="btn_2 hover:scale-105 cursor-pointer transition duration-500 ease-in-out">Realizar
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

input {
  border: black solid 1px;
}

input:focus {
  outline: none;
  box-shadow: none;
}
</style>