<script setup lang="ts">
import { ElMessage } from 'element-plus';
import profileStorage from '../auth/profile.storage';
import cartStore from '../cart/cart.store';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { confirmOrder } from './actions/createOrder';
import { CircleCheckFilled } from '@element-plus/icons-vue';
import { faBagShopping, faMapLocation, faPenToSquare, faCheck } from '@fortawesome/free-solid-svg-icons';
import { insertOrder } from './actions/createOrder';
import { EPaymentMethod, type IKashioData, type IListAddress } from '@/module/intarfaces';
import checkStore from './check.store';
import { apiFetch } from '@/services/apiService';
import { useKashioSocket } from '@/composables/useKashioSocket';

const cartProducts = computed(() => cartStore.getCartProducts());
const totalPrice = computed(() => cartStore.getTotalPrice());
const totalWeight = computed(() => cartStore.getTotalWeight());
const userData = computed(() => profileStorage.getUsers());
const rucData = computed(() => profileStorage.getRucData());
const paymentMethod = computed(() => checkStore.getSelectedPaymentType());
  const orderId = ref(0);
  const router = useRouter();
  const isLoading = ref(false);
  const isAcceptTerm = ref(false);
  const paymentData = ref<IKashioData>();
  const isValidatingStock = ref(false);

// ✅ Variables para tooltip automático
const showTooltipOnHover = ref(false);

// ✅ Computed para validar si se puede proceder con el pago
const canProceedPayment = computed(() => {
  const hasItems = cartProducts.value.some(p => p.status === 'active' && p.quantity > 0);
  const hasPositiveTotal = Number(totalPrice.value) > 0;
  return isAcceptTerm.value && paymentMethod.value && paymentMethod.value !== 0 && hasItems && hasPositiveTotal;
});

// ✅ Computed para generar el mensaje de validación específico (actualizado en tiempo real)
const validationMessage = computed(() => {
  const hasPaymentMethod = paymentMethod.value && paymentMethod.value !== 0;
  const hasAcceptedTerms = isAcceptTerm.value;

  if (!hasPaymentMethod && !hasAcceptedTerms) {
    return 'Debe elegir un método de pago y aceptar los términos y condiciones';
  } else if (!hasPaymentMethod) {
    return 'Debe elegir un método de pago';
  } else if (!hasAcceptedTerms) {
    return 'Debe aceptar los términos y condiciones';
  }
  return '';
});

// ✅ Computed para mostrar tooltip automáticamente
const shouldShowTooltip = computed(() => {
  return !canProceedPayment.value && showTooltipOnHover.value;
});

const isCheck = () => {
  isAcceptTerm.value = !isAcceptTerm.value;
}

const showStockAdjustDialog = ref(false);
const stockAdjustItems = ref<Array<{ name: string; from: number; to: number; available: number }>>([]);
const stockRemovedItems = ref<Array<{ name: string; from: number }>>([]);
const hasShownStockDialogOnEnter = ref(false);

const validateStockOnCheckoutEnter = async () => {
  try {
    isValidatingStock.value = true;
    const before = cartStore.getCartProducts().filter(p => p.status === 'active');
    const { changed, zeroQtyItems } = await cartStore.syncStockFromAPI();
    const after = cartStore.getCartProducts().filter(p => p.status === 'active');
    isValidatingStock.value = false;
    if (changed) {
      const changes: Array<{ name: string; from: number; to: number; available: number }> = [];
      const removed: Array<{ name: string; from: number }> = [];
      after.forEach(p => {
        const prev = before.find(b => b.id === p.id);
        if (prev && prev.quantity !== p.quantity) {
          changes.push({ name: p.name, from: prev.quantity, to: p.quantity, available: p.stock });
        }
      });
      before.forEach(b => {
        const now = after.find(a => a.id === b.id);
        if (!now || (now && now.quantity === 0 && b.quantity > 0)) {
          removed.push({ name: b.name, from: b.quantity });
        }
      });
      stockAdjustItems.value = changes;
      stockRemovedItems.value = zeroQtyItems.map(i => ({ name: i.name, from: i.from }));
      showStockAdjustDialog.value = true;
    }
  } catch {}
};
// ✅ Función simplificada para manejar el click del botón pagar
const handlePaymentClick = () => {
  if (!canProceedPayment.value) {
    // Solo prevenir la acción, el tooltip ya se muestra automáticamente
    return;
  }
  
  // ✅ Si todo está bien, proceder con el pago
  createOrder();
};

