import type { IListAddress, IUserDB, IUserGoogle } from "@/module/intarfaces"


const state = reactive({
    user: {} as IUserDB,
    userGoogle: null as IUserGoogle | null,
    listUserAddress: {} as IListAddress,
    selectedAddress: {},
    rucData: {} as IUserDB,
    isLoggedIn: false,
    isModalVisible: false,
})


const getters = {
    getUsers: () => state.user,
    getUsersGoogle: () => state.userGoogle,
    getRucData: () => state.rucData,
    getIsLoggedIn: () => state.isLoggedIn,
    getIsModalVisible: () => state.isModalVisible,
    getListUserAddress: () => state.listUserAddress,
    getSelectedAddress: () => state.selectedAddress
}


const actions = {
    setUser: (user: IUserDB) => state.user = user,
    setUserGoogle: (user: IUserGoogle | null) => state.userGoogle = user,
    setRucData: (rucData: IUserDB) => state.rucData = rucData,
    setIsLoggedIn: (isLoggedIn: boolean) => state.isLoggedIn = isLoggedIn,
    setIsModalVisible: (isModalVisible: boolean) => state.isModalVisible = isModalVisible,
    setListUserAddress: (newAddress: IListAddress) => state.listUserAddress = newAddress,
    setSelectedAddress: (address: any) => state.selectedAddress = address
}


export default {
    ...getters,
    ...actions
}