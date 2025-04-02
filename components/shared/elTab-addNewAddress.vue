<script setup lang="ts">
import { IDistrictType } from '@/module/intarfaces';
import registerRules from "@/components/auth/rules/registerRules";
import { ref, defineEmits, computed } from 'vue';
import { apiFetch } from '@/services/apiService';
import profileStorage from '../auth/profile.storage';
import { ElMessage } from 'element-plus';

const emit = defineEmits(['address-added']);

const user = computed(() => profileStorage.getUsers());
const formRef = ref();
const isLoading = ref(false);

const districtOptions = [
  {value: IDistrictType.district1, label: 'IQUITOS'},
  { value: IDistrictType.district2, label: 'BELEN' },
  { value: IDistrictType.district3, label: 'PUNCHANA' },
  { value: IDistrictType.district4, label: 'SAN JUAN' }
];

const formData = ref({
    Direccion1: '',
    Distrito1: ''
});

// Computed property para habilitar/deshabilitar el botón
const isButtonDisabled = computed(() => {
    return !formData.value.Direccion1 || !formData.value.Distrito1;
});

// Función para agregar la nueva dirección
const addNewAddress = async () => {
    const payload = {
        Nombre: user.value.PrimerNombre + ' ' + user.value.SegundoNombre,
        Apellido: user.value.ApellidoPaterno + ' ' + user.value.ApellidoMaterno,
        email: user.value.Email,
        Genero: user.value.Genero,
        FechaCumpleanio: user.value.FechaCumpleaños,
        DocIdentidad: user.value.NumeroDocumento,
        Direccion1: formData.value.Direccion1,
        Distrito1: formData.value.Distrito1,
        TelefonoGeneral: user.value.Telefono
    };

    // Validar el formulario
    try {
        isLoading.value = true;
        const response = await apiFetch('/update-client', {
            method: 'PUT',
            body: JSON.stringify(payload)
        });
        console.log('Dirección agregada:', response);
        isLoading.value = false;
        emit('address-added');
        // Limpiar los inputs
        formData.value.Direccion1 = '';
        formData.value.Distrito1 = '';
    } catch (error) {
        ElMessage.error('Por favor, complete todos los campos correctamente')
    } finally {
        isLoading.value = false
    }
};

</script>

<template>
    <el-tab-pane>
        <div> 
            <el-form 
                :ref="formRef"
                :model="formData"
                :rules="registerRules"
            >
                <el-form-item prop="Direccion1">
                    <el-input
                        type="text" 
                        clearable 
                        v-model="formData.Direccion1" 
                        placeholder="Direccion"/>
                </el-form-item>
                <el-form-item prop="Distrito1">
                    <el-select 
                        v-model="formData.Distrito1"
                        placeholder="Seleccione su distrito"
                    >
                        <el-option 
                            v-for="item in districtOptions" 
                            :key="item.value" 
                            :label="item.label" 
                            :value="item.value"
                        />
                    </el-select>
                </el-form-item>
                <el-button :loading="isLoading" :disabled="isButtonDisabled" @click="addNewAddress">Agregar</el-button>
            </el-form>
        </div>
    </el-tab-pane>
</template>

<style scoped> 

</style>