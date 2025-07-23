
export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const url = `${import.meta.env.VITE_APP_BACKEND_URL}${endpoint}`;
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...options.headers,
        },
    });

    // Intentar parsear la respuesta JSON independientemente del status
    let data;
    try {
        data = await response.json();
    } catch (jsonError) {
        // Si no se puede parsear el JSON y la respuesta no es ok, lanzar error
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        throw new Error('Error al parsear la respuesta JSON');
    }

    // Si tenemos datos JSON válidos, devolverlos (incluso con status de error)
    if (data) {
        return data;
    }

    // Si no hay datos y la respuesta no es ok, lanzar error
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return data;
};