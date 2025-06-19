<script setup lang="ts">
import loginRules from "@/components/auth/rules/loginRules";
import logoGoogle from '@/static/images/PNG/googleLogo.png';
import logoCSJ from '@/static/images/PNG/logoCSJ.png';
import bg_login from '@/static/images/JPG/img-login.jpg'
import { ElMessage, ElMessageBox } from "element-plus";
import { auth } from "@/components/auth/firebase";
import {
  FacebookAuthProvider,
  fetchSignInMethodsForEmail,
  GoogleAuthProvider,
  linkWithCredential,
  signInWithPopup
} from "@firebase/auth";
import profileStorage from "@/components/auth/profile.storage";
import type { ILoginCredentials } from "@/module/intarfaces";
import signInWithEmailAndPass from "@/components/auth/actions/auth_login";
import { signInWithGoogle } from "@/components/auth/actions/auth_google_login";

const router = useRouter();
const form = ref();
const isLoadingBtnLogin = ref(false);
const isLoadingBtnGoogle = ref(false);
const userName = computed(() => profileStorage.getUsers()?.NombreCompleto);


const isModalVisible = computed({
  get: () => profileStorage.getIsModalVisible(),
  set: (NewValue: boolean) => {
    profileStorage.setIsModalVisible(NewValue)
  }
})

const signUpFederated = defineAsyncComponent(() => import("@/components/auth/components/SignUpFederated.vue"));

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
  form.value.validate(async (valid: boolean) => {
    if (!valid) {
      ElMessage.warning('Debe ingresar sus credenciales');
      return;
    }
    isLoadingBtnLogin.value = true;
    const status = await signInWithEmailAndPass(model)
    isLoadingBtnLogin.value = false;
    if (!status) {
      return;
    }
    await router.push('/');
    ElMessage.success('Bienvenido ' + userName.value);
  })
}

const signInWithGoogleHandler = async () => {
  try {
    isLoadingBtnGoogle.value = true;
    const status = await signInWithGoogle();
    if (!status) return;
    await router.push('/');
    ElMessage.success('Bienvenido ' + userName.value);
  } catch (error: any) {
    isLoadingBtnGoogle.value = false;
    if (error.code === 'auth/popup-closed-by-user') {
      ElMessage.info('Inicio de sesión cancelado');
      return;
    }
    profileStorage.setIsModalVisible(true);
    ElMessage.warning('¡Aun no tienes una cuenta Comsanjuan.com, Registrate!');
    return;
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
            if (!pendingCredential) return;
            // El usuario confirmó que desea vincular las cuentas
            const googleProvider = new GoogleAuthProvider();
            googleProvider.setCustomParameters({ login_hint: email });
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

</script>

<template>
  <sign-up-federated v-if="isModalVisible" />

  <article v-else class="login relative max-w-md w-[90%] mx-auto p-8 sm:p-10 rounded-xl shadow-lg">
    <!-- Botón de cerrar -->
    <div @click="closed"
      class="absolute top-3 right-3 flex justify-center items-center w-8 h-8 font-bold text-white rounded-full border-2 border-white cursor-pointer hover:bg-white/20 transition-colors">
      X
    </div>

    <!-- Encabezado -->
    <div class="text-center mb-6">
      <h1 class="font-bold text-2xl sm:text-3xl text-white font-quicksand mb-4">
        Iniciar sesión
      </h1>
      <el-image :src="logoCSJ" alt="logo CSJ" class="w-16 mx-auto my-4" />
      <p class="text-xl sm:text-2xl text-[#FFDB00] font-bold mb-2">¡Bienvenido a Comsanjuan.com!</p>
      <p class="text-base sm:text-lg text-white font-light font-serif">
        Ingresa tu usuario y contraseña para iniciar sesión
      </p>
    </div>

    <!-- Formulario -->
    <el-form ref="form" :model="model" :rules="loginRules" class="flex flex-col gap-5 w-full pb-6">
      <!-- Campo Email -->
      <el-form-item prop="email">
        <el-input v-model="model.email" clearable placeholder="Correo" type="text"
          class="[&_.el-input__wrapper]:rounded-full [&_.el-input__wrapper]:h-12 [&_.el-input__wrapper]:px-4">
          <template #prefix>
            <i class="fas fa-envelope text-gray-400"></i>
          </template>
        </el-input>
      </el-form-item>

      <!-- Campo Contraseña -->
      <el-form-item prop="password">
        <el-input v-model="model.password" placeholder="Contraseña" show-password type="password"
          @keyup.enter="startEmailAndPass"
          class="[&_.el-input__wrapper]:rounded-full [&_.el-input__wrapper]:h-12 [&_.el-input__wrapper]:px-4">
          <template #prefix>
            <i class="fas fa-lock text-gray-400"></i>
          </template>
        </el-input>
      </el-form-item>

      <!-- Olvidé contraseña -->
      <p @click="goResetPassword"
        class="text-sm text-white underline cursor-pointer mx-auto -mt-4 hover:text-[#FFDB00] transition-colors">
        ¿Olvidaste la contraseña?
      </p>

      <!-- Botón de submit -->
      <el-button :loading="isLoadingBtnLogin" @click="startEmailAndPass"
        class="w-full h-12 rounded-full bg-[#FFDB00] text-black font-bold text-lg hover:opacity-90 hover:-translate-y-0.5 transition-all">
        Iniciar sesión
      </el-button>

      <!-- Divisor -->
      <div class="flex items-center justify-center w-full my-2">
        <span class="flex-1 h-px bg-gray-300"></span>
        <span class="px-4 text-white">O</span>
        <span class="flex-1 h-px bg-gray-300"></span>
      </div>

      <!-- Botones sociales -->
      <div class="flex flex-col gap-4 w-full">
        <!-- Google -->
        <el-button @click="signInWithGoogleHandler"
          class="w-full flex items-center justify-center py-3 rounded-full bg-white hover:-translate-y-0.5 transition-transform">
          <el-image :src="logoGoogle" alt="logo google" class="w-6 mr-3" />
          <span class="text-base font-bold">Iniciar sesión con Google</span>
        </el-button>
      </div>

      <!-- Enlace a registro -->
      <div class="text-center mt-2">
        <p class="text-sm text-white">¿Eres nuevo en Comsanjuan.com?</p>
        <a @click="goToRegister" class="text-white cursor-pointer hover:text-[#FFDB00] transition-colors">
          Crear cuenta
        </a>
      </div>
    </el-form>
  </article>
</template>

<style scoped>
.login {
  @apply bg-cover bg-center bg-no-repeat;
  background-image: linear-gradient(135deg, rgba(36, 88, 184, 0.6) 10%, rgba(21, 26, 123, 0.3) 90%),
                   url('/static/images/JPG/img-login.jpg');
}
/* Mínimos estilos personalizados necesarios */
:deep(.el-input__wrapper) {
  box-shadow: 0 0 0 1px var(--el-input-border-color, var(--el-border-color)) inset;
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px var(--el-input-focus-border-color) inset;
}

/* Ajustes para mobile */
@media (max-width: 640px) {
  article {
    @apply p-6;
  }

  h1 {
    @apply text-xl;
  }

  .el-button {
    @apply h-11 text-base;
  }
}
</style>