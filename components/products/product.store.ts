import type {IProduct, IWholeSalePrices} from "@/module/intarfaces";



const state = reactive({
    products: [] as IProduct[],
    wholeSalePrices: [] as IWholeSalePrices[],
    searchQuery: ''
});


const getters = {
    getProducts: () => state.products,
    getWholeSalePrices: () => state.wholeSalePrices,
    getSearchQuery: () => state.searchQuery,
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
    },
    setWholeSalePrices: (wholeSalePrices: IWholeSalePrices[]) => {
        state.wholeSalePrices = wholeSalePrices;
    },
    setSearchQuery: (text: string) => state.searchQuery = text, 
}


export default {
    ...getters,
    ...mutations,
}
