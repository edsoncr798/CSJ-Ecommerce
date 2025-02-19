<script setup lang="ts">
import {faCheck, faXmark} from "@fortawesome/free-solid-svg-icons";
import {ElMessage} from "element-plus";
import logoCSJ from '@/static/images/PNG/LOGOTIPO AL MARGEN.png'
import {useFirebaseAuth} from "vuefire";
import logoGoogle from "@/static/images/PNG/GOOGLE LOGO COLOR.png";
import {faFacebook} from "@fortawesome/free-brands-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {fetchSignInMethodsForEmail, GoogleAuthProvider, signInWithPopup} from "@firebase/auth";
import { IDistrictType, IGenderType, type IUserRegistration} from "@/module/intarfaces";
import registerRules from "@/components/auth/rules/registerRules";
import { registerUser } from "@/components/auth/actions/registerUser";
import { consultDocument } from '@/components/auth/actions/consultDocument'

const router = useRouter();
const isAcceptTerm = ref(false);
const isLoading = ref(false);
const auth = useFirebaseAuth();
const provider = new GoogleAuthProvider();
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

const confirmPassword = ref('')

const formData = reactive({
  ...form.value,
  confirm_password: confirmPassword
})

const validatePassword = () => {
  const password = formData.password;
  if (!password) return;
  const validations = [
    {message: 'Debe contener al menos una letra mayúscula.', valid: /[A-Z]/.test(password)},
    {message: 'Debe contener al menos un número.', valid: /\d/.test(password)},
    {message: 'Debe tener al menos 8 caracteres.', valid: password.length >= 8}
  ];
  passwordValidations.splice(0, passwordValidations.length, ...validations);
}

const closed = () => {
  router.push('/loginPage');
}

const isCheck = () => {
  isAcceptTerm.value = !isAcceptTerm.value;
}

const goToLogin = () => {
  router.push('/loginPage');
}

const genders = ref<IGenderType[]>([IGenderType.male, IGenderType.female]);

const passwordValidations = reactive([] as {
  message: string;
  valid: boolean;
}[]);

const districtOptions = [
  { value: IDistrictType.district1, label: 'IQUITOS' },
  { value: IDistrictType.district2, label: 'BELEN' },
  { value: IDistrictType.district3, label: 'PUNCHANA' },
  { value: IDistrictType.district4, label: 'SAN JUAN' }
]



