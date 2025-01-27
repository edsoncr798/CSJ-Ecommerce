

const state = reactive({
    isOpenCart: false,
})

const getters = {
    getCart: () => state.isOpenCart,
}


const mutations = {
    setIsOpenCart: (isOpenCart: boolean) => {
        state.isOpenCart = isOpenCart
    }
}

export default {
    ...getters,
    ...mutations,
}