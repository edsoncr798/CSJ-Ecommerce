import { apiFetch } from "@/services/apiService";
import type { IUserRegistration } from '@/module/intarfaces'

const API_URL = '/auth/register-google'; // Endpoint para crear un usuario

export const registerWithGoogle = async (userData: IUserRegistration) => {
    try {
        const response = await apiFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(userData),
        });

        return response; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al registrar usuario:', error);
        throw error; // Lanza el error para manejarlo en el componente
    }
}