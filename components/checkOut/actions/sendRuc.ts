import profileStorage from "@/components/auth/profile.storage";
import type { IRegisterRuc, IUserDB } from "@/module/intarfaces";
import { apiFetch } from "@/services/apiService"
import { ElMessage } from "element-plus";

const API_URL = '/ruc-registration'

export const rucRegistration = async (data: IRegisterRuc) => {

    try {
        const response = await apiFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(data)
        });

        if(!response.success){
            ElMessage.warning('No se pudo completar el registro de la factura. Si el problema persiste, contacta con soporte técnico')
        };

        const rucData: IUserDB = {
            uid: '',
            IdUsuario: response.data.IdUsuario,
            NombreCompleto: response.data.NombreCompleto,
            ApellidoPaterno: '',
            ApellidoMaterno: '',
            PrimerNombre: '',
            NumeroDocumento: response.data.NumeroDocumento,
            TipoDocumento: response.data.TipoDocumento,
            Direccion: response.data.Direccion,
            UbigeoDistrito: response.data.UbigeoDistrito,
            IdDireccion: response.data.IdDireccion,
            Distrito: response.data.Distrito,
            Departamento: response.data.Departamento,
            Provincia: response.data.Provincia,
            Email: response.data.Email || '',
            Genero: '',
            FechaCumpleaños: '',
            Image: '',
            Telefono: response.data.Telefono,
        }

        profileStorage.setRucData(rucData);
        console.log('datos del ruc registrado: ', rucData);
        return rucData;
    } catch (error) {
        // Verifica si el error tiene una propiedad message
        const errorMessage = (error as Error).message || 'Error desconocido';
        throw new Error(errorMessage); // Lanza el error con un mensaje
    }
}