<script setup lang="ts">
import loginRules from "@/components/auth/rules/loginRules";
import logoGoogle from '@/static/images/PNG/GOOGLE LOGO COLOR.png'
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {faFacebook} from "@fortawesome/free-brands-svg-icons";
import {ElMessage, ElMessageBox} from "element-plus";
import { auth } from "@/components/auth/firebase";
import {
  FacebookAuthProvider,
  fetchSignInMethodsForEmail,
  GoogleAuthProvider,
  linkWithCredential,
  signInWithPopup
} from "@firebase/auth";
import profileStorage from "@/components/auth/profile.storage";
import type {ILoginCredentials } from "@/module/intarfaces";
import signInWithEmailAndPass from "@/components/auth/actions/auth_login";
import { signInWithGoogle } from "@/components/auth/actions/auth_google_login";

const router = useRouter();
const form = ref();
const isLoading = ref(false);
const userName = computed(() => profileStorage.getUsers()?.NombreCompleto);
const isModalVisible = ref(false)

const model = reactive<ILoginCredentials>({
  email: '',
  password: '',
});

const goResetPassword = () => {
  router.push('/');
}

const goToRegister = () => {
  router.push('/registerPage');
}


const startEmailAndPass = async () => {
    form.value.validate(async (valid: boolean) =>{
    if(!valid){
      ElMessage.warning('Por favor, rellenar los campos correctamente');
      return;
    }
    isLoading.value = true;
    const status = await signInWithEmailAndPass(model)
    isLoading.value = false;
    if(!status){
      ElMessage.warning('Email o contraseña incorrecta');
      return;
    }
    await router.push('/');
    ElMessage.success('Bienvenido ' + userName.value);
  })
}

const signInWithGoogleHandler = async () => {
    try {
        const userData = await signInWithGoogle();
        await router.push('/');
        ElMessage.success('Bienvenido ' + userData.NombreCompleto);
    } catch (error) {
        ElMessage.warning('Aun no tienes una cuenta csj, Registrate')
        isModalVisible.value = true;
    }
};

const signInWithFacebook = async () => {
  if (!auth) return;
  const provider = new FacebookAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    // El usuario ha iniciado sesión con Facebook exitosamente
    ElMessage.success('Inicio de sesión con Facebook exitoso.');
  } catch (error: any) {
    switch (error.code) {

      case 'auth/account-exists-with-different-credential':
        const email = error.customData.email;
        const pendingCredential = FacebookAuthProvider.credentialFromError(error);

        // Obtener los métodos de inicio de sesión asociados al correo electrónico
        const signInMethods = await fetchSignInMethodsForEmail(auth, email);

        if (signInMethods.includes(GoogleAuthProvider.PROVIDER_ID)) {
          // Preguntar al usuario si desea vincular las cuentas
          try {
            await ElMessageBox.confirm(
                'Ya existe una cuenta con este correo electrónico asociada a Google. ¿Deseas vincular tu cuenta de Facebook con la de Google?',
                'Vincular cuentas',
                {
                  confirmButtonText: 'Sí',
                  cancelButtonText: 'No',
                  type: 'warning',
                }
            );
            if(!pendingCredential)return;
            // El usuario confirmó que desea vincular las cuentas
            const googleProvider = new GoogleAuthProvider();
            googleProvider.setCustomParameters({login_hint: email});
            const googleResult = await signInWithPopup(auth, googleProvider);

            // Vincular las credenciales pendientes (Facebook) a la cuenta actual
            await linkWithCredential(googleResult.user, pendingCredential);

            ElMessage.success('Las cuentas de Google y Facebook se han vinculado correctamente.');
          } catch (confirmationError: any) {
            if (confirmationError !== 'cancel') {
              // Error durante el proceso de vinculación
              ElMessage.error('Error al vincular las cuentas: ' + confirmationError.message);
            } else {
              // El usuario canceló la vinculación
              ElMessage.info('Vinculación de cuentas cancelada.');
            }
          }
        } else {
          // Manejar otros casos según sea necesario
          ElMessage.error('Ya existe una cuenta con este correo electrónico asociada a otro proveedor.');
        }

        break;
      default:
        ElMessage.error('Error al iniciar sesión: ' + error.message);
        break;
    }
  }
};

const closed = () => {
  router.push('/');
}
const docIdentidad = ref('')

</script>

<template>

  <div
     v-if="isModalVisible" 
     class="bg-red-500 z-50 absolute"
  >
    <el-input v-model="docIdentidad" placeholder="DNI/RUC"></el-input>
    <el-button @click="">Aceptar Términos y Condiciones</el-button>
    <el-button @click="">Registrar</el-button>
</div>

  <article class="section_content section-content_login relative">
    <div
        @click="closed"
        class="flex cursor-pointer justify-center font-bold text-white items-center absolute w-[30px] h-[30px] rounded-[50%] border-2 border-slate-50 top-0 right-0 -mr-10"
    >
      X
    </div>
    <h1 class="font-bold text-center text-white text-4xl font-quicksand">
      Iniciar sesión
    </h1>

    <el-form
        ref="form"
        :model="model"
        :rules="loginRules"
        class="mt-10 flex pb-10 flex-col w-full  gap-5"
    >
      <el-form-item prop="email">
        <el-input class="el_input-design" v-model="model.email" clearable
                  placeholder="Email" size="large" type="text"></el-input>
      </el-form-item>

      <el-form-item prop="password">
        <el-input
            class="input-login-2"
            v-model="model.password"
            placeholder="password"
            show-password
            size="large"
            type="password"
            @keyup.enter="startEmailAndPass"
        ></el-input>
      </el-form-item>

      <p @click="goResetPassword" class="text-sm -mt-6 max-w-max underline cursor-pointer mx-auto text-white">
        ¿Olvidaste la contraseña?
      </p>

      <div class="flex justify-center">
        <div class="w-[263px] flex items-center justify-center">
          <p class="h-[1px] w-1/2 bg-slate-200"></p>

          <p class="px-4 text-white">O</p>
          <p class="h-[1px] w-1/2 bg-slate-200"></p>
        </div>
      </div>

      <div class="flex items-center flex-col gap-5 btn-social-network">
        <el-button @click="signInWithGoogleHandler">
          <el-image :src="logoGoogle" alt="logo google" class="w-[30px] mr-5"/>
          <p>Iniciar sesión con Google</p>
        </el-button>
        <el-button @click="signInWithFacebook">
          <font-awesome-icon :icon="faFacebook" class="text-[30px] mr-5"/>
          <p>Inciar sesión con Facebook</p>
        </el-button>
      </div>

      <p class="text-center text-sm text-white">¿Es tu primera vez? 
        <a 
          @click="goToRegister"
          class="underline hover:text-[#FFDB00] cursor-pointer"
        >
          Regístrate
        </a>
      </p>

      <el-button 
        :loading="isLoading" 
        color="#FFDB00" 
        size="large" 
        style="border-radius:40px; height: 46px; font-size: 20px;"
        @click="startEmailAndPass"
      > 
        Iniciar sesión
      </el-button>
    </el-form>
  </article>


</template>

<style>

</style>