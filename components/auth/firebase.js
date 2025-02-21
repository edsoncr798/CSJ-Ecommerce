import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Configuración de Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAwyASQku1WUW6JU6fWJ_JBWuDswZWbW8c",
    authDomain: "marketcsj.firebaseapp.com",
    projectId: "marketcsj",
    storageBucket: "marketcsj.firebasestorage.app",
    messagingSenderId: "559809427977",
    appId: "1:559809427977:web:c5a3d8a309a441478496d8",
    measurementId: "G-RR8SQ1KC52"
};

// Inicializa la aplicación de Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // Obtiene la instancia de autenticación

export { auth }; // Exporta la instancia de autenticación 