<script setup lang="ts">
import { IGenderType, type IUserRegistration } from '@/module/intarfaces';
import logoCSJ from '@/static/images/PNG/LOGOTIPO AL MARGEN.png'
import { ElMessage } from 'element-plus';
import registerRules from "@/components/auth/rules/registerRules";
import {faCheck} from "@fortawesome/free-solid-svg-icons";
import { registerUser } from '../actions/registerUser';
import profileStorage from '../profile.storage';

const router = useRouter();
const isAcceptTerm = ref(false);
const isLoading = ref(false);
const formRef = ref()
const form = ref<IUserRegistration>({
  Nombre: '',
  Apellido: '',
  email: '',
  password: '',
  Genero: '',
  FechaCumpleanio: '',
  DocIdentidad: '',
  Direccion1: '',
  Distrito1: '',
  TelefonoGeneral: ''
})


const isModalVisible = computed({
  get: () => profileStorage.getIsModalVisible(),
  set: (NewValue) => {
    profileStorage.setIsModalVisible(NewValue)
  },
});

const formData = reactive({
  ...form.value
})


const isCheck = () => {
  isAcceptTerm.value = !isAcceptTerm.value;
}

const goToLogin = () => {
  router.push('/loginPage');
  isModalVisible.value = false
}

const genders = ref<IGenderType[]>([IGenderType.male, IGenderType.female]);

const handleSubmit = async () => {
  if (!formRef.value) return;

  try {
    isLoading.value = true;
    await formRef.value.validate();

    if (!isAcceptTerm.value) {
      ElMessage.warning('Debes acertar los terminos y condiciones')
      return;
    }

    // Formatear los datos antes de enviar
    const userData: IUserRegistration = {
      Nombre: formData.Nombre,
      Apellido: formData.Apellido,
      email: formData.email.toLowerCase(), // Asegurar email en minúsculas
      password: formData.password,
      Genero: formData.Genero,
      FechaCumpleanio: formData.FechaCumpleanio , // Formato YYYY-MM-DD
      DocIdentidad: formData.DocIdentidad,
      Direccion1: formData.Direccion1,
      Distrito1: formData.Distrito1,
      TelefonoGeneral: formData.TelefonoGeneral
    }

    const response = await registerUser(userData)
    
    if (response.success) {
      ElMessage.success('Usuario registrado exitosamente')
      await router.push('/loginPage');
    } else {
      ElMessage.error(response.error || 'Error al registrar usuario')
    }
  } catch (error) {
    ElMessage.error('Por favor, complete todos los campos correctamente')
  } finally {
    isLoading.value = false
  }
}

</script>


<template>
        <article class="section_content section-content_login relative">


    <div class="mt-10 self-start">
        <el-image :src="logoCSJ" alt="logo csj" class="w-[70px]"/>
    </div>
    <h1 class="font-bold text-start text-white text-lg mt-4">
        ¡Te damos la bienvenida {{}}!
    </h1>
    <el-form
        ref="formRef"
        :model="formData"
        :rules="registerRules"
        class="flex flex-col w-full mt-5  gap-5"
    >
    <div class="flex justify-between">
        <el-form-item prop="DocIdentidad">
        <el-input 
            class="el_input-design" 
            style="width: 220px; height: 40px;" 
            maxlength="11" 
            clearable 
            v-model="formData.DocIdentidad"
            type="text"
            placeholder="DNI/RUC"
        />
        </el-form-item>
        <el-form-item prop="Nombre">
        <el-input
            style="width: 220px; height: 40px;"
            class="el_input-design"
            clearable 
            v-model="formData.Nombre"
            type="text"
            placeholder="Nombre"/>
        </el-form-item>
        <el-form-item prop="Apellido">
        <el-input 
            :disabled="formData.DocIdentidad.length > 8"
            class="el_input-design" 
            style="width: 220px; height: 40px" 
            clearable 
            v-model="formData.Apellido" 
            type="text"
            placeholder="Apellido"
        />
        </el-form-item>
    </div>
    <div class="flex justify-center gap-5">
        <el-form-item prop="TelefonoGeneral">
        <el-input 
            class="input-login-2" 
            style="width: 220px; height: 40px" 
            maxlength="9" 
            clearable 
            v-model="formData.TelefonoGeneral"
            type="text"
            placeholder="Celular"
        />
        </el-form-item>
        <el-form-item prop="Direccion1">
        <el-input 
            class="input-login-2" 
            style="width: 220px; height: 40px" 
            clearable 
            v-model="formData.Direccion1" 
            type="text"
            placeholder="Dirección"/>
        </el-form-item>
    </div>
    <div class="flex justify-between">
        <el-form-item prop="FechaCumpleanio">
        <el-date-picker
            class="el_input-design"
            :disabled="formData.DocIdentidad.length > 8"
            style="width: 220px; height: 40px;"
            v-model="formData.FechaCumpleanio"
            type="date"
            placeholder="Fecha de nacimiento"
        />
        </el-form-item>
        <el-form-item prop="Genero">
        <el-select
            class="el_input-design"
            :disabled="formData.DocIdentidad.length > 8" 
            style="width: 220px;" 
            v-model="formData.Genero"
            placeholder="Seleccione su sexo">
            <el-option 
            v-for="item in genders" 
            :key="item" 
            :label="item" 
            :value="item"
            /></el-select>
        </el-form-item>
    </div>
    

    <div class="max-w-max mx-auto mt-10 flex justify-center items-center gap-2">
        <button
            @click.prevent="isCheck"
            :class="isAcceptTerm ? 'border-[#FFDB00]' : 'border-white'"
            class="w-[20px] flex justify-center items-center h-[20px] rounded-[50%] border-2  bg-[#0C172B]"
        >
            <font-awesome-icon v-if="isAcceptTerm" class="text-white text-[10px] font-bold" :icon="faCheck"/>
        </button>
        <a
            href="https://publuu.com/flip-book/767042/1701495"
            target="_blank"
            class="text-sm cursor-pointer hover:underline"
            :class="isAcceptTerm ? 'text-[#FFDB00]' : 'text-white'"
        >Acepto los Términos y Condiciones</a>
        </div>

    <div class="w-full flex justify-center ">
        <el-button
            :loading="isLoading"
            color="#FFDB00"
            size="large"
            style="border-radius:40px; height: 48px; width: 298px; font-size: 20px; font-weight: 700;font-family: sans-serif;" 
            @click="handleSubmit"
        >
        Crear cuenta
        </el-button>
    </div>

    <p
        class="text-sm text-center cursor-default text-white"
    >
        ¿Ya eres miembro?
    </p>
    <div class="w-full flex justify-center">
        <a
            @click="goToLogin"
            class="cursor-pointer hover:text-[#FFDB00] text-white"
        >
        Inicia sesión
        </a>
    </div>

    </el-form>
    </article>
</template>