// ✅ Funciones para manejar el hover
const handleMouseEnter = () => {
  if (!canProceedPayment.value) {
    showTooltipOnHover.value = true;
  }
};

const handleMouseLeave = () => {
  showTooltipOnHover.value = false;
};

const deliveryAddress = computed(() => profileStorage.getSelectedAddress());
const isOpenModalAddress = computed({
  get: () => checkStore.getIsOpenModalNewAddress(),
  set: (value) => {
    checkStore.setIsOpenModalNewAddress(value)
  }
});

const isOpenModalConfirmOrder = ref(false);

const isOpenModalKashio = computed({
  get: () => checkStore.getIsOpenModalKashioPayment(),
  set: (value) => {
    checkStore.setIsOpenModalKashioPayment(value)
  }
})

// Cargar dirección almacenada o la predeterminada del usuario
const addressSelection = ref<IListAddress | null>(null);

onMounted(() => {
  if (rucData.value.IdUsuario) {
    // Si hay datos de RUC, usar esos datos
    addressSelection.value = {
      Id: rucData.value.IdUsuario,
      Descripcion: rucData.value.Direccion,
      Distrito: rucData.value.Distrito,
      Departamento: rucData.value.Departamento || '',
      Provincia: rucData.value.Provincia || ''
    };
  } else {
    // Si no hay RUC, usar la dirección del usuario
    const storedAddress = profileStorage.getSelectedAddress();
    if (storedAddress && Object.keys(storedAddress).length > 0) {
      addressSelection.value = storedAddress as IListAddress;
    } else {
      // Si no hay dirección almacenada, usar los datos del usuario
      if (userData.value && userData.value.IdDireccion) {
        addressSelection.value = {
          Id: userData.value.IdDireccion,
          Descripcion: userData.value.Direccion,
          Distrito: userData.value.Distrito,
          Departamento: userData.value.Departamento,
          Provincia: userData.value.Provincia
        };
      }
    }
  }
});
onMounted(async () => {
  await validateStockOnCheckoutEnter();
});

// **Actualizar la dirección y guardarla en profileStorage**
watch(deliveryAddress, (newAddress) => {
  if (newAddress && Object.keys(newAddress).length > 0) {
    addressSelection.value = newAddress as IListAddress;
    profileStorage.setSelectedAddress(newAddress);
  }
});

