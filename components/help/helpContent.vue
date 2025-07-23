<script setup lang="ts">
const activeTab = ref('contact')
const showPolicyModal = ref(false)
const currentPolicy = ref({
  title: '',
  content: ''
})

const whatsappNumber = 965877767;
const whatsappMessage = 'Hola, necesito ayuda con mi compra en CSJ E-commerce';

const policies = {
  terms: {
    title: 'Términos y Condiciones',
    content: `Al utilizar CSJ E-commerce, aceptas los siguientes términos:

1. Uso del Servicio
- Debes ser mayor de 18 años
- Proporcionar información precisa
- Mantener segura tu cuenta

2. Compras
- Precios en soles peruanos
- Confirmación por email
- Derecho a cancelar pedidos

3. Envíos
- Tiempos estimados no garantizados
- Costos según destino
- Seguimiento de pedidos

4. Responsabilidades
- Productos según descripción
- Disponibilidad sujeta a stock
- Derecho a modificar términos`
  },
  returns: {
    title: 'Política de Devoluciones',
    content: `Nuestra política de devoluciones está diseñada para tu tranquilidad:

1. Periodo de Devolución
- 7 días desde la recepción
- Producto sin usar y en empaque original
- Prueba de compra requerida

2. Proceso
- Contactar servicio al cliente
- Llenar formulario de devolución
- Coordinar recojo o envío

3. Reembolsos
- Mismo método de pago original
- Proceso en 5-7 días hábiles
- Costos de envío no reembolsables

4. Excepciones
- Productos personalizados
- Artículos de higiene personal
- Productos con descuento especial`
  }
}

const openPolicyModal = (type: 'terms' | 'returns') => {
  currentPolicy.value = policies[type]
  showPolicyModal.value = true
}
</script>

