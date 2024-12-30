// https://nuxt.com/docs/api/configuration/nuxt-config
import path from "path";

export default defineNuxtConfig({
    dev: false,
    tailwindcss: undefined,
    ignore: undefined,
    serverHandlers: undefined,
    optimization: undefined,
    logLevel: undefined,
    extends: undefined,
    _legacyGenerate: false,
    buildDir: "",
    rootDir: "",
    _start: false,
    webpack: undefined,
    _installedModules: undefined,
    router: undefined,
    _requiredModules: undefined,
    $env: undefined, $meta: undefined, $production: undefined, $test: undefined,
    alias: {
        '@': path.resolve(__dirname),
        '~': path.resolve(__dirname)
    },
    plugins: [
        '~/plugins/element-plus',
        '~/plugins/fontawesome.js'
    ],
    css: [
        '@fortawesome/fontawesome-svg-core/styles.css',
        '@/assets/CSS/style.css'
    ],
    $development: undefined,
    compatibilityDate: '2024-11-01',
    devtools: {enabled: true},
    ssr: false,
    modules: [
        '@nuxtjs/tailwindcss',
        'nuxt-vuefire'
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
})