const orderData = computed(() => ({
  IdPersona: rucData.value.IdUsuario == null ? userData.value.IdUsuario : rucData.value.IdUsuario,
  IdDireccionEntrega: addressSelection.value?.Id,
  TotalVenta: totalPrice.value,
  Peso: totalWeight.value,
  TipoCp: paymentMethod.value,
  items: cartProducts.value
    .filter(product => product.status === 'active' && product.quantity > 0)
    .map(product => ({
    IdProducto: product.id,
    IdUnidad: product.idUnidad,
    Peso: product.weight * product.quantity,
    Descripcion: product.name,
    Cantidad: product.quantity,
    Precio: product.price,
    Total: product.price * product.quantity
  })),
}));

  const createOrder = async () => {
    const api_urlVisa = '/payment/openpay/initialize'
    const api_urlKashio = '/payment/kashio/initialize'
    try {
    isValidatingStock.value = true;
    const before = cartStore.getCartProducts().filter(p => p.status === 'active');
    const { changed, adjustedCount, stockOnlyCount, zeroQtyItems } = await cartStore.syncStockFromAPI();
    const after = cartStore.getCartProducts().filter(p => p.status === 'active');
    isValidatingStock.value = false;
    if (changed) {
      if (hasShownStockDialogOnEnter.value) return;
      const changes: Array<{ name: string; from: number; to: number; available: number }> = [];
      const removed: Array<{ name: string; from: number }> = [];
      after.forEach(p => {
        const prev = before.find(b => b.id === p.id);
        if (prev && prev.quantity !== p.quantity) {
          changes.push({ name: p.name, from: prev.quantity, to: p.quantity, available: p.stock });
        }
      });
      before.forEach(b => {
        const now = after.find(a => a.id === b.id);
        if (!now || (now && now.quantity === 0 && b.quantity > 0)) {
          removed.push({ name: b.name, from: b.quantity });
        }
      });
      stockAdjustItems.value = changes;
      stockRemovedItems.value = zeroQtyItems.map(i => ({ name: i.name, from: i.from }));
      showStockAdjustDialog.value = true;
      hasShownStockDialogOnEnter.value = true;
      return;
    }
    const itemsToSend = orderData.value.items;
    const totalToSend = Number(orderData.value.TotalVenta);
    if (!itemsToSend || itemsToSend.length === 0 || !totalToSend || totalToSend <= 0) {
      ElMessage({
        type: 'warning',
        message: 'No puede crear una orden vacía o con total 0. Revise su carrito.',
        duration: 5000,
        icon: CircleCheckFilled,
      });
      return;
    }
    console.log('items a enviar (checkout web):', itemsToSend.map(i => ({ IdProducto: i.IdProducto, IdUnidad: i.IdUnidad, Cantidad: i.Cantidad, Precio: i.Precio, Peso: i.Peso })));
    isLoading.value = true;

    const orderResponse = await insertOrder(orderData.value);
    const order_id = orderResponse.data.IdCp;
    orderId.value = order_id;
    console.log('respuesta del idCp de la orden creada: ', order_id);

    if (!order_id) {
      ElMessage({
        type: 'warning',
        message: '¡UPS! Error al procesar su compra, vuelva a intentarlo más tarde.',
        duration: 5000,
        icon: CircleCheckFilled,
      });
      return;
    }

    // Marcar procesamiento solo en métodos que requieren espera (se aplicará en Kashio)

    const payload = {
      order_id,
      amount: parseFloat(totalPrice.value.toString()).toFixed(2),
      name: userData.value.PrimerNombre,
      last_name: userData.value.ApellidoPaterno,
      phone_number: userData.value.Telefono,
      email: userData.value.Email
    };

    if (paymentMethod.value === EPaymentMethod.cash) {
      isLoading.value = false;
      isOpenModalConfirmOrder.value = true
      await confirmOrder(order_id);
      return;
    }

    if (paymentMethod.value === EPaymentMethod.visa) {
      checkStore.setSelectedPaymentType(EPaymentMethod.visa)
      console.log('Llamando a Openpay con:', payload);

      const response = await apiFetch(api_urlVisa, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (response.redirect_url && response.transaction_id) {
        isLoading.value = false;
        localStorage.setItem('order_id', order_id);
        localStorage.setItem('transaction_id', response.transaction_id);
        window.location.href = response.redirect_url;
      } else {
        isLoading.value = false;
        console.error('Error al generar pago:', response);
      }
    }

    if (paymentMethod.value === EPaymentMethod.kashio) {
      const kashioSocket = useKashioSocket();

      kashioSocket.joinPaymentRoom(order_id);

      // Activar estado de procesamiento solo para Kashio
      cartStore.setProductsProcessing(order_id.toString());
      cartStore.setProcessingPayment(true);

      kashioSocket.onPaymentStatus(order_id, {
        onSuccess: (data) => {
          console.log('Pago exitoso, abriendo modal');
          isLoading.value = false;
          isOpenModalKashio.value = false;
          router.push(`/confirmationPage?order_id=${order_id}`);
        },
        onError: (message) => {
          console.log('Pago fallido');
          isLoading.value = false;
          isOpenModalKashio.value = false;
          router.push(`/confirmationPage?order_id=${order_id}`);
        }
      });

      watch(isOpenModalConfirmOrder, (newValue) => {
        if (!newValue) {
          kashioSocket.cleanup();
        }
      });
      console.log('Llamando a Openpay con:', payload);

      try {
        const response = await apiFetch(api_urlKashio, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        console.log('Respuesta de Kashio:', response);

        if (response.amount) {
          isLoading.value = false;
          localStorage.setItem('transaction_id', response.transaction_id);
          isOpenModalKashio.value = true;
          paymentData.value = {
            amount: response.amount,
            order_id: response.order_id,
            due_date: response.due_date,
            reference: response.reference,
            barcode_url: response.barcode_url,
            pdf_url: response.pdf_url
          };
        } else {
          isLoading.value = false;
          console.error('Error al generar pago:', response);
        }
      } catch (error) {
        isLoading.value = false;
        console.error('Error al procesar la solicitud:', error);
      }
    }
  } catch (error) {
    console.error('Error al procesar la solicitud:', error);
    // Revertir el estado de procesamiento si hay error
    cartStore.setProductsActive();
    cartStore.setProcessingPayment(false);
  } finally {
    isLoading.value = false;
    checkStore.setSelectedPaymentType(0);
  }
};
</script>

<template>
  <check-out-components-store-payment-view v-if="paymentData" v-model="isOpenModalKashio" :payment="paymentData" />
  <check-out-components-confirm-order v-model="isOpenModalConfirmOrder" :order_id="orderId" />
  <shared-new-address-modal v-model="isOpenModalAddress" />
  <el-dialog v-model="showStockAdjustDialog" title="Ajustes por stock" width="500px">
    <div v-if="stockAdjustItems.length > 0" class="mb-4">
      <h3 class="font-semibold mb-2">Se ajustaron cantidades</h3>
      <ul>
        <li v-for="it in stockAdjustItems" :key="it.name" class="text-sm">
          {{ it.name }}: {{ it.from }} → {{ it.to }} (disponible {{ it.available }})
        </li>
      </ul>
    </div>
    <div v-if="stockRemovedItems.length > 0">
      <h3 class="font-semibold mb-2">Productos sin stock</h3>
      <ul>
        <li v-for="it in stockRemovedItems" :key="it.name" class="text-sm">
          {{ it.name }}: removido (antes {{ it.from }})
        </li>
      </ul>
    </div>
    <template #footer>
      <el-button type="primary" @click="() => { showStockAdjustDialog = false; }">Entendido</el-button>
      <el-button @click="() => { showStockAdjustDialog = false; router.push('/cartDetailsPage'); }">Ir al carrito</el-button>
    </template>
  </el-dialog>
  <article class="w-[80%] min-h-[calc(100vh-40px)] gap-5 pt-5 mt-10 flex justify-between overflow-y-auto">
    <div class="w-[70%]">
      <h1 class="text-3xl font-semibold">Verificar</h1>
      <div class="min-w-[400px] mt-8">
        <div>
          <p class="mb-5">1. Entrega</p>
          <el-card class="relative">
            <div @click="() => isOpenModalAddress = true"
              class="flex cursor-pointer items-center gap-1 absolute right-0 mr-5 top-0 mt-5">
              <p class="underline hover:no-underline text-sm">Modificar</p>
              <font-awesome-icon size="sm" :icon="faPenToSquare" />
            </div>
            <div class="flex items-center gap-2">
              <font-awesome-icon size="lg" class="text-slate-400" :icon="faMapLocation" />
              <p>{{ addressSelection?.Descripcion }}, {{ addressSelection?.Distrito }}</p>
            </div>
            <h2>{{ addressSelection?.Departamento }}, {{ addressSelection?.Provincia }}</h2>
          </el-card>
        </div>
        <div>
          <p class="my-5">2. Comprobante de pago</p>
          <check-out-components-proof-payment />
        </div>
        <div>
          <p class="my-5">3. Metodo de pago</p>
          <check-out-components-payment-method />
        </div>
      </div>
    </div>
    <div class="w-[30%] swipe">
      <el-card>
        <div class="flex items-center gap-4 border-b-[1px] py-2">
          <font-awesome-icon class="" size="2xl" :bounce="true" :icon="faBagShopping" />
          <h1 class="text-2xl font-black">Mis Pedidos</h1>
        </div>

        <div class="flex justify-center border-b mt-5 mb-5">
          <el-carousel indicator-position="none" style="height: 250px;">
            <el-carousel-item v-for="product in cartProducts" :key="product.id" style="width: 100%;">
              <div class="flex w-full flex-col gap-2 items-center">
                <div class="w-full grid place-items-center h-[150px] bg-[#f5f5f5] p-2">
                  <el-image class="h-full object-contain" :src="product.image" />
                </div>
                <div class="w-full">
                  <p class="text-sm text-start font-semibold">{{ product.name }}</p>
                </div>
                <div class="flex w-full items-center gap-2">
                  <p class="font-bold text-[12px]">Total:</p>
                  <strong class="text-red-500 text-[12px]">{{ formatCurrency(product.price * product.quantity) }}</strong>
                </div>
              </div>
            </el-carousel-item>
          </el-carousel>
        </div>

        <div class="border-b mb-5">
          <ul class="mb-5">
            <li class="flex justify-between items-center">
              <p class="text-[12px] text-[#707070]">SUBTOTAL</p>
              <p class="font-bold text-sm">{{ formatCurrency(totalPrice) }}</p>
            </li>
            <li class="flex justify-between items-center">
              <p class="text-[12px] text-[#707070]">ENVIO</p>
              <p class="font-bold text-sm">GRATIS</p>
            </li>
          </ul>
        </div>
        <div class="flex justify-between items-center mb-5">
          <p class="text-[12px] font-extrabold">TOTAL</p>
          <p class="text-sm font-extrabold">{{ formatCurrency(totalPrice) }}</p>
        </div>
        
        <!-- ✅ Botón con tooltip automático en hover -->
        <div class="payment-button-container">
          <el-tooltip
            v-model:visible="shouldShowTooltip"
            :content="validationMessage"
            placement="top"
            effect="dark"
            :show-arrow="true"
            :popper-class="'validation-tooltip'"
            :disabled="canProceedPayment"
          >
            <div 
              :class="canProceedPayment ? 'btn_pay' : 'btn_disabled'" 
              class='grid place-items-center w-full'
              @mouseenter="handleMouseEnter"
              @mouseleave="handleMouseLeave"
            >
              <el-button 
                :loading="isLoading" 
                size="large" 
                class="w-full" 
                type="primary" 
                round
                :disabled="!canProceedPayment || isValidatingStock"
                @click="handlePaymentClick"
              >
                Pagar
              </el-button>
            </div>
          </el-tooltip>
        </div>

        <div class="max-w-max mx-auto mt-5 flex justify-center items-center gap-2">
          <button @click.prevent="isCheck" :class="isAcceptTerm ? 'bg-blue-600 border-none' : ''"
            class="w-[20px] flex justify-center items-center h-[20px] rounded-[50%] border-[1px] border-slate-400">
            <font-awesome-icon v-if="isAcceptTerm" size="sm" :class="isAcceptTerm ? 'text-white' : ''"
              :icon="faCheck" />
          </button>
          <a href="https://www.comsanjuan.com/Privacidad/PoliticaPrivacidad.html" target="_blank"
            class="text-sm cursor-pointer hover:underline">Acepto los Términos y Condiciones</a>
        </div>
      </el-card>
    </div>
  </article>
</template>

<style>
.swipe .el-carousel__container {
  width: 250px;
}

.el-select .el-select__wrapper {
  background-color: #fff;
  border: 1px solid #dcdfe6;
  border-radius: 5px;
}

.swipe .el-carousel__arrow {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  font-size: 10px;
  top: 25%;
}

.swipe .el-carousel__arrow:hover {
  backdrop-filter: blur(8px);
  box-shadow: 0 0 30px rgba(227, 228, 237, 0.37);
  border: 2px solid rgba(255, 255, 255, 0.18);
  transition: 1s;
}

/* ✅ Estilos mejorados para el tooltip automático */
.payment-button-container {
  position: relative;
  width: 100%;
}

.btn_disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.validation-tooltip {
  z-index: 9999 !important;
  max-width: 300px;
  text-align: center;
  font-size: 14px;
  line-height: 1.4;
}

.validation-tooltip .el-tooltip__content {
  background-color: #f56565 !important;
  border-color: #f56565 !important;
  color: white !important;
  font-weight: 500;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(245, 101, 101, 0.3);
}

.validation-tooltip .el-popper__arrow::before {
  background-color: #f56565 !important;
  border-color: #f56565 !important;
}

/* ✅ Estilo para botón deshabilitado */
.btn_disabled .el-button {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn_disabled .el-button:hover {
  opacity: 0.6;
}
</style>