const handleSubmit = async () => {
  if (!formRef.value) return

  try {
    isLoading.value = true
    await formRef.value.validate()
    
    if (formData.password !== confirmPassword.value) {
      ElMessage.error('Las contraseñas no coinciden')
      return
    }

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

const signInWithGoogle = async () => {
  try {
    if (!auth) return;
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    if (user.email) {
      // Verifica si el correo electrónico ya está registrado
      const signInMethods = await fetchSignInMethodsForEmail(auth, user.email);

      if (signInMethods.length > 0) {
        // El correo electrónico ya está registrado
        console.log(`Bienvenido de nuevo, ${user.displayName}`);
        // Redirige al usuario a la página de inicio

        await router.push('/');
        ElMessage.success('Bienvenido ' + user.displayName);
      } else {
        // El correo electrónico no está registrado
        console.log('El correo electrónico no está registrado.');
        // Sugerir al usuario que se registre

        await router.push('/registerPage');
      }
    }
  } catch (error) {
    // Manejo de errores
    console.error('Error al iniciar sesión:', error);
  }
};

const signInWithFacebook = async () => {
  console.log('hola facebook')
}

const handleDocumentChange = async () => {
  if (formData.DocIdentidad.length === 8 || formData.DocIdentidad.length === 11) {
    try {
      const data = await consultDocument(formData.DocIdentidad)
      if (data?.success && data.data) {  // Verificamos que data y data.data existan
        if (formData.DocIdentidad.length === 8) {
          // Es DNI
          formData.Nombre = data.data.Nombre || ''
          formData.Apellido = data.data.Apellido || ''
          formData.Direccion1 = data.data.Direccion1 || ''
        } else {
          // Es RUC
          formData.Nombre = data.data.Nombre || ''
          formData.Apellido = data.data.Apellido || ''
          formData.Direccion1 = data.data.Direccion1 || ''
        }
        ElMessage.success('Datos completados automáticamente')
      } else {
        ElMessage.warning(data?.error || 'No se encontraron datos')
      }
    } catch (error) {
      ElMessage.warning('No se pudieron obtener los datos')
    }
  }
}

</script>

<template>
  <article class="section_content section-content_register relative scroll-style overflow-y-auto h-[calc(110vh-100px)]">

    <div
        @click="closed"
        class="flex cursor-pointer justify-center font-bold text-white items-center absolute top-4 right-2 w-[30px] h-[30px] rounded-[50%] border-2 border-slate-50"
    >
      X
    </div>

    <div class="mt-10 self-start">
      <el-image :src="logoCSJ" alt="logo csj" class="w-[70px]"/>
    </div>
    <h1 class="font-bold text-start text-white text-lg mt-4">¡Regístrate ahora y compra más rápido! Aprovecha nuestros
      precios exclusivos y disfruta de grandes beneficios.</h1>
    <el-form
        ref="formRef"
        :model="formData"
        :rules="registerRules"
        class="flex flex-col w-full mt-5  gap-5"
    >
      <div class="flex justify-between">
        <el-form-item prop="Nombre">
          <el-input
              style="width: 220px"
              class="el_input-design"
              clearable v-model="formData.Nombre"
              type="text"
              placeholder="Nombre"/>
        </el-form-item>
        <el-form-item prop="Apellido">
          <el-input class="el_input-design" style="width: 220px" clearable v-model="formData.Apellido" type="text"
                    placeholder="Apellido"/>
        </el-form-item>
        <el-form-item prop="DocIdentidad">
          <el-input 
            class="el_input-design" 
            style="width: 220px" 
            maxlength="11" 
            clearable 
            v-model="formData.DocIdentidad"
            @input="handleDocumentChange"
            type="text"
            placeholder="DNI/RUC"
          />
        </el-form-item>
      </div>
      <div class="flex justify-center gap-5">
        <el-form-item prop="TelefonoGeneral">
          <el-input 
            class="input-login-2" 
            style="width: 220px" 
            maxlength="9" 
            clearable 
            v-model="formData.TelefonoGeneral"
            type="text"
            placeholder="Celular"
          />
        </el-form-item>
        <el-form-item prop="Direccion1">
          <el-input class="input-login-2" style="width: 220px" clearable v-model="formData.Direccion1" type="text"
                    placeholder="Dirección"/>
        </el-form-item>
      </div>
      <div class="flex justify-between">
        <el-form-item prop="FechaCumpleanio">
          <el-date-picker
              style="width: 220px;"
              v-model="formData.FechaCumpleanio"
              type="date"
              placeholder="Fecha de nacimiento"
          />
        </el-form-item>
        <el-form-item prop="Distrito1">
          <el-select 
            class="" 
            style="width: 220px;" 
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
        <el-form-item prop="Genero">
          <el-select class="" style="width: 220px;" v-model="formData.Genero"
                     placeholder="Seleccione su sexo">
            <el-option v-for="item in genders" :key="item" :label="item" :value="item"/>
          </el-select>
        </el-form-item>
      </div>
      <div class="flex justify-between relative">
        <el-form-item prop="email">
          <el-input class="input-login-2" style="width: 220px" clearable v-model="formData.email" type="text"
                    placeholder="Email"/>
        </el-form-item>
        <div>
          <el-form-item prop="password">
            <el-input class="input-login-2" style="width: 220px" show-password v-model="formData.password" type="password"
                      placeholder="Crear contraseña" @input="validatePassword"/>
          </el-form-item>
          
          <div class="absolute bottom-0 bg-white rounded-md backdrop-blur -mb-12 left-1/2 transform -translate-x-1/2">
            <p
                v-for="(validation, i) in passwordValidations"
                :key="i"
                class="text-[12px]">
              <font-awesome-icon class="text-sm px-[2px]" :style="{color: validation.valid ? 'green' : 'red'}"
                                 :icon=" validation.valid ? faCheck: faXmark"/>
              <span class="text-black" :style="{color: validation.valid ? 'green' : 'red'}">{{
                  validation.message
                }}</span>
            </p>
          </div>
        </div>
        <el-form-item prop="confirm_password">
          <el-input 
            class="input-login-2" 
            style="width: 220px" 
            show-password 
            v-model="confirmPassword" 
            type="password"
            placeholder="Confirmar contraseña"
          />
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


      <div class="flex items-center gap flex-col gap-5 btn-social-network">
        <el-button style="width: 263px" @click="signInWithGoogle">
          <el-image :src="logoGoogle" alt="logo google" class="w-[30px] mr-5"/>
          <p>Iniciar sesión con Google</p>
        </el-button>
        <el-button style="width: 263px" @click="signInWithFacebook">
          <font-awesome-icon :icon="faFacebook" class="text-[30px] mr-5"/>
          <p>Continuar con Facebook</p>
        </el-button>
      </div>

      <p
          class="text-sm text-center text-white"
      >
        ¿Ya eres miembro?
        <a
            @click="goToLogin"
            class="underline cursor-pointer hover:text-[#FFDB00]"
        >
          Inicia sesión
        </a>
      </p>

      <div class="w-full flex justify-center ">
        <el-button
            :loading="isLoading"
            color="#FFDB00"
            size="large"
            style="border-radius:40px; height: 48px; width: 240px;" @click="handleSubmit">
          Regístrate
        </el-button>
      </div>

    </el-form>
  </article>
</template>

<style>

.scroll-style::-webkit-scrollbar {
  @apply bg-slate-200 rounded-lg w-1;
}

.scroll-style::-webkit-scrollbar-thumb {
  @apply bg-indigo-300 rounded-lg;
}

.el-popper.is-dark {
  background: #303133;
}
</style>