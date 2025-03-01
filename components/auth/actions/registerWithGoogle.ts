import { apiFetch } from "@/services/apiService";
import type { IUserRegistration } from '@/module/intarfaces'

const API_URL = '/auth/register-google'; // Endpoint para crear un usuario

export const registerWithGoogle = async (userData: IUserRegistration) => {
    try {
        const response = await apiFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(userData),
        });

        return response;
    } catch (error) {
        console.error('Error al registrar usuario:', error);
        throw error; // Lanza el error para manejarlo en el componente
    }
}


// const apiFetch = async (url, options) => {
//     const response = await fetch(url, options);
//     if (!response.ok) {
//         const errorText = await response.text(); // Obtener el texto de error
//         throw new Error(`Error: ${errorText}`);
//     }
//     return await response.json(); // Asegúrate de que esto sea un JSON válido
// };

// const registerWithGoogle = async (userData) => {
//     try {
//         const result = await apiFetch('/api/auth/register-google', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(userData),
//         });
//         return result; // Asegúrate de que esto contenga el objeto esperado
//     } catch (error) {
//         console.error('Error al registrar usuario:', error);
//         throw error; // Lanza el error para manejarlo en el frontend
//     }
// }; 