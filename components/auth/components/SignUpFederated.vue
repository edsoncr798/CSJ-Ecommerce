<script setup lang="ts">
import { IDistrictType, type ICart, type IUserRegistration } from '@/module/intarfaces';
import logoCSJ from '@/static/images/PNG/logoCSJ.png';
import { ElMessage, ElMessageBox } from 'element-plus';
import registerRules from "@/components/auth/rules/registerRules";
import {faCheck} from "@fortawesome/free-solid-svg-icons";
import profileStorage from '../profile.storage';
import { validateDNI } from '../actions/validateDNI';
import { generateWhatsAppLink } from '@/composables/utils';
import { registerWithGoogle } from '../actions/registerWithGoogle';
import setLocalstorageAuth from '../actions/setLocalstorageAuth';
import { doc, getFirestore, setDoc } from 'firebase/firestore';


const router = useRouter();
const isAcceptTerm = ref(false);
const isLoading = ref(false);
const formRef = ref();
const db = getFirestore();
const googleUserData = computed(() => profileStorage?.getUsersGoogle());

const uid = googleUserData.value?.uid 

console.log('response google: ', googleUserData.value)


const districtOptions = [
  { value: IDistrictType.district1, label: 'IQUITOS' },
  { value: IDistrictType.district2, label: 'BELEN' },
  { value: IDistrictType.district3, label: 'PUNCHANA' },
  { value: IDistrictType.district4, label: 'SAN JUAN' }
]

const arrayNames = googleUserData.value?.displayName?.trim().split(' ') || [];
const userName1 = arrayNames[0] || '';
const userName2 = arrayNames.length>3 ? arrayNames[1] : '' ;
const userLastNames = arrayNames?.slice(-2).join(' ') || '';



const form = ref({
  Nombre: `${userName1} ${userName2}`,
  Apellido: userLastNames,
  email: googleUserData.value?.email || '',
  DocIdentidad: '',
  Direccion1: '',
  Distrito1: '',
  TelefonoGeneral: ''
} as IUserRegistration) 


const isModalVisible = computed({
  get: () => profileStorage.getIsModalVisible(),
  set: (NewValue) => {
    profileStorage.setIsModalVisible(NewValue)
  },        
});



const isCheck = () => {
  isAcceptTerm.value = !isAcceptTerm.value;
}

const goToLogin = () => {
  profileStorage.setUserGoogle(null);
  router.push('/loginPage');
  isModalVisible.value = false
}

const whatsappNumber = 993650039;
const whatsappMessage = 'Hola, necesito ayuda con mi compra en CSJ E-commerce';


const handleSubmit = async () => {
  if (!formRef.value) return;

  try {
    isLoading.value = true;
    await formRef.value.validate();

    if (!isAcceptTerm.value) {
      ElMessage.warning('Debes aceptar los términos y condiciones');
      return;
    }
    // Validar el DNI antes de registrar al usuario
    const dniValidationResult = await validateDNI(form.value.DocIdentidad);

    if (!dniValidationResult) return;
    if (dniValidationResult.isClient) {
      // Mostrar ElMessageBox con opciones
      ElMessageBox.confirm(
        'Ya tienes una Cuenta activa. ¿Deseas iniciar sesión o actualizar tu dirección de correo electrónico para iniciar con Google?',
        'Cuenta Existente',
        {
          confirmButtonText: 'Iniciar Sesión',
          cancelButtonText: 'Actualizar Correo',
          type: 'warning',
        }
      ).then(() => {
        // Acción si el usuario elige "Iniciar Sesión"
        isModalVisible.value = false;
        profileStorage.setUserGoogle(null);
        router.push('/loginPage');
      }).catch(() => {
        // Acción si el usuario elige "Actualizar Correo"
        isModalVisible.value = false;
        profileStorage.setUserGoogle(null);
        generateWhatsAppLink(whatsappMessage, whatsappNumber);
        router.push('/loginPage');
      });
      return; // Salir de la función para no continuar con el registro
    } else if (dniValidationResult.isPerson || !dniValidationResult.isClient && !dniValidationResult.isPerson) {

      // Formatear los datos antes de enviar
      const userData: IUserRegistration = {
        Nombre: form.value.Nombre,
        Apellido: form.value.Apellido,
        email: form.value.email.toLowerCase(), // Asegurar email en minúsculas
        idToken: googleUserData.value?.idToken,
        DocIdentidad: form.value.DocIdentidad,
        Direccion1: form.value.Direccion1,
        Distrito1: form.value.Distrito1,
        TelefonoGeneral: form.value.TelefonoGeneral,
      };

      // Proceder a registrar al usuario
      const response = await registerWithGoogle(userData);
      const uderDb = response.data.user
      const dataUser= {
        uid,
        ...uderDb
      }
      if (response.success) {

        const cart: ICart = {
            uid: dataUser.uid,
            products: [],
            totalPrice: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
        }

        await setDoc(doc(db, "carts", dataUser.uid), cart);
        
        localStorage.setItem('token', response.data.token);
        setLocalstorageAuth(dataUser);
        profileStorage.setIsLoggedIn(true);

        ElMessage.success('Usuario registrado exitosamente');
        profileStorage.setIsModalVisible(false);
        await router.push('/');
      } else {
        ElMessage.error(response.error || 'Error al registrar usuario');
      }
    }
    
  } catch (error) {
    console.error('Error en el proceso de registro:', error); // Log del error
    ElMessage.error('Por favor, complete todos los campos correctamente');
  } finally {
    isLoading.value = false;
  }
};

