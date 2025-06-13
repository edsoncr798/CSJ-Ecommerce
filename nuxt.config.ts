// https://nuxt.com/docs/api/configuration/nuxt-config
import path from "path";

export default defineNuxtConfig({
    watch: undefined,
    _build: false,
    ignorePrefix: "",
    $meta: undefined,
    $test: undefined,
    $production: undefined,
    $env: undefined,
    alias: {
        '@': path.resolve(__dirname),
        '~': path.resolve(__dirname)
    },
    plugins: [
        '~/plugins/element-plus',
        '~/plugins/fontawesome.js',
        '~/plugins/socket.js',
    ],
    vite: {
        build: {
            chunkSizeWarningLimit: 1000 // Aumentar el límite a 1000kb
        }
    },
    css: [
        '@fortawesome/fontawesome-svg-core/styles.css',
        '@/assets/CSS/style.css'
    ],
    $development: undefined,
    compatibilityDate: '2024-11-01',
    devtools: { enabled: true },
    typescript: {
        shim: false
    },
    ssr: false,
    modules: [
        '@nuxtjs/tailwindcss',
        'nuxt-vuefire',
    ],
    vuefire: {
        auth: {
            enabled: true,
            sessionCookie: false
        },
        config: {
            apiKey: "AIzaSyAwyASQku1WUW6JU6fWJ_JBWuDswZWbW8c",
            authDomain: "marketcsj.firebaseapp.com",
            projectId: "marketcsj",
            storageBucket: "marketcsj.firebasestorage.app",
            messagingSenderId: "559809427977",
            appId: "1:559809427977:web:c5a3d8a309a441478496d8",
            measurementId: "G-RR8SQ1KC52"
        }
    },

    app: {
        head: {
            htmlAttrs: {
                lang: 'es'
            }
        }
    },
    nitro: {
        compressPublicAssets: true,
        minify: true
    },
    build: {
        transpile: ['element-plus/es']
    },
    experimental: {
        payloadExtraction: false
    },
});