import { apiFetch } from "@/services/apiService";

export const getProductById = async (productId: string) => {
    const api_url = `/products/${productId}`; // Endpoint para obtener el producto por ID

    try {
        const productData = await apiFetch(api_url);
        return productData; // Devuelve los datos del producto
    } catch (error) {
        console.error('Error al obtener el producto:', error);
        throw error; // Lanza el error para manejarlo en el componente
    }
}; 