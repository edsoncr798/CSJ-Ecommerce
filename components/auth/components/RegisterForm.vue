<script setup lang="ts">
import {faCheck} from "@fortawesome/free-solid-svg-icons";
import {ElMessage} from "element-plus";
import logoCSJ from '@/static/images/PNG/LOGOTIPO AL MARGEN.png'
import {useFirebaseAuth} from "vuefire";
import logoGoogle from "@/static/images/PNG/GOOGLE LOGO COLOR.png";
import {faFacebook} from "@fortawesome/free-brands-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {fetchSignInMethodsForEmail, GoogleAuthProvider, signInWithPopup} from "@firebase/auth";
import axios from "axios";

const router = useRouter();
const isAcceptTerm = ref(false);
const isLoading = ref(false);
const auth = useFirebaseAuth();
const provider = new GoogleAuthProvider();

const closed = () => {
  router.push('/loginPage');
}

const isCheck = () => {
  isAcceptTerm.value = !isAcceptTerm.value;
}

const goToLogin = () => {
  router.push('/loginPage');
}
const districts = ref([]); // Variable reactiva para almacenar los distritos

// Función para obtener los distritos desde la API
const fetchDistricts = async () => {
  const api_url = `${import.meta.env.VITE_APP_BACKEND_URL}api/distrito`
  try {
    const response = await axios.get(api_url);
    districts.value = response.data;
    console.log('distritos: ', districts.value);
  } catch (error) {
    console.error('Error al obtener los distritos:', error);
  }
};


const initialData = ref({
  firstName: '',
  lastName: '',
  dni: '',
  numberPhone: '',
  address: '',
  district: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const saveInitialData = async () => {
  if (!isAcceptTerm) {
    ElMessage.warning('Debes acertar los terminos y condiciones')
    return;
  }

  if (initialData.value.password != initialData.value.confirmPassword) {
    ElMessage.error('Las contraseñas no coincides')
  }

  isLoading.value = true;

  const clientData = {
    p_Prefijo: "", // Puedes ajustar este valor según corresponda
    p_Nombre: initialData.value.firstName,
    p_ApellidoPaterno: initialData.value.lastName, // Asumiendo que 'lastName' es el apellido paterno
    p_ApellidoMaterno: "", // Agrega un campo en el formulario si es necesario
    p_PrimerNombre: "",
    p_Email: initialData.value.email,
    p_DocIdentidad: initialData.value.dni.toString(),
    p_Direccion1: initialData.value.address,
    p_Distrito1: "", // Agrega un campo en el formulario si es necesario
    p_TelefonoGeneral: initialData.value.numberPhone
  };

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


onMounted(() => {
  fetchDistricts(); // Obtener los distritos al montar el componente
});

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
    <el-form class="mt-10 flex pb-10 flex-col w-full  gap-5">
      <div class="flex justify-between">
        <el-form-item>
          <el-input class="el_input-design" clearable v-model="initialData.firstName" type="text"
                    style="width: 260px; height: 42px" placeholder="Nombre"/>
        </el-form-item>
        <el-form-item>
          <el-input class="el_input-design" clearable v-model="initialData.lastName" type="text"
                    style="width: 260px; height: 42px" placeholder="Apellido"/>
        </el-form-item>
      </div>
      <div class="flex justify-between">
        <el-form-item>
          <el-input class="el_input-design" clearable v-model="initialData.dni" type="number"
                    style="width: 260px; height: 42px" placeholder="DNI"/>
        </el-form-item>
        <el-form-item>
          <el-input class="el_input-design" clearable v-model="initialData.numberPhone" type="number"
                    style="width: 260px; height: 42px" placeholder="Celular"/>
        </el-form-item>
      </div>
      <div class="flex justify-between">
        <el-form-item>
          <el-input class="el_input-design" clearable v-model="initialData.address" type="text"
                    style="width: 260px; height: 42px" placeholder="Dirección"/>
        </el-form-item>
        <el-form-item class="el_input-design" label="Distrito" prop="region">
          <el-select v-model="initialData.district" placeholder="Activity zone">

          </el-select>
        </el-form-item>
      </div>
      <div>

      </div>
      <div class="flex justify-between">
        <el-form-item>
          <el-input class="el_input-design" clearable v-model="initialData.email" type="text"
                    style="width: 260px; height: 42px" placeholder="Email"/>
        </el-form-item>
        <el-form-item>
          <el-input class="el_input-design" show-password v-model="initialData.password" type="password"
                    style="width: 260px; height: 42px" placeholder="Crear contraseña"/>
        </el-form-item>
      </div>
      <div class="flex justify-end -mt-6">
        <el-form-item>
          <el-input class="el_input-design" show-password v-model="initialData.confirmPassword" type="password"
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
            @click="saveInitialData"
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
            style="border-radius:40px; height: 48px; width: 240px;" @click="">
          Regístrate
        </el-button>
      </div>

    </el-form>
  </article>
</template>

<style>


.el-popper.is-dark {
  background: #303133;
}


</style>