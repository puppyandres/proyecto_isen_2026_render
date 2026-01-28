const {DataTypes} = require ('sequelize');
const sequelize = require ('../database/database');

const Blog = sequelize.define('Blog',{
    _id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title:{
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
            notNull:{msg: 'El título es obligatorio'},
            notEmpty:{msg: 'El título no puede estar vacío'},
        }
    },
    snippet:{
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
            notNull:{msg: 'El resumen es obligatorio'},
            notEmpty:{msg: 'El resumen no puede estar vacío'},
        }
    },
    body:{
        type: DataTypes.TEXT, //es TEXT porque puede ser muy largo
        allowNull: false,
        validate:{
            notNull:{msg: 'El contenido es obligatorio'},
            notEmpty:{msg: 'El contenido no puede estar vacío'},
        }
    }
},{ tableName: 'blogs', timestamps:true});

module.exports = Blog;