<template>
  <div class="max-w-4xl mx-auto p-2 sm:p-4 bg-white rounded-lg shadow-lg">
    <el-tabs v-model="activeTab" class="demo-tabs" stretch>
      <!-- Contacto Directo -->
      <el-tab-pane label="Contacto" name="contact">
        <div class="p-3 sm:p-6 space-y-4 sm:space-y-6">
          <h2 class="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Contacto Directo</h2>
          
          <!-- WhatsApp -->
          <div class="flex flex-col sm:flex-row items-center sm:space-x-4 p-3 sm:p-4 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
               @click="generateWhatsAppLink(whatsappMessage, whatsappNumber)">
            <div class="w-16 h-16 sm:w-12 sm:h-12 bg-green-500 rounded-full flex items-center justify-center mb-3 sm:mb-0">
              <svg class="w-8 h-8 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/>
              </svg>
            </div>
            <div class="text-center sm:text-left">
              <h3 class="text-lg font-semibold text-gray-800">WhatsApp</h3>
              <p class="text-gray-600">Chatea con nosotros en tiempo real</p>
            </div>
          </div>

          <!-- Horario de Atención -->
          <div class="mt-4 sm:mt-6 p-3 sm:p-4 bg-gray-50 rounded-lg">
            <h3 class="text-lg font-semibold text-gray-800 mb-2">Horario de Atención</h3>
            <div class="space-y-1 text-center sm:text-left">
              <p class="text-gray-600">Lunes a Viernes: 9:00 AM - 18:00 PM</p>
              <p class="text-gray-600">Sábados: 9:00 AM - 14:00 PM</p>
            </div>
          </div>
        </div>
      </el-tab-pane>

      <!-- Preguntas Frecuentes -->
      <el-tab-pane label="FAQ" name="faq" class="px-2 sm:px-0">
        <div class="p-3 sm:p-6">
          <h2 class="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 text-center sm:text-left">Preguntas Frecuentes</h2>
          
          <el-collapse class="custom-collapse">
            <el-collapse-item title="¿Cómo realizo un pedido?" name="1">
              <div class="text-sm sm:text-base">
                <p>Para realizar un pedido, sigue estos pasos:</p>
                <ol class="list-decimal ml-5 mt-2 space-y-2">
                  <li>Selecciona los productos que deseas comprar</li>
                  <li>Agrégalos al carrito de compras</li>
                  <li>Procede al checkout</li>
                  <li>Completa tus datos de envío y pago</li>
                  <li>Confirma tu pedido</li>
                </ol>
              </div>
            </el-collapse-item>
            <el-collapse-item title="¿Cuáles son los métodos de pago?" name="2">
              <p class="text-sm sm:text-base">Aceptamos los siguientes métodos de pago:</p>
              <ul class="list-disc ml-5 mt-2 space-y-2 text-sm sm:text-base">
                <li >Tarjetas de crédito/débito</li>
                <li>Transferencia bancaria</li>
                <li>Pago contra entrega</li>
              </ul>
            </el-collapse-item>

            <el-collapse-item title="¿Cuál es el tiempo de entrega?" name="3">
              <p class="text-sm sm:text-base">El tiempo de entrega varía según el horario que compro:</p>
              <ul class="list-disc ml-4 mt-2 space-y-2 text-sm sm:text-base">
                <li>Entrega durante el dia, si compro hasta antes de las 5:00pm</li>
                <li>Entrega al siguiente dia, si compro después de las 5:00pm</li>
              </ul>
            </el-collapse-item>
          </el-collapse>
        </div>
      </el-tab-pane>

      <!-- Políticas -->
      <el-tab-pane label="Políticas" name="policies">
        <div class="p-3 sm:p-6 space-y-4 sm:space-y-6">
          <h2 class="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 text-center sm:text-left">Políticas</h2>

          <!-- Política de Privacidad -->
          <div class="mb-6 sm:mb-8 text-center sm:text-left">
            <h3 class="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">Política de Privacidad</h3>
            <p class="text-gray-600 mb-4 text-sm sm:text-base">En CSJ E-commerce, nos comprometemos a proteger tu privacidad...</p>
            <el-button type="primary" class="w-full sm:w-auto" @click="">
                <NuxtLink to="https://www.comsanjuan.com/Privacidad/PoliticaPrivacidad.html" target="blank">
                    Leer más
                </NuxtLink>
            </el-button>
          </div>

          <!-- Términos y Condiciones -->
          <div class="mb-8">
            <h3 class="text-xl font-semibold text-gray-800 mb-4">Términos y Condiciones</h3>
            <p class="text-gray-600 mb-4">Al utilizar nuestro servicio, aceptas los siguientes términos...</p>
            <el-button type="primary" @click="openPolicyModal('terms')">Leer más</el-button>
          </div>

          <!-- Política de Devoluciones -->
          <div>
            <h3 class="text-xl font-semibold text-gray-800 mb-4">Política de Devoluciones</h3>
            <p class="text-gray-600 mb-4">Nuestra política de devoluciones está diseñada para tu tranquilidad...</p>
            <el-button type="primary" @click="openPolicyModal('returns')">Leer más</el-button>
          </div>
        </div>
      </el-tab-pane>

      <!-- Modal de Políticas -->
      <el-dialog
        v-model="showPolicyModal"
        :title="currentPolicy.title"
        fullscreen
        :show-close="true"
        class="policy-modal"
      >
        <div class="max-w-4xl mx-auto p-4 sm:p-6 whitespace-pre-wrap">
          <p class="text-gray-700 text-sm sm:text-base leading-relaxed">
            {{ currentPolicy.content }}
          </p>
        </div>
        <template #footer>
          <div class="flex justify-end">
            <el-button @click="showPolicyModal = false">Cerrar</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- Sobre Nosotros -->
      <el-tab-pane label="Nosotros" name="about">
        <div class="p-3 sm:p-6 space-y-4 sm:space-y-6">
          <h2 class="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 text-center sm:text-left">Sobre CSJ E-commerce</h2>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <!-- Misión -->
            <div class="p-3 sm:p-4 bg-blue-50 rounded-lg text-center sm:text-left">
              <h3 class="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Nuestra Misión</h3>
              <p class="text-gray-600 text-sm sm:text-base">Proporcionar la mejor experiencia de compra online...</p>
            </div>

            <!-- Visión -->
            <div class="p-3 sm:p-4 bg-green-50 rounded-lg text-center sm:text-left">
              <h3 class="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Nuestra Visión</h3>
              <p class="text-gray-600 text-sm sm:text-base">Ser la plataforma líder en comercio electrónico...</p>
            </div>
          </div>

          <!-- Valores -->
          <div class="mt-4 sm:mt-6">
            <h3 class="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4 text-center sm:text-left">Nuestros Valores</h3>
            <ul class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <li class="p-3 bg-gray-50 rounded-lg text-center">
                <h4 class="font-semibold text-gray-800">Calidad</h4>
                <p class="text-gray-600 text-sm">Excelencia en cada producto</p>
              </li>
              <li class="p-3 bg-gray-50 rounded-lg text-center">
                <h4 class="font-semibold text-gray-800">Confianza</h4>
                <p class="text-gray-600 text-sm">Transparencia en cada transacción</p>
              </li>
              <li class="p-3 bg-gray-50 rounded-lg text-center">
                <h4 class="font-semibold text-gray-800">Innovación</h4>
                <p class="text-gray-600 text-sm">Mejora continua</p>
              </li>
            </ul>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped>
.custom-collapse :deep(.el-collapse-item__header) {
  font-size: 1rem;
  padding: 1rem;
}

@media (max-width: 640px) {
  .custom-collapse :deep(.el-collapse-item__header) {
    font-size: 0.875rem;
    padding: 0.75rem;
  }
}

.policy-modal :deep(.el-dialog__body) {
  padding: 0;
}

.policy-modal :deep(.el-dialog__header) {
  padding: 20px;
  margin-right: 0;
  border-bottom: 1px solid #e5e7eb;
}

.policy-modal :deep(.el-dialog__footer) {
  padding: 20px;
  border-top: 1px solid #e5e7eb;
}
</style>