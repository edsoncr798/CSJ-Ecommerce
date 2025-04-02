import type { ICart, ICartProduct } from "@/module/intarfaces"

const state = reactive({
    cart: [] as ICart[] ,
    cartProducts: [] as ICartProduct[],
    totalQuantity: 0,
    totalPrice: 0,
    totalWeight: 0,
    isOpenCart: false,
    minAmount: 50
})

const getters = {
    openCart: () => state.isOpenCart,
    getCart: () => state.cart,
    getCartProducts: () => state.cartProducts,
    getTotalPrice: () => state.totalPrice,
    getTotalAmount: () => state.totalQuantity,
    getMinAmount:  () => state.minAmount,
    getTotalWeight: () => state.totalWeight
}


const mutations = {
    setIsOpenCart: (isOpenCart: boolean) => state.isOpenCart = isOpenCart,
    setCart: (cart: ICart[]) =>  state.cart = cart,
    setCartProducts: (product: ICartProduct[]) => {
        state.cartProducts = product;
        state.totalQuantity = product.reduce((total, p) => total + p.quantity, 0);
        state.totalPrice = product.reduce((total, p) => total + (p.price * p.quantity), 0);
        state.totalWeight = product.reduce((total, p) => total + (p.weight * p.quantity), 0);
    },
    setMinAmount: (amount: number) => state.minAmount = amount,
}

export default {
    ...getters,
    ...mutations,
}