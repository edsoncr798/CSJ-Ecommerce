import type {IUser} from "~/module/intarfaces";


const state = reactive({
    user: {} as IUser,
    isLoggedIn: false,
})


const getters = {
    getUsers: () => state.user,
}


const actions = {
    setUser: (user: IUser) => state.user = user,
}


export default {
    ...getters,
    ...actions
}