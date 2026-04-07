export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter();
  
  // Bloquear todas las rutas y redirigir a mantenimiento
  router.beforeEach((to, from, next) => {
    // Solo permitir acceso a la página de mantenimiento
    if (to.path === '/maintenancePage') {
      next();
    } else {
      // Redirigir todas las demás rutas a mantenimiento
      next('/maintenancePage');
    }
  });
  
  // Bloquear navegación del navegador
  if (process.client) {
    window.addEventListener('beforeunload', (e) => {
      // Mantener el usuario en la página de mantenimiento
    });
    
    // Deshabilitar teclas de navegación
    document.addEventListener('keydown', (e) => {
      // Bloquear Alt+Left (retroceso)
      if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
      }
      // Bloquear Alt+Right (avance)
      if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
      }
    });
  }
});
