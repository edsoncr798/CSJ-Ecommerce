import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Configuración de Firebase usando variables de entorno
const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY || "AIzaSyAwyASQku1WUW6JU6fWJ_JBWuDswZWbW8c",
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || "marketcsj.firebaseapp.com",
    projectId: process.env.FIREBASE_PROJECT_ID || "marketcsj",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "marketcsj.firebasestorage.app",
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "559809427977",
    appId: process.env.FIREBASE_APP_ID || "1:559809427977:web:c5a3d8a309a441478496d8",
    measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-RR8SQ1KC52"
};

// Inicializa la aplicación de Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // Obtiene la instancia de autenticación

export { auth }; // Exporta la instancia de autenticación