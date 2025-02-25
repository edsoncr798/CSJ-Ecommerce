import type { IUserDB, IUserGoogle } from "@/module/intarfaces"


const state = reactive({
    user: null as IUserDB | null,
    userGoogle: null as IUserGoogle | null,
    isLoggedIn: false,
    isModalVisible: false,
})


const getters = {
    getUsers: () => state.user,
    getUsersGoogle: () => state.userGoogle,
    getIsLoggedIn: () => state.isLoggedIn,
    getIsModalVisible: () => state.isModalVisible,

}


const actions = {
    setUser: (user: IUserDB) => state.user = user,
    setUserGoogle: (user: IUserGoogle | null) => state.userGoogle = user,
    setIsLoggedIn: (isLoggedIn: boolean) => state.isLoggedIn = isLoggedIn,
    setIsModalVisible: (isModalVisible: boolean) => state.isModalVisible = isModalVisible,
}


export default {
    ...getters,
    ...actions
}