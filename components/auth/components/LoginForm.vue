<script setup lang="ts">
import loginRules from "~/components/auth/rules/loginRules";
import {GoogleAuthProvider, signInWithPopup} from "@firebase/auth";
import {useFirebaseAuth} from "vuefire";
import type {ILogin} from "~/module/intarfaces";
import logoGoogle from '@/static/images/PNG/GOOGLE LOGO COLOR.png'
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {faFacebook} from "@fortawesome/free-brands-svg-icons";

const router = useRouter();
const form = ref();
const isLoading = ref(false);
const auth = useFirebaseAuth();
const provider = new GoogleAuthProvider();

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

const signInWithGoogle = async () => {
  try {
    if(!auth) return;
    const result = await signInWithPopup(auth, provider);
    // El usuario ha iniciado sesión correctamente
    console.log('Usuario:', result.user);
  } catch (error) {
    // Manejo de errores
    console.error('Error al iniciar sesión:', error);
  }
};

const signInWithFacebook = async () => {
  console.log('Usuario:', form.value.email);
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

      <p @click="goResetPassword" class="text-sm -mt-6 max-w-max underline cursor-pointer text-white">¿Olvidaste la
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

      <p class="text-center text-sm text-white">¿Es tu primera vez? <a @click="goToRegister" class="underline cursor-pointer">Regístrate</a> </p>

      <el-button :loading="isLoading" color="#FFDB00" size="large" style="border-radius:40px; height: 46px" @click=""> Ingresar
      </el-button>
    </el-form>
  </article>


</template>

<style>
.btn-social-network .el-button {
  width: 100%;
  height: 63px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffff;
  border-radius: 0;
  border: none;
  padding: 0 0 0 15px;
}

.btn-social-network .el-button:nth-child(1){
  color: black;
}

.btn-social-network .el-button:nth-child(2){
  background-color: #0078f6;
  margin-left: 0;
}



</style>