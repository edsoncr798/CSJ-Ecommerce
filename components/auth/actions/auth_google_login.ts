import { auth } from "@/components/auth/firebase";
import { GoogleAuthProvider, signInWithPopup } from "@firebase/auth";
import profileStorage from "@/components/auth/profile.storage";
import { type IUserDB } from "@/module/intarfaces";
import { apiFetch } from "@/services/apiService";
import setLocalstorageAuth from "./setLocalstorageAuth";

const API_URL = '/auth/login-google';

export const signInWithGoogle = async () => {
    try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        const token = await user.getIdToken(); // Obtén el token de ID

        // Envía el token al backend para verificar
        const response = await apiFetch( API_URL, {
            method: 'POST',
            body: JSON.stringify({ token }),
        });

        console.log('user data: ', response.data.user)

        if (response.success) {
            const userData: IUserDB = {
                uid: user.uid,
                IdUsuario: response.data.user.IdUsuario,
                FechaCumpleaños: response.data.user.FechaCumpleaños,
                Provincia: response.data.user.Provincia,
                TipoDocumento: response.data.user.TipoDocumento,
                Email: response.data.user.Email,
                NombreCompleto: response.data.user.NombreCompleto,
                ApellidoPaterno: response.data.user.ApellidoPaterno,
                ApellidoMaterno: response.data.user.ApellidoMaterno,
                PrimerNombre: response.data.user.PrimerNombre,
                SegundoNombre: response.data.user.SegundoNombre,
                NumeroDocumento: response.data.user.NumeroDocumento,
                Genero: response.data.user.Genero,
                Departamento: response.data.user.Departamento,
                Direccion: response.data.user.Direccion,
                Distrito: response.data.user.Distrito,
                Telefono: response.data.user.Telefono,
            };

            // Almacena los datos del usuario y el token
            setLocalstorageAuth(userData)
            localStorage.setItem('api_token', response.data.token);
            profileStorage.setUser(userData);
            profileStorage.setIsLoggedIn(true); // Cambia a true si el usuario está autenticado

            return userData; // Devuelve los datos del usuario
        } else {
            return user
            throw new Error('Usuario no encontrado, por favor complete el registro');
        }
    } catch (error) {
        console.error('Error al iniciar sesión con Google:', error);
        // Verifica si el error tiene una propiedad message
        const errorMessage = (error as Error).message || 'Error desconocido';
        throw new Error(errorMessage); // Lanza el error con un mensaje
    }
}; 