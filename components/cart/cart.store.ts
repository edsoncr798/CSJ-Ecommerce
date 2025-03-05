import type { ICart, ICartProduct } from "@/module/intarfaces"

const state = reactive({
    cart: [] as ICart[] ,
    productCart: [] as ICartProduct[],
    isOpenCart: false
})

const getters = {
    openCart: () => state.isOpenCart,
    getCart: () => state.cart,
    getProductCart: () => state.productCart,
}


const mutations = {
    setIsOpenCart: (isOpenCart: boolean) => state.isOpenCart = isOpenCart,
    setCart: (cart: ICart[]) =>  state.cart = cart,
    setProductCart: (product: ICartProduct[]) => state.productCart = product 
}

export default {
    ...getters,
    ...mutations,
}