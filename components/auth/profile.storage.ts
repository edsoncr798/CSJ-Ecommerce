import type { IUserDB } from "@/module/intarfaces"


const state = reactive({
    user: null as IUserDB | null,
    isLoggedIn: false,
    isModalVisible: false,
})


const getters = {
    getUsers: () => state.user,
    getIsLoggedIn: () => state.isLoggedIn,
    getIsModalVisible: () => state.isModalVisible
}


const actions = {
    setUser: (user: IUserDB) => state.user = user,
    setIsLoggedIn: (isLoggedIn: boolean) => state.isLoggedIn = isLoggedIn,
    setIsModalVisible: (isModalVisible: boolean) => state.isModalVisible = isModalVisible,
}


export default {
    ...getters,
    ...actions
}