import type {IProduct} from "@/module/intarfaces";


const state = reactive({
    product: [] as IProduct[],
});


const getters = {
    getProducts: () => state.product,
}

const mutations = {
    setProducts: (product: IProduct[]) => {
        state.product= product;
    }
}


export default {
    ...getters,
    ...mutations,
}