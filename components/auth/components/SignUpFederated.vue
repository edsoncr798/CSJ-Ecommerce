<script setup lang="ts">
import { type IUserRegistration } from '@/module/intarfaces';
import logoCSJ from '@/static/images/PNG/LOGOTIPO AL MARGEN.png'
import { ElMessage, ElMessageBox } from 'element-plus';
import registerRules from "@/components/auth/rules/registerRules";
import {faCheck} from "@fortawesome/free-solid-svg-icons";
import { registerUser } from '../actions/registerUser';
import profileStorage from '../profile.storage';
import { validateDNI } from '../actions/validateDNI';
import { generateWhatsAppLink } from '@/composables/utils';


const router = useRouter();
const isAcceptTerm = ref(false);
const isLoading = ref(false);
const formRef = ref();
const googleUserData = computed(() => profileStorage.getUsersGoogle());

console.log('response google: ', googleUserData.value)

const arrayNames = googleUserData.value?.displayName?.trim().split(' ') || [];
const userName1 = arrayNames[0] || '';
const userName2 = arrayNames.length>3 ? arrayNames[1] : '' ;
const userLastNames = arrayNames?.slice(-2).join(' ') || '';



const form = ref({
  Nombre: `${userName1} ${userName2}`,
  Apellido: userLastNames,
  email: googleUserData.value?.email || '',
  DocIdentidad: '',
  TelefonoGeneral: ''
} as IUserRegistration) 


const isModalVisible = computed({
  get: () => profileStorage.getIsModalVisible(),
  set: (NewValue) => {
    profileStorage.setIsModalVisible(NewValue)
  },
});



const isCheck = () => {
  isAcceptTerm.value = !isAcceptTerm.value;
}

const goToLogin = () => {
  profileStorage.setUserGoogle(null);
  router.push('/loginPage');
  isModalVisible.value = false
}


const handleSubmit = async () => {
  if (!formRef.value) return;

  try {
    isLoading.value = true;
    console.log('hola ya entre1:');
    await formRef.value.validate();
    console.log('hola ya entre2:');

    if (!isAcceptTerm.value) {
      ElMessage.warning('Debes aceptar los términos y condiciones');
      return;
    }

    console.log('hola ya entre3:');
    // Validar el DNI antes de registrar al usuario
    const dniValidationResult = await validateDNI(form.value.DocIdentidad);
    console.log('hola ya entre4:', dniValidationResult); // Imprime el resultado

    if (!dniValidationResult) return;
    if (dniValidationResult.isClient) {
      // Mostrar ElMessageBox con opciones
      ElMessageBox.confirm(
        'Ya tienes una Cuenta activa. ¿Deseas iniciar sesión o actualizar tu dirección de correo electrónico para iniciar con Google?',
        'Cuenta Existente',
        {
          confirmButtonText: 'Iniciar Sesión',
          cancelButtonText: 'Actualizar Correo',
          type: 'warning',
        }
      ).then(() => {
        // Acción si el usuario elige "Iniciar Sesión"
        isModalVisible.value = false;
        profileStorage.setUserGoogle(null);
        router.push('/loginPage');
      }).catch(() => {
        // Acción si el usuario elige "Actualizar Correo"
        isModalVisible.value = false;
        profileStorage.setUserGoogle(null);
        generateWhatsAppLink();
        router.push('/loginPage');
      });
      return; // Salir de la función para no continuar con el registro
    } else if (dniValidationResult.isPerson) {
      ElMessage.warning('El DNI está registrado, pero no como cliente. Por favor, complete el registro.');
    }

    // Formatear los datos antes de enviar
    const userData: IUserRegistration = {
      Nombre: form.value.Nombre,
      Apellido: form.value.Apellido,
      email: form.value.email.toLowerCase(), // Asegurar email en minúsculas
      password: '',
      Genero: '',
      FechaCumpleanio: '',
      DocIdentidad: form.value.DocIdentidad,
      Direccion1: '',
      Distrito1: '',
      TelefonoGeneral: form.value.TelefonoGeneral
    };

    // Proceder a registrar al usuario
    const response = await registerUser(userData);
    console.log('Register User Response:', response);

    if (response.success) {
      ElMessage.success('Usuario registrado exitosamente');
      await router.push('/loginPage');
    } else {
      ElMessage.error(response.error || 'Error al registrar usuario');
    }
  } catch (error) {
    console.error('Error en el proceso de registro:', error); // Log del error
    ElMessage.error('Por favor, complete todos los campos correctamente');
  } finally {
    isLoading.value = false;
  }
};

</script>


<template>
  <article class="section_content section-content_login relative">

    <h1 class="font-bold text-center text-white text-2xl font-quicksand">
        Crear cuenta
      </h1>
    <el-image :src="logoCSJ" alt="logo csj" class="w-[70px] mt-4"/>
    
    <h1 class="text-[20px] text-center text-[#FFDB00] font-bold mt-4">
        ¡Te damos la bienvenida {{form.Nombre}}!
    </h1>

    <p class="text-[17px] text-center text-white font-light">
      Ingresa los datos restantes y comenzarás a disfrutar de nuestros beneficios.
    </p>
    <el-form
      ref="formRef"
      :model="form"
      :rules="registerRules"
      class="flex flex-col w-full mt-5 gap-5"
    >
      <div class="flex flex-col gap-2">
        <el-form-item prop="email">
          <el-input 
            style=" height: 38px"
            class="el_input-design" 
            v-model="form.email" 
            clearable
            placeholder="Correo" 
            size="large" 
            type="text"
          >
          </el-input>
        </el-form-item>
        <el-form-item prop="Nombre">
        <el-input
            style=" height: 38px;"
            class="el_input-design"
            clearable 
            v-model="form.Nombre"
            type="text"
            placeholder="Nombre"/>
        </el-form-item>
        <el-form-item prop="Apellido">
        <el-input 
            :disabled="form.DocIdentidad.length > 8"
            class="el_input-design" 
            style=" height: 38px" 
            clearable 
            v-model="form.Apellido" 
            type="text"
            placeholder="Apellido"
        />
        </el-form-item>
        <el-form-item prop="TelefonoGeneral">
        <el-input
            class="el_input-design" 
            style=" height: 38px" 
            maxlength="9" 
            clearable 
            v-model="form.TelefonoGeneral"
            type="text"
            placeholder="Celular"
        >
          <template #prefix>
            <p class="text-white">+51</p>
          </template>
        </el-input>
        </el-form-item>

        <el-form-item prop="DocIdentidad">
        <el-input 
            class="el_input-design" 
            style=" height: 38px" 
            maxlength="11" 
            clearable 
            v-model="form.DocIdentidad"
            type="text"
            placeholder="DNI"
        />
        </el-form-item>
      </div>

      <div class="max-w-max mx-auto mt-5 flex justify-center items-center gap-2">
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
        >
          Acepto los Términos y Condiciones
        </a>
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