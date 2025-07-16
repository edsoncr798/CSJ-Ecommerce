<script setup lang="ts">
// import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { ElMessage } from "element-plus";
import logoCSJ from '@/static/images/PNG/logoCSJ.png';
import { faCheck } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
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

// const genders = ref<IGenderType[]>([IGenderType.male, IGenderType.female]);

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

const currentStep = ref(1)
const totalSteps = 4

const goToNextStep = () => {
  if (currentStep.value < totalSteps) {
    currentStep.value++
  }
}

const goToPreviousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}
</script>

<template>
  <article class="register relative h-screen w-full flex flex-col rounded-xl">
    <!-- Header y botón de cerrar se mantienen igual -->
    <button @click="closed"
      class="absolute top-4 right-8 text-white hover:text-[#FFDB00] transition-colors duration-300 
                   w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white hover:border-[#FFDB00] flex items-center justify-center">
      <span class="text-xl">&times;</span>
    </button>

    <div class="w-full max-w-6xl px-4 sm:px-6 lg:px-8 sm:pt-10">
      <!-- Título y logo se mantienen igual -->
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

        <!-- Indicador de pasos -->
        <div class="flex justify-between mb-6 px-2">
          <div v-for="step in totalSteps" :key="step" class="flex items-center">
            <div :class="['w-8 h-8 rounded-full flex items-center justify-center',
              currentStep >= step ? 'bg-[#FFDB00] text-black' : 'bg-gray-300 text-gray-600']">{{ step }}</div>
            <div v-if="step < totalSteps" class="h-1 w-12" :class="currentStep > step ? 'bg-[#FFDB00]' : 'bg-gray-300'">
            </div>
          </div>
        </div>

        <!-- Paso 1: Identificación -->
        <div v-show="currentStep === 1" class="space-y-4">
          <h3 class="text-white text-lg font-semibold mb-4">Información de Identificación</h3>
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

        <!-- Paso 2: Contacto -->
        <div v-show="currentStep === 2" class="space-y-4">
          <h3 class="text-white text-lg font-semibold mb-4">Información de Contacto</h3>
          <el-form-item prop="TelefonoGeneral">
            <el-input class="el_input-design" maxlength="9" clearable v-model="formData.TelefonoGeneral" type="text"
              placeholder="Celular">
              <template #prefix>
                <i class="fas fa-phone text-gray-400"></i>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="Genero">
            <el-select class="el_input-design w-full" v-model="formData.Genero" placeholder="Género">
              <el-option v-for="gender in genders" :key="gender.value" :label="gender.label" :value="gender.value" />
            </el-select>
          </el-form-item>
          <el-form-item prop="FechaCumpleanio">
            <el-date-picker class="el_input-design w-full" v-model="formData.FechaCumpleanio" type="date"
              placeholder="Fecha de nacimiento" />
          </el-form-item>
        </div>

        <!-- Paso 3: Dirección y Contraseña -->
        <div v-show="currentStep === 3" class="space-y-4">
          <h3 class="text-white text-lg font-semibold mb-4">Dirección y Seguridad</h3>
          <el-form-item prop="Direccion1">
            <el-input class="el_input-design" clearable v-model="formData.Direccion1" type="text"
              placeholder="Dirección">
              <template #prefix>
                <i class="fas fa-map-marker-alt text-gray-400"></i>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="Distrito1">
            <el-select class="el_input-design w-full" v-model="formData.Distrito1" placeholder="Distrito">
              <el-option v-for="district in districtOptions" :key="district.value" :label="district.label"
                :value="district.value" />
            </el-select>
          </el-form-item>
          <!-- Campos de contraseña y términos aquí -->
        </div>

        <div v-show="currentStep === 4" class="space-y-4">
          <h3 class="text-white text-lg font-semibold mb-4">Datos de inicio de sesion</h3>
          <el-form-item prop="email">
            <el-input class="el_input-design" clearable v-model="formData.email" type="email"
              placeholder="Correo electrónico">
              <template #prefix>
                <i class="fas fa-envelope text-gray-400"></i>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input class="el_input-design" v-model="formData.password" show-password type="password"
              placeholder="Contraseña" @input="validatePassword" />
          </el-form-item>
          <el-form-item prop="confirm_password">
            <el-input class="el_input-design" v-model="confirmPassword" show-password type="password"
              placeholder="Confirmar contraseña" />
          </el-form-item>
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
        </div>

        <!-- Botones de navegación -->
        <div class="flex justify-between mt-6">
          <el-button v-if="currentStep > 1" @click="goToPreviousStep" class="w-[100px]">
            Anterior
          </el-button>
          <div v-else class="w-[100px]"></div>

          <el-button v-if="currentStep < totalSteps" @click="goToNextStep" type="primary" class="w-[100px]">
            Siguiente
          </el-button>
          <el-button v-else :loading="isLoading" type="primary" class="w-[100px]" @click="handleSubmit">
            Registrar
          </el-button>
        </div>
      </el-form>

      <div class="text-center space-y-2 pt-5">
        <p class="text-gray-300">¿Ya eres miembro?</p>
        <a @click="goToLogin" class="text-white hover:text-[#FFDB00] transition-colors duration-300 cursor-pointer">
          Inicia sesión
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.register {
    width: 100%;
    min-width: unset;
    max-width: 100vw;
    padding: 16px 10px !important;
    box-sizing: border-box;
  }
.register {
  @apply bg-cover bg-center bg-no-repeat;
  background-image: linear-gradient(135deg, rgba(36, 88, 184, 0.6) 10%, rgba(21, 26, 123, 0.3) 90%),
    url('/static/images/JPG/img-login.jpg');
}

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
  @apply text-gray-400;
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