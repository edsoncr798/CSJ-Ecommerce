<script setup lang="ts">
import logoCSJ from '@/static/images/PNG/LOGOTIPO AL MARGEN.png'
import {Search} from '@element-plus/icons-vue'
import {faShoppingCart} from "@fortawesome/free-solid-svg-icons";
import {Avatar} from "@element-plus/icons-vue";

const isLogin = ref(false);
const router = useRouter();


const model = ref({
  textSearch: '',
})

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
  router.push('/');
}

</script>

<template>
  <header class="w-full h-[300px]">
    <div class="w-[95%] h-full mx-auto flex justify-between  pt-10 items-start">

      <img @click="goToHome" :src="logoCSJ" alt="logo CSJ" class="hover:cursor-pointer w-[150px] -mt-5">

      <div class="h-[80%] flex flex-col justify-between">
        <el-input
            size="large"
            style="width: 600px; margin: 0 auto"
            class="input_search"
            v-model="model.textSearch"
            :suffix-icon="Search"
            placeholder="Buscar producto..."
        />
        <div>
          <ul class="flex text-white justify-between items-center">
            <li class="hover">Inicio</li>
            <li class="hover">Acerca de</li>
            <li class="hover">Productos</li>
            <li class="hover">Lineas</li>
            <li class="hover">Contacto</li>
          </ul>
        </div>
      </div>

      <div class="flex gap-x-16">
        <ul v-if="!isLogin" class="text-center">
          <li @click="goToLogin" class="text-sm hover p-0 -mb-2 text-yellow-500">Iniciar sesión</li>
          <p class="p-0 text-center text-yellow-500">o</p>
          <li @click="goToRegister" class="text-sm -mt-2 text-yellow-500 hover">Crear cuenta</li>
        </ul>

        <div v-else class="flex justify-start">

          <div class="text-white w-[30px] h-[30px] rounded-full bg-slate-500 flex justify-center items-center">
            <el-icon size="25">
              <Avatar/>
            </el-icon>
          </div>

          <el-menu
              mode="horizontal"
              :ellipsis="false"
              class="menu_profile"
          >
            <el-sub-menu index="0">
              <template #title>Nombre</template>
              <el-menu-item index="0-1">Perfil</el-menu-item>
              <el-menu-item index="0-2">Mi cuenta</el-menu-item>
              <el-menu-item index="0-3">Mis Pedidos</el-menu-item>
              <el-menu-item index="0-3">Cerrar sesión</el-menu-item>
            </el-sub-menu>
          </el-menu>
        </div>

        <font-awesome-icon
            class="hover:scale-125 cursor-pointer text-[#FFDB00] transition duration-500 ease-in-out"
            size="2xl"
            :icon="faShoppingCart"
        />
      </div>


    </div>
  </header>
</template>

<style>

.hover {
  cursor: pointer;
}

.input_search .el-input__wrapper {
  background-color: #0C172B;
  border-radius: 40px;
  border-color: #FFDB00;
  box-shadow: 0 0 0 3px #FFDB00;
}

.input_search .el-input__wrapper .el-input__inner {
  padding: 0;
  border-style: none;
}

.menu_profile{
  margin-top: -15px;
  --el-menu-bg-color:#0C172B !important;
  --el-menu-text-color: #FFDB00 !important;
}

.menu-items{
  --el-menu-bg-color: #0C172B !important;
  border-style: none !important;
  --el-menu-text-color: #FFDB00 !important;
  list-style: none !important;
  border-bottom: none !important;
}



.el-menu {
  --el-menu-bg-color: #0C172B;
  border-radius: 2px !important;
  border-color: #0c172b !important;
}

</style>