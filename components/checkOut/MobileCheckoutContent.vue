<script setup lang="ts">
import { ElMessage } from 'element-plus';
import profileStorage from '../auth/profile.storage';
import cartStore from '../cart/cart.store';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { ArrowLeftBold, CircleCheckFilled } from '@element-plus/icons-vue';
import { faMapLocation, faPenToSquare, faCheck } from '@fortawesome/free-solid-svg-icons';
import { insertOrder } from './actions/createOrder';
import { EPaymentMethod, type IKashioData, type IListAddress } from '@/module/intarfaces';
import checkStore from './check.store';
import { apiFetch } from '@/services/apiService';
import { confirmOrder } from './actions/createOrder';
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
const activeTab = ref('delivery'); // Para el sistema de pestañas
const isValidatingStock = ref(false);

// Computed para validar si se puede avanzar a otras pestañas
const canAdvanceFromDelivery = computed(() => {
    return addressSelection.value && addressSelection.value.Descripcion;
});

// Función para cambiar de pestaña con validación
const changeTab = (tab: string) => {
    if (tab !== 'delivery' && !canAdvanceFromDelivery.value) {
        ElMessage({
            type: 'warning',
            message: 'Primero debes agregar una dirección de entrega',
            duration: 3000
        });
        return;
    }
    activeTab.value = tab;
};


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

const isOpenModalKashio = ref(false);

// Cargar dirección almacenada o la predeterminada del usuario
const addressSelection = ref<IListAddress | null>(null);
const isAddressLoaded = ref(false);

// Función para cargar la dirección
const loadAddress = () => {
    console.log('🔍 [Mobile] Cargando dirección...', {
        rucData: rucData.value,
        userData: userData.value,
        storedAddress: profileStorage.getSelectedAddress()
    });

    if (rucData.value && rucData.value.IdUsuario) {
        // Si hay datos de RUC, usar esos datos
        addressSelection.value = {
            Id: rucData.value.IdUsuario,
            Descripcion: rucData.value.Direccion,
            Distrito: rucData.value.Distrito,
            Departamento: rucData.value.Departamento || '',
            Provincia: rucData.value.Provincia || ''
        };
        isAddressLoaded.value = true;
        console.log('✅ [Mobile] Dirección cargada desde RUC:', addressSelection.value);
        return;
    }

    // Si no hay RUC, usar la dirección del usuario
    const storedAddress = profileStorage.getSelectedAddress();
    if (storedAddress && Object.keys(storedAddress).length > 0) {
        addressSelection.value = storedAddress as IListAddress;
        isAddressLoaded.value = true;
        console.log('✅ [Mobile] Dirección cargada desde storage:', addressSelection.value);
        return;
    }

    // Si no hay dirección almacenada, usar los datos del usuario
    if (userData.value && userData.value.IdDireccion) {
        addressSelection.value = {
            Id: userData.value.IdDireccion,
            Descripcion: userData.value.Direccion,
            Distrito: userData.value.Distrito,
            Departamento: userData.value.Departamento,
            Provincia: userData.value.Provincia
        };
        isAddressLoaded.value = true;
        console.log('✅ [Mobile] Dirección cargada desde userData:', addressSelection.value);
        return;
    }

    console.log('⚠️ [Mobile] No se pudo cargar ninguna dirección');
};

// Watchers para reactividad mejorada en móviles
watch(userData, (newUserData) => {
    if (newUserData && newUserData.IdDireccion && !isAddressLoaded.value) {
        console.log('👤 [Mobile] userData cambió, recargando dirección');
        nextTick(() => {
            loadAddress();
        });
    }
}, { deep: true, immediate: true });

watch(rucData, (newRucData) => {
    if (newRucData && newRucData.IdUsuario && !isAddressLoaded.value) {
        console.log('🏢 [Mobile] rucData cambió, recargando dirección');
        nextTick(() => {
            loadAddress();
        });
    }
}, { deep: true, immediate: true });

onMounted(() => {
    console.log('🚀 [Mobile] Componente montado, iniciando carga de dirección');
    
    // Intentar cargar inmediatamente
    loadAddress();
    
    // Si no se cargó, intentar después de un pequeño delay para móviles
    if (!isAddressLoaded.value) {
        setTimeout(() => {
            if (!isAddressLoaded.value) {
                console.log('🔄 [Mobile] Reintentando carga de dirección después de delay');
                loadAddress();
            }
        }, 100);
    }
});
onMounted(async () => {
    await validateStockOnCheckoutEnter();
});

