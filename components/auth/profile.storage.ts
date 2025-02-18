// import type {IUser} from "@/module/intarfaces";

import type { IUser } from "@/module/intarfaces"


const state = reactive({
    user: null as IUser | null,
    isLoggedIn: false,
})


const getters = {
    getUsers: () => state.user,
    getIsLoggedIn: () => state.isLoggedIn,
}


const actions = {
    setUser: (user: IUser) => state.user = user,
    setIsLoggedIn: (isLoggedIn: boolean) => state.isLoggedIn = isLoggedIn,
}


export default {
    ...getters,
    ...actions
}