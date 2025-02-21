import { auth } from "@/components/auth/firebase";
import { GoogleAuthProvider, signInWithPopup } from "@firebase/auth";
import profileStorage from "@/components/auth/profile.storage";
import { type IUserDB } from "@/module/intarfaces";

const API_URL = 'https://34a1-181-176-22-95.ngrok-free.app';

export const signInWithGoogle = async () => {
    try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        const token = await user.getIdToken(); // Obtén el token de ID

        // Envía el token al backend para verificar
        const response = await fetch(`${API_URL}/api/auth/login-google`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify({ token }),
        });

        const data = await response.json();
        console.log('respuesta del json: ', data);

        if (data.success) {
            const userData: IUserDB = {
                uid: user.uid,
                IdUsuario: data.data.user.IdUsuario,
                FechaCumpleaños: data.data.user.FechaCumpleaños,
                Provincia: data.data.user.Provincia,
                TipoDocumento: data.data.user.TipoDocumento,
                Email: data.data.user.Email,
                NombreCompleto: data.data.user.NombreCompleto,
                ApellidoPaterno: data.data.user.ApellidoPaterno,
                ApellidoMaterno: data.data.user.ApellidoMaterno,
                PrimerNombre: data.data.user.PrimerNombre,
                SegundoNombre: data.data.user.SegundoNombre,
                NumeroDocumento: data.data.user.NumeroDocumento,
                Genero: data.data.user.Genero,
                Departamento: data.data.user.Departamento,
                Direccion: data.data.user.Direccion,
                Distrito: data.data.user.Distrito,
                Telefono: data.data.user.Telefono,
            };

            // Almacena los datos del usuario y el token
            localStorage.setItem('api_token', data.data.token);
            profileStorage.setUser(userData);
            profileStorage.setIsLoggedIn(true); // Cambia a true si el usuario está autenticado

            return userData; // Devuelve los datos del usuario
        } else {
            throw new Error('Usuario no encontrado, por favor complete el registro');
        }
    } catch (error) {
        console.error('Error al iniciar sesión con Google:', error);
        // Verifica si el error tiene una propiedad message
        const errorMessage = (error as Error).message || 'Error desconocido';
        throw new Error(errorMessage); // Lanza el error con un mensaje
    }
}; 