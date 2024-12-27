// types/vuefire.d.ts
import { VueFireNuxtOptions } from 'vuefire';

declare module 'nuxt/schema' {
  interface NuxtConfig {
    vuefire?: VueFireNuxtOptions;
  }
}