import type { IUserDB } from "@/module/intarfaces"


const state = reactive({
    user: null as IUserDB | null,
    isLoggedIn: false,
})


const getters = {
    getUsers: () => state.user,
    getIsLoggedIn: () => state.isLoggedIn,
}


const actions = {
    setUser: (user: IUserDB) => state.user = user,
    setIsLoggedIn: (isLoggedIn: boolean) => state.isLoggedIn = isLoggedIn,
}


export default {
    ...getters,
    ...actions
}