<script setup lang="ts">
interface Props {
  showModal: boolean;
  product: {
    name: string;
    image: string;
  } | null;
}

const props = defineProps<Props>();

// Ref para el elemento de la animación
const modalRef = ref<HTMLElement | null>(null);

// Función para animar la eliminación
const animateRemoval = () => {
  const modalElement = modalRef.value;
  
  if (modalElement) {
    modalElement.style.opacity = '1';
    modalElement.style.transform = 'scale(1)';
    
    setTimeout(() => {
      modalElement.classList.add('animate-remove');
    }, 500);
  }
};

// Observar cambios en showModal
watch(() => props.showModal, (newValue) => {
  if (newValue) {
    nextTick(() => {
      animateRemoval();
    });
  }
});
</script>

<template>
  <Transition name="fade">
    <div v-if="props.showModal && props.product" 
         class="fixed inset-0 flex items-center justify-center z-50">
      <div ref="modalRef" class="product-removed-modal">
        <div class="modal-content">
          <div class="product-image-container">
            <img :src="props.product?.image"
                 :alt="props.product.name" 
                 class="product-image">
          </div>
          <div class="product-info">
            <h3>Producto eliminado</h3>
            <p>{{ props.product.name }}</p>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.product-removed-modal {
  @apply bg-white rounded-lg p-4 shadow-xl;
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 0.3s, transform 0.3s;
}

.modal-content {
  @apply flex items-center gap-4;
}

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
  @apply text-base md:text-lg font-bold text-red-600;
}

.product-info p {
  @apply text-xs md:text-sm text-gray-600 max-w-[150px] md:max-w-[200px] truncate;
}

@keyframes remove-animation {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1) rotate(5deg);
    opacity: 0.8;
  }
  100% {
    transform: scale(0) rotate(-10deg);
    opacity: 0;
  }
}

.animate-remove {
  animation: remove-animation 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

/* Responsive styles */
@media (max-width: 640px) {
  .product-removed-modal {
    @apply mx-4;
    max-width: calc(100% - 2rem);
  }

  .modal-content {
    @apply gap-2;
  }
}

/* Landscape mode */
@media (max-height: 500px) and (orientation: landscape) {
  .product-removed-modal {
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