// **Actualizar la dirección y guardarla en profileStorage**
watch(deliveryAddress, (newAddress) => {
    console.log('📍 [Mobile] deliveryAddress cambió:', newAddress);
    if (newAddress && Object.keys(newAddress).length > 0) {
        addressSelection.value = newAddress as IListAddress;
        profileStorage.setSelectedAddress(newAddress);
        isAddressLoaded.value = true;
        console.log('✅ [Mobile] Dirección actualizada desde deliveryAddress:', addressSelection.value);
    }
}, { deep: true, immediate: true });

// Watcher adicional para forzar recarga si addressSelection sigue siendo null
watch(addressSelection, (newAddress) => {
    if (!newAddress && !isAddressLoaded.value) {
        console.log('🔄 [Mobile] addressSelection es null, intentando recargar...');
        setTimeout(() => {
            loadAddress();
        }, 200);
    }
}, { immediate: true });

const orderData = computed(() => ({
    IdPersona: rucData.value.IdUsuario == null ? userData.value.IdUsuario : rucData.value.IdUsuario,
    IdDireccionEntrega: addressSelection.value?.Id, // Cambia esto según la dirección seleccionada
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
        console.log('items a enviar (checkout móvil):', itemsToSend.map(i => ({ IdProducto: i.IdProducto, IdUnidad: i.IdUnidad, Cantidad: i.Cantidad, Precio: i.Precio, Peso: i.Peso })));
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

            // Conectar y unirse a la sala
            kashioSocket.connect();
            kashioSocket.joinPaymentRoom(order_id);

            // Activar estado de procesamiento solo para Kashio
            cartStore.setProductsProcessing(order_id.toString());
            cartStore.setProcessingPayment(true);

            // Configurar los callbacks de pago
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
                    kashioSocket.cleanup();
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
    <section>
        <check-out-components-store-payment-view v-if="paymentData" v-model="isOpenModalKashio"
            :payment="paymentData" />
        <check-out-components-confirm-order v-model="isOpenModalConfirmOrder" :order_id="orderId" />
        <shared-new-address-modal v-model="isOpenModalAddress" />

        <article class="mobile-checkout">
            <!-- Header fijo -->
            <div class="w-full relative z-20 px-4 py-4 border-b flex-shrink-0 flex
            items-center justify-center">
                <el-icon style="position: absolute; left: 9px;">
                    <ArrowLeftBold @click="navigateTo('/cartDetailsPage')" />
                </el-icon>
                <h1 class="text-xl font-semibold">Verificar Compra</h1>
            </div>

            <!-- Tabs de navegación -->
            <div class="checkout-tabs">
                <button 
                    :class="['tab-btn', { active: activeTab === 'delivery' }]" 
                    @click="changeTab('delivery')"
                >
                    <span class="flex items-center gap-1">
                        <font-awesome-icon :icon="faMapLocation" size="sm" />
                        Entrega
                    </span>
                </button>
                <button 
                    :class="[
                        'tab-btn', 
                        { 
                            active: activeTab === 'payment',
                            disabled: !canAdvanceFromDelivery
                        }
                    ]" 
                    @click="changeTab('payment')"
                    :disabled="!canAdvanceFromDelivery"
                >
                    <span class="flex items-center gap-1">
                        💳 Pago
                        <div v-if="!canAdvanceFromDelivery" class="lock-icon">🔒</div>
                    </span>
                </button>
                <button 
                    :class="[
                        'tab-btn', 
                        { 
                            active: activeTab === 'summary',
                            disabled: !canAdvanceFromDelivery
                        }
                    ]" 
                    @click="changeTab('summary')"
                    :disabled="!canAdvanceFromDelivery"
                >
                    <span class="flex items-center gap-1">
                        📋 Resumen
                        <div v-if="!canAdvanceFromDelivery" class="lock-icon">🔒</div>
                    </span>
                </button>
            </div>

            <!-- Contenido de las pestañas -->
            <div class="h-[calc(100vh-100px)] w-full flex">
                <!-- Pestaña de entrega -->
                <div v-show="activeTab === 'delivery'" class="m-auto w-full px-2 flex flex-col gap-4">
                    <el-card class="relative">
                        <div @click="() => isOpenModalAddress = true" class="edit-address">
                            <p class="underline hover:no-underline text-[10px]">Modificar</p>
                            <font-awesome-icon size="sm" :icon="faPenToSquare" />
                        </div>
                        
                        <!-- Estado de carga -->
                        <div v-if="!isAddressLoaded" class="address-loading">
                            <div class="flex items-center gap-3">
                                <div class="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                                <p class="text-sm text-gray-600">Cargando información de entrega...</p>
                            </div>
                        </div>
                        
                        <!-- Dirección disponible -->
                        <div v-else-if="addressSelection && addressSelection.Descripcion" class="address-info">
                            <font-awesome-icon size="lg" class="text-green-500" :icon="faMapLocation" />
                            <div>
                                <p class="text-[11px] font-bold">{{ addressSelection?.Descripcion }}, {{
                                    addressSelection?.Distrito }}</p>
                                <p class="text-sm text-gray-500">{{ addressSelection?.Departamento }}, {{
                                    addressSelection?.Provincia }}</p>
                            </div>
                        </div>
                        
                        <!-- Sin dirección - Mensaje sutil -->
                        <div v-else class="no-address-simple">
                            <div class="flex items-center gap-3">
                                <font-awesome-icon size="lg" class="text-orange-500" :icon="faMapLocation" />
                                <div class="flex-1">
                                    <p class="text-sm font-medium text-gray-800">Dirección de entrega</p>
                                    <p class="text-xs text-orange-600">Toca "Modificar" para agregar tu dirección</p>
                                </div>
                            </div>
                        </div>
                    </el-card>
                    
                    <check-out-components-proof-payment />
                </div>

                <!-- Pestaña de pago -->
                <div v-show="activeTab === 'payment'" class="m-auto w-full h-[calc(100vh-10px)] overflow-auto px-2">
                    <check-out-components-payment-method />
                </div>

                <!-- Pestaña de resumen -->
                <div v-show="activeTab === 'summary'" class="w-full flex flex-col gap-4 p-4 bg-gray-50">
                    <!-- Carrusel de productos -->
                    <div class="bg-white rounded-lg shadow-sm">
                        <el-carousel indicator-position="none" height="350px" class="product-carousel">
                            <el-carousel-item v-for="product in cartProducts" :key="product.id">
                                <div class="product-slide flex flex-col items-center p-4 h-full">
                                    <div class="product-image-wrapper">
                                        <el-image :src="product.image" fit="contain" class="product-image" />
                                    </div>
                                    <div class="product-info">
                                        <h3 class="product-name">{{ product.name }}</h3>
                                        <p class="product-quantity">
                                            Cantidad: {{ product.quantity }}
                                        </p>
                                        <p class="product-price">
                                            {{ formatCurrency(product.price * product.quantity) }}
                                        </p>
                                    </div>
                                </div>
                            </el-carousel-item>
                        </el-carousel>
                    </div>

                    <!-- Resumen de precios -->
                    <div class="price-summary bg-white rounded-lg shadow-sm">
                        <div class="summary-row py-3 border-b">
                            <span class="text-gray-600">Subtotal</span>
                            <span class="font-semibold">{{ formatCurrency(totalPrice) }}</span>
                        </div>
                        <div class="summary-row py-3 border-b">
                            <span class="text-gray-600">Envío</span>
                            <span class="text-green-600 font-semibold">GRATIS</span>
                        </div>
                        <div class="summary-row total py-4">
                            <span class="text-lg font-bold">Total a pagar</span>
                            <span class="text-lg font-bold text-blue-600">{{ formatCurrency(totalPrice) }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Footer fijo con botón de pago -->
            <div class="checkout-footer">
                <div class="terms-check">
                    <button @click="isCheck" :class="['check-button', { checked: isAcceptTerm }]">
                        <font-awesome-icon v-if="isAcceptTerm" size="sm" :icon="faCheck" />
                    </button>
                    <a href="https://www.comsanjuan.com/Privacidad/PoliticaPrivacidad.html" target="_blank" class="terms-link">
                        Acepto los Términos y Condiciones
                    </a>
                </div>
                
                <!-- ✅ Botón con tooltip automático en hover para móvil -->
                <div class="payment-button-container-mobile">
                    <el-tooltip
                        v-model:visible="shouldShowTooltip"
                        :content="validationMessage"
                        placement="top"
                        effect="dark"
                        :show-arrow="true"
                        :popper-class="'validation-tooltip-mobile'"
                        :disabled="canProceedPayment"
                    >
                        <div 
                            class="w-full"
                            @mouseenter="handleMouseEnter"
                            @mouseleave="handleMouseLeave"
                        >
                            <el-button 
                                :loading="isLoading" 
                                :disabled="!canProceedPayment || isValidatingStock" 
                                type="primary" 
                                round
                                class="pay-button"
                                @click="handlePaymentClick"
                            >
                                Pagar {{ formatCurrency(totalPrice) }}
                            </el-button>
                        </div>
                    </el-tooltip>
                </div>
            </div>
        </article>
    </section>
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
</template>

<style scoped>
.mobile-checkout {
    @apply w-full h-screen bg-white z-50 flex flex-col items-center justify-center fixed inset-0 overflow-hidden;
}

.checkout-tabs {
    @apply w-full bg-white z-10 flex border-b flex-shrink-0;
}

/* Ajustes para el contenido scrolleable */
.checkout-footer {
    @apply w-full bg-white border-t p-4 space-y-3 absolute bottom-0 left-0;
}

.tab-btn {
    @apply flex-1 py-3 text-center text-gray-600 font-medium transition-all duration-200;
}

.tab-btn.active {
    @apply text-blue-600 border-b-2 border-blue-600;
}

.tab-btn.disabled {
    @apply text-gray-400 cursor-not-allowed opacity-60;
}

.tab-btn.disabled:hover {
    @apply text-gray-400;
}

.lock-icon {
    @apply text-xs opacity-70;
}

.edit-address {
    @apply flex items-center gap-2 absolute right-4 top-4;
}

.address-info {
    @apply flex items-start gap-3;
}

/* Estilos simplificados para dirección */
.address-loading {
    @apply py-3;
}

.no-address-simple {
    @apply py-3;
}

.product-slide {
    @apply flex flex-col items-center gap-2;
}

.product-image {
    @apply w-full h-32 bg-gray-50 flex items-center justify-center;
}

.product-name {
    @apply text-sm font-medium text-center;
}

.product-price {
    @apply text-sm font-bold text-red-500;
}

.price-summary {
    @apply bg-gray-50 rounded-lg;
}

.summary-row {
    @apply flex justify-between text-sm;
}

.summary-row.total {
    @apply font-bold text-base pt-2 border-t;
}

.checkout-footer {
    @apply fixed bottom-0 left-0 w-full bg-white border-t p-4 space-y-3;
}

.terms-check {
    @apply flex items-center gap-2 justify-center;
}

.check-button {
    @apply w-5 h-5 rounded-full border flex items-center justify-center;
}

.check-button.checked {
    @apply bg-blue-600 border-blue-600 text-white;
}

.terms-link {
    @apply text-sm text-blue-600;
}

.pay-button {
    @apply w-full;
}

.product-carousel {
    @apply bg-white rounded-lg overflow-hidden;
}

.product-slide {
    @apply flex flex-col items-center justify-between p-4;
}

.product-image-wrapper {
    @apply w-full h-[200px] flex items-center justify-center bg-gray-50 rounded-lg p-4 mb-4;
}

.product-image {
    @apply w-full h-full object-contain;
}

.product-info {
    @apply w-full flex flex-col items-center gap-2;
}

.product-name {
    @apply text-base font-semibold text-center line-clamp-2;
}

.product-quantity {
    @apply text-sm text-gray-600;
}

.product-price {
    @apply text-lg font-bold text-blue-600;
}

.product-details {
    @apply w-full max-w-xs;
}

.summary-row {
    @apply flex justify-between items-center text-base;
}

.summary-row.total {
    @apply border-t border-gray-200 mt-2;
}

/* ✅ Estilos específicos para el tooltip móvil */
.payment-button-container-mobile {
    @apply w-full relative;
}

.validation-tooltip-mobile {
    z-index: 9999 !important;
    max-width: 280px;
    text-align: center;
    font-size: 13px;
    line-height: 1.4;
}

.validation-tooltip-mobile .el-tooltip__content {
    background-color: #f56565 !important;
    border-color: #f56565 !important;
    color: white !important;
    font-weight: 500;
    padding: 10px 14px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(245, 101, 101, 0.3);
}

.validation-tooltip-mobile .el-popper__arrow::before {
    background-color: #f56565 !important;
    border-color: #f56565 !important;
}

/* ✅ Estilo para botón deshabilitado en móvil */
.pay-button:disabled {
    opacity: 0.6 !important;
    cursor: not-allowed !important;
}

.pay-button:disabled:hover {
    opacity: 0.6 !important;
}
</style>
