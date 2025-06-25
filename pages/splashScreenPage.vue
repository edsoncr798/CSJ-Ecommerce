<script setup lang="ts">

const isVisible = ref(true)

onMounted(() => {
    setTimeout(() => {
        isVisible.value = false
    }, 5000)
})

</script>


<template>
    <div v-if="isVisible" class="fixed spash-content inset-0 flex items-center justify-center overflow-hidden">
        <!-- Fondo con imagen de la empresa -->
  
        <div class="bg-image absolute inset-0">
            <div class="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>

        <!-- Contenido central -->
        <div class="relative text-center text-white px-4 w-full max-w-md md:max-w-xl mx-auto">
            <!-- Logo principal -->
            <img src="/static/images/PNG/logoCSJ.png" alt="Logo CSJ" class="mx-auto w-28 h-28 md:w-40 md:h-40 mb-4 md:mb-8" />

            <!-- Animación de carrito de compras -->
            <div class="relative w-16 h-16 md:w-24 md:h-24 mx-auto mb-4 md:mb-8">
                <svg class="animate-bounce" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 16M17 13L14.7 16M4.7 16H14.7M4.7 16L3 18H15"
                        stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>

                <!-- Círculos animados alrededor del carrito -->
                <div class="absolute top-0 left-0 w-full h-full">
                    <div
                        class="animate-spin-slow absolute w-full h-full border-2 md:border-4 border-white border-t-transparent rounded-full">
                    </div>
                </div>
            </div>

            <!-- Barra de progreso -->
            <div class="w-32 md:w-64 h-2 mx-auto bg-white bg-opacity-20 rounded-full overflow-hidden">
                <div class="h-full bg-white animate-progress rounded-full"></div>
            </div>

            <!-- Texto de carga -->
            <p class="mt-4 text-base md:text-xl font-semibold animate-pulse">Cargando...</p>
        </div>
    </div>
</template>

<style scoped>
.spash-content{
    z-index: 999;
}

.bg-image{
    background-image: url("../static/images/JPG/edific-csj.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}
@keyframes progress {
    0% {
        width: 0%
    }

    100% {
        width: 100%
    }
}

@keyframes spin-slow {
    from {
        transform: rotate(0deg)
    }

    to {
        transform: rotate(360deg)
    }
}

.animate-progress {
    animation: progress 2.5s linear;
}

.animate-spin-slow {
    animation: spin-slow 3s linear infinite;
}
</style>