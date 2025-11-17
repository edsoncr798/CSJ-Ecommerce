
export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const base = import.meta.env.VITE_APP_BACKEND_URL || '';
    const url = base ? `${base}${endpoint}` : endpoint; // fallback para proxy de Vite en dev

    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...options.headers,
        },
    });

    // Si la respuesta no es OK, registrar y lanzar error inmediatamente
    if (!response.ok) {
        let errorText = '';
        try { errorText = await response.text(); } catch {}
        console.error(`apiFetch error ${response.status} on ${url}`, errorText?.slice(0, 200));
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Intentar parsear la respuesta JSON
    let data;
    try {
        data = await response.json();
    } catch (jsonError) {
        console.error(`Error al parsear JSON en ${url}:`, jsonError);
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

    return data;
};

export const getProductStock = async (idProducto: number): Promise<{
  Id: number;
  StockFisico: number;
  StockPorEntregar: number;
}> => {
  const endpoint = `/products/stock?idProducto=${idProducto}`;
  console.log('Solicitando stock:', endpoint);
  const response = await apiFetch(endpoint);

  // Manejo robusto de forma de respuesta
  try {
    if (response?.data && Array.isArray(response.data) && Array.isArray(response.data[0])) {
      return response.data[0][0];
    }
    if (Array.isArray(response) && Array.isArray(response[0])) {
      return response[0][0];
    }
    // Si el response ya es el objeto esperado
    if (response && typeof response === 'object' && 'StockFisico' in response && 'StockPorEntregar' in response) {
      return response as { Id: number; StockFisico: number; StockPorEntregar: number };
    }
  } catch (e) {
    console.warn('Formato inesperado de respuesta de stock:', response);
  }

  throw new Error('Formato de respuesta de stock no válido');
};