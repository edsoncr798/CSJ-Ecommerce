

export default defineNuxtRouteMiddleware( async(to) => {
    const isAuth = localStorage.getItem('token');

    //listas de rutas protegidas
    const protectedRoutes = ['/checkoutPage', '/cartDetailsPage']

    if(protectedRoutes.includes(to.path) && !isAuth){
        //guardar la ruta original para redirigir despues del login
        return navigateTo({
            path: '/loginPage',
            query: { redirect: to.fullPath }
        });
    }
})