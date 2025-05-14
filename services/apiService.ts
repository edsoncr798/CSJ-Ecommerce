const API_URL = 'https://2e09-45-5-58-10.ngrok-free.app/api';
// const API_URL = 'https://e-csjmarket.comsanjuan.com:4444/api';
const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'ngrok-skip-browser-warning': 'true',
};


export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const url = `${API_URL}${endpoint}`;
    const response = await fetch(url, {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers, // Permite sobrescribir headers si es necesario
        },
    });

    if (!response.ok) {
        const errorText = await response.text(); // Obtén el texto de error
        console.error(`Error en la API: ${errorText}`); // Imprime el error
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
        return await response.json();
    }

    return response.json(); // Devuelve la respuesta si no es JSON
}; 