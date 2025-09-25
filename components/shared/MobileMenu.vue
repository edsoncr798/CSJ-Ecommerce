<script setup lang="ts">
import logoCSJ from '@/static/images/PNG/logoCSJ.png';
import { useRouter } from 'vue-router';
//import { useCartStore } from '@/stores/cart';
import cart from '@/static/images/PNG/carrito 3.png';
import cartStore from '../cart/cart.store';
import { Avatar, ArrowDown } from '@element-plus/icons-vue'
import profileStorage from '../auth/profile.storage';
import { ElMessage } from 'element-plus';
import type { IUserDB } from '@/module/intarfaces';
import { getAuth, signOut } from 'firebase/auth';
const productsSearchModal = defineAsyncComponent(() => import('@/components/shared/productsSearchModal.vue'));

const router = useRouter();
const isOpen = ref(false);
const isProductMenuOpen = ref(false);
const totalAmount = computed(() => cartStore.getTotalAmount());
const userData = computed(() => profileStorage.getUsers());
const auth = getAuth();

const toggleMenu = () => {
    isOpen.value = !isOpen.value;
};

const toggleProductMenu = () => {
    isProductMenuOpen.value = !isProductMenuOpen.value;
};

const filterProducts = (filter: string) => {
    router.push({ path: `/products`, query: { filter } });
    isOpen.value = false;
};

// Computed para verificar si el usuario actual es el usuario especial (IdUsuario = 64)
const isSpecialUser = computed(() => {
    return userData.value?.IdUsuario === 64 || userData.value?.IdUsuario === 11718;
});

const goToHome = () => {
    router.push('/');
    isOpen.value = false;
};


const openCart = computed({
    get: () => cartStore.openCart(),
    set: (value) => {
        cartStore.setIsOpenCart(value)
    },
})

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

const handleLogin = () => {
    router.push('/loginPage');
};
</script>

<template>
    <header class="md:hidden h-[120px]">
        <div class="fixed top-0 left-0 w-full h-[120px] bg-[#0371ABE5] 
            px-4 z-50 flex flex-col  justify-around ">
            <div class="flex items-center justify-between relative">
                <!-- Menú de usuario mejorado -->
                <div v-if="!userData.uid" @click="handleLogin" class="text-white flex items-center gap-2">
                    <p class=" text-sm font-medium">
                        ¡Hola! Iniciar Sesión</p>
                    <el-icon>
                        <ArrowDown />
                    </el-icon>
                </div>
                <div v-else class="flex items-center">
                    <div v-if="!userData?.Image"
                        class="text-white w-[30px] h-[30px] rounded-full bg-slate-500 flex justify-center items-center">
                        <el-icon size="25">
                            <Avatar />
                        </el-icon>
                    </div>
                    <el-image v-else class="rounded-[100%] w-[30px] h-[30px]" :src="userData.Image" alt="photo" />

                    <el-menu mode="horizontal" :ellipsis="false" class="menu_profile">
                        <el-sub-menu index="0">
                            <template #title>
                                <p class="whitespace-nowrap overflow-hidden text-ellipsis w-[90px]">
                                    ¡Hola {{ userData.PrimerNombre }}!
                                </p>
                            </template>
                            <el-menu-item @click="() => navigateTo('/profilePage')" index="0-1">Perfil</el-menu-item>
                            <el-menu-item @click="() => navigateTo('/purchaseHistoryPage')" index="0-3">Mis
                                Compras</el-menu-item>
                            <el-menu-item @click="logOut" index="0-3">Cerrar sesión</el-menu-item>
                        </el-sub-menu>
                    </el-menu>
                </div>

                <!-- Carrito -->
                <div class="cart-mobile" @click="openCart = true">
                    <el-badge :value="totalAmount">
                        <el-image class="w-[30px] cursor-pointer" :src="cart" alt="cart img" />
                    </el-badge>
                </div>
                <!-- Menú hamburguesa -->
                <button @click="toggleMenu" class="menu-toggle">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path v-if="!isOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 6h16M4 12h16M4 18h16" />
                        <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <products-search-modal />

        </div>

        <!-- Menú desplegable con animación -->
        <transition enter-active-class="animate-slide-down" leave-active-class="animate-slide-up">
            <div v-if="isOpen" class="menu-content">
                <img :src="logoCSJ" alt="logo CSJ" class="menu-logo">

                <nav class="menu-nav">
                    <ul>
                        <li @click="goToHome">Inicio</li>
                        <li>Sobre nosotros</li>
                        <li class="products-menu">
                            <div class="products-header" @click="toggleProductMenu">
                                <span>Productos</span>
                                <svg :class="['arrow-icon', { 'rotate-180': isProductMenuOpen }]"
                                    xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                    <path fill="currentColor" d="M7 10l5 5 5-5z" />
                                </svg>
                            </div>
                            <transition enter-active-class="animate-expand" leave-active-class="animate-collapse">
                                <ul v-if="isProductMenuOpen" class="submenu-content">
                                    <li @click="filterProducts('essential')">Esenciales</li>
                                    <li @click="filterProducts('cleaning')">Limpieza</li>
                                    <li @click="filterProducts('care')">Cuidado personal</li>
                                    <li @click="filterProducts('confectionery')">Confitería o Golosinas</li>
                                    <li @click="filterProducts('new')">Refrigerados</li>
                                    <li v-if="isSpecialUser" @click="filterProducts('no-images')">Productos sin imágenes</li>
                                    <li @click="filterProducts('all')">Todos los productos</li>
                                </ul>
                            </transition>
                        </li>
                        <li>
                            <NuxtLink @click="() => isOpen = false" to="/helpPage">¿Necesitas ayuda?</NuxtLink>
                        </li>
                    </ul>
                </nav>
            </div>
        </transition>

    </header>
