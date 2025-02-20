

const trigger = "blur";

const registerRules = {
  Nombre: [
    {
      required: true,
      message: 'Por favor ingrese su nombre',
      trigger: trigger,
    }
  ],
  Apellido: [
    {
      required: true,
      message: 'Por favor ingrese su apellido',
      trigger: trigger,
    }
  ],

  email: [
    {
      required: true,
      message: 'Por favor ingrese su correo electrónico',
      trigger: trigger,
    },
    {
      type: "email",
      message: 'Por favor ingrese un correo electrónico válido',
      trigger: trigger,
    }
  ],
  DocIdentidad: [
    {
      required: true,
      message: 'Por favor ingrese su documento de identidad',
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
      message: 'Por favor ingrese su numero de telefono',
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
      message: 'Por favor ingrese su direccion',
      trigger: trigger,
    },
  ],
  Distrito1: [
    {
      required: true,
      message: 'Por favor debe seleccionar al distrito que pertenece',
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
      message: 'Por favor confirme su contraseña', 
      trigger: 'blur' 
    },
  ],
} as Record<string, any>;

export default registerRules;