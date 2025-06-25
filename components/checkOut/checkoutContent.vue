<script setup lang="ts">
import { ElMessage } from 'element-plus';
import profileStorage from '../auth/profile.storage';
import cartStore from '../cart/cart.store';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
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


const isCheck = () => {
  isAcceptTerm.value = !isAcceptTerm.value;
}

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

// **Actualizar la dirección y guardarla en profileStorage**
watch(deliveryAddress, (newAddress) => {
  if (newAddress && Object.keys(newAddress).length > 0) {
    addressSelection.value = newAddress as IListAddress;
    profileStorage.setSelectedAddress(newAddress);
  }
});

const orderData = computed(() => ({
  IdPersona: rucData.value.IdUsuario == null ? userData.value.IdUsuario : rucData.value.IdUsuario,
  IdDireccionEntrega: addressSelection.value?.Id, // Cambia esto según la dirección seleccionada
  TotalVenta: totalPrice.value,
  Peso: totalWeight.value,
  TipoCp: paymentMethod.value,
  items: cartProducts.value.map(product => ({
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

      // Solo unirse a la sala de pago, la conexión ya está establecida globalmente
      kashioSocket.joinPaymentRoom(order_id);

      // Configurar los callbacks de pago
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

      // Limpiar al cerrar el modal de confirmación
      watch(isOpenModalConfirmOrder, (newValue) => {
        if (!newValue) {
          kashioSocket.cleanup(); // Este cleanup ahora solo removerá los listeners, no desconectará el socket
        }
      });
      console.log('Llamando a Openpay con:', payload);

      // Ahora proceder con la llamada a la API de Kashio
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
                  <strong class="text-red-500 text-[12px]">{{ formatCurrency(product.price * product.quantity)
                  }}</strong>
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
        <div :class="isAcceptTerm ? 'btn_pay' : ' '" class='grid place-items-center'>
          <el-button :loading="isLoading" :disabled="!isAcceptTerm || !paymentMethod" size="large" class="w-full" type="primary" round
            @click="createOrder">
            Pagar
          </el-button>
        </div>

        <div class="max-w-max mx-auto mt-5 flex justify-center items-center gap-2">
          <button @click.prevent="isCheck" :class="isAcceptTerm ? 'bg-blue-600 border-none' : ''"
            class="w-[20px] flex justify-center items-center h-[20px] rounded-[50%] border-[1px] border-slate-400">
            <font-awesome-icon v-if="isAcceptTerm" size="sm" :class="isAcceptTerm ? 'text-white' : ''"
              :icon="faCheck" />
          </button>
          <a href="https://publuu.com/flip-book/767042/1701495" target="_blank"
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
</style>