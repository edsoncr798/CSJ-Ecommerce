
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

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
};