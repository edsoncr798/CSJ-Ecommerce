const API_URL = 'https://78ff-181-176-22-46.ngrok-free.app'

interface DocumentResponse {
    success: boolean;
    data: {
        Nombre: string;
        Apellido: string;
        Direccion1: string;
    };
    error?: string;
}

export const consultDocument = async (document: string): Promise<DocumentResponse | null> => {
    try {
        console.log('URL completa:', `${API_URL}/api/document/${document}`) // Debug URL
        
        const response = await fetch(`${API_URL}/api/document/${document}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'ngrok-skip-browser-warning': 'true'
            }
        })
        
        console.log('Status:', response.status) // Debug status
        console.log('Headers:', response.headers) // Debug headers
        
        const text = await response.text()
        console.log('Respuesta raw:', text) // Debug respuesta raw
        
        if (!response.ok) throw new Error('Error en la consulta')
        
        const data = JSON.parse(text)
        console.log('Respuesta parseada:', data) // Debug respuesta parseada
        return data
    } catch (error) {
        console.error('Error detallado:', error)
        return null
    }
}