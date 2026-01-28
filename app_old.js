const express = require ('express')
const morgan = require ('morgan')
const mongoose = require ('mongoose') //libreria para poder comunicarnos con MONGODB
const methodOverride = require ('method-override')
const blogRoutes = require('./routes/blogRoutes')


//llamada a express
const app = express ()


const dbURI = 'mongodb+srv://user:user123456@clasenode.rd6tyrs.mongodb.net/CollectionBlog?retryWrites=true&w=majority&appName=ClaseNode'
mongoose.connect(dbURI)
.then((resultado) => app.listen(3000))  //escuchamos en el puerto 3000
.catch ((error) => console.log(error))

//registrar motor de busqueda de las vistas
app.set('view engine','ejs')

//middlewares!!!!!!!!!!!!!///////////////////////////////////
app.use(express.static('public')) //para asignar como publica una carpeta en la ruta PUBLIC
app.use(morgan('tiny')) //para hacer logs
app.use(express.urlencoded({extended:true})) //nos permite pasarle METHODS desde el HTML
////////////////////////////////////////////////////////////
app.use(methodOverride("_method"))//manejo de DELETE desde HTTP
app.use(express.json())//para leer JSON


app.get ('/', (req, res)=>{
   res.redirect('/blogs')
})

//sobre nosotros
app.get ('/about', (req, res)=>{
   res.render('about', { title: 'Sobre Nosotros'})
})

//redireccionamiento
app.get('/sobrenosotros', (req,res)=>{
    res.redirect('/about')
})

//rutas de BLOGS
app.use('/blogs',blogRoutes)

//pagina de error 404
app.use((req,res)=>{
    res.status(404).render('404', { title: 'ERROR'})
})
