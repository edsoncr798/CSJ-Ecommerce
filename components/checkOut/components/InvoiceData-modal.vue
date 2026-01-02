<script setup lang="ts">
import { faIdCard } from '@fortawesome/free-solid-svg-icons';
import checkStore from '../check.store';
import { ElMessage } from 'element-plus';
import { consultDocument } from '@/components/auth/actions/consultDocument';
import registerRules from '@/components/auth/rules/registerRules';
import type { IRegisterRuc } from '@/module/intarfaces';
import { rucRegistration } from '../actions/sendRuc';
import profileStorage from '@/components/auth/profile.storage';


const userData = computed(() => profileStorage.getUsers());
const isLoading = ref(false);
const invoiceData = ref({
  Nombre: '',
  DocIdentidad: '',
  Direccion1: '',
  Distrito1: '',
  email: '',
  TelefonoGeneral: '',
} as IRegisterRuc);

const isButtonDisabled = computed(() => {
  return !invoiceData.value.Nombre || !invoiceData.value.Direccion1 || !invoiceData.value.DocIdentidad;
});


const isOpen = computed({
  get: () => checkStore.getIsInvoceDataModalOpen(),
  set: (newValue) => {
    checkStore.setIsInvoceDataModalOpen(newValue)
  }
});

const cancelOperation = () => {
  isOpen.value = false;
};


const handleDocumentChange = async () => {
  if (invoiceData.value.DocIdentidad.length === 11) {
    try {
      isLoading.value = true;
      const data = await consultDocument(invoiceData.value.DocIdentidad)
      if (data?.success && data.data) {  // Verificamos que data y data.data existan
        // Es RUC
        isLoading.value = false;
        invoiceData.value.Nombre = data.data.Nombre || ''
        invoiceData.value.Direccion1 = data.data.Direccion1 == '-' ? userData.value.Direccion : data.data.Direccion1
        invoiceData.value.Distrito1 = data.data.Distrito1 == '-' ? userData.value.UbigeoDistrito : data.data.Distrito1
        invoiceData.value.email = userData.value.Email || ''
        invoiceData.value.TelefonoGeneral = userData.value.Telefono || ''



        console.log('ruc:', invoiceData.value.DocIdentidad)
        console.log('rz:', invoiceData.value.Nombre)
        console.log('direccion:', invoiceData.value.Direccion1)
        console.log('idUbigeo:', invoiceData.value.Distrito1)
        ElMessage.success('Datos completados automáticamente')
      } else {
        ElMessage.warning('Documento de identidad invalido')
        isLoading.value = false;
      }
    } catch (error) {
      ElMessage.warning('No se pudieron obtener los datos');
      isLoading.value = false;
    }
  }
}

const sendInvoiceData = async () => {
  isLoading.value = true;
  const state = await rucRegistration(invoiceData.value);
  if (!state) return;
  isLoading.value = false;
  ElMessage.success('Datos para la factura enviado correctamente:')
  isOpen.value = false;
};


</script>

<template>
  <el-dialog width="500" style="height: 400px;" align-center>
    <template #header>
      <div class="flex items-center gap-1">
        <font-awesome-icon size="lg" :icon="faIdCard" />
        <p class="text-xl p-0">Factura</p>
      </div>
    </template>
    <div class="h-[calc(100vh-530px)] mt-5">
      <el-form v-loading="isLoading" element-loading-text="Loading..." :rules="registerRules" :model="invoiceData">
        <el-form-item prop="DocIdentidad">
          <el-input type="text" maxlength="11" clearable v-model="invoiceData.DocIdentidad"
            placeholder="Ruc de la empresa" @input="handleDocumentChange" />
        </el-form-item>
        <el-form-item prop="Nombre">
          <el-input type="text" clearable v-model="invoiceData.Nombre" placeholder="Razon social" />
        </el-form-item>
        <el-form-item prop="Direccion1">
          <el-input clearable v-model="invoiceData.Direccion1" type="text" placeholder="Dirección" />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancelOperation">Cancel</el-button>
        <el-button :loading="isLoading" :disabled="isButtonDisabled" type="primary" @click="sendInvoiceData">
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>