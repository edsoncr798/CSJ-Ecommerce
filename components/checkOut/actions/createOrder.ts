import { apiFetch } from "@/services/apiService";
import { ElMessage } from "element-plus";
import { WarningFilled } from '@element-plus/icons-vue';



const API_URL = '/order/new'

export const insertOrder = async (data: any) => {
    try{
        if (!data || !Array.isArray(data.items) || data.items.length === 0 || Number(data.TotalVenta) <= 0) {
            ElMessage({
                type: 'warning',
                message: 'No puede crear una orden vacía o con total 0. Revise su carrito.',
                duration: 5000,
                icon: WarningFilled,
            });
            throw new Error('Orden inválida: sin items o total 0');
        }
        const response = await apiFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(data)
        });

        return response;
    }catch(error) {
        ElMessage({
            type: 'warning',
            message: '¡UPS! Error al procesar su compra, vuelva a intentarlo más tarde.',
            duration: 5000,
            icon: WarningFilled,
          });
        console.error('Error al crear el pedido: ', error);
        throw error;
    }
};


export const confirmOrder = async (order_id: number) => {
    try{    
        const response = await apiFetch('/payment/cash/confirm',{
            method: 'POST',
            body: JSON.stringify({order_id})
        })
        return response;
    }catch(error){
        console.error('Error al actualizar el estado de aprobacion', error)
        throw error;
    }
}
