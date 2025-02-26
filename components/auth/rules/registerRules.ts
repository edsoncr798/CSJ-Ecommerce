

const trigger = "blur";

const registerRules = {
  Nombre: [
    {
      required: true,
      message: 'Debe ingresar su nombre',
      trigger: trigger,
    }
  ],
  Apellido: [
    {
      required: true,
      message: 'Debe ingresar su apellido',
      trigger: trigger,
    }
  ],

  email: [
    {
      required: true,
      message: 'Debe ingresar su correo electrónico',
      trigger: trigger,
    },
    {
      type: "email",
      message: 'Debe ingresar un correo electrónico válido',
      trigger: trigger,
    }
  ],
  DocIdentidad: [
    {
      required: true,
      message: 'Debe ingresar su documento',
      trigger: trigger,
    },
    {
      validator: (_: any, value: string) => {
        const regex = /^[0-9]+$/;
        return regex.test(value);
      },
      message: 'El dni/ruc solo debe contener números',
      trigger: trigger,
    }
  ],
  TelefonoGeneral:[
    {
      required: true,
      message: 'Debe ingresar su telefono',
      trigger: trigger,
    },
    {
      type: "number",
      message: 'El telefono solo debe contener numeros',
      trigger: trigger,
      validator: (_: any, value: string) => {
        const regex = /^[0-9.]+$/;
        return regex.test(value);
      },
    }
  ],
  Direccion1: [
    {
      required: true,
      message: 'Debe ingresar su direccion',
      trigger: trigger,
    },
  ],
  Distrito1: [
    {
      required: true,
      message: 'Debe seleccionar al distrito que pertenece',
      trigger: trigger,
    },
  ],
  password: [
    { required: true, message: 'La contraseña es requerida', trigger: 'blur' },
    { min: 8, message: 'La contraseña debe tener al menos 8 caracteres', trigger: 'blur' }
  ],
  confirm_password: [
    { 
      required: true, 
      message: 'Debe confirmar su contraseña', 
      trigger: 'blur' 
    },
  ],
} as Record<string, any>;

export default registerRules;