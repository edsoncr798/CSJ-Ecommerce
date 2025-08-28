<script setup lang="ts">
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { ElMessage } from "element-plus";
import logoCSJ from '@/static/images/PNG/logoCSJ.png';
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { IDistrictType, IGenderType, type IUserRegistration } from "@/module/intarfaces";
import registerRules from "@/components/auth/rules/registerRules";
import { registerUser } from "@/components/auth/actions/registerUser";
import { consultDocument } from '@/components/auth/actions/consultDocument';

const router = useRouter();
const isAcceptTerm = ref(false);
const isLoading = ref(false);
const formRef = ref();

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
});

const confirmPassword = ref('')

const formData = reactive({
  ...form.value,
  confirm_password: confirmPassword
})

const validatePassword = () => {
  const password = formData.password;
  if (!password) return;
  const validations = [
    { message: 'Debe contener al menos una letra mayúscula.', valid: /[A-Z]/.test(password) },
    { message: 'Debe contener al menos un número.', valid: /\d/.test(password) },
    { message: 'Debe tener al menos 8 caracteres.', valid: password.length >= 8 }
  ];
  passwordValidations.splice(0, passwordValidations.length, ...validations);
}

const closed = () => {
  router.push('/');
}

const isCheck = () => {
  isAcceptTerm.value = !isAcceptTerm.value;
}

const goToLogin = () => {
  router.push('/loginPage');
}

const genders = ref([
  { value: IGenderType.male, label: 'Masculino' },
  { value: IGenderType.female, label: 'Femenino' }
]);

const passwordValidations = reactive([] as {
  message: string;
  valid: boolean;
}[]);

const districtOptions = [
  { value: IDistrictType.district1, label: 'IQUITOS' },
  { value: IDistrictType.district2, label: 'BELEN' },
  { value: IDistrictType.district3, label: 'PUNCHANA' },
  { value: IDistrictType.district4, label: 'SAN JUAN' }
];

