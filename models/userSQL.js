const {DataTypes} = require ('sequelize');
const sequelize = require ('../database/database');
const bcrypt = require('bcrypt');
const validator = require('validator');

const User = sequelize.define('User',{
    _id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre:{
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
            notNull:{msg: 'El nombre es obligatorio'},
            notEmpty:{msg: 'El nombre no puede estar vacío'},
        sonSoloLetras(value){
        if(!validator.isAlpha(value, 'es-ES', {ignore: ' '})){
            throw new Error('El nombre solo puede contener letras y espacios');
        }
        },
    },
  },
    apellido:{
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
            notNull:{msg: 'El apellido es obligatorio'},
            notEmpty:{msg: 'El apellido no puede estar vacío'},
        sonSoloLetras(value){
        if(!validator.isAlpha(value, 'es-ES', {ignore: ' '})){
            throw new Error('El apellido solo puede contener letras y espacios');
        }
        },
    },
  },
    sexo:{
        type: DataTypes.ENUM('hombre', 'mujer', 'no binario', 'trans', 'otros'),
        allowNull: false,
        validate:{
            notNull:{msg: 'El sexo es obligatorio'},
            notEmpty:{msg: 'El sexo no puede estar vacío'},
        },
      },
    fechaNacimiento:{
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate:{
            notNull:{msg: 'La fecha de nacimiento es obligatoria'},
            isDate:{msg: 'Debe ser una fecha válida'},
        },
      },
    email:{
        type: DataTypes.STRING,
        allowNull: false, 
        unique: {msg: 'El email ya está registrado'},
        set(value){
            this.setDataValue('email', value.toLowerCase());
        },
        validate:{
            notNull:{msg: 'El email es obligatorio'},
            notEmpty:{msg: 'El email no puede estar vacío'},
            esEmailValido(value){
                if(!validator.isEmail(value)){
                    throw new Error('El email no es válido');
                }
            },
        },
    },
    password:{
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
            notNull:{msg: 'La contraseña es obligatoria'},
            notEmpty:{msg: 'La contraseña no puede estar vacía'},
            esFuerte(value){
                if(!validator.isStrongPassword(value, {
                    minLength: 6,
                    minLowercase: 1,
                    minUppercase: 1,
                    minNumbers: 1,
                    minSymbols: 1,
                })){
                    throw new Error('La contraseña debe tener al menos 6 caracteres, una mayúscula, una minúscula, un número y un símbolo');
                }
            },
        },
    },
    imagenPerfil:{
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
            notNull:{msg: 'La imagen de perfil no puede ser nula'},
            notEmpty:{msg: 'La imagen de perfil no puede estar vacía'},
            },
}},{ tableName: 'users', timestamps:true});

User.beforeCreate(async (user) => {
    if(!user.password) return;
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
});

User.beforeUpdate(async (user) => {
    if(!user.changed('password')) return;
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
})

module.exports = User;