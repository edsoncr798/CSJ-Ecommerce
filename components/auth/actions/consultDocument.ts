import { apiFetch } from "@/services/apiService";

const API_URL = '/document/';

interface DocumentResponse {
    success: boolean;
    data: {
        Nombre: string;
        Apellido: string;
        Direccion1: string;
        Distrito1:  string;
    };
    error?: string;
}

export const consultDocument = async (document: string): Promise<DocumentResponse | null> => {
    try {
        const fullUrl = `${API_URL}${document}`; // URL completa
        console.log('URL completa:', fullUrl); // Debug URL
        
        const response = await apiFetch(fullUrl); // Llama a apiFetch
        console.log('Respuesta de la API:', response); // Debug respuesta

        // Verifica si la respuesta es exitosa
        if (!response.success) {
            throw new Error(response.error || 'Error en la consulta');
        }

        console.log('Respuesta parseada:', response.data); // Debug respuesta parseada
        return response; // Devuelve la respuesta completa
    } catch (error) {
        console.error('Error detallado:', error);
        return null; // Devuelve null en caso de error
    }
};