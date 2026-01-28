const fs = require ('fs')


const readStream= fs.createReadStream('./documentos/textlargo.txt')
const writeStream = fs.createWriteStream('./documentos/buffer.txt')

// readStream.on('data', (buffer) =>{
//     console.log ('-----------nuevo trozo de texto---------------')
//     console.log(buffer.toString())
//     writeStream.write('\n nuevo conjunto de datos\n')
//     writeStream.write(buffer)
// })

readStream.pipe(writeStream) //instruccion para leer y escribir streams "cachos" de datos