const handleSubmit = async () => {
  if (!formRef.value) return;

  try {
    isLoading.value = true;
    await formRef.value.validate();

    if (formData.password !== confirmPassword.value) {
      ElMessage.error('Las contraseñas no coinciden')
      return
    }

    if (!isAcceptTerm.value) {
      ElMessage.warning('Debes acertar los terminos y condiciones')
      return;
    }

    const userData: IUserRegistration = {
      Nombre: formData.Nombre,
      Apellido: formData.Apellido,
      email: formData.email.toLowerCase(),
      password: formData.password,
      Genero: formData.Genero,
      FechaCumpleanio: formData.FechaCumpleanio,
      DocIdentidad: formData.DocIdentidad,
      Direccion1: formData.Direccion1,
      Distrito1: formData.Distrito1,
      TelefonoGeneral: formData.TelefonoGeneral
    }

    const response = await registerUser(userData)
    if (response.success) {
    // Mensaje mejorado con instrucciones de confirmación
    ElMessage({
      message: 'Usuario registrado exitosamente. Por favor, revisa tu correo electrónico y confirma tu cuenta para poder iniciar sesión.',
      type: 'success',
      duration: 6000,
      showClose: true
    })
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

const handleDocumentChange = async () => {
  if (formData.DocIdentidad.length === 8 || formData.DocIdentidad.length === 11) {
    try {
      const data = await consultDocument(formData.DocIdentidad)
      if (data?.success && data.data) {
        if (formData.DocIdentidad.length === 11) {
          formData.Nombre = data.data.Nombre || ''
          formData.Apellido = data.data.Apellido || ''
          formData.Direccion1 = data.data.Direccion1 || ''
          formData.Distrito1 = data.data.Distrito1 || ''

        } else {
          formData.Nombre = data.data.Nombre || ''
          formData.Apellido = data.data.Apellido || ''
        }
        ElMessage.success('Datos completados automáticamente')
      } else {
        ElMessage.warning('Documento de identidad invalido')
      }
    } catch (error) {
      ElMessage.warning('No se pudieron obtener los datos')
    }
  }
}
</script>

<template>

  <article
    class="section_content section-content_register relative scroll-style overflow-y-auto min-h-screen w-full flex flex-col items-center justify-start">
    <button @click="closed"
      class="absolute top-10 right-8 text-white hover:text-[#FFDB00] transition-colors duration-300 
                   w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white hover:border-[#FFDB00] flex items-center justify-center">
      <span class="text-xl">&times;</span>
    </button>

    <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
      <div class="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6 sm:mb-8 text-center sm:text-left">
        <el-image :src="logoCSJ" alt="logo csj" class="w-[80px] sm:w-[100px] transition-transform hover:scale-105" />
        <div>
          <h1 class="text-xl sm:text-2xl font-bold text-white leading-tight">
            ¡Regístrate ahora y compra más rápido!
          </h1>
          <p class="text-base sm:text-lg font-normal text-gray-200 mt-2">
            Aprovecha nuestros precios exclusivos y disfruta de grandes beneficios.
          </p>
        </div>
      </div>

      <el-form ref="formRef" :model="formData" :rules="registerRules"
        class="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
          <el-form-item prop="DocIdentidad">
            <el-input v-model="formData.DocIdentidad" class="el_input-design" placeholder="DNI/RUC" maxlength="11"
              @input="handleDocumentChange">
              <template #prefix>
                <i class="fas fa-id-card text-gray-400"></i>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="Nombre">
            <el-input class="el_input-design" clearable v-model="formData.Nombre" type="text" placeholder="Nombre" />
          </el-form-item>
          <el-form-item prop="Apellido">
            <el-input :disabled="formData.DocIdentidad.length > 8" class="el_input-design" clearable
              v-model="formData.Apellido" type="text" placeholder="Apellido" />
          </el-form-item>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
          <el-form-item prop="TelefonoGeneral">
            <el-input class="el_input-design" maxlength="9" clearable v-model="formData.TelefonoGeneral" type="text"
              placeholder="Celular">
              <template #prefix>
                <i class="fas fa-phone text-gray-400"></i>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="FechaCumpleanio" class="w-full">
            <el-date-picker class="el_input-design w-full" v-model="formData.FechaCumpleanio" type="date"
              placeholder="Fecha de nacimiento" />
          </el-form-item>

          <el-form-item prop="Direccion1">
            <el-input class="el_input-design" clearable v-model="formData.Direccion1" type="text"
              placeholder="Dirección">
              <template #prefix>
                <i class="fas fa-map-marker-alt text-gray-400"></i>
              </template>
            </el-input>
          </el-form-item>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">

          <el-form-item prop="Distrito1">
            <el-select class="el_input-design w-full" v-model="formData.Distrito1" placeholder="Distrito">
              <el-option v-for="district in districtOptions" :key="district.value" :label="district.label"
                :value="district.value" />
            </el-select>
          </el-form-item>

          <el-form-item prop="Genero">
            <el-select class="w-full" v-model="formData.Genero" placeholder="Género">
              <el-option v-for="gender in genders" :key="gender.value" :label="gender.label" :value="gender.value" />
            </el-select>
          </el-form-item>

          <el-form-item prop="email">
            <el-input class="el_input-design" clearable v-model="formData.email" type="email"
              placeholder="Correo electrónico">
              <template #prefix>
                <i class="fas fa-envelope text-gray-400"></i>
              </template>
            </el-input>
          </el-form-item>
        </div>

        <!-- Resto del formulario con los mismos ajustes responsive -->
        <div class="grid grid-cols-2 gap-6 mb-6">
          <el-form-item prop="password">
            <el-input class="el_input-design" v-model="formData.password" show-password type="password" placeholder="Contraseña"
              @input="validatePassword" />
          </el-form-item>
          <el-form-item prop="confirm_password">
            <el-input class="el_input-design" v-model="confirmPassword" show-password type="password"
              placeholder="Confirmar contraseña" />
          </el-form-item>
        </div>

        <div class="mt-10 space-y-6">
          <div class="flex items-center justify-center gap-3 bg-white/5 rounded-lg p-4">
            <button @click.prevent="isCheck" class="w-6 h-6 rounded-md border-2 transition-colors duration-300"
              :class="isAcceptTerm ? 'border-[#FFDB00] bg-[#FFDB00]' : 'border-white'">
              <font-awesome-icon v-if="isAcceptTerm" :icon="faCheck" class="text-white text-sm" />
            </button>
            <a href="https://www.comsanjuan.com/Privacidad/PoliticaPrivacidad.html" target="_blank"
              class="text-base hover:underline transition-colors duration-300"
              :class="isAcceptTerm ? 'text-[#FFDB00]' : 'text-white'">
              Acepto los Términos y Condiciones
            </a>
          </div>

          <div class="flex flex-col items-center gap-4">
            <el-button :loading="isLoading" color="#FFDB00" @click="handleSubmit"
              style="border-radius:40px; height: 48px; width: 298px; font-size: 20px; font-weight: 700;font-family: sans-serif;">
              Crear cuenta
            </el-button>

            <div class="text-center space-y-2">
              <p class="text-gray-300">¿Ya eres miembro?</p>
              <a @click="goToLogin"
                class="text-white hover:text-[#FFDB00] transition-colors duration-300 cursor-pointer">
                Inicia sesión
              </a>
            </div>
          </div>
        </div>
      </el-form>
    </div>
    <div>
      <el-button>
        
      </el-button>
    </div>
  </article>
</template>

<style>
.register-input :deep(.el-input__wrapper) {
  @apply bg-white/10 border-0 backdrop-blur-sm;
  box-shadow: none;
  transition: all 0.3s ease;
}

.register-input :deep(.el-input__wrapper:hover) {
  @apply bg-white/20;
}

.register-input :deep(.el-input__inner) {
  @apply text-white placeholder-gray-400;
  height: 48px;
}

.el-select :deep(.el-input__wrapper) {
  @apply bg-white/10 border-0;
}

.el-select :deep(.el-select__placeholder) {
  @apply text-white;
}

.password-validation {
  @apply bg-white/90 rounded-lg p-4 shadow-lg backdrop-blur-sm;
}

.password-validation-item {
  @apply flex items-center gap-2 text-sm;
}

.scroll-style::-webkit-scrollbar {
  @apply w-2;
}

.scroll-style::-webkit-scrollbar-track {
  @apply bg-white/10 rounded-full;
}

.scroll-style::-webkit-scrollbar-thumb {
  @apply bg-[#FFDB00]/50 rounded-full hover:bg-[#FFDB00];
}
</style>