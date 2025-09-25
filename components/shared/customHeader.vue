<script setup lang="ts">
import logoCSJ from '@/static/images/PNG/logoCSJ.png'
import cart from '@/static/images/PNG/carrito 3.png'
import {faUserCircle} from "@fortawesome/free-solid-svg-icons";
import {Avatar} from "@element-plus/icons-vue";
import profileStorage from "@/components/auth/profile.storage";
import {ElMessage} from "element-plus";
import {signOut, getAuth} from "@firebase/auth";
import type {IUserDB} from "@/module/intarfaces";
import cartStore from "@/components/cart/cart.store";
// import { searchProducts } from '../products/actions/product_actions';


const productsSearchModal = defineAsyncComponent(() => import('@/components/shared/productsSearchModal.vue'));
const mobileMenu = defineAsyncComponent(() => import('@/components/shared/MobileMenu.vue'));
const userData = computed(() => profileStorage.getUsers());
const router = useRouter();
// const filteredData = ref<IProduct[]>([]);

const auth = getAuth();

// const textQuery = ref('');
const totalAmount = computed(() => cartStore.getTotalAmount());
const totalPrice = computed(() => cartStore.getTotalPrice());


const isOpen = computed({
  get: () => cartStore.openCart(),
  set: (value) => {
    cartStore.setIsOpenCart(value);
  },
});

const openCart = () => {
  isOpen.value = !isOpen.value;
}


const goToLogin = () => {
  router.push('/loginPage');
}

const goToRegister = () => {
  router.push('/registerPage');
}

const goToHome = () => {
  router.push('/');
}

const goToProfile = () => {
  router.push('/profilePage');
}

const logOut = async () => {
  try {
    await signOut(auth);
    ElMessage({
      type: 'success',
      message: 'Sesión cerrada con éxito',
    });
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('carts');
    profileStorage.setUser({} as IUserDB);
    await router.push('/loginPage');
  } catch (error: any) {
    ElMessage({
      type: 'error',
      message: 'Error al cerrar sesión: ' + error.message,
    });
  }
}


