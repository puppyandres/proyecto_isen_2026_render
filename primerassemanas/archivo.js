const fs = require ('fs')

// leer archivos
// fs.readFile('./documentos/blog1.txt',(error,data)=>{
//    if(error)
//        console.log(error)
// console.log(data.toString())})

//escribir/crear archivos

// fs.writeFile('./documentos/blog2.txt','hello world',() =>{
//     console.log('el archivo ha sido escrito')    
// })

// crear/borrar directorios

// if (!fs.existsSync('./recursos')){
//     fs.mkdir('./recursos', (error) =>{
//         if(error){
//             console.log(error)
//         }
//     console.log('la carpeta ha sido creada')
//     })
// }else{
//     fs.rmdir('./recursos', (error) =>{
//         if(error){
//             console.log(error)
//         }
//     console.log('la carpeta ha sido borrada')
//     })
// }

//borrar archivos
if(fs.existsSync('./documentos/blog2.txt')){
    fs.unlink('./documentos/blog2.txt',(error) =>{
        if(error){
            console.log(error)
        }
        console.log('el archivo ha sido borrado')
    })
}
