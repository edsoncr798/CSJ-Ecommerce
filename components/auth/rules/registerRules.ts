
const trigger = "blur";

const registerRules = {
  first_name: [
    {
      required: true,
      message: 'Por favor ingrese su nombre',
      trigger: trigger,
    }
  ],
  last_name: [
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
  document_number: [
    {
      required: true,
      message: 'Por favor ingrese su documento de indentidad',
      trigger: trigger,
    },
    {
      type: "number",
      message: 'El dni solo debe contener numeros',
      trigger: trigger,
      validator: (_: any, value: string) => {
        const regex = /^[0-9.]+$/;
        return regex.test(value);
      },
    }
  ],
  phone_number:[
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
  address: [
    {
      required: true,
      message: 'Por favor ingrese su direccion',
      trigger: trigger,
    },
  ],
  district: [
    {
      required: true,
      message: 'Por favor debe seleccionar al distrito que pertenece',
      trigger: trigger,
    },
  ],
  password: [
    {
      required: true,
      message: 'Por favor ingrese su contraseña',
      trigger: trigger,
    },
    {
      min: 6,
      message: 'La contraseña debe tener al menos 6 caracteres',
      trigger: trigger,
    },
  ],
  confirm_password:[
    {
      required: true,
      message: 'Por favor debe confirmar su contraseña',
      trigger: trigger,
    },
  ],
} as Record<string, any>;

export default registerRules;