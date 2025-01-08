<script setup lang="ts">
import {faCheck, faXmark} from "@fortawesome/free-solid-svg-icons";
import {ElMessage} from "element-plus";
import logoCSJ from '@/static/images/PNG/LOGOTIPO AL MARGEN.png'
import {useFirebaseAuth} from "vuefire";
import logoGoogle from "@/static/images/PNG/GOOGLE LOGO COLOR.png";
import {faFacebook} from "@fortawesome/free-brands-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {fetchSignInMethodsForEmail, GoogleAuthProvider, signInWithPopup} from "@firebase/auth";
import {IDistrict, type IUser} from "@/module/intarfaces";
import registerRules from "@/components/auth/rules/registerRules";
import registerUser from "@/components/auth/actions/registerUser";

const router = useRouter();
const isAcceptTerm = ref(false);
const isLoading = ref(false);
const auth = useFirebaseAuth();
const provider = new GoogleAuthProvider();
const form = ref();
const passwordValidations = reactive([] as {
  message: string;
  valid: boolean;
}[]);

const validatePassword = () => {
  const password = initialData.value.password;
  if(!password)return;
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

// const fetchDistricts = async () => {
//   const api_url = `${import.meta.env.VITE_APP_BACKEND_URL}/api/productos`;
//   const response = await fetch(api_url);
//
//   const data = await response.json();
//   console.log('Datos:', data);
//
//   return {
//     props: {data: data},
//   }
//
// }

const districts = ref<IDistrict[]>([IDistrict.district1, IDistrict.district2, IDistrict.district3, IDistrict.district4]);

const initialData = ref({
  first_name: '',
  last_name: '',
  document_number: '',
  phone_number: '',
  address: '',
  district: IDistrict.district1,
  email: '',
  password: '',
  confirm_password: '',
} as IUser);


const saveInitialData = async () => {
  form.value.validate(async (valid: boolean) => {
    if (!valid) {
      ElMessage.warning('Por favor, rellenar los campos correctamente');
      return;
    }
    if (!isAcceptTerm) {
      ElMessage.warning('Debes acertar los terminos y condiciones')
      return;
    }

    if (initialData.value.password != initialData.value.confirm_password) {
      ElMessage.error('Las contraseñas no coincides')
      return;
    }
    isLoading.value = true;
    const status = await registerUser(initialData.value);
    isLoading.value = false;
    if (!status) {
      ElMessage.warning('Error al registrar usuario');
      return;
    }
    await router.push('/loginPage');
  });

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


// onMounted(() => {
//   fetchDistricts();
// });

</script>

<template>
  <article class="section_content section-content_register relative mt-32">
    <div
        @click="closed"
        class="flex cursor-pointer justify-center font-bold text-white items-center absolute w-[30px] h-[30px] rounded-[50%] border-2 border-slate-50 top-0 right-0 -mr-10"
    >
      X
    </div>
    <el-image :src="logoCSJ" alt="logo csj" class="w-[60px] logo-style self-start"/>
    <h1 class="font-bold text-start text-white text-lg mt-4">¡Regístrate ahora y compra más rápido! Aprovecha nuestros
      precios exclusivos y disfruta de grandes beneficios.</h1>
    <el-form
        :model="initialData"
        ref="form"
        :rules="registerRules"
        class="mt-10 flex pb-10 flex-col w-full  gap-5"
    >
      <div class="flex justify-between">
        <el-form-item prop="first_name">
          <el-input class="el_input-design" clearable v-model="initialData.first_name" type="text"
                    style="width: 260px; height: 42px" placeholder="Nombre"/>
        </el-form-item>
        <el-form-item prop="last_name">
          <el-input class="el_input-design" clearable v-model="initialData.last_name" type="text"
                    style="width: 260px; height: 42px" placeholder="Apellido"/>
        </el-form-item>
      </div>
      <div class="flex justify-between">
        <el-form-item prop="document_number">
          <el-input class="el_input-design" maxlength="8" clearable v-model.number="initialData.document_number"
                    type="text"
                    style="width: 260px; height: 42px" placeholder="DNI"/>
        </el-form-item>
        <el-form-item prop="phone_number">
          <el-input class="el_input-design" maxlength="9" clearable v-model.number="initialData.phone_number"
                    type="text"
                    style="width: 260px; height: 42px" placeholder="Celular"/>
        </el-form-item>
      </div>
      <div class="flex justify-between">
        <el-form-item prop="address">
          <el-input class="el_input-design" clearable v-model="initialData.address" type="text"
                    style="width: 260px; height: 42px" placeholder="Dirección"/>
        </el-form-item>
        <div class="selected-design">
          <el-form-item style="padding:5px 10px;" label="Distrito:" prop="district">
            <el-select class="selected-design" style="width: 120px; margin-left: 60px" v-model="initialData.district"
                       placeholder="Seleccione una entidad">
              <el-option v-for="item in districts" :key="item" :label="item" :value="item"/>
            </el-select>
          </el-form-item>
        </div>
      </div>
      <div class="flex justify-between">
        <el-form-item prop="email">
          <el-input class="el_input-design" clearable v-model="initialData.email" type="text"
                    style="width: 260px; height: 42px" placeholder="Email"/>
        </el-form-item>
        <el-form-item prop="password">
          <el-input class="el_input-design" show-password v-model="initialData.password" type="password"
                    style="width: 260px; height: 42px" placeholder="Crear contraseña" @input="validatePassword"/>
        </el-form-item>
      </div>
      <div class="flex justify-end relative mt-6">
        <div class="absolute right-0 top-0 -mt-14">
          <p
              v-if="passwordValidations.length > 0"
              v-for="(validation, i) in passwordValidations"
              :key="i"
              class="text-[12px]">
            <font-awesome-icon class="text-sm px-[2px]" :style="{color: validation.valid ? 'green' : 'red'}" :icon=" validation.valid ? faCheck: faXmark"/>
            <span :style="{color: validation.valid ? 'green' : 'red'}">{{validation.message}}</span>
          </p>
        </div>
        <el-form-item prop="confirm_password">
          <el-input class="el_input-design" show-password v-model="initialData.confirm_password" type="password"
                    style="width: 260px; height: 42px" placeholder="Confirmar contraseña"/>
        </el-form-item>
      </div>

      <el-tooltip
          effect="dark"
          placement="top"
          style="border-color: #FFDB00; border-width:2px"
      >
        <template #content>
          <p class="text-[#FFDB00]">
            Al registrarse en nuestra plataforma, <br> usted acepta que los datos proporcionados <br>
            serán utilizados únicamente como referencia al momento de realizar su pedido. <br>
            Nos comprometemos a proteger su información personal <br> y a no compartirla con terceros sin su
            consentimiento previo.
          </p>
        </template>
        <div class="max-w-max mx-auto flex justify-center items-center gap-2">
          <button
              @click.prevent="isCheck"
              :class="isAcceptTerm ? 'border-[#FFDB00]' : 'border-red-500'"
              class="w-[20px] flex justify-center items-center h-[20px] rounded-[50%] border-2  bg-[#0C172B]"
          >
            <font-awesome-icon v-if="isAcceptTerm" class="text-white text-[10px] font-bold" :icon="faCheck"/>
          </button>
          <p
              class="text-sm"
              :class="isAcceptTerm ? 'text-[#FFDB00]' : 'text-white'"
          >Acepto los Términos y Condiciones</p>
        </div>
      </el-tooltip>


      <div class="flex items-center flex-col gap-5 btn-social-network">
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
            style="border-radius:40px; height: 48px; width: 240px;" @click="saveInitialData">
          Regístrate
        </el-button>
      </div>

    </el-form>
  </article>
</template>

<style scoped>

.selected-design .el-form-item {
  background-color: #0C172B;
  border-radius: 40px;
  box-shadow: 0 0 0 3px #FFDB00;
  width: 260px;
  height: 42px;
}


.el-popper.is-dark {
  background: #303133;
}


</style>