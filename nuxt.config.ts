// https://nuxt.com/docs/api/configuration/nuxt-config
import path from "path";

export default defineNuxtConfig({
    devServer: {
        port: 3000
    },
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
        },
        server: {
            proxy: {
                '/api': {
                    target: 'http://localhost:8000',
                    changeOrigin: true,
                    secure: false
                }
            }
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
    runtimeConfig: {
        public: {
            firebase: {
                apiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY,
                authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
                projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID,
                storageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
                messagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
                appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID,
                measurementId: process.env.NUXT_PUBLIC_FIREBASE_MEASUREMENT_ID
            }
        }
    },

    vuefire: {
        auth: {
            enabled: true,
            sessionCookie: false
        },
        config: {
            apiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY,
            authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
            projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID,
            storageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
            messagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
            appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID,
            measurementId: process.env.NUXT_PUBLIC_FIREBASE_MEASUREMENT_ID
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