</template>

<style>
.menu-toggle {
    @apply text-white p-2;
}

.cart-mobile {
    @apply flex  absolute right-16 bottom-0 items-center cursor-pointer transition-transform duration-300 hover:scale-105;
}

/* Ajuste para el badge en móvil */
:deep(.el-badge__content) {
    @apply !transform !-translate-y-1 !translate-x-1;
}

.menu-content {
    @apply fixed top-[60px] z-50 left-0 w-full bg-[#0370ab] h-[calc(100vh-60px)] overflow-y-auto;
}

.menu-logo {
    @apply w-[120px] mx-auto mt-8 mb-8;
}

.menu-nav {
    @apply px-6;
}

.menu-nav ul {
    @apply space-y-4;
}

.menu-nav li {
    @apply text-white text-lg py-2 hover:text-[#FFDB00] transition-colors duration-300 cursor-pointer;
}

.products-menu {
    @apply overflow-hidden;
}

.products-header {
    @apply flex justify-between items-center;
}

.arrow-icon {
    @apply transition-transform duration-300;
}

.submenu-content {
    @apply pl-4 py-2;
}

.submenu-content li {
    @apply text-base py-1;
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

/* Animaciones */
@keyframes slideDown {
    from {
        transform: translateY(-100%);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}

@keyframes slideUp {
    from {
        transform: translateY(0);
        opacity: 1;
    }

    to {
        transform: translateY(-100%);
        opacity: 0;
    }
}

@keyframes expand {
    from {
        max-height: 0;
        opacity: 0;
    }

    to {
        max-height: 300px;
        opacity: 1;
    }
}

@keyframes collapse {
    from {
        max-height: 300px;
        opacity: 1;
    }

    to {
        max-height: 0;
        opacity: 0;
    }
}

.animate-slide-down {
    animation: slideDown 0.2s ease-out forwards;
}

.animate-slide-up {
    animation: slideUp 0.2s ease-out forwards;
}

.animate-expand {
    animation: expand 0.2s ease-out forwards;
}

.animate-collapse {
    animation: collapse 0.2s ease-out forwards;
}
</style>