import { apiFetch } from "@/services/apiService";
import productStore from "../product.store";


export async function getProductsFromDb() {
    const API_URL = '/products';
    try{
        const response = await apiFetch(API_URL);

        if(response && response.data){
            productStore.setProducts(response.data);
            console.log('productos montados: ', response.data);
        }
    }catch(error){
        console.error('Error al realizar la busqueda:', error);
    }
};

export async function getProductsWholeSalePrices(idProduct: number){
    const API_URL = `/products/wholesale/${idProduct}`;
    try{
        const response = await apiFetch(API_URL);

        if(response && response.data){
            productStore.setWholeSalePrices(response.data);
            console.log('precios por cantidad montados: ', response.data);
        }
    }catch(error){
        console.error('Error al realizar la busqueda:', error);
    }
}


export async function searchProducts(searchQuery:string) {
    const API_URL = `/products/search?text=${searchQuery}`
    const filteredProducts = ref([]);

    if(!searchQuery.trim()){
        return filteredProducts;
    }

    try{
        const response = await apiFetch(API_URL,{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if(response.success){
            filteredProducts.value = response.data;
        } else{
            console.log('Error en la busqueda:', response.message);
            filteredProducts.value = [];
        }
    }catch(error){
        console.log('Error al realizar la busqueda:', error);
        filteredProducts.value = [];
    }

    return filteredProducts;
};