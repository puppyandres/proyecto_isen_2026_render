const User = require ('../models/userSQL') //uso de nuestro modelo/esquema de documento con MONGODB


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
            msg.includes('user validation failed') ||
            msg.includes('validation failed')
        )  {
        Object.values(err.errors).forEach(({properties}) =>{
            errors[properties.path]= properties.message
        })
    }
    return errors
}

const user_index = (req,res) =>{
    User.findAll({ order: [['createdAt', 'DESC']] })
    .then((resultado) =>{
        res.render('users/user_index', { title: 'INICIO', users:resultado})
    })
    .catch((error)=>{
        console.log(error);
    })
}

const user_edit_get= (req,res,next) =>{
    const id=req.params.id  
    if(Number.isNaN(id))
        {
        next();  //salta de instruccion hacia abajo y sigue por los siguientes app.gets/post,etc...
        }
    User.findByPk(id)
    .then ((resultado)=>{
        if(resultado) res.render('users/editar',{title:'Editar user', users:resultado})
        else next()//res.status(404).send("user no encontrado")
    })
    .catch((error)=>{
        console.log(error)
    })
}

const user_edit_post= (req,res,next) =>{
    const id = req.params.id;
    if(Number.isNaN(id)) {
        return next();
    }
    const updates = { ...req.body };
    if (req.file) {
        updates.imagenPerfil = '/uploads/' + req.file.filename;
    }
   User.update(
        {
            nombre: req.body.nombre,
            apellido: req.body.apellido,
            sexo: req.body.sexo,
            fechaNacimiento: req.body.fechaNacimiento,
            email: req.body.email,
            password: req.body.password,
            imagenPerfil: updates.imagenPerfil
    },{where:{_id:id}})
    .then ((resultado)=>{
        if(resultado) res.redirect('/');
        else next();
    })
    .catch((error)=>{
        const errors = handleErrors(error);
        res.status(400).json({errors});
    });
};

const user_create_get = (req,res) =>{
    res.render('users/create', { title: 'Nuevo user'})
}

const user_create_post = (req,res,next) =>{
    const userData={
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        sexo: req.body.sexo,
        fechaNacimiento: req.body.fechaNacimiento,
        email: req.body.email,
        password: req.body.password,
    };
    if (req.file) {
        userData.imagenPerfil = '/uploads/' + req.file.filename;
    }
    User.create(userData)
    .then((resultado)=>{
        res.redirect('/')
    })
    .catch((error)=>{
        const errors=handleErrors(error)
        res.status(400).json({errors})
    })
}

/*
const user_create_post = async (req,res,next) =>{
    
    try{
    const data={...req.body};
    if (req.file) {

        data.imagenPerfil = '/uploads/' + req.file.filename;
    }
    await User.create(data);
        res.redirect('/')
    }catch(error){
        const errors=handleErrors(error)
        res.status(400).json({errors})
    }
};
*/

const user_delete = (req,res,next) =>{
const id= req.params.id
    if(Number.isNaN(id))
            {
            next();  //salta de instruccion hacia abajo y sigue por los siguientes app.gets/post,etc...
            }
    User.destroy({where:{_id:id}})
    .then ((resultado)=>{
        if(resultado) res.redirect('/')
        else next()//res.status(404).send("user no encontrado")
    })
    .catch((error)=>{
        console.log(error)
    })
}

module.exports={
    user_index,
    user_edit_get,
    user_edit_post,
    user_create_get,
    user_create_post,
    user_delete
}