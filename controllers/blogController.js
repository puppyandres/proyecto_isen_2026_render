const Blog = require ('../models/blogSQL') //uso de nuestro modelo/esquema de documento con MONGODB

//manejo de errores
const handleErrors= (err) =>{
    console.log(err.message, err.code);
    let errors = {title: '', snippet:'', body:''};

    if(err.code===11000){
        errors.title='Ese email ya se ha registrado'
        return errors;
    }
    const msg= err.message.toLowerCase() //convierte todo a minusculas
        if (
            msg.includes('blog validation failed') ||
            msg.includes('validation failed')
        )  {
        Object.values(err.errors).forEach(({properties}) =>{
            errors[properties.path]= properties.message
        })
    }
    return errors
}


const blog_index = (req,res) =>{
     Blog.findAll({ order: [['createdAt', 'DESC']] })
    .then((resultado) =>{
        res.render('blogs/blog_index', { title: 'INICIO', blogs:resultado})
    })
    .catch((error)=>{
        console.log(error);
    })
}

const blog_edit_get= (req,res,next) =>{
    const id=req.params.id  
    if(Number.isNaN(id))
        {
        return next();  //salta de instruccion hacia abajo y sigue por los siguientes app.gets/post,etc...
        }
    Blog.findByPk(id)
    .then ((resultado)=>{
        if(resultado) res.render('blogs/editar',{title:'Editar Blog', blogs:resultado})
        else next()//res.status(404).send("Blog no encontrado")
    })
    .catch((error)=>{
        console.log(error)
    })
}

const blog_edit_post= (req,res,next) =>{
    const id= req.params.id
    if(Number.isNaN(id))
        {
        next();  //salta de instruccion hacia abajo y sigue por los siguientes app.gets/post,etc...
        }
    Blog.update(
        {
            title: req.body.title,
            snippet: req.body.snippet,
            body: req.body.body
    },{where:{_id:id}})
     .then ((resultado)=>{
        if(resultado) res.redirect('/')
        else next()//res.status(404).send("Blog no encontrado")
    })
    .catch((error)=>{
        const errors=handleErrors(error)
        res.status(400).json({errors})
    })
}

const blog_create_get = (req,res) =>{
    res.render('blogs/create', { title: 'Nuevo Blog'})
}

const blog_create_post = (req,res,next) =>{
    const blog= new Blog(req.body) //req.body tiene los datos metidos en el formulario
    blog.save() //para guardar en el documento
    .then((resultado)=>{
        res.redirect('/')
    })
    .catch((error)=>{
        const errors=handleErrors(error)
        res.status(400).json({errors})
    })
}

const blog_delete = (req,res,next) =>{
const id= req.params.id
    if(Number.isNaN(id))
            {
            next();  //salta de instruccion hacia abajo y sigue por los siguientes app.gets/post,etc...
            }
    Blog.destroy({where:{_id:id}})
    .then ((resultado)=>{
        if(resultado) res.redirect('/')
        else next()//res.status(404).send("Blog no encontrado")
    })
    .catch((error)=>{
        console.log(error)
    })
}

module.exports={
    blog_index,
    blog_edit_get,
    blog_edit_post,
    blog_create_get,
    blog_create_post,
    blog_delete
}