window.addEventListener('scroll', () => {
  const header = document.getElementById('mainHeader');
  if (header) {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
});

const showModal = ref(false)

const openModal = (text: string) => {
  showModal.value = text=== 'Productos';
}

const closeModal = (text: string) => {
  showModal.value = false;
}

const filterProducts = (filter: string) => {
  router.push({path: `/products`, query: {filter}});
}

// Computed property para verificar si es el usuario especial
const isSpecialUser = computed(() => {
  return userData.value?.IdUsuario === 64 || userData.value?.IdUsuario === 11718;
});

</script>

<template>
  <header id="mainHeader" class="bg-header w-full md:h-[150px] sticky top-0 z-50">
    <!-- Menú móvil -->
    <mobile-menu />
    
    <!-- Header de escritorio -->
    <div class="w-[95%] h-full mx-auto hidden md:flex justify-between items-center">
      
      <img @click="goToHome" :src="logoCSJ" alt="logo CSJ" class="hover:cursor-pointer w-[80px] -mt-3">

      <div>
        <productsSearchModal />
        <div class="absolute bottom-0 left-1/2 transform pb-2 -translate-x-1/2  w-[1000px] min-w-[700px]">
          <ul class="flex text-white justify-between items-center">
            <li @click="(() =>(router.push('/')))"
                class="hover:text-[#FFDB00] cursor-pointer transition duration-500 ease-in-out">Inicio
            </li>
            <li class="hover:text-[#FFDB00] cursor-pointer transition duration-500 ease-in-out">Sobre nosotros</li>
            <li class="nav-item hover:text-[#FFDB00] cursor-default">
              <a
                  class="py-10 px-5"
                  @mouseover="openModal('Productos')"
                  @mouseleave="closeModal('Productos')"
              >
                Productos
              </a>
              <div
                  v-if="openModal"
                  class="w-[400px] hidden  opacity   duration-1000 transition modal-shadow text-white  left-1/2 z-50 bg-[#0371ABE5] fixed top-0 mt-8">
                <ul class=" p-4 flex flex-col gap-3 font-normal">
                  <li>
                    <a class="pt-4 cursor-pointer" @click="filterProducts('essential')">Esenciales</a>
                  </li>
                  <li>
                    <a class="pt-4 cursor-pointer" @click="filterProducts('cleaning')">Limpieza</a>
                  </li>
                  <li>
                    <a class="pt-4 cursor-pointer" @click="filterProducts('care')">Cuidado personal</a>
                  </li>
                  <li>
                    <a class="pt-4 cursor-pointer" @click="filterProducts('confectionery')">Confitería o Golosinas</a>
                  </li>
                  <li>
                    <a class="pt-4 cursor-pointer" @click="filterProducts('new')">Refrigerados</a>
                  </li>
                  <li>
                    <a class="pt-4 cursor-pointer" @click="filterProducts('all')">Todos los productos</a>
                  </li>
                  <li v-if="isSpecialUser">
                    <a class="pt-4 cursor-pointer" @click="filterProducts('no-images')">Productos sin imágenes</a>
                  </li>
                </ul>
              </div>
            </li>
            <li class="hover:text-[#FFDB00] cursor-pointer transition duration-500 ease-in-out">
              <NuxtLink to="/helpPage">¿Necesitas ayuda?</NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex gap-x-16">
        <ul v-if="!userData?.uid"
            class="text-start rounded-lg p-[4px] flex items-center pr-4 gap-2 border-2 border-[#FFDB00]">
          <font-awesome-icon class="text-2xl text-[#FFDB00]" :icon="faUserCircle"/>
          <div class="relative">
            <li @click="goToLogin" class="text-white hover:text-yellow-500 text-sm hover mb-2">
              Iniciar sesión
            </li>
            <p class="text-center text-white absolute -top-[3px] -right-[21px] mr-2 ">o</p>
            <li @click="goToRegister" class="text-white text-sm -mt-2 hover:text-yellow-500 hover">Crear cuenta</li>
          </div>
        </ul>

        <div v-else class="flex items-center">

          <div v-if="!userData?.Image"
               class="text-white w-[30px] h-[30px] rounded-full bg-slate-500 flex justify-center items-center">
            <el-icon size="25">
              <Avatar/>
            </el-icon>
          </div>
          <el-image v-else class="rounded-[100%] w-[30px] h-[30px]" :src="userData.Image" alt="photo"/>

          <el-menu
              mode="horizontal"
              :ellipsis="false"
              class="menu_profile"
          >
            <el-sub-menu index="0">
              <template #title>
                <p class="whitespace-nowrap overflow-hidden text-ellipsis w-[90px]">
                 ¡Hola  {{ userData.PrimerNombre }}!
                </p>
              </template>
              <el-menu-item @click="goToProfile" index="0-1">Perfil</el-menu-item>
              <el-menu-item index="0-2">Mi cuenta</el-menu-item>
              <el-menu-item @click="() => navigateTo('/purchaseHistoryPage')" index="0-3">Mis Compras</el-menu-item>
              <el-menu-item @click="logOut" index="0-3">Cerrar sesión</el-menu-item>
            </el-sub-menu>
          </el-menu>
        </div>

        <div class="cart-icon">
          <el-badge :value="totalAmount">
            <el-image @click="openCart"
                      class="w-[40px] cursor-pointer hover:scale-105 transition duration-500 ease-in-out" :src="cart"
                      alt="cart img"/>
          </el-badge>
          <p class="-mt-2 text-sm text-white">{{ formatCurrency(totalPrice) }}</p>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav-item ul li:hover {
  color: #FFDB00;
  position: relative;
}

.scrolled {
  backdrop-filter: blur(10px);
  transition: backdrop-filter 0.5s ease;
}

.hover {
  cursor: pointer;
}

.input_search .el-input__wrapper {
  background: none;
  border-radius: 40px;
  border-color: #FFDB00;
  box-shadow: 0 0 0 3px #FFDB00;
}

.input_search .el-input__wrapper .el-input__inner {
  padding: 0;
  border-style: none;
  color: white;
}

.menu_profile {
  --el-menu-bg-color: none !important;
  --el-menu-text-color: #FFDB00 !important;
}

.menu-items {
  --el-menu-bg-color: #0C172B !important;
  border-style: none !important;
  --el-menu-text-color: #FFDB00 !important;
  list-style: none !important;
  border-bottom: none !important;
}

.el-menu {
  --el-menu-bg-color: #0e3689;
  --el-menu-text-color: #fff;
  border-radius: 2px !important;
  border-color: transparent !important;
}

.nav-item:hover .opacity {
  display: block;
  animation: linear .8s liner;
}

@keyframes liner {
  0% {
    opacity: 0;

  }
  100% {
    opacity: 1;

  }
}

.nav-item:hover .opacity {
  opacity: 1;
}

.modal-shadow {
  box-shadow: 1px 1px 1px 2px rgba(99, 93, 93, 0.75);
  -webkit-box-shadow: 1px 1px 9px 1px rgba(99, 93, 93, 0.75);
  -moz-box-shadow: 1px 1px 7px 9px rgba(99, 93, 93, 0.75);
}

/* Ajustes adicionales para responsive */
/*@media (max-width: 1024px) {
  #mainHeader {
    @apply h-[60px];
  }
}*/
</style>