const http = require ('http')
const fs = require ('fs')
const _ = require('lodash');
const numberToText = require('number-to-text')
require('number-to-text/converters/en-us');
//const convertir=require('numero-a-letras');

const server = http.createServer ((request, response) =>{
   console.log(request.method, request.url)
   response.setHeader('Content-Type','texto html')
//    response.write('<head><link rel="styleseet" href="#"> </head>')
//    response.write('<p> hola MUNDO! </p>')
//    response.write('<p> Hola ISEN! </p>')
//    response.end()

//lodash//////////
const numero=_.random(0, 5);
console.log(numero)

const separados=_.split('hola,amigos,mios,del,isen', ',');
console.log(separados)

//const letra = convertir.NumerosALetras(58225);
//console.log(letra)

const letras=numberToText.convertToText(3000)
console.log(letras)
///////////////////////

let path = './views/'
switch(request.url){
    case '/':
    path += 'index.html' // ./views/ + index.html = ./views/index.html
    response.statusCode =200
    break
    case '/about':
    path += 'about.html'
    response.statusCode =200
    break
    case '/sobrenosotros':
    response.statusCode =301
    response.setHeader('Location','/about')
    response.end()
    //path += '/about.html'
    break
    default:
    path += '404.html'
    response.statusCode =404
    break
}

    fs.readFile(path,(error,data)=>{
        if(error){
            console.log(error)
        }else{
            response.write(data)
            response.end()
        }
    })
})



server.listen(3000, 'localhost', ()=>{
    console.log('escuchando en el puerto 3000')
})