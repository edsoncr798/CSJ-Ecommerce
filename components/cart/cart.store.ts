import type { ICart, ICartProduct } from "@/module/intarfaces"

const state = reactive({
    cart: [] as ICart[] ,
    productCart: [] as ICartProduct[],
    totalQuantity: 0,
    totalPrice: 0,
    isOpenCart: false
})

const getters = {
    openCart: () => state.isOpenCart,
    getCart: () => state.cart,
    getProductCart: () => state.productCart,
    getTotalPrice: () => state.totalPrice,
    getTotalAmount: () => state.totalQuantity,
}


const mutations = {
    setIsOpenCart: (isOpenCart: boolean) => state.isOpenCart = isOpenCart,
    setCart: (cart: ICart[]) =>  state.cart = cart,
    setProductCart: (product: ICartProduct[]) => {
        state.productCart = product;
        state.totalQuantity = product.reduce((total, p) => total + p.quantity, 0);
        state.totalPrice = product.reduce((total, p) => total + (p.price * p.quantity), 0);
    },
}

export default {
    ...getters,
    ...mutations,
}