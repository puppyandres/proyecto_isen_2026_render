const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const validator = require('validator');
const bcrypt = require('bcrypt');

const userSchema = new Schema(
    {
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        validate: {
        validator: (v) => validator.isAlpha(v, 'es-ES', { ignore: ' ' }),
        message: 'El nombre solo puede contener letras',
        },
    },
    apellido: {
        type: String,
        required: [true, 'El apellido es obligatorio'],
        validate: {
        validator: (v) => validator.isAlpha(v, 'es-ES', { ignore: ' ' }),
        message: 'El apellido solo puede contener letras',
        },
    },
    sexo: {
        type: String,
        required: [true, 'El sexo es obligatorio'],
        enum: {
        values: ['hombre', 'mujer', 'no binario', 'trans', 'otros'],
        message: 'Sexo no válido',
        },
    },
    fechaNacimiento: {
        type: String,
        required: [true, 'La fecha de nacimiento es obligatoria'],
        validate: {
        validator: (v) => validator.isDate(v),
        message: 'Debe ser una fecha válida',
        },
    },
    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: true,
        lowercase: true,
        validate: {
        validator: (v) => validator.isEmail(v),
        message: 'Email no válido',
        },
    },
    password: {
  type: String,
  required: [true, 'La contraseña es obligatoria'],
  validate: {
    validator: (v) =>
      validator.isStrongPassword(v, {
        minLength: 6,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
      }),
    message:
      'La contraseña debe tener al menos 6 caracteres, una mayúscula, una minúscula, un número y un símbolo',
  },
},
    imagenPerfil: {
        type: String, // ruta al fichero
        required: [true, 'La imagen de perfil es obligatoria'],
    },
    },
    { timestamps: true }
);

//middleware de mongoose para manejar funciones despues de crear un user (HOOKS)
// userSchema.post('save', function (doc, next) {
//   console.log('Nuevo user creado y guardado:', doc);
//   next();
// })

//middleware de mongoose para manejar funciones antes de crear un user
userSchema.pre('save', async function (next) {
  if(!this.isModified('password')) return next();
 const salt = await bcrypt.genSalt();
  this.password =  await bcrypt.hash(this.password, salt);
  next();
})

userSchema.pre('findOneAndUpdate', async function (next) {
  const update = this.getUpdate();
  console.log(update);
  const salt = await bcrypt.genSalt();
  update.password = await bcrypt.hash(update.password, salt);
  next();
});

const User = mongoose.model('User', userSchema);
module.exports = User;