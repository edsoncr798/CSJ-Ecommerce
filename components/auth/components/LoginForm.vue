<script setup lang="ts">
import loginRules from "~/components/auth/rules/loginRules";
import {
  FacebookAuthProvider,
  fetchSignInMethodsForEmail,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup
} from "@firebase/auth";
import {useFirebaseAuth} from "vuefire";
import type {ILogin} from "~/module/intarfaces";
import logoGoogle from '@/static/images/PNG/GOOGLE LOGO COLOR.png'
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {faFacebook} from "@fortawesome/free-brands-svg-icons";
import {ElMessage} from "element-plus";

const router = useRouter();
const form = ref();
const isLoading = ref(false);
const auth = useFirebaseAuth();


const model = reactive<ILogin>({
  email: '',
  password: '',
});

const goResetPassword = () => {
  router.push('/');
}

const goToRegister = () => {
  router.push('/registerPage');
}

const signInWithEmail = async () => {
  try {
    if (!auth) return;

    // Intentar iniciar sesión con correo y contraseña
    const userCredential = await signInWithEmailAndPassword(auth, model.email, model.password);
    const user = userCredential.user;

    // Inicio de sesión exitoso
    console.log(`Bienvenido, ${user.email}`);
    // Redirigir al usuario a la página de inicio
    await router.push('/');
  } catch (error) {
    // Manejo de errores
    if (error.code === 'auth/user-not-found') {
      console.error('No existe una cuenta con este correo electrónico.');
      // Sugerir al usuario que se registre
      await router.push('/registerPage');
    } else if (error.code === 'auth/wrong-password') {
      console.error('Contraseña incorrecta.');
      // Informar al usuario que la contraseña es incorrecta
    } else {
      console.error('Error al iniciar sesión:', error);
      // Manejar otros posibles errores
    }
  }
};



const signInWithGoogle = async () => {
  try {
    if(!auth) return;
    const provider = new GoogleAuthProvider();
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
  try {
    const provider = new FacebookAuthProvider();
    if(!auth) return;
    const credential = await signInWithPopup(auth, provider);
    console.log(credential);
    console.log('facebook sign in');

    await router.push('/');
    ElMessage.success('Welcome to Facebook' + credential.user.email);
  } catch (error) {
    // Manejo de errores
    console.error('Error al iniciar sesión:', error);
  }
}

const closed =() => {
  router.push('/');
}
</script>

<template>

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
            class="el_input-design"
            v-model="model.password"
            placeholder="password"
            show-password
            size="large"
            type="password"
            @keyup.enter=""
        ></el-input>
      </el-form-item>

      <p @click="goResetPassword" class="text-sm -mt-6 max-w-max underline cursor-pointer mx-auto text-white">¿Olvidaste la
        contraseña?</p>

      <div class="flex items-center flex-col gap-5 btn-social-network">
        <el-button @click="signInWithGoogle">
          <el-image :src="logoGoogle" alt="logo google" class="w-[30px] mr-5"/>
          <p>Iniciar sesión con Google</p>
        </el-button>
        <el-button @click="signInWithFacebook">
          <font-awesome-icon :icon="faFacebook" class="text-[30px] mr-5"/>
          <p>Continuar con Facebook</p>
        </el-button>
      </div>

      <p class="text-center text-sm text-white">¿Es tu primera vez? <a @click="goToRegister" class="underline hover:text-[#FFDB00] cursor-pointer">Regístrate</a> </p>

      <el-button :loading="isLoading" color="#FFDB00" size="large" style="border-radius:40px; height: 46px" @click="signInWithEmail"> Ingresar
      </el-button>
    </el-form>
  </article>


</template>

<style>

</style>