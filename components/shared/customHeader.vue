<script setup lang="ts">
import logoCSJ from '@/static/images/PNG/LOGOTIPO AL MARGEN.png'
import cart from '@/static/images/PNG/carrito 3.png'
import {Search} from '@element-plus/icons-vue'
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
import {Avatar} from "@element-plus/icons-vue";
import profileStorage from "@/components/auth/profile.storage";
import {ElMessage} from "element-plus";
import {signOut, getAuth} from "@firebase/auth";
import type {IUser} from "@/module/intarfaces";
import cartStore from "@/components/cart/cart.store";

const userData = computed(() => profileStorage.getUsers())
const router = useRouter();

const auth = getAuth();

const model = ref({
  textSearch: '',
})

const isOpen = computed({
  get: () => cartStore.getCart(),
  set: (value) => {
    cartStore.setIsOpenCart(value);
  },
})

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

const close = async () => {
  try {
    await signOut(auth);
    ElMessage({
      type: 'success',
      message: 'Sesión cerrada con éxito',
    });
    localStorage.removeItem('user');
    profileStorage.setUser({} as IUser);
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

</script>

<template>
  <header id="mainHeader" class="bg-header w-full h-[150px] sticky top-0 z-50 header-style">
    <div class="w-[95%] h-full mx-auto flex justify-between items-center">

      <img @click="goToHome" :src="logoCSJ" alt="logo CSJ" class="hover:cursor-pointer w-[80px] -mt-3">

      <div>
        <el-input
            size="large"
            style="width: 600px; margin: 0 auto;"
            class="input_search"
            v-model="model.textSearch"
            :suffix-icon="Search"
            placeholder="Buscar producto..."
        />
        <div class="absolute bottom-0 left-1/2 transform pb-2 -translate-x-1/2  w-[1000px] min-w-[700px]">
          <ul class="flex text-white justify-between items-center">
            <li @click="(() =>(router.push('/')))" class="hover:text-[#FFDB00] hover:scale-125 cursor-pointer transition duration-500 ease-in-out">Inicio</li>
            <li class="hover:text-[#FFDB00] hover:scale-125 cursor-pointer transition duration-500 ease-in-out">Acerca de</li>
            <li @click="(() =>(router.push('/products')))" class="hover:text-[#FFDB00] hover:scale-125 cursor-pointer transition duration-500 ease-in-out">Productos</li>
            <li class="hover:text-[#FFDB00] hover:scale-125 cursor-pointer transition duration-500 ease-in-out">Lineas</li>
            <li class="hover:text-[#FFDB00] hover:scale-125 cursor-pointer transition duration-500 ease-in-out">Contacto</li>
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

          <div v-if="!userData?.photoURL" class="text-white w-[30px] h-[30px] rounded-full bg-slate-500 flex justify-center items-center">
            <el-icon size="25">
              <Avatar/>
            </el-icon>
          </div>
          <el-image v-else class="rounded-[100%] w-[30px] h-[30px]" :src="userData.photoURL" alt="photo"/>

          <el-menu
              mode="horizontal"
              :ellipsis="false"
              class="menu_profile"
          >
            <el-sub-menu index="0">
              <template  #title>
                <p class="whitespace-nowrap overflow-hidden text-ellipsis w-[90px]">
                  {{userData.first_name || userData.displayName}}
                </p>
              </template>
              <el-menu-item @click="goToProfile" index="0-1">Perfil</el-menu-item>
              <el-menu-item index="0-2">Mi cuenta</el-menu-item>
              <el-menu-item index="0-3">Mis Pedidos</el-menu-item>
              <el-menu-item @click="close" index="0-3">Cerrar sesión</el-menu-item>
            </el-sub-menu>
          </el-menu>
        </div>

        <div>
          <el-badge class="" :value="0">
            <el-image @click="openCart" class="w-[40px] cursor-pointer hover:scale-105 transition duration-500 ease-in-out" :src="cart" alt="cart img"/>
          </el-badge>
          <p class="-mt-2 text-sm text-white">S/ 0.00</p>
        </div>
      </div>
    </div>
  </header>
</template>

<style>
.scrolled{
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


</style>