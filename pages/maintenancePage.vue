<template>
  <div class="maintenance-blocker">
    <div class="maintenance-container">
      <div class="maintenance-content">
        <div class="maintenance-icon">
          <i class="fas fa-tools"></i>
        </div>
        <h1 class="maintenance-title">Sitio en Mantenimiento</h1>
        <p class="maintenance-text">
          Disculpa, estamos realizando tareas de mantenimiento en nuestro servidor.
        </p>
        <p class="maintenance-subtitle">
          Por favor, intenta acceder más tarde.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Bloquear todas las acciones del usuario
if (process.client) {
  // Prevenir scroll
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';
  
  // Deshabilitar clics en la página
  document.addEventListener('contextmenu', (e) => e.preventDefault(), true);
  document.addEventListener('mousedown', (e) => {
    if (e.button === 2) e.preventDefault();
  }, true);
}

onBeforeUnmount(() => {
  if (process.client) {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  }
})
</script>

<style scoped>
.maintenance-blocker {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow: hidden;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.maintenance-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.maintenance-content {
  text-align: center;
  color: white;
  max-width: 600px;
  padding: 20px;
  pointer-events: none;
}

.maintenance-icon {
  font-size: 80px;
  margin-bottom: 30px;
  opacity: 0.9;
  animation: bounce 2s infinite;
}

.maintenance-title {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 20px;
  letter-spacing: -1px;
}

.maintenance-text {
  font-size: 18px;
  margin-bottom: 15px;
  opacity: 0.95;
  line-height: 1.6;
}

.maintenance-subtitle {
  font-size: 16px;
  opacity: 0.85;
  font-style: italic;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@media (max-width: 768px) {
  .maintenance-title {
    font-size: 32px;
  }

  .maintenance-icon {
    font-size: 60px;
  }

  .maintenance-text {
    font-size: 16px;
  }

  .maintenance-subtitle {
    font-size: 14px;
  }
}
</style>
