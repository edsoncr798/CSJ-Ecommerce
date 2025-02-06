import type {IProduct} from "@/module/intarfaces";



const state = reactive({
    products: [] as IProduct[],
});


const getters = {
    getProducts: () => state.products,

    getProductById: (idProduct: number) : IProduct | undefined=> {
        const product = state.products.find((product) => product.Id === idProduct);
        if(!product){
            console.warn(`Producto con id ${idProduct} no encontrado`);
        }
        return product;
    }
}

const mutations = {
    setProducts: (product: IProduct[]) => {
        state.products = product;
    }
}


export default {
    ...getters,
    ...mutations,
}