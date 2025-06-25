import { defineNuxtPlugin } from 'nuxt/app';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css'; // Importa el CSS global de Element Plus


export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(ElementPlus);
});
