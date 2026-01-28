const mongoose = require ('mongoose')
const Schema = mongoose.Schema
const {isEmail} = require('validator') //funcion de validator para validar si es un EMAIL
 
const blogSchema = new Schema({
    title:{
        type: String,
        required: [true, 'Por favor introduce un título'],
    },
    snippet:{
        type: String,
        required: [true, 'Por favor introduce un resumen del blog'],
    },
    body:{
        type: String,
        required: [true, 'Por favor introduce un cuerpo'],
    }
},{ timestamps:true})

const Blog= mongoose.model('blog',blogSchema)
module.exports= Blog