</script>


<template>
  <article class="bg-image section_content section-content_login  p-5 relative">


    <h1 class="font-bold text-center text-white text-2xl font-quicksand">
        Crear cuenta
    </h1>
    <el-image :src="logoCSJ" alt="logo csj" class="w-[70px] mt-4"/>
    
    <h1 class="text-[20px] text-center text-[#FFDB00] font-bold mt-4">
        ¡Te damos la bienvenida {{form.Nombre}}!
    </h1>

    <p class="text-[17px] text-center text-white font-light">
      Ingresa los datos restantes y comenzarás a disfrutar de nuestros beneficios.
    </p>
    <el-form
      ref="formRef"
      :model="form"
      :rules="registerRules"
      class="flex flex-col w-full mt-5 gap-5"
    >
      <div class="flex flex-col gap-2">
        <el-form-item prop="Nombre">
        <el-input
            style=" height: 38px;"
            class="el_input-design"
            clearable 
            v-model="form.Nombre"
            type="text"
            placeholder="Nombre"/>
        </el-form-item>

        <div class="w-full flex justify-between gap-2">
          <el-form-item prop="Apellido">
            <el-input 
              :disabled="form.DocIdentidad.length > 8"
              class="el_input-design" 
              style="width: 190px; height: 38px" 
              clearable 
              v-model="form.Apellido" 
              type="text"
              placeholder="Apellido"
            />
          </el-form-item>
          <el-form-item 
            prop="DocIdentidad"
            class="w-1/2"
          >
            <el-input 
              class="el_input-design" 
              style=" height: 38px" 
              maxlength="11" 
              clearable 
              v-model="form.DocIdentidad"
              type="text"
              placeholder="DNI"
            />
          </el-form-item>

        </div>

        <el-form-item prop="Direccion1">
          <el-input 
            class="el_input-design" 
            style="height: 38px" 
            clearable 
            v-model="form.Direccion1" 
            type="text"
            placeholder="Dirección"/>
        </el-form-item>
        

        <div class="w-full flex justify-between gap-2">
          <el-form-item  
            prop="TelefonoGeneral"
            class="w-[70%] sm:w-1/2"
          >
            <el-input
              class="el_input-design" 
              style=" height: 38px;" 
              maxlength="9" 
              clearable 
              v-model="form.TelefonoGeneral"
              type="text"
              placeholder="Celular"
            >
            <template #prefix>
              <p>+51</p>
            </template>
          </el-input>
          </el-form-item>

          <el-form-item prop="Distrito1">
            <el-select 
              class="el_input-design"
              style="width: 200px;"
              v-model="form.Distrito1"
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
          
        </div>
      </div>

      <div class="max-w-max mx-auto mt-5 flex justify-center items-center gap-2">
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
        >
          Acepto los Términos y Condiciones
        </a>
      </div>

      <div class="w-full flex justify-center ">
        <el-button
            :loading="isLoading"
            color="#FFDB00"
            size="large"
            style="border-radius:40px; height: 48px; width: 298px; font-size: 20px; font-weight: 700;font-family: sans-serif;" 
            @click="handleSubmit"
        >
          Crear cuenta
        </el-button>
      </div>

      <p
          class="text-sm text-center cursor-default text-white"
      >
          ¿Ya eres miembro?
      </p>
      <div class="w-full flex justify-center">
        <a
            @click="goToLogin"
            class="cursor-pointer hover:text-[#FFDB00] text-white"
        >
        Inicia sesión
        </a>
      </div>

    </el-form>
  </article>
</template>

<style scoped>
.bg-image{
  @apply bg-cover bg-center bg-no-repeat;
  background-image: linear-gradient(135deg, rgba(36, 88, 184, 0.6) 10%, rgba(21, 26, 123, 0.3) 90%),
                   url('/static/images/JPG/img-login.jpg');
}

div.el-select__wrapper.el-tooltip__trigger{
  height: 38px;
  font-size: 16px;
}

div.el-select__selected-item.el-select__placeholder{
  color: #fff;
}

div.el-select__selected-item.el-select__placeholder.is-transparent{
  color: #9aa3b4;
}

/* Ajustes para mobile */
@media (max-width: 640px) {
  article {
    @apply p-5;
  }
  
  h1 {
    @apply text-xl;
  }
  
  h2 {
    @apply text-lg;
  }
  
  p {
    @apply text-sm;
  }
  
  .el-button {
    @apply h-11 text-base;
  }
}

</style>