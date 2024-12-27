<script setup lang="ts">
import {faCheck} from "@fortawesome/free-solid-svg-icons";
import checker from "vite-plugin-checker";
import {checkboxEmits} from "element-plus";

const router = useRouter();
const isAcceptTerm = ref(false);
const isLoading = ref(false);

const closed = () => {
  router.push('/loginPage');
}

const isCheck = () => {
  isAcceptTerm.value = !isAcceptTerm.value;
}

const goToLogin = () => {
  router.push('/loginPage');
}

const initialData = ref({
  firstName: '',
  lastName: '',
  dni: 0,
  numberPhone: +51,
  address: '',
  reference: '',
  email: '',
  password: '',
  confirmPassword: ''
})

</script>

<template>
  <article class="section_content section-content_register relative">
    <div
        @click="closed"
        class="flex cursor-pointer justify-center font-bold text-white items-center absolute w-[30px] h-[30px] rounded-[50%] border-2 border-slate-50 top-0 right-0 -mr-10"
    >
      X
    </div>
    <h1 class="font-bold text-center text-white text-4xl font-quicksand">Regístrate</h1>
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
        <el-form-item>
          <el-input class="el_input-design" clearable v-model="initialData.reference" type="text"
                    style="width: 260px; height: 42px" placeholder="Referencia"/>
        </el-form-item>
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

      <div class="w-full flex justify-center items-center gap-2">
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
        >Acepto los Términos <br> y Condiciones</p>
      </div>

      <div class="w-full flex justify-center ">
        <el-button
            :loading="isLoading"
            color="#FFDB00"
            size="large"
            style="border-radius:40px; height: 48px; width: 240px; margin-top: 80px" @click="">
          Regístrate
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

    </el-form>
  </article>
</template>

<style>

</style>