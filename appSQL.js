const express = require ('express')
const morgan = require ('morgan')

const { Sequelize } = require ('sequelize') //importamos la conexion a la BBDD POSTGRESQL
const sequelize= require ('./database/database') //importamos la conexion a la BBDD POSTGRESQL

const methodOverride = require ('method-override')
const blogRoutes = require('./routes/blogRoutes')
const userRoutes = require('./routes/userRoutes')
const indexRoutes = require('./routes/indexRoutes')
//para manejar cookies, sesiones y autenticacion////////////////
const cookieParser = require('cookie-parser') //ya con el session no es necesario
const passport = require('passport') //para autenticacion
const session = require('express-session') //para manejar cookies y sesiones
const LocalStrategy = require('passport-local').Strategy //estrategia de autenticacion local
//////////////////////////////////////////////////
const User = require ('./models/userSQL')
const Blog = require ('./models/blogSQL') //uso de nuestro modelo/esquema de documento con MONGODB
const bcrypt = require('bcrypt');
//llamada a express
const app = express ()


sequelize.authenticate() //comprobar conexion a la BBDD
.then(()=> {
    console.log('Conexion a la BBDD establecida');
    return sequelize.sync() //crea tablas si no estan creadas
})
.then((resultado) => app.listen(3000))  //escuchamos en el puerto 3000
.catch ((error) => console.log(error))

//registrar motor de busqueda de las vistas
app.set('view engine','ejs')

//middlewares!!!!!!!!!!!!!///////////////////////////////////
app.use(express.static('public')) //para asignar como publica una carpeta en la ruta PUBLIC
app.use(morgan('tiny')) //para hacer logs
app.use(express.urlencoded({extended:true})) //nos permite pasarle METHODS desde el HTML
app.use(cookieParser()) //para manejar cookies
////////////////////////////////////////////////////////////
app.use(methodOverride("_method"))//manejo de DELETE desde HTTP
app.use(express.json())//para leer JSON
app.use('/uploads',express.static('uploads')) //carpeta publica para ficheros subidos

////////////para manejar sesiones y autenticacion////////////////
passport.use(new LocalStrategy(async (email, password, done) => { //estrategia local de autenticacion, busqueda en BBDD
    try{
        const user = await User.findOne({email})
        if(!user){//si no encuentra el usuario
            return done (null, false, {message: 'Usuario no encontrado'}) 
        }
        const isMatch = await bcrypt.compare(password, user.password) //compara la contraseña hasheada
        if(!isMatch){//si la contraseña no coincide
            return done (null, false, {message: 'Contraseña incorrecta'}) 
        }
        return done (null, user) //si todo es correcto nos hemos autenticado BIEN!
    }catch (error){return done (error)}
}))

//serializar el usuario para la sesion -> guardar el ID en la sesion
passport.serializeUser((user, done) => {
    done(null, user.id)
})

//deserializar el usuario -> buscar el usuario por ID en la BBDD y obtener sus datos
passport.deserializeUser(async (id, done) => {
    try{
        const user = await User.findById(id)
        done(null, user)
    }catch (error){
        done(error)
    }
})

app.use(session({
    secret:'mi-secreto', //clave secreta para firmar la cookie de sesion
    resave:false, //no volver a guardar la sesion si no ha habido cambios
    saveUninitialized:false, //no guardar sesiones vacias
    rolling:true, //para que se renueve el tiempo de la sesion con cada peticion
    httpOnly:true, //para que la cookie no sea accesible desde JS
    secure:false, //en true solo se envia por HTTPS. hacer true en produccion
    cookie:{ maxAge: 1000 * 60 * 60 * 24 } //cookie de sesion que dura 1 dia
}))

app.use(passport.initialize()) //inicializar passport
app.use(passport.session()) //para manejar sesiones con passport

//función para protección de rutas
function ensureAuthenticated (req, res, next){
    if(req.isAuthenticated()){
        return next(); //si el usuario está autenticado, continuar
    }
    res.redirect('/login') //si no está autenticado, redirigir al login
}

//////////////////////////////////////////////////////////////////

//RUTAS!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
app.get('/login', (req,res)=>{
    res.render('login', { title: 'Login'})
})
app.post('/login', passport.authenticate('local',{
    successRedirect:'/', //si el login es correcto
    failureRedirect:'/login', //si el login falla
}))

app.get('/basededatos', ensureAuthenticated,async (req,res)=>{
    try{
        const usuarios = await User.find().sort({createdAt:-1}) //obtener todos los usuarios de la BBDD
        const blogs = await Blog.find().sort({createdAt:-1}) //obtener todos los blogs de la BBDD
        //res.render('basededatos', { title: 'Base de Datos', usuarios, blogs})
        res.send('sitio protegido, has entrado!')
    }catch (error){
        console.log(error)
        res.status(500).send('Error al obtener los usuarios')
    }})

//sobre nosotros
app.get ('/about', (req, res)=>{
   res.render('about', { title: 'Sobre Nosotros'})
})

//redireccionamiento
app.get('/sobrenosotros', (req,res)=>{
    res.redirect('/about')
})




// RUTA PRINCIPAL (INDEX) -> blogs + users
app.use('/', indexRoutes); 
//rutas de BLOGS
app.use('/blogs',blogRoutes)
//rutas de USERS
app.use('/users',userRoutes)

//cookies y sesiones
// app.get('/set-cookies', (req,res)=>{
//     //res.setHeader('Set-Cookie','newUser=true') //forma basica de crear cookies
//     res.cookie('newUser', true)
//     res.cookie('isEmployee', false ,{maxAge:1000*60*60*24, httpOnly:true, secure:true}) //cookie que dura 1 dia y no es accesible desde JS
//     res.send('Cookies seteadas')
// })

// app.get('/read-cookies', (req,res)=>{
//     const cookies = req.cookies
//     console.log(cookies)
//     res.json(cookies)
// })

//pagina de error 404
app.use((req,res)=>{
    res.status(404).render('404', { title: 'ERROR'})
})
