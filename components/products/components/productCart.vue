<script setup lang="ts">

import { faCartPlus, faImage } from "@fortawesome/free-solid-svg-icons";
import { formatCurrency } from "@/composables/utils";
import type { IProduct } from "@/module/intarfaces";
import { addToCart } from "@/components/cart/actions/cart_actions";
import profileStorage from "@/components/auth/profile.storage";


const router = useRouter();
const userId = computed(() => profileStorage.getUsers()?.uid);
const props = defineProps<{
  arrayProducts: IProduct[];
}>();

console.log('datos del productos', props.arrayProducts)

const showAddedModal = ref(false);
const animatingProduct = ref({
  name: '',
  image: '',
});

const addProductToCart = async (product: IProduct) => {
  if (userId.value) {
    const cartProducts = {
      id: product.Id,
      image: product.ImagenProducto,
      name: product.Nombre,
      price: product.PrecioUnidadBase,
      stock: product.StockFisico,
      idUnidad: product.IDUnidadBase,
      weight: product.Peso,
      quantity: 1
    };

    // Mostrar el modal con animación
    animatingProduct.value = cartProducts;
    showAddedModal.value = true;

    // Iniciar la animación hacia el carrito después de un breve delay
    setTimeout(() => {
      showAddedModal.value = false;
    }, 2000);

    await addToCart(userId.value, cartProducts, 1);
  } else {
    await router.push('/loginPage');
  }
}

const AddedToCartAnimation = defineAsyncComponent(() => import('@/components/shared/AddedToCartAnimation.vue'));

const goToProduct = (id: number) => {
  sessionStorage.setItem('scrollPosition', window.scrollY.toString());
  router.push(`/products/${id}`);
};
</script>

<template>
  <AddedToCartAnimation :show-modal="showAddedModal" :product="animatingProduct" />

  <el-card style="border-radius: 15px;" class="card_product transition-all duration-700 
    ease-out opacity-0 translate-y-5 w-full 
    max-w-[300px] place-self-center animate-fade-in" v-for="product in props.arrayProducts" :key="product.Id">
    <div
      class="img-color flex justify-center items-end w-full bg-[#f5f5f5] h-[150px] md:h-[300px] cursor-pointer relative">
      <el-button size="default" :type="product.StockFisico > product.StockPorEntregar ? 'primary' : 'danger'" plain
        class="absolute left-3 top-3 z-40 truncate">
        {{ product.StockFisico > product.StockPorEntregar ? 'Disponible' : 'No disponible' }}
      </el-button>
      <div @click="goToProduct(product.Id)" v-if="!product.ImagenProducto"
        class="w-full h-32 flex items-center gap-1 justify-center bg-red-400 text-gray-500 text-sm border-b border-gray-200 rounded">
        <font-awesome-icon :icon="faImage" size="2x" class="text-gray-400 mb-2" />
        <span>Sin imagen</span>
      </div>
      <!-- <div v-else class="h-[200px]"> -->
      <img v-else @click="goToProduct(product.Id)" :src="product.ImagenProducto" alt="Imagen del producto"
        class="max-w-[70%] md:max-w-full h-full md:h-[200px] object-contain bg-white p-4  " />
      <!-- </div> -->
    </div>
    <div class="bg-white pt-2 px-2 md:px-4 flex flex-col gap-6 md:h-[120px]">
      <p @click="goToProduct(product.Id)" class="cursor-pointer md:flex-1 font-extrabold">
        {{ product.Nombre }}
      </p>
      <div class="flex h-20  justify-between items-center w-full">
        <ul>
          <li class="font-thin text-slate-300 text-sm">Precio:<br>
            <strong class="text-lg text-black font-extrabold">
              {{ formatCurrency(product.PrecioUnidadBase) }}
            </strong>
            <span class="text-slate-500"> X {{ product.UnidadBase }}</span>
          </li>
        </ul>
        <el-tooltip placement="top" effect="light"
          :content="product.StockFisico > product.StockPorEntregar ? 'Agregar producto' : 'Producto agotado'">
          <div :class="product.StockFisico > product.StockPorEntregar ? 'btn_add' : 'btn-not_add'">
            <el-button :disabled="product.StockFisico <= product.StockPorEntregar" @click="addProductToCart(product)"
              type="primary" class="bg-[#2c00d5] w-[40px] h-[40px] rounded-xl grid">
              <font-awesome-icon class="text-white m-auto" :icon="faCartPlus" />
            </el-button>
          </div>
        </el-tooltip>
      </div>
    </div>
  </el-card>
</template>

<style>
.img-color img {
  mix-blend-mode: multiply;
}

.card_product .el-card__body {
  padding: 0;
}

.btn-not_add .el-button,
.btn_add .el-button {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
}

.animate-fade-in {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 640px) {
  .card_product {
    max-width: 170px !important;
    min-width: 140px !important;
    height: 300px !important;
  }


  .bg-white.pt-2.px-4.flex.flex-col.h-\[120px\] {
    padding-left: 0.5rem !important;
    padding-right: 0.5rem !important;
    height: 110px !important;
  }

  .card_product p {
    font-size: 0.75rem !important;
    -webkit-line-clamp: 2;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .card_product .el-button {
    width: 32px !important;
    height: 32px !important;
  }

  .card_product ul li {
    font-size: 0.75rem !important;
  }

  .card_product strong {
    font-size: 1rem !important;
  }
}
</style>