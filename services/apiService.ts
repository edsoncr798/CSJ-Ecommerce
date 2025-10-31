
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

    // Normalizar `TieneBonificacion` a boolean cuando exista en el payload
    const normalizeBonificacion = (payload: any) => {
        const coerce = (obj: any) => {
            if (obj && typeof obj === 'object' && 'TieneBonificacion' in obj) {
                const v = obj.TieneBonificacion;
                obj.TieneBonificacion = v === true || v === 1 || v === '1';
            }
        };
        const walk = (node: any) => {
            if (Array.isArray(node)) {
                node.forEach(walk);
            } else if (node && typeof node === 'object') {
                coerce(node);
                // Recorrer valores anidados (e.g., data, arrays anidadas)
                Object.values(node).forEach(walk);
            }
        };
        walk(payload);
        return payload;
    };

    if (data) {
        // Aplica normalización de bonificación únicamente si hay datos
        data = normalizeBonificacion(data);
        return data;
    }

    // Si no hay datos y la respuesta no es ok, lanzar error
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return data;
};

export const getProductStock = async (idProducto: number): Promise<{
  Id: number;
  StockFisico: number;
  StockPorEntregar: number;
}> => {
  const response = await apiFetch(`/api/products/stock?idProducto=${idProducto}`);
  return response.data[0][0]; // Acceder al primer elemento del array anidado
};