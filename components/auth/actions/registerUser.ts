import type { IUserRegistration } from '@/module/intarfaces'

const API_URL = 'https://e6b7-181-176-22-208.ngrok-free.app/api'

export const registerUser = async (userData: IUserRegistration) => {
    try {
        const response = await fetch(`${API_URL}/clients`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(userData)
        })
        
        const data = await response.json()
        
        if (response.ok) {
            return {
                success: true,
                data
            }
        }
        
        return {
            success: false,
            error: data.message || 'Error al registrar usuario'
        }
        
    } catch (error: any) {
        return {
            success: false,
            error: error.message || 'Error en el registro'
        }
    }
}