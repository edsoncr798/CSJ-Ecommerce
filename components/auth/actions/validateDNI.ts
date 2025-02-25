import { apiFetch } from "@/services/apiService";

const API_URL = '/validate-doc/'; // Endpoint para validar el DNI

export const validateDNI = async (dni: string) => {
    try {
        const response = await apiFetch(`${API_URL}${dni}`);

        console.log('result of the db sanjuan: ', response);

        if (!response.success) {
            throw new Error(response.error || 'Error al validar el DNI');
        }

        // Accede directamente a isClient e isPerson desde la respuesta
        const { isClient, isPerson } = response; // Accede a los datos correctamente
        return { isClient, isPerson }; // Devuelve un objeto con las propiedades
    } catch (error) {
        console.error('Error al validar el DNI:', error);
        throw error; // Lanza el error para manejarlo en el componente
    }
}; 