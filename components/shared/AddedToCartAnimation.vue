<script setup lang="ts">
interface Props {
  showModal: boolean;
  product: {
    name: string;
    image: string;
  } | null;
}

const props = defineProps<Props>();

// Añadir ref para el elemento de la animación
const modalRef = ref<HTMLElement | null>(null);

// Función para obtener la posición del carrito
const animateToCart = () => {
  const cartIcon = document.querySelector('.cart-icon');
  const modalElement = modalRef.value;
  
  if (cartIcon && modalElement) {
    const cartRect = cartIcon.getBoundingClientRect();
    const modalRect = modalElement.getBoundingClientRect();
    
    const distanceX = cartRect.left - modalRect.left + (cartRect.width / 2);
    const distanceY = cartRect.top - modalRect.top + (cartRect.height / 2);
    
    // Primero mostramos el modal en el centro
    modalElement.style.opacity = '1';
    modalElement.style.transform = 'scale(1)';
    
    // Después de un delay, iniciamos la animación hacia el carrito
    setTimeout(() => {
      modalElement.style.setProperty('--move-x', `${distanceX}px`);
      modalElement.style.setProperty('--move-y', `${distanceY}px`);
      modalElement.classList.add('animate-to-cart');
    }, 1000); // Esperamos 1 segundo antes de iniciar el movimiento
  }
};

// Observar cambios en showModal a través de props
watch(() => props.showModal, (newValue) => {
  if (newValue) {
    nextTick(() => {
      animateToCart();
    });
  }
});
</script>

<template>
  <Transition name="fade">
    <div v-if="props.showModal && props.product" 
         class="fixed inset-0 flex items-center justify-center z-50">
      <div ref="modalRef" class="product-added-modal">
        <div class="modal-content">
          <div class="product-image-container">
            <img :src="props.product?.image"
                 :alt="props.product.name" 
                 class="product-image">
          </div>
          <div class="product-info">
            <h3>¡Producto agregado!</h3>
            <p>{{ props.product.name }}</p>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.product-added-modal {
  @apply bg-white rounded-lg p-4 shadow-xl;
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 0.3s, transform 0.3s;
}

.modal-content {
  @apply flex items-center gap-4;
}

/* Contenedor de imagen responsive */
.product-image-container {
  @apply w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden;
}

.product-image {
  @apply w-full h-full object-contain;
}

.product-info {
  @apply flex flex-col;
}

.product-info h3 {
  @apply text-base md:text-lg font-bold text-green-600;
}

.product-info p {
  @apply text-xs md:text-sm text-gray-600 max-w-[150px] md:max-w-[200px] truncate;
}

/* Media queries para diferentes tamaños de pantalla */
@media (max-width: 640px) {
  .product-added-modal {
    @apply mx-4;
    max-width: calc(100% - 2rem);
  }

  .modal-content {
    @apply gap-2;
  }
}

/* Animaciones */
@keyframes move-to-cart {
  0% {
    transform: scale(1) translate(0, 0);
    opacity: 1;
  }
  100% {
    transform: scale(0.3) translate(var(--move-x), var(--move-y));
    opacity: 0;
  }
}

.animate-to-cart {
  animation: move-to-cart 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

/* Transiciones */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Ajustes para dispositivos móviles en modo landscape */
@media (max-height: 500px) and (orientation: landscape) {
  .product-added-modal {
    @apply py-2;
  }

  .product-image-container {
    @apply w-12 h-12;
  }

  .product-info h3 {
    @apply text-sm;
  }

  .product-info p {
    @apply text-xs;
  }
}
</style>