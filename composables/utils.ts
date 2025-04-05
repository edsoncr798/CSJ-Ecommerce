export const onlyNumber = (event: KeyboardEvent) => {
    const keyCode = event.keyCode ? event.keyCode : event.which;
    const target = event.target as HTMLInputElement;
    if ((keyCode < 48 || keyCode > 57) && (keyCode !== 46 || target.value.includes('.'))) {
        // 48-57 are the key codes for numbers 0-9 and 46 is the key code for dot
        event.preventDefault();
    }
};


// Función para cortar la cadena hasta el guion
export const obtenerDescripcion = (codigoDescripcion: string): string => {
    const partes = codigoDescripcion.split('-');
    return partes.length > 1 ? partes[1].trim() : codigoDescripcion;
};

// Función para formatear el precio con dos decimales
export const formatearPrecio = (precio: number): string => {
    return precio.toFixed(2);
};

export const generateWhatsAppLink = () => {
    const message = "Hola, quiero actualizar mi correo, ¿me puedes ayudar?";
    const url = `https://wa.me/+51993650039?text=${encodeURIComponent(message)}`;
    return window.open(url, '_blank');
}

export const formatCurrency = (num: number | null | undefined) => {
  if (num === 0) return 'S/. 0.00';
  if (!num) return '';
  return num.toLocaleString('es-PE', {
    style: 'currency',
    currency: 'PEN',
  });
};


export const formatFechaHora = (date: string): string => {
    const fechaUTC = new Date(date);

    // Convertir a la hora local del usuario
    const fechaLocal = new Date(fechaUTC.getTime() - fechaUTC.getTimezoneOffset() * 60000);
  
    return fechaLocal.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };