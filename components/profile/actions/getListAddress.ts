import profileStorage from "@/components/auth/profile.storage";
import { apiFetch } from "@/services/apiService"



export const listUserAddress = async(idUser: number) =>  {
    const API_URL = `/client/address?id=${idUser}`

    try{
        const response = await apiFetch(API_URL);

        if(response && response.data){
            profileStorage.setListUserAddress(response.data[0])
            console.log('direcciones del usuario: ', response.data[0])
        }
        return response.data[0]
    }catch(error){
        console.error('Error al obtener las direcciones: ', error